@echo off
cd /d "%~dp0public"
python -m http.server 8080 --bind 127.0.0.1
