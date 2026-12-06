#!/usr/bin/env bash
# One-time setup for Linux Mint / Ubuntu: installs everything and puts a GrabConvert icon
# in your app menu and on your desktop. After this you never need the terminal.
set -e
D="$(cd "$(dirname "$0")" && pwd)"
echo "Installing system tools (asks for your password once)..."
sudo apt install -y ffmpeg libreoffice-writer libpango-1.0-0 python3-venv python3-pip
cd "$D"
python3 -m venv .venv
.venv/bin/pip install -q -r requirements.txt
.venv/bin/python make_icons.py
mkdir -p ~/.local/share/applications
cat > ~/.local/share/applications/grabconvert.desktop <<KEOF
[Desktop Entry]
Type=Application
Name=GrabConvert
GenericName=Media converter and downloader
Comment=Convert files and download video and audio
Exec=$D/.venv/bin/python $D/app.py
Path=$D
Icon=$D/static/icon.png
Terminal=false
StartupWMClass=app.py
Categories=AudioVideo;Utility;
KEOF
chmod +x ~/.local/share/applications/grabconvert.desktop
DESK="$(xdg-user-dir DESKTOP 2>/dev/null || echo "$HOME/Desktop")"
if [ -d "$DESK" ]; then
  cp ~/.local/share/applications/grabconvert.desktop "$DESK/"
  chmod +x "$DESK/grabconvert.desktop"
  gio set "$DESK/grabconvert.desktop" metadata::trusted true 2>/dev/null || true
fi
echo "Done. Open GrabConvert from your desktop or app menu."
