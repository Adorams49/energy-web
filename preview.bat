@echo off
chcp 65001 >nul
title Energy - Vista previa
cd /d "%~dp0"
echo   Vista previa en http://localhost:8090
echo   Deja esta ventana abierta. Cierrala para detenerla.
start "" "http://localhost:8090"
where python >nul 2>nul && (python -m http.server 8090 --bind 127.0.0.1) || (py -m http.server 8090 --bind 127.0.0.1)
