@echo off
setlocal
cd /d "%~dp0"
title Cold Ovals V140 Multiplayer
py -3 -c "import sys; assert sys.version_info >= (3,10)" >nul 2>&1
if not errorlevel 1 (
    py -3 launcher.py
    goto done
)
python -c "import sys; assert sys.version_info >= (3,10)" >nul 2>&1
if not errorlevel 1 (
    python launcher.py
    goto done
)
echo Python 3.10 or newer is required. Install it from python.org and run this again.
start "" "https://www.python.org/downloads/windows/"
:done
pause
