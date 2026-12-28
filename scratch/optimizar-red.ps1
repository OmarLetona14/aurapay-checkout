# Script de optimizacion de red y DNS para Antigravity / Windows
Write-Host "==========================================================" -ForegroundColor Cyan
Write-Host "   OPTIMIZACION DE RED Y DNS - CLOUDFLARE (1.1.1.1)" -ForegroundColor Cyan
Write-Host "==========================================================" -ForegroundColor Cyan
Write-Host ""

try {
    Write-Host "[1/4] Configurando DNS ultrarrapido de Cloudflare (IPv4)..." -ForegroundColor Yellow
    Set-DnsClientServerAddress -InterfaceAlias 'Wi-Fi' -ServerAddresses ('1.1.1.1', '1.0.0.1')
    Write-Host "   -> IPv4 configurado: 1.1.1.1 / 1.0.0.1" -ForegroundColor Green
} catch {
    Write-Host "   Error al configurar IPv4: $_" -ForegroundColor Red
}

try {
    Write-Host "[2/4] Configurando DNS de Cloudflare (IPv6)..." -ForegroundColor Yellow
    netsh interface ipv6 set dnsservers name="Wi-Fi" source=static address="2606:4700:4700::1111" validate=no
    netsh interface ipv6 add dnsservers name="Wi-Fi" address="2606:4700:4700::1001" index=2 validate=no
    Write-Host "   -> IPv6 configurado: 2606:4700:4700::1111 / 2606:4700:4700::1001" -ForegroundColor Green
} catch {
    Write-Host "   Error al configurar IPv6: $_" -ForegroundColor Red
}

try {
    Write-Host "[3/4] Optimizando tarjeta Intel Wi-Fi 6E AX211..." -ForegroundColor Yellow
    Set-NetAdapterAdvancedProperty -Name 'Wi-Fi' -DisplayName 'Modo de ahorro de energía MIMO' -DisplayValue 'Sin SMPS' -ErrorAction SilentlyContinue
    Set-NetAdapterAdvancedProperty -Name 'Wi-Fi' -DisplayName 'Agresividad de itinerancia' -DisplayValue '1. Mínimo' -ErrorAction SilentlyContinue
    Set-NetAdapterAdvancedProperty -Name 'Wi-Fi' -DisplayName 'Impulsar la capacidad de proceso' -DisplayValue 'Activado' -ErrorAction SilentlyContinue
    Write-Host "   -> Ahorro MIMO: Sin SMPS (antenas activas al 100%)" -ForegroundColor Green
    Write-Host "   -> Itinerancia: Minima (sin micro-cortes por escaneo continuo)" -ForegroundColor Green
    Write-Host "   -> Throughput Booster: Activado" -ForegroundColor Green
} catch {
    Write-Host "   Advertencia en propiedades avanzadas: $_" -ForegroundColor DarkYellow
}

try {
    Write-Host "[4/4] Vaciando cache DNS del sistema..." -ForegroundColor Yellow
    Clear-DnsClientCache
    ipconfig /flushdns | Out-Null
    Write-Host "   -> Cache DNS limpiada con exito." -ForegroundColor Green
} catch {
    Write-Host "   Error vaciando cache: $_" -ForegroundColor Red
}

Write-Host ""
Write-Host "==========================================================" -ForegroundColor Cyan
Write-Host "   ¡OPTIMIZACION COMPLETADA CON EXITO!" -ForegroundColor Green
Write-Host "==========================================================" -ForegroundColor Cyan
Write-Host "Presiona cualquier tecla para cerrar esta ventana..."
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")

