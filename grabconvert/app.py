"""GrabConvert desktop app: native window, tray icon, notifications, phone pairing. Run: python app.py"""
import io, json, secrets, socket, sys, threading, urllib.request
from pathlib import Path
import qrcode, uvicorn
from PySide6.QtCore import QTimer, QUrl
from PySide6.QtGui import QAction, QColor, QDesktopServices, QIcon, QPalette, QPixmap
from PySide6.QtWebEngineCore import QWebEngineProfile
from PySide6.QtWebEngineWidgets import QWebEngineView
from PySide6.QtWidgets import QApplication, QDialog, QLabel, QMainWindow, QMenu, QSystemTrayIcon, QVBoxLayout
import server


def free_port():
    s = socket.socket(); s.bind(("127.0.0.1", 0)); p = s.getsockname()[1]; s.close(); return p


def lan_ip():
    s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    try:
        s.connect(("10.255.255.255", 1)); return s.getsockname()[0]
    except OSError:
        return "127.0.0.1"
    finally:
        s.close()


def serve(host, port):
    srv = uvicorn.Server(uvicorn.Config(server.app, host=host, port=port, log_level="warning"))
    threading.Thread(target=srv.run, daemon=True).start()
    return srv


def main():
    app = QApplication(sys.argv); app.setApplicationName("GrabConvert"); app.setQuitOnLastWindowClosed(False)
    app.setDesktopFileName("grabconvert"); app.setStyle("Fusion"); pal = QPalette()
    for role, c in ((QPalette.Window, "#111114"), (QPalette.WindowText, "#f4f4f6"), (QPalette.Base, "#17171c"),
                    (QPalette.Text, "#f4f4f6"), (QPalette.Button, "#1f1f26"), (QPalette.ButtonText, "#f4f4f6"),
                    (QPalette.Highlight, "#8f7bff"), (QPalette.HighlightedText, "#ffffff")):
        pal.setColor(role, QColor(c))
    app.setPalette(pal)
    icon = QIcon(str(Path(server.ROOT) / "static" / "icon.png")); app.setWindowIcon(icon)
    server.TOKEN = secrets.token_urlsafe(9)          # only matters for phone access; this window is local
    port = free_port(); serve("127.0.0.1", port)

    win = QMainWindow(); win.setWindowTitle("GrabConvert"); win.resize(1100, 760)
    view = QWebEngineView(); win.setCentralWidget(view); view.page().setBackgroundColor(QColor("#000000")); view.load(QUrl(f"http://127.0.0.1:{port}"))
    QWebEngineProfile.defaultProfile().downloadRequested.connect(lambda d: d.accept())
    win.show()

    tray = QSystemTrayIcon(icon, app); menu = QMenu()
    show = QAction("Open GrabConvert"); show.triggered.connect(lambda: (win.show(), win.raise_()))
    phone_act = QAction("Connect phone…"); folder = QAction("Open output folder")
    folder.triggered.connect(lambda: QDesktopServices.openUrl(QUrl.fromLocalFile(str(server.out_dir()))))
    quit_ = QAction("Quit"); quit_.triggered.connect(app.quit)
    for a in (show, phone_act, folder, quit_):
        menu.addAction(a)
    tray.setContextMenu(menu); tray.activated.connect(lambda *_: (win.show(), win.raise_())); tray.show()

    phone = {"srv": None, "dlg": None}

    def toggle_phone():
        if phone["srv"]:
            phone["srv"].should_exit = True; phone["srv"] = None
            phone["dlg"] and phone["dlg"].close(); phone_act.setText("Connect phone…"); return
        p = free_port(); phone["srv"] = serve("0.0.0.0", p)
        buf = io.BytesIO(); qrcode.make(f"http://{lan_ip()}:{p}/?k={server.TOKEN}").save(buf, "PNG")
        pm = QPixmap(); pm.loadFromData(buf.getvalue())
        d = QDialog(win); d.setWindowTitle("Connect phone"); lay = QVBoxLayout(d)
        q = QLabel(); q.setPixmap(pm.scaled(300, 300)); lay.addWidget(q)
        lay.addWidget(QLabel("Scan with your phone on the same Wi-Fi, then Add to Home Screen.\n"
                             "Choose 'Stop phone access' in the tray menu when you're done."))
        phone["dlg"] = d; phone_act.setText("Stop phone access"); d.show()
    phone_act.triggered.connect(toggle_phone)

    seen = {}

    def check():
        try:
            js = json.load(urllib.request.urlopen(f"http://127.0.0.1:{port}/api/jobs", timeout=1))
        except Exception:
            return
        for j in js:
            prev, seen[j["id"]] = seen.get(j["id"]), j["status"]
            if server.SETTINGS["notify"] and prev != j["status"] and j["status"] in ("done", "error"):
                tray.showMessage("GrabConvert", ("Finished: " if j["status"] == "done" else "Failed: ") + j["title"])
    t = QTimer(); t.timeout.connect(check); t.start(2000)
    sys.exit(app.exec())


if __name__ == "__main__":
    main()
