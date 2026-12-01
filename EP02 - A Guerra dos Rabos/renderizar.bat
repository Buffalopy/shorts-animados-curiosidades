@echo off
chcp 65001 >nul
setlocal
set "EP=%~dp0"
for %%I in ("%EP%..") do set "RAIZ=%%~fI"
set "SAIDA=%EP%saida"

set "AUDIO="
for %%F in ("%EP%audio\mix.wav" "%EP%audio\narracao.wav" "%EP%audio\narracao.mp3") do if not defined AUDIO if exist "%%~F" set "AUDIO=%%~F"
if not defined AUDIO for %%F in ("%EP%audio\*.mpeg" "%EP%audio\*.mp3" "%EP%audio\*.wav" "%EP%*.mpeg" "%EP%*.mp3" "%EP%*.wav") do if not defined AUDIO set "AUDIO=%%~fF"
if not defined AUDIO (echo [ERRO] Narracao nao encontrada na pasta do episodio.& goto fim)
echo Audio: "%AUDIO%"
if not exist "%RAIZ%\node_modules" (echo [ERRO] Rode primeiro o instalar.bat da pasta principal.& goto fim)
if not exist "%RAIZ%\node_modules\postprocessing" (echo [ERRO] O motor mudou. Rode novamente o instalar.bat da pasta principal.& goto fim)
if not exist "%EP%video\index.tsx" (echo [ERRO] As cenas deste episodio ainda nao foram criadas.& goto fim)
where ffmpeg >nul 2>nul || (echo [ERRO] ffmpeg nao encontrado no PATH.& goto fim)

if not exist "%SAIDA%" mkdir "%SAIDA%"
set "REMOTION_TMP=%RAIZ%\_tmp"
if not exist "%REMOTION_TMP%" mkdir "%REMOTION_TMP%"
set "TEMP=%REMOTION_TMP%"
set "TMP=%REMOTION_TMP%"

pushd "%RAIZ%"
echo Renderizando em 1440x2560...
call npx --no-install remotion render "%EP%video\index.tsx" Video "%SAIDA%\sem_audio.mp4" --gl=angle --codec=h264 --crf=16 --concurrency=2 --timeout=120000 --scale=1.3333333333333333
if errorlevel 1 (popd & echo [ERRO] Falha na renderizacao.& goto fim)
popd

echo Juntando o audio...
ffmpeg -y -v error -i "%SAIDA%\sem_audio.mp4" -i "%AUDIO%" -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 192k "%SAIDA%\final.mp4"
if errorlevel 1 (echo [ERRO] Falha ao juntar o audio.& goto fim)
echo Pronto: "%SAIDA%\final.mp4"

:fim
pause
