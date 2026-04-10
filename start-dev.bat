@echo off
echo === Mastishk Setu Dev Server Launcher ===
echo.

:: pushd in CMD auto-maps UNC paths to a temp drive letter (no credentials needed)
pushd \\wsl.localhost\Ubuntu-24.04\home\user1\SIH-PROJECT\Mental-health\Frontend

if errorlevel 1 (
  echo ERROR: Could not access the project folder. Is WSL running?
  pause
  exit /b 1
)

echo Working directory: %CD%
echo Starting Vite... Open http://localhost:3000 when ready.
echo.

npm run dev

popd
pause
