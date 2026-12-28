@echo off
title Optimizador de Red y DNS - Aurapay / Cloudflare
color 0b

:: Comprobar si se ejecuta como Administrador
net session >nul 2>&1
if %errorLevel% NEQ 0 (
    echo ========================================================
    echo   Solicitando permisos de Administrador para configurar la red...
    echo ========================================================
    powershell -Command "Start-Process cmd -ArgumentList '/c \"\"%~f0\"\"' -Verb RunAs"
    exit /b
)

echo ========================================================
echo   APLICANDO OPTIMIZACION DE RED Y DNS CLOUDFLARE
echo ========================================================
echo.

echo [1/4] Configurando DNS IPv4 Cloudflare (1.1.1.1 / 1.0.0.1)...
powershell -Command "Set-DnsClientServerAddress -InterfaceAlias 'Wi-Fi' -ServerAddresses ('1.1.1.1', '1.0.0.1')"

echo [2/4] Configurando DNS IPv6 Cloudflare (2606:4700:4700::1111 / 2606:4700:4700::1001)...
netsh interface ipv6 set dnsservers name="Wi-Fi" source=static address="2606:4700:4700::1111" validate=no
netsh interface ipv6 add dnsservers name="Wi-Fi" address="2606:4700:4700::1001" index=2 validate=no

echo [3/4] Optimizando tarjeta Intel Wi-Fi (Throughput Booster y sin ahorro MIMO)...
powershell -Command "Set-NetAdapterAdvancedProperty -Name 'Wi-Fi' -DisplayName 'Modo de ahorro de energía MIMO' -DisplayValue 'Sin SMPS' -ErrorAction SilentlyContinue; Set-NetAdapterAdvancedProperty -Name 'Wi-Fi' -DisplayName 'Agresividad de itinerancia' -DisplayValue '1. Mínimo' -ErrorAction SilentlyContinue; Set-NetAdapterAdvancedProperty -Name 'Wi-Fi' -DisplayName 'Impulsar la capacidad de proceso' -DisplayValue 'Activado' -ErrorAction SilentlyContinue"

echo [4/4] Vaciando cache DNS de Windows...
ipconfig /flushdns

echo.
echo ========================================================
echo   LISTO! Red y DNS optimizados con exito.
echo ========================================================
echo.
pause

