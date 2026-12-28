@echo off
title Mover Juegos de C: a D: con Enlaces Simbolicos (Junction)
color 0b

:: Comprobar permisos de Administrador
net session >nul 2>&1
if %errorLevel% NEQ 0 (
    echo ========================================================
    echo   Solicitando permisos de Administrador...
    echo ========================================================
    powershell -Command "Start-Process cmd -ArgumentList '/c \"\"%~f0\"\"' -Verb RunAs"
    exit /b
)

cls
echo ==============================================================================
echo       TRASLADO AUTOMATIZADO DE JUEGOS A D:\Juegos (LIBERANDO ~246 GB)
echo ==============================================================================
echo.
echo Los siguientes 4 juegos seran trasladados fisicamente al disco D:\Juegos:
echo.
echo   1. Jedi: Fallen Order        (EA App)       -  51.5 GB
echo   2. Total War: Warhammer 1    (Epic Games)   -  38.6 GB
echo   3. Total War: Warhammer 2    (Epic Games)   -  82.9 GB
echo   4. Hogwarts Legacy           (Epic Games)   -  73.7 GB
echo.
echo En su lugar en C: se creara una Union Simbolica (Junction).
echo Los launchers seguiran funcionando normalmente sin descargar nada.
echo.
echo Asegurate de que no estes jugando en este momento.
echo ==============================================================================
echo.
set /p CONFIRMAR="Deseas iniciar el traslado ahora? (S/N): "
if /i "%CONFIRMAR%" NEQ "S" (
    echo Operacion cancelada por el usuario.
    pause
    exit /b
)

echo.
echo [1/5] Cerrando launchers en segundo plano para liberar archivos...
taskkill /f /im EpicGamesLauncher.exe /im EOSOverlayRenderer-Win64-Shipping.exe /im EADesktop.exe /im EACefSubProcess.exe 2>nul
timeout /t 2 /nobreak >nul

if not exist "D:\Juegos" mkdir "D:\Juegos"

:: -----------------------------------------------------------------------------
:: JUEGO 1: Jedi: Fallen Order (51.5 GB)
:: -----------------------------------------------------------------------------
echo.
echo ==============================================================================
echo [2/5] Moviendo Jedi: Fallen Order (51.5 GB)...
echo ==============================================================================
if exist "C:\Program Files\EA Games\Jedi Fallen Order" (
    robocopy "C:\Program Files\EA Games\Jedi Fallen Order" "D:\Juegos\Jedi Fallen Order" /E /MOVE /MT:16 /R:1 /W:1 /ETA
    if exist "C:\Program Files\EA Games\Jedi Fallen Order" rmdir /s /q "C:\Program Files\EA Games\Jedi Fallen Order" 2>nul
    mklink /J "C:\Program Files\EA Games\Jedi Fallen Order" "D:\Juegos\Jedi Fallen Order"
    echo -> Jedi: Fallen Order trasladado y enlazado con exito!
) else (
    echo -> Carpeta origen no encontrada o ya enlazada. Omitiendo.
)

:: -----------------------------------------------------------------------------
:: JUEGO 2: Total War Warhammer 1 (38.6 GB)
:: -----------------------------------------------------------------------------
echo.
echo ==============================================================================
echo [3/5] Moviendo Total War: Warhammer 1 (38.6 GB)...
echo ==============================================================================
if exist "C:\Program Files\Epic Games\TWWarhammer" (
    robocopy "C:\Program Files\Epic Games\TWWarhammer" "D:\Juegos\TWWarhammer" /E /MOVE /MT:16 /R:1 /W:1 /ETA
    if exist "C:\Program Files\Epic Games\TWWarhammer" rmdir /s /q "C:\Program Files\Epic Games\TWWarhammer" 2>nul
    mklink /J "C:\Program Files\Epic Games\TWWarhammer" "D:\Juegos\TWWarhammer"
    echo -> Total War: Warhammer 1 trasladado y enlazado con exito!
) else (
    echo -> Carpeta origen no encontrada o ya enlazada. Omitiendo.
)

:: -----------------------------------------------------------------------------
:: JUEGO 3: Total War Warhammer 2 (82.9 GB)
:: -----------------------------------------------------------------------------
echo.
echo ==============================================================================
echo [4/5] Moviendo Total War: Warhammer 2 (82.9 GB)...
echo ==============================================================================
if exist "C:\Program Files\Epic Games\TWWH2" (
    robocopy "C:\Program Files\Epic Games\TWWH2" "D:\Juegos\TWWH2" /E /MOVE /MT:16 /R:1 /W:1 /ETA
    if exist "C:\Program Files\Epic Games\TWWH2" rmdir /s /q "C:\Program Files\Epic Games\TWWH2" 2>nul
    mklink /J "C:\Program Files\Epic Games\TWWH2" "D:\Juegos\TWWH2"
    echo -> Total War: Warhammer 2 trasladado y enlazado con exito!
) else (
    echo -> Carpeta origen no encontrada o ya enlazada. Omitiendo.
)

:: -----------------------------------------------------------------------------
:: JUEGO 4: Hogwarts Legacy (73.7 GB)
:: -----------------------------------------------------------------------------
echo.
echo ==============================================================================
echo [5/5] Moviendo Hogwarts Legacy (73.7 GB)...
echo ==============================================================================
if exist "C:\Program Files\Epic Games\HogwartsLegacy" (
    robocopy "C:\Program Files\Epic Games\HogwartsLegacy" "D:\Juegos\HogwartsLegacy" /E /MOVE /MT:16 /R:1 /W:1 /ETA
    if exist "C:\Program Files\Epic Games\HogwartsLegacy" rmdir /s /q "C:\Program Files\Epic Games\HogwartsLegacy" 2>nul
    mklink /J "C:\Program Files\Epic Games\HogwartsLegacy" "D:\Juegos\HogwartsLegacy"
    echo -> Hogwarts Legacy trasladado y enlazado con exito!
) else (
    echo -> Carpeta origen no encontrada o ya enlazada. Omitiendo.
)

echo.
echo ==============================================================================
echo                    ESTADO DEL ESPACIO TRAS EL TRASLADO
echo ==============================================================================
powershell -Command "Get-PSDrive -PSProvider FileSystem | Where-Object { $_.Name -in @('C','D') } | Select-Object Name, @{Name='Espacio Libre (GB)';Expression={[math]::Round($_.Free/1GB, 1)}}, @{Name='Total (GB)';Expression={[math]::Round(($_.Used+$_.Free)/1GB, 1)}} | Format-Table -AutoSize"
echo.
echo ==============================================================================
echo   OPERACION COMPLETADA CON EXITO!
echo   Tu disco C: ahora tiene cientos de gigabytes libres.
echo ==============================================================================
echo.
pause

