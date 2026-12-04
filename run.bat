@echo off
setlocal

REM ---------- edit these ----------
set "BACKEND_DIR=%~dp0backend"
set "FRONTEND_DIR=%~dp0frontend"
set "CONDA_ACTIVATE=%USERPROFILE%\miniconda3\Scripts\activate.bat"
set "CONDA_ENV=aiagents"
set "BACKEND_PORT=8765"
REM --------------------------------

REM Install frontend dependencies on the first run
if not exist "%FRONTEND_DIR%\node_modules" (
  echo Installing frontend dependencies...
  pushd "%FRONTEND_DIR%"
  call npm install
  popd
)

REM 1. Start the backend in its own window.
REM    cd into the backend folder so "./model.pkl" resolves correctly.
echo Starting backend...
start "Backend (FastAPI)" cmd /k "cd /d "%BACKEND_DIR%" && call "%CONDA_ACTIVATE%" %CONDA_ENV% && uvicorn app:app --reload --port %BACKEND_PORT%"

REM 2. Wait until the backend answers (this only succeeds after the model has loaded)
echo Waiting for backend...
set /a tries=0
:wait
set /a tries+=1
if %tries% gtr 60 (
  echo Backend did not start within 60 seconds. Check the backend window for errors.
  pause
  exit /b 1
)
curl -s -f -o nul http://localhost:%BACKEND_PORT%/api/health
if errorlevel 1 (
  timeout /t 1 /nobreak >nul
  goto wait
)
echo Backend is up.

REM 3. Start the frontend; --open launches the browser
echo Starting frontend...
start "Frontend (Vite)" cmd /k "cd /d "%FRONTEND_DIR%" && npm run dev -- --open"

echo.
echo Both servers are running in their own windows.
echo Close those two windows (or press Ctrl+C in them) to stop everything.
endlocal