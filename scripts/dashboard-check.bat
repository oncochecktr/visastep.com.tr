@echo off
setlocal
cd /d "%~dp0.."

echo.
echo === VisaStep Dashboard Check ===
echo.

echo [1/3] Production build...
call npm run build
if errorlevel 1 (
  echo BUILD FAILED
  exit /b 1
)

echo.
echo [2/3] Live sitemap URL check (404)...
call npm run check:sitemap
set SITEMAP_EXIT=%ERRORLEVEL%
if %SITEMAP_EXIT% neq 0 (
  echo SITEMAP CHECK: some URLs failed - see list above
) else (
  echo SITEMAP CHECK: OK
)

echo.
echo [3/3] Starting dev server...
echo Open: http://localhost:4000/dashboard
echo       http://localhost:4000/dashboard/seo
echo       http://localhost:4000/dashboard/perf
echo.
call npm run dev

endlocal
