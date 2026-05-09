@echo off
chcp 65001 >nul
title Subir El Pisco a GitHub
cd /d "%~dp0"

where git >nul 2>nul
if errorlevel 1 (
    echo Instala Git: https://git-scm.com/download/win
    pause
    exit /b 1
)

echo.
echo === El Pisco - push a github.com/brayanAgudelo18/Pisco ===
echo ATENCION: La primera vez Git te pedira usuario/contraseña o token.
echo Si el remoto ya tiene commits, este script hace push FORZADO y reemplaza main.
echo.
pause

git init
git add -A
git status
git commit -m "El Pisco: sitio React/Vite, GitHub Pages" 2>nul
if errorlevel 1 (
    echo Sin cambios nuevos o ya hay commit. Continuando...
)

git branch -M main
git remote remove origin 2>nul
git remote add origin https://github.com/brayanAgudelo18/Pisco.git

echo.
echo Subiendo a origin main (force)...
git push -u origin main --force

if errorlevel 1 (
    echo.
    echo ERROR en push. Prueba en PowerShell:
    echo   cd "%CD%"
    echo   git push -u origin main --force
    echo.
    pause
    exit /b 1
)

echo.
echo Listo. Repo: https://github.com/brayanAgudelo18/Pisco
echo Activa Pages: Settings - Pages - Source: GitHub Actions
echo.
pause
