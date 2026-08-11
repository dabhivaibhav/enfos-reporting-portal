@echo off
REM Starts the full stack without Docker. Requires JDK 17+ and Node 20+.
REM Maven is not required: the project ships the Maven wrapper.
setlocal

where java >nul 2>&1
if errorlevel 1 (
    echo ERROR: Java not found. Install JDK 17 or newer.
    exit /b 1
)

where node >nul 2>&1
if errorlevel 1 (
    echo ERROR: Node not found. Install Node 20 or newer.
    exit /b 1
)

echo Starting backend on http://localhost:8080 ...
start "Enfos Reporting API" cmd /k "cd /d "%~dp0backend" && mvnw.cmd spring-boot:run"

echo Installing frontend dependencies...
cd /d "%~dp0frontend"
call npm install --silent
if errorlevel 1 (
    echo ERROR: npm install failed.
    exit /b 1
)

echo.
echo Starting frontend on http://localhost:3000 ...
echo Close the "Enfos Reporting API" window to stop the backend.
echo.
call npm run dev
