@echo off
cd /d "%~dp0"
where node >nul 2>nul || (echo [ERRO] Instale o Node.js LTS em https://nodejs.org e rode novamente.& goto fim)
where ffmpeg >nul 2>nul || echo [AVISO] ffmpeg nao encontrado. Instale com: winget install Gyan.FFmpeg
echo Instalando o motor de video...
call npm install
if errorlevel 1 (echo [ERRO] Falha na instalacao.& goto fim)
echo Instalacao concluida.
:fim
pause
