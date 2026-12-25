# Kleiner Webserver nur fuer diesen Computer. Beenden: Fenster schliessen.
param([int]$Port = 8123, [switch]$Oeffnen)
$wurzel = [IO.Path]::GetFullPath($PSScriptRoot).TrimEnd('\') + '\'
$arten = @{ '.html'='text/html; charset=utf-8'; '.json'='application/json'; '.js'='text/javascript; charset=utf-8'; '.css'='text/css; charset=utf-8'
  '.webp'='image/webp'; '.jpg'='image/jpeg'; '.png'='image/png'; '.ttf'='font/ttf'; '.txt'='text/plain; charset=utf-8'; '.md'='text/plain; charset=utf-8' }
$server = New-Object Net.HttpListener
$server.Prefixes.Add("http://localhost:$Port/")
$server.Start()
Write-Host "Die Moschee laeuft unter http://localhost:$Port/  (Fenster offen lassen)"
if ($Oeffnen) { Start-Process "http://localhost:$Port/" }
while ($server.IsListening) {
  $k = $server.GetContext()
  $antwort = $k.Response
  try {
    $pfad = [Uri]::UnescapeDataString($k.Request.Url.AbsolutePath).TrimStart('/').Replace('/', '\')
    if ($pfad -eq '') { $pfad = 'index.html' }
    $datei = [IO.Path]::GetFullPath([IO.Path]::Combine($wurzel, $pfad))
    if ($datei.StartsWith($wurzel) -and [IO.File]::Exists($datei)) {
      $bytes = [IO.File]::ReadAllBytes($datei)
      $art = $arten[[IO.Path]::GetExtension($datei).ToLower()]
      if (-not $art) { $art = 'application/octet-stream' }
      $antwort.ContentType = $art
      $antwort.Headers.Add('Cache-Control', 'no-store')
      $antwort.ContentLength64 = $bytes.Length
      $antwort.OutputStream.Write($bytes, 0, $bytes.Length)
    } else { $antwort.StatusCode = 404 }
  } catch { Write-Host $_.Exception.Message } finally { try { $antwort.Close() } catch { } }
}
