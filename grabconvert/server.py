"""GrabConvert: local converter + downloader. Run: python server.py"""
import json, os, shutil, subprocess, sys, uuid, time, zipfile
from typing import Optional
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from fastapi import FastAPI, UploadFile, File, Form, HTTPException, Request
from fastapi.responses import FileResponse, PlainTextResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel

ROOT = Path(__file__).parent
DATA = ROOT / "data"; DATA.mkdir(exist_ok=True)
CONF = Path.home() / ".config" / "grabconvert" / "settings.json"
SETTINGS = {"out": os.environ.get("GRABCONVERT_OUT", str(Path.home() / "GrabConvert")), "notify": True,
            "quality": "best", "vfmt": "mp4", "afmt": "mp3", "abr": "320", "subs": False}
try:
    SETTINGS.update(json.loads(CONF.read_text()))
except Exception:
    pass


def out_dir() -> Path:
    d = Path(SETTINGS["out"]); d.mkdir(parents=True, exist_ok=True); return d


def save_settings():
    CONF.parent.mkdir(parents=True, exist_ok=True); CONF.write_text(json.dumps(SETTINGS))


TOKEN = os.environ.get("GRABCONVERT_TOKEN", "")  # required from non-local devices when set
LOCAL = ("127.0.0.1", "::1")
app = FastAPI(title="GrabConvert")
POOL = ThreadPoolExecutor(max_workers=3)
JOBS: dict = {}

IMG = {"png", "jpg", "jpeg", "webp", "bmp", "gif", "tiff", "ico"}
TEXT = {"md", "markdown", "txt", "html"}
OFFICE = {"docx", "doc", "odt", "rtf", "pptx", "xlsx", "ods", "odp"}


def new_job(title, kind):
    jid = uuid.uuid4().hex[:10]
    JOBS[jid] = dict(id=jid, title=title, kind=kind, status="queued",
                     progress=0, detail="", speed=0, eta=0, phase="", file=None, error=None, created=time.time())
    return JOBS[jid]


def finalize(job, path):
    path = Path(path); name = path.name
    if name.startswith(job["id"] + "_"):
        name = name[len(job["id"]) + 1:]
    base = out_dir(); dest = base / name; n = 1
    while dest.exists():
        dest = base / f"{Path(name).stem} ({n}){Path(name).suffix}"; n += 1
    shutil.move(str(path), dest)
    shutil.rmtree(DATA / f"{job['id']}_dl", ignore_errors=True)
    return dest


def run(job, fn, *a):
    job["status"] = "running"
    try:
        path = finalize(job, fn(job, *a))
        job.update(status="done", progress=100, file=str(path))
    except subprocess.CalledProcessError as e:
        tail = (e.stderr or b"").decode(errors="ignore").strip().splitlines()[-1:] or ["conversion failed"]
        job.update(status="error", error=tail[0][:300])
    except Exception as e:  # surface a readable message to the UI
        job.update(status="error", error=str(e)[:300])


@app.middleware("http")
async def guard(request: Request, call_next):
    if TOKEN and request.client and request.client.host not in LOCAL:
        k = request.query_params.get("k") or request.cookies.get("grabconvert")
        if k != TOKEN:
            return PlainTextResponse("Open GrabConvert from the QR code in the desktop app.", status_code=401)
        r = await call_next(request); r.set_cookie("grabconvert", TOKEN, httponly=True, samesite="lax"); return r
    return await call_next(request)


def tool(name):
    if not shutil.which(name):
        raise RuntimeError(f"'{name}' is not installed. Install it and restart GrabConvert.")
    return name


# ---------- converting ----------
AUDIO_T = {"mp3", "m4a", "aac", "ogg", "opus", "wav", "flac"}
LOSSY = {"mp3", "m4a", "aac", "ogg", "opus"}


def ffrun(job, args, src, out):
    """Run ffmpeg and keep job['progress'] updated from the file's duration."""
    dur = 0.0
    try:
        dur = float(subprocess.run([tool("ffprobe"), "-v", "error", "-show_entries", "format=duration",
                                    "-of", "csv=p=0", str(src)], capture_output=True, text=True).stdout.strip() or 0)
    except (ValueError, OSError, RuntimeError):
        pass
    p = subprocess.Popen([tool("ffmpeg"), "-y", "-loglevel", "error", "-progress", "pipe:1", "-nostats",
                          "-i", str(src), *args, str(out)],
                         stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True)
    for line in p.stdout:
        if dur and line.startswith(("out_time_us=", "out_time_ms=")):
            try:
                job["progress"] = min(99, int(int(line.split("=")[1]) / 1e6 / dur * 100))
            except ValueError:
                pass
    err = p.stderr.read()
    if p.wait():
        raise RuntimeError((err.strip().splitlines() or ["ffmpeg failed"])[-1])


def convert(job, src, target, o):
    try:
        return _convert(job, src, target, o)
    finally:
        src.unlink(missing_ok=True)


def _convert(job, src: Path, target: str, o: dict):
    ext = src.suffix.lower().lstrip(".")
    out = DATA / f"{job['id']}_{src.stem}.{target}"
    if ext in TEXT and target == "pdf":
        import markdown
        from weasyprint import HTML
        raw = src.read_text(errors="replace")
        body = raw if ext == "html" else markdown.markdown(
            raw if ext != "txt" else raw.replace("\n", "  \n"),
            extensions=["extra", "tables", "fenced_code", "toc"])
        css = ("body{font:12pt/1.6 Georgia,serif;margin:0}h1,h2,h3{font-family:sans-serif}"
               "code,pre{font-family:monospace;background:#f3f3f3}pre{padding:8px}"
               "table{border-collapse:collapse}td,th{border:1px solid #ccc;padding:4px 8px}")
        HTML(string=f"<style>@page{{margin:2cm}}{css}</style>{body}").write_pdf(out)
    elif ext in OFFICE or (ext in TEXT and target in {"docx", "odt"}):
        sd = DATA / f"{job['id']}_lo"
        subprocess.run([tool("soffice"), "--headless", "--convert-to", target,
                        "--outdir", str(sd), str(src)], check=True, capture_output=True, timeout=300)
        shutil.move(next(sd.iterdir()), out); shutil.rmtree(sd)
    elif ext in IMG and (target in IMG or target == "pdf"):
        from PIL import Image
        im = Image.open(src); w = o["width"]
        if w and im.width > w:
            im = im.resize((w, int(im.height * w / im.width)), Image.LANCZOS)
        fmt = {"jpg": "JPEG", "jpeg": "JPEG", "tiff": "TIFF", "pdf": "PDF"}.get(target, target.upper())
        if fmt in ("JPEG", "PDF") and im.mode in ("RGBA", "P", "LA"):
            im = im.convert("RGB")
        im.save(out, fmt, quality=o["quality"])  # EXIF is dropped: private by default
    else:  # audio / video through ffmpeg
        h = o["height"]; vf = ["-vf", f"scale=-2:{h}"] if h else []
        if target in AUDIO_T:
            a = ["-vn"] + (["-b:a", f"{o['abr']}k"] if target in LOSSY else [])
        elif target == "gif":
            a = ["-vf", "fps=15,scale=480:-1:flags=lanczos"]
        elif target in ("mp4", "mkv", "mov"):
            a = ["-c:v", "libx264", "-crf", str(o["crf"]), "-preset", "medium", "-c:a", "aac", "-b:a", "192k", *vf]
            a += ["-movflags", "+faststart"] if target == "mp4" else []
        elif target == "webm":
            a = ["-c:v", "libvpx-vp9", "-crf", str(o["crf"] + 7), "-b:v", "0", "-row-mt", "1", "-c:a", "libopus", *vf]
        else:
            a = []
        ffrun(job, a, src, out)
    return out


@app.post("/api/convert")
async def api_convert(file: UploadFile = File(...), target: str = Form(...), quality: int = Form(90),
                      width: int = Form(0), abr: str = Form("320"), crf: int = Form(23), height: int = Form(0)):
    name = Path(file.filename or "file").name
    job = new_job(name, "convert")
    src = DATA / f"{job['id']}_in_{name}"
    with open(src, "wb") as f:
        shutil.copyfileobj(file.file, f)
    o = {"quality": max(1, min(100, quality)), "width": max(0, min(20000, width)),
         "abr": abr if abr in {"320", "256", "192", "128", "96"} else "320",
         "crf": max(14, min(35, crf)), "height": max(0, min(4320, height))}
    POOL.submit(run, job, convert, src, target.lower().strip("."), o)
    return job


# ---------- downloading ----------
class DL(BaseModel):
    url: str
    mode: str = "video"        # video | audio
    quality: str = "best"      # best | 2160 | 1440 | 1080 | 720 | 480
    fmt: str = "mp4"           # mp4 mkv webm | mp3 m4a flac opus wav
    playlist: bool = False
    subs: bool = False
    abr: str = "320"      # audio bitrate in kbps (ignored for flac/wav)


def download(job, p: DL):
    import yt_dlp
    dest = DATA / f"{job['id']}_dl"; dest.mkdir()

    def hook(d):
        if d["status"] == "downloading":
            tot = d.get("total_bytes") or d.get("total_bytes_estimate") or 0
            if tot:
                job["progress"] = min(95, int(d["downloaded_bytes"] / tot * 95))
            job.update(speed=round((d.get("speed") or 0) / 1048576, 1), eta=int(d.get("eta") or 0), phase="")
        elif d["status"] == "finished":
            job.update(speed=0, eta=0, phase="processing")

    o = {"outtmpl": str(dest / "%(title).150B.%(ext)s"), "progress_hooks": [hook],
         "noplaylist": not p.playlist, "quiet": True, "no_warnings": True,
         "concurrent_fragment_downloads": 4, "retries": 5}
    if p.mode == "audio":
        o["format"] = "bestaudio/best"
        o["postprocessors"] = [{"key": "FFmpegExtractAudio", "preferredcodec": p.fmt, "preferredquality": p.abr if p.abr.isdigit() else "320"},
                               {"key": "FFmpegMetadata"}]
    else:
        h = "" if p.quality == "best" else f"[height<={p.quality}]"
        o["format"] = f"bv*{h}+ba/b{h}"
        o["merge_output_format"] = p.fmt
        if p.subs:
            o.update(writesubtitles=True, subtitleslangs=["en.*", "he", "ja"], embedsubtitles=p.fmt != "webm")
    with yt_dlp.YoutubeDL(o) as y:
        info = y.extract_info(p.url, download=True)
        job["title"] = (info or {}).get("title", p.url)
    files = [f for f in dest.iterdir() if f.suffix not in {".part", ".vtt", ".srt", ".json"}]
    if not files:
        raise RuntimeError("Nothing was downloaded.")
    if len(files) == 1:
        return files[0]
    z = DATA / f"{job['id']}_playlist.zip"
    with zipfile.ZipFile(z, "w") as zf:
        for f in files:
            zf.write(f, f.name)
    return z


@app.post("/api/download")
def api_download(p: DL):
    job = new_job(p.url, "download")
    POOL.submit(run, job, download, p)
    return job


# ---------- shared ----------
@app.get("/api/jobs")
def jobs():
    return sorted(JOBS.values(), key=lambda j: -j["created"])


@app.get("/api/files/{jid}")
def get_file(jid: str):
    j = JOBS.get(jid)
    if not j or not j["file"]:
        raise HTTPException(404)
    return FileResponse(j["file"], filename=Path(j["file"]).name.split("_", 1)[-1])


@app.delete("/api/jobs/{jid}")
def delete(jid: str):
    j = JOBS.pop(jid, None)
    if j and j["file"]:
        Path(j["file"]).unlink(missing_ok=True)
    return {"ok": True}


@app.get("/api/health")
def health():
    return {t: bool(shutil.which(t)) for t in ("ffmpeg", "soffice")}


# ---------- tools ----------
def toolrun(job, name, srcs, start, end):
    try:
        s0 = srcs[0]; stem = s0.name.split("_in_", 1)[1].rsplit(".", 1)[0]
        if name == "merge":
            from pypdf import PdfWriter
            w = PdfWriter()
            for s in srcs:
                w.append(str(s))
            out = DATA / f"{job['id']}_{stem}_merged.pdf"; w.write(out); w.close()
            return out
        out = DATA / f"{job['id']}_{stem}_{name}{s0.suffix}"
        a = (["-ss", start] + (["-to", end] if end else [])) if name == "trim" else []
        b = (["-c:v", "libx264", "-crf", "26", "-preset", "medium", "-c:a", "aac", "-b:a", "128k",
              "-movflags", "+faststart"] if name == "compress" else [])
        ffrun(job, [*a, *b], s0, out)
        return out
    finally:
        for s in srcs:
            s.unlink(missing_ok=True)


@app.post("/api/tools/{name}")
async def tools(name: str, files: list[UploadFile] = File(...), start: str = Form("0:00"), end: str = Form("")):
    if name not in {"trim", "compress", "merge"}:
        raise HTTPException(404)
    job = new_job(f"{name}: {Path(files[0].filename or 'file').name}", "tool")
    srcs = []
    for f in files:
        p = DATA / f"{job['id']}_in_{Path(f.filename or 'file').name}"
        with open(p, "wb") as o:
            shutil.copyfileobj(f.file, o)
        srcs.append(p)
    POOL.submit(run, job, toolrun, name, srcs, start.strip() or "0:00", end.strip())
    return job


@app.get("/api/info")
def info(url: str):
    import yt_dlp
    try:
        with yt_dlp.YoutubeDL({"quiet": True, "noplaylist": True, "skip_download": True}) as y:
            i = y.extract_info(url, download=False)
    except Exception:
        raise HTTPException(422, "No preview")
    return {"title": i.get("title"), "thumb": i.get("thumbnail"), "by": i.get("uploader"),
            "dur": round(i.get("duration") or 0)}


@app.post("/api/reveal/{jid}")
def reveal(jid: str, request: Request):
    if request.client.host not in LOCAL or jid not in JOBS or not JOBS[jid]["file"]:
        raise HTTPException(403)
    f = JOBS[jid]["file"]
    if sys.platform.startswith("linux"):
        subprocess.Popen(["xdg-open", str(Path(f).parent)])
    elif sys.platform == "darwin":
        subprocess.Popen(["open", "-R", f])
    else:
        subprocess.Popen(["explorer", "/select,", f])
    return {"ok": True}


# ---------- settings ----------
class Prefs(BaseModel):
    out: Optional[str] = None
    notify: Optional[bool] = None
    quality: Optional[str] = None
    vfmt: Optional[str] = None
    afmt: Optional[str] = None
    abr: Optional[str] = None
    subs: Optional[bool] = None


def local_only(request: Request):
    if request.client.host not in LOCAL:
        raise HTTPException(403, "Change this on the computer running the app.")


@app.get("/api/settings")
def get_settings(request: Request):
    import yt_dlp.version as v
    return {**SETTINGS, "out": str(out_dir()), "free": shutil.disk_usage(out_dir()).free,
            "ytdlp": v.__version__, "local": request.client.host in LOCAL}


@app.post("/api/settings")
def set_settings(p: Prefs, request: Request):
    local_only(request)
    for k, v in p.model_dump(exclude_none=True).items():
        if k == "out":
            d = Path(v).expanduser()
            try:
                d.mkdir(parents=True, exist_ok=True)
            except OSError:
                raise HTTPException(400, "Can't use that folder.")
            if not os.access(d, os.W_OK):
                raise HTTPException(400, "That folder isn't writable.")
            v = str(d)
        SETTINGS[k] = v
    save_settings()
    return get_settings(request)


@app.get("/api/dirs")
def dirs(path: str, request: Request):
    local_only(request)
    p = Path(path or Path.home()).expanduser().resolve()
    if not p.is_dir():
        p = Path.home()
    try:
        kids = sorted((c for c in p.iterdir() if c.is_dir() and not c.name.startswith(".")),
                      key=lambda c: c.name.lower())
    except OSError:
        kids = []
    return {"path": str(p), "parent": str(p.parent) if p.parent != p else None,
            "dirs": [{"name": c.name, "path": str(c)} for c in kids]}


def open_folder(p: Path):
    if sys.platform.startswith("linux"):
        subprocess.Popen(["xdg-open", str(p)])
    elif sys.platform == "darwin":
        subprocess.Popen(["open", str(p)])
    else:
        subprocess.Popen(["explorer", str(p)])


@app.post("/api/open-out")
def open_out(request: Request):
    local_only(request); open_folder(out_dir()); return {"ok": True}


@app.post("/api/update-engine")
def update_engine(request: Request):
    local_only(request)
    r = subprocess.run([sys.executable, "-m", "pip", "install", "-U", "yt-dlp"],
                       capture_output=True, text=True, timeout=300)
    if r.returncode:
        raise HTTPException(500, (r.stderr.strip().splitlines() or ["Update failed"])[-1])
    return {"ok": True}


@app.post("/api/clear")
def clear():
    for k, j in list(JOBS.items()):
        if j["status"] in ("done", "error"):
            JOBS.pop(k)
    return {"ok": True}


app.mount("/", StaticFiles(directory=ROOT / "static", html=True), name="static")

if __name__ == "__main__":
    import uvicorn
    # 127.0.0.1 = this computer only. Set GRABCONVERT_HOST=0.0.0.0 to use it from your phone on the same Wi-Fi.
    host = os.environ.get("GRABCONVERT_HOST", "127.0.0.1")
    if host != "127.0.0.1" and not TOKEN:
        import secrets; TOKEN = secrets.token_urlsafe(9)
        print(f"Open on your phone: http://<this-PC-IP>:{os.environ.get('GRABCONVERT_PORT', 8000)}/?k={TOKEN}")
    uvicorn.run(app, host=host, port=int(os.environ.get("GRABCONVERT_PORT", 8000)))
