# GrabConvert
Convert files and download video and audio from links. A desktop app with its own window, tray icon and notifications.

## Install (Linux Mint / Ubuntu), once
    bash install_linux.sh
This installs everything and adds a GrabConvert icon to your desktop and app menu. Double-click it to open the app.

## Other systems
Install ffmpeg and LibreOffice, then:
    python -m venv .venv && .venv/bin/pip install -r requirements.txt
    .venv/bin/python make_icons.py && .venv/bin/python app.py
`./build.sh` makes a standalone executable.

## What's inside
- Convert: documents, Markdown/text to PDF, images, audio, video. Quality and size options are explained next to each control.
- Download: video or audio from links, best quality by default, with audio bitrate (kbps) choice.
- Tools: trim, shrink video, merge PDFs.
- Settings: theme (dark, light, system), accent color, text size, spacing, animations, activity bar, start page, save folder, notifications, download defaults, language (English, עברית, 日本語).
- Phone: tray icon > Connect phone > scan the QR code on the same Wi-Fi.
