@echo off
chcp 65001 >nul 2>&1
echo.
echo ============================================
echo   KSA Local Server - Port 8080
echo ============================================
echo.
echo [OK] Server starting...
echo [OK] Open browser: http://localhost:8080/login.html
echo [OK] Close this window to stop server.
echo.
python -m http.server 8080
pause
