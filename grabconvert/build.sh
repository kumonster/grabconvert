#!/usr/bin/env bash
# Standalone executable (Windows: use ";" instead of ":" in --add-data and icon.ico). ffmpeg must be installed on the target.
.venv/bin/pip install pyinstaller
.venv/bin/pyinstaller --noconfirm --windowed --name GrabConvert --icon static/icon.ico --add-data "static:static" app.py
echo "Built: dist/GrabConvert"
