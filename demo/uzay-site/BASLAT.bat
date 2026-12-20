@echo off
rem KESIF uzay-site launcher: local server on 8823 + open browser.
rem Double-click this file; it starts python http.server if not running, then opens the site.
cd /d "%~dp0"
netstat -ano | findstr /r ":8823.*LISTENING" >nul 2>&1
if errorlevel 1 (
  start "KESIF Server" /min python "%~dp0serve.py" 8823
  timeout /t 2 /nobreak >nul
)
start "" http://127.0.0.1:8823/