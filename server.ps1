# BHUMI-NET Universal Multi-Interface Server
# Binds to 0.0.0.0 (All Interfaces: Localhost + LAN IP 10.22.158.4)
# Zero Admin permissions needed, pure .NET TcpListener

param(
    [int]$Port = 8000
)

$Root = $PSScriptRoot
if (-not $Root) { $Root = Get-Location }

$LocalIP = (Get-NetIPAddress -AddressFamily IPv4 -InterfaceAlias "Wi-Fi*", "Ethernet*" -ErrorAction SilentlyContinue | Select-Object -ExpandProperty IPAddress -First 1)
if (-not $LocalIP) { $LocalIP = "127.0.0.1" }

$Endpoint = New-Object System.Net.IPEndPoint ([System.Net.IPAddress]::Any, $Port)
$TcpListener = New-Object System.Net.Sockets.TcpListener $Endpoint

try {
    $TcpListener.Start()
} catch {
    Write-Host "Port $Port is already in use or cannot be opened. Retrying on port 8080..." -ForegroundColor Red
    $Port = 8080
    $Endpoint = New-Object System.Net.IPEndPoint ([System.Net.IPAddress]::Any, $Port)
    $TcpListener = New-Object System.Net.Sockets.TcpListener $Endpoint
    $TcpListener.Start()
}

Write-Host "================================================================" -ForegroundColor Cyan
Write-Host " BHUMI-NET Multi-Device Server Active!" -ForegroundColor Green
Write-Host " Local Laptop:   http://localhost:$Port/" -ForegroundColor Yellow
Write-Host " Phone / Wi-Fi:  http://${LocalIP}:$Port/" -ForegroundColor Yellow
Write-Host " Custom Domain:  http://bhumi-land.com:$Port/ (if mapped in hosts/DNS)" -ForegroundColor Yellow
Write-Host " Direct UI:      http://localhost:$Port/index.html" -ForegroundColor Yellow
Write-Host "================================================================" -ForegroundColor Cyan

$MimeTypes = @{
    ".html" = "text/html; charset=utf-8"
    ".htm"  = "text/html; charset=utf-8"
    ".js"   = "application/javascript; charset=utf-8"
    ".css"  = "text/css; charset=utf-8"
    ".json" = "application/json; charset=utf-8"
    ".png"  = "image/png"
    ".jpg"  = "image/jpeg"
    ".svg"  = "image/svg+xml"
    ".txt"  = "text/plain; charset=utf-8"
    ".md"   = "text/markdown; charset=utf-8"
}

while ($true) {
    try {
        $Client = $TcpListener.AcceptTcpClient()
        $Stream = $Client.GetStream()
        $Reader = New-Object System.IO.StreamReader($Stream, [System.Text.Encoding]::UTF8)
        $Writer = New-Object System.IO.BinaryWriter($Stream)

        $RequestLine = $Reader.ReadLine()
        if (-not $RequestLine) {
            $Client.Close()
            continue
        }

        $Parts = $RequestLine.Split(' ')
        $Method = $Parts[0]
        $Url = if ($Parts.Length -gt 1) { $Parts[1] } else { "/" }
        $RawPath = $Url.Split('?')[0]

        # Read remaining headers
        while ($line = $Reader.ReadLine()) {
            if ([string]::IsNullOrWhiteSpace($line)) { break }
        }

        # CORS Headers
        $CorsHeaders = "Access-Control-Allow-Origin: *`r`nAccess-Control-Allow-Methods: GET, POST, OPTIONS`r`nAccess-Control-Allow-Headers: Content-Type, Authorization`r`n"

        if ($Method -eq "OPTIONS") {
            $RespStr = "HTTP/1.1 200 OK`r`n${CorsHeaders}Content-Length: 0`r`nConnection: close`r`n`r`n"
            $RespBytes = [System.Text.Encoding]::UTF8.GetBytes($RespStr)
            $Writer.Write($RespBytes)
            $Stream.Flush()
            $Client.Close()
            continue
        }

        # API Handlers
        if ($RawPath -eq "/api/health") {
            $Body = '{"status":"healthy","service":"BHUMI-NET Universal Gateway","version":"2.6.0-SIH"}'
            $BodyBytes = [System.Text.Encoding]::UTF8.GetBytes($Body)
            $HeaderStr = "HTTP/1.1 200 OK`r`nContent-Type: application/json; charset=utf-8`r`n${CorsHeaders}Content-Length: $($BodyBytes.Length)`r`nConnection: close`r`n`r`n"
            $Writer.Write([System.Text.Encoding]::UTF8.GetBytes($HeaderStr))
            $Writer.Write($BodyBytes)
            $Stream.Flush()
            $Client.Close()
            continue
        }

        # Static File Serving
        $FilePath = $RawPath.TrimStart('/')
        if ([string]::IsNullOrWhiteSpace($FilePath)) { $FilePath = "index.html" }
        $FullPath = Join-Path $Root $FilePath

        if (Test-Path $FullPath -PathType Leaf) {
            $Ext = [System.IO.Path]::GetExtension($FullPath).ToLower()
            $ContentType = $MimeTypes[$Ext]
            if (-not $ContentType) { $ContentType = "application/octet-stream" }

            $FileBytes = [System.IO.File]::ReadAllBytes($FullPath)
            $HeaderStr = "HTTP/1.1 200 OK`r`nContent-Type: $ContentType`r`n${CorsHeaders}Content-Length: $($FileBytes.Length)`r`nConnection: close`r`n`r`n"
            $Writer.Write([System.Text.Encoding]::UTF8.GetBytes($HeaderStr))
            $Writer.Write($FileBytes)
        } else {
            $NotFound = "404 Not Found: $FilePath"
            $NotFoundBytes = [System.Text.Encoding]::UTF8.GetBytes($NotFound)
            $HeaderStr = "HTTP/1.1 404 Not Found`r`nContent-Type: text/plain`r`n${CorsHeaders}Content-Length: $($NotFoundBytes.Length)`r`nConnection: close`r`n`r`n"
            $Writer.Write([System.Text.Encoding]::UTF8.GetBytes($HeaderStr))
            $Writer.Write($NotFoundBytes)
        }

        $Stream.Flush()
        $Client.Close()
    } catch {
        # Gracefully continue on connection drops
    }
}
