@echo off
setlocal
cd /d "%~dp0"
where node >nul 2>&1
if errorlevel 1 goto missing
where npm >nul 2>&1
if errorlevel 1 goto missing
node -e "const [major,minor]=process.versions.node.split('.').map(Number); process.exit(major===24 && minor>=15 ? 0 : 1)"
if errorlevel 1 goto missing
if not exist "node_modules\.bin\vite.cmd" goto install
fc /b package-lock.json "node_modules\.clairetech-lock.json" >nul 2>&1
if errorlevel 1 goto install
goto start
:install
call npm ci
if errorlevel 1 goto failed
copy /y package-lock.json "node_modules\.clairetech-lock.json" >nul
if errorlevel 1 goto failed
:start
call npm run dev -- --open
if not errorlevel 1 exit /b 0
goto failed
:missing
echo Install Node.js 24.15 or later in the 24.x series with npm.
pause
exit /b 1
:failed
echo ClaireTech could not start. See the error above.
pause
exit /b 1
