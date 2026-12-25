# Fasst alle Dateien des Spiels in paket.json zusammen und traegt die neue Nummer in index.html ein.
# Nach jeder Aenderung am Spiel einmal laufen lassen (Doppelklick auf packen.cmd), dann hochladen.
$ErrorActionPreference = 'Stop'
$ort = $PSScriptRoot
$utf8 = New-Object Text.UTF8Encoding $false
function Read-Text($name) { [IO.File]::ReadAllText((Join-Path $ort $name), $utf8).Replace("`r`n", "`n") }
function Get-Kern($name) { [Convert]::ToBase64String([IO.File]::ReadAllBytes((Join-Path $ort $name))) }

$stile = 'stil.css', 'stil3d.css'
$skripte = 'stationen.js', 'inhalte.js', 'karte.js', 'raetsel.js', 'vollbild.js', 'app.js'
$anfang = 'spiel3d.js'

# 1. Module: aus jeder Datei wird eine Funktion, aus import und export werden normale Zuweisungen
$module = [ordered]@{}; $ausgaben = @{}; $wuensche = @()
function Add-Modul($name) {
  if ($module.Contains($name)) { return }
  $module[$name] = ''
  $text = Read-Text $name
  $ordner = if ($name.Contains('/')) { $name.Substring(0, $name.LastIndexOf('/') + 1) } else { '' }
  $script:raus = New-Object Collections.Specialized.OrderedDictionary ([StringComparer]::Ordinal); $script:holt = @()
  $ziel = { param($p) $ordner + $p.Substring(2) }
  $paare = { param($liste) foreach ($teil in $liste.Split(',')) { $t = $teil.Trim(); if ($t) { $w = @($t -split '\s+as\s+'); , @($w[0], $w[-1]) } } }
  $text = [regex]::Replace($text, '(?m)^import \* as ([\w$]+) from "(\./[^"]+)";', {
    param($m) $q = & $ziel $m.Groups[2].Value; $script:holt += $q; "const $($m.Groups[1].Value) = `$`$hole(`"$q`");" })
  $text = [regex]::Replace($text, '(?m)^import ?\{([^}]*)\} ?from ?"(\./[^"]+)";', {
    param($m) $q = & $ziel $m.Groups[2].Value; $script:holt += $q
    $n = foreach ($p in @(& $paare $m.Groups[1].Value)) { $script:wuensche += , @($name, $q, $p[0]); "$($p[0]):$($p[1])" }
    "const {$($n -join ',')} = `$`$hole(`"$q`");" })
  $text = [regex]::Replace($text, '(?m)(^|(?<=[;}]))export ?\{([^}]*)\}(?: ?from ?"(\./[^"]+)")?;?', {
    param($m)
    $q = if ($m.Groups[3].Success) { & $ziel $m.Groups[3].Value } else { '' }
    if ($q) { $script:holt += $q }
    foreach ($p in @(& $paare $m.Groups[2].Value)) {
      if ($q) { $script:wuensche += , @($name, $q, $p[0]) }
      $script:raus[$p[1]] = if ($q) { "`$`$hole(`"$q`").$($p[0])" } else { $p[0] }
    }
    '' })
  $text = [regex]::Replace($text, '(?m)^export ((?:async )?function\*? |const |let |class )([\w$]+)', {
    param($m) $script:raus[$m.Groups[2].Value] = $m.Groups[2].Value; $m.Groups[1].Value + $m.Groups[2].Value })
  if ($text -match '(?m)^(import|export)\b') { throw "In $name steht ein import oder export, das packen.ps1 nicht kennt." }
  $liste = foreach ($k in $script:raus.Keys) { "$($k):()=>$($script:raus[$k])" }
  $ausgaben[$name] = @($script:raus.Keys)
  $module[$name] = "`"$name`"(`$`$hole,`$`$aus){`"use strict`";`$`$aus({$($liste -join ',')});`n$text`n}"
  foreach ($q in ($script:holt | Select-Object -Unique)) { Add-Modul $q }
}
Add-Modul $anfang
foreach ($w in $wuensche) { if ($ausgaben[$w[1]] -cnotcontains $w[2]) { throw "$($w[0]) braucht $($w[2]) aus $($w[1]), dort gibt es das nicht." } }
$code = @'
PAKET.modul = (() => {
  const fertig = {}, alle = {
@@
  };
  function hole(name) {
    if (fertig[name]) return fertig[name];
    const m = fertig[name] = {};
    let namen = {};
    try { alle[name](hole, n => { namen = n; for (const k in n) Object.defineProperty(m, k, { get: n[k], enumerable: true, configurable: true }); }); }
    catch (e) { delete fertig[name]; throw e; }
    for (const k in namen) Object.defineProperty(m, k, { value: namen[k](), enumerable: true });
    return m;
  }
  return hole;
})();
'@.Replace("`r`n", "`n").Replace('@@', ($module.Values -join ",`n"))

# 2. Gestaltung mit den Schriften darin
$stil = ($stile | ForEach-Object { Read-Text $_ }) -join "`n"
$stil = [regex]::Replace($stil, 'url\("(assets/[^"]+\.ttf)"\)', { param($m) 'url("data:font/ttf;base64,' + (Get-Kern $m.Groups[1].Value) + '")' })

# 3. Bilder, wie sie in stationen.js stehen
$medien = [ordered]@{}
foreach ($m in [regex]::Matches((Read-Text 'stationen.js'), '"(assets/[^"]+\.(webp|jpg|png))"')) {
  $art = if ($m.Groups[2].Value -eq 'jpg') { 'image/jpeg' } else { 'image/' + $m.Groups[2].Value }
  $medien[$m.Groups[1].Value] = @($art, (Get-Kern $m.Groups[1].Value))
}

# 4. Alles zusammen in eine Datei, dazu eine Nummer, die sich mit jedem Inhalt aendert
Add-Type -AssemblyName System.Web.Extensions
$js = New-Object Web.Script.Serialization.JavaScriptSerializer
$js.MaxJsonLength = [int]::MaxValue
$texte = [ordered]@{}; foreach ($n in $skripte) { $texte[$n] = Read-Text $n }
$teile = foreach ($t in @(@('stil', $stil), @('module', $code), @('skripte', $texte), @('medien', $medien))) { '"' + $t[0] + '":' + $js.Serialize($t[1]) }
$inhalt = $teile -join ",`n"
$seite = Read-Text 'index.html'
$muster = 'const NUMMER = "[^"]*", LAENGE = \d+;'
if ([regex]::Matches($seite, $muster).Count -ne 1) { throw 'In index.html fehlt die Zeile mit NUMMER und LAENGE.' }
$summe = [Security.Cryptography.SHA1]::Create().ComputeHash($utf8.GetBytes($inhalt + [regex]::Replace($seite, $muster, '')))
$nummer = (($summe | ForEach-Object { $_.ToString('x2') }) -join '').Substring(0, 10)
$bytes = $utf8.GetBytes("{`"nummer`":`"$nummer`",`n$inhalt}")
[IO.File]::WriteAllBytes((Join-Path $ort 'paket.json'), $bytes)
[IO.File]::WriteAllText((Join-Path $ort 'index.html'), [regex]::Replace($seite, $muster, "const NUMMER = `"$nummer`", LAENGE = $($bytes.Length);"), $utf8)
Write-Host "Fertig: paket.json, Nummer $nummer, $([math]::Round($bytes.Length / 1MB, 1)) MB, $($module.Count) Module, $($medien.Count) Bilder."
Write-Host 'Jetzt die geaenderten Dateien und dazu immer paket.json und index.html hochladen.'
