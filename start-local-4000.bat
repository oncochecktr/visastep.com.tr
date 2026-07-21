@echo off
setlocal

cd /d "%~dp0"

echo.
echo VisaStep local site baslatiliyor...
echo Adres: http://localhost:4000
echo.
echo Bu pencere acik kaldigi surece site calisir.
echo Kapatmak icin Ctrl+C yapabilir veya pencereyi kapatabilirsiniz.
echo.

"C:\Program Files\nodejs\npm.cmd" run dev

echo.
echo Site durdu. Cikmak icin bir tusa basin.
pause >nul

endlocal
