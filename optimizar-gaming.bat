@echo off
title Optimizador Gaming & Rendimiento - Aurapay
color 0a

:: Comprobar permisos de Administrador
net session >nul 2>&1
if %errorLevel% NEQ 0 (
    echo ========================================================
    echo   Solicitando permisos de Administrador para optimizar...
    echo ========================================================
    powershell -Command "Start-Process cmd -ArgumentList '/c \"\"%~f0\"\"' -Verb RunAs"
    exit /b
)

echo ========================================================
echo   OPTIMIZANDO WINDOWS PARA MAXIMO RENDIMIENTO GAMING
echo ========================================================
echo.

echo [1/4] Activando Programacion de GPU acelerada (HAGS para DLSS 3)...
reg add "HKLM\SYSTEM\CurrentControlSet\Control\GraphicsDrivers" /v "HwSchMode" /t REG_DWORD /d 2 /f >nul
echo   -> HAGS Activado (Permite usar Frame Generation en juegos con tu RTX 4060).

echo.
echo [2/4] Desactivando grabacion en segundo plano (Xbox GameDVR)...
reg add "HKCU\System\GameConfigStore" /v "GameDVR_Enabled" /t REG_DWORD /d 0 /f >nul
reg add "HKCU\Software\Microsoft\Windows\CurrentVersion\GameDVR" /v "AppCaptureEnabled" /t REG_DWORD /d 0 /f >nul
reg add "HKLM\SOFTWARE\Policies\Microsoft\Windows\GameDVR" /v "AllowGameDVR" /t REG_DWORD /d 0 /f >nul
echo   -> GameDVR Desactivado (Libera memoria de la RTX 4060 y procesador).

echo.
echo [3/4] Limpiando archivos temporales y cache del sistema (~5-10 GB)...
del /q /f /s "%TEMP%\*.*" >nul 2>&1
del /q /f /s "C:\Windows\Temp\*.*" >nul 2>&1
echo   -> Archivos temporales eliminados con exito.

echo.
echo [4/4] Optimizando respuesta de Windows y Modo Juego...
reg add "HKCU\Software\Microsoft\GameBar" /v "AutoGameModeEnabled" /t REG_DWORD /d 1 /f >nul
reg add "HKLM\SOFTWARE\Microsoft\Windows NT\CurrentVersion\Multimedia\SystemProfile" /v "SystemResponsiveness" /t REG_DWORD /d 0 /f >nul
reg add "HKLM\SOFTWARE\Microsoft\Windows NT\CurrentVersion\Multimedia\SystemProfile\Tasks\Games" /v "GPU Priority" /t REG_DWORD /d 8 /f >nul
reg add "HKLM\SOFTWARE\Microsoft\Windows NT\CurrentVersion\Multimedia\SystemProfile\Tasks\Games" /v "Priority" /t REG_DWORD /d 6 /f >nul
reg add "HKLM\SOFTWARE\Microsoft\Windows NT\CurrentVersion\Multimedia\SystemProfile\Tasks\Games" /v "Scheduling Category" /t REG_SZ /d "High" /f >nul
echo   -> Prioridad maxima asignada a procesos de juegos.

echo.
echo ========================================================
echo   OPTIMIZACION GAMING COMPLETADA CON EXITO!
echo   (Nota: Si activaste HAGS, se aplica al reiniciar Windows)
echo ========================================================
echo.
pause

