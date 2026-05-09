@echo off
chcp 65001 >nul
title El Pisco - servidor local
cd /d "%~dp0"

where npm >nul 2>nul
if errorlevel 1 (
    echo.
    echo [ERROR] No se encontró "npm". Instala Node.js LTS desde: https://nodejs.org
    echo Luego cierra y vuelve a abrir esta ventana.
    echo.
    pause
    exit /b 1
)

echo Instalando dependencias ^(solo la primera vez o si falló antes^)...
call npm install
if errorlevel 1 (
    echo.
    echo [ERROR] npm install falló. Copia el mensaje rojo de arriba.
    echo.
    pause
    exit /b 1
)

echo.
echo Abre el navegador en: http://127.0.0.1:5173
echo Para detener el servidor: Ctrl+C
echo.
call npm run dev
pause
