@echo off
cd /d "%~dp0"
if not exist mobile\package.json (
  call npx --yes create-expo-app@latest mobile --template blank --no-install
  if errorlevel 1 goto erro
)
copy /Y App.js mobile\App.js >nul
if not exist mobile\src mkdir mobile\src
copy /Y src\financeiro.js mobile\src\financeiro.js >nul
cd mobile
call npm install
if errorlevel 1 goto erro
call npx expo install @react-native-async-storage/async-storage react-native-safe-area-context
if errorlevel 1 goto erro
call npx expo start
pause
exit /b
:erro
echo Houve um erro. Copie a mensagem acima.
pause
exit /b 1
