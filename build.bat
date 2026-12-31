@echo off
chcp 65001 >nul
title Energy - Regenerar sitio
cd /d "%~dp0"
where npm >nul 2>nul
if %errorlevel%==0 (
  if not exist node_modules call npm install
  call npm run build
) else (
  echo   No se encontro Node.js: se usa el JavaScript ya compilado.
)
where python >nul 2>nul && (python -X utf8 build.py) || (py -X utf8 build.py)
pause
