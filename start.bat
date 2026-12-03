@echo off
REM Apple Rebuilt: installs dependencies on first run, starts the dev server and opens the browser.
setlocal
title Apple Rebuilt
cd /d "%~dp0"

set PORT=5211
set URL=http://127.0.0.1:%PORT%/

echo.
echo   APPLE REBUILT
echo   Server at %URL%
echo   Close this window to stop it.
echo.

where node >nul 2>nul
if not %errorlevel%==0 (
    echo   Node.js was not found. Install it from https://nodejs.org and run this file again.
    pause
    goto :eof
)

netstat -ano | findstr /c:"127.0.0.1:%PORT%" | findstr /c:"LISTENING" >nul
if %errorlevel%==0 (
    echo   Port %PORT% is already in use. Opening the site that is already running.
    start "" "%URL%"
    pause
    goto :eof
)

if not exist "node_modules" (
    echo   Installing dependencies for the first time. This takes about a minute...
    call npm install --no-audit --no-fund
    if not %errorlevel%==0 (
        echo   Installation failed. Check the message above.
        pause
        goto :eof
    )
)

start "" /b powershell -NoProfile -Command "Start-Sleep -Seconds 3; Start-Process '%URL%'"

npx vite --port %PORT% --host 127.0.0.1
