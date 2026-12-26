# compare.ps1 — Comparativas lado a lado de un blockout de NOVA contra las referencias originales.
# Uso (desde studio/):
#   powershell -NoProfile -ExecutionPolicy Bypass -File tools/blender/characters/nova/compare.ps1 -Version v2
#   powershell -NoProfile -ExecutionPolicy Bypass -File tools/blender/characters/nova/compare.ps1 -Version v1
# Lee las referencias SIN modificarlas. Escribe en docs/personajes/nova/hoja-modelo/<Version>/comparativas/.
param([ValidateSet("v1", "v2")][string]$Version = "v2")
$ErrorActionPreference = "Stop"
Add-Type -AssemblyName System.Drawing

$repo = (Resolve-Path "$PSScriptRoot\..\..\..\..\..").Path
$refDir = "$repo\docs\personajes\nova\referencias"
$sheetModel = "$repo\docs\personajes\nova\hoja-modelo"
$renderDir = "$repo\studio\renders\blender\nova\blockout-$Version"
$outDir = "$sheetModel\$Version\comparativas"
New-Item -ItemType Directory -Force $outDir | Out-Null

$sheet = [System.Drawing.Image]::FromFile("$refDir\nova-character-sheet-v1.png.png")
$concept = [System.Drawing.Image]::FromFile("$refDir\nova-concept-original.png.png")
$font = New-Object System.Drawing.Font "Segoe UI", 20, ([System.Drawing.FontStyle]::Bold)

function Add-Panel($g, $img, $src, $x, $h) {
  $w = [int]($src.Width * $h / $src.Height)
  $g.DrawImage($img, (New-Object System.Drawing.Rectangle $x, 50, $w, $h), $src, [System.Drawing.GraphicsUnit]::Pixel)
  return $w
}

# Pareja: (imagen A + recorte) | (imagen B + recorte), con etiquetas
function New-Pair($name, $imgA, $rectA, $labelA, $imgB, $rectB, $labelB) {
  $h = 900
  $wa = [int]($rectA.Width * $h / $rectA.Height)
  $wb = [int]($rectB.Width * $h / $rectB.Height)
  $bmp = New-Object System.Drawing.Bitmap ($wa + $wb + 30), ($h + 60)
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.Clear([System.Drawing.Color]::FromArgb(17, 18, 22))
  $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  [void](Add-Panel $g $imgA $rectA 10 $h)
  [void](Add-Panel $g $imgB $rectB ($wa + 20) $h)
  $g.DrawString($labelA, $font, [System.Drawing.Brushes]::White, 10, 8)
  $g.DrawString($labelB, $font, [System.Drawing.Brushes]::White, ($wa + 20), 8)
  $bmp.Save("$outDir\$name.png", [System.Drawing.Imaging.ImageFormat]::Png)
  $g.Dispose(); $bmp.Dispose()
}

function Get-Full($img) { New-Object System.Drawing.Rectangle 0, 0, $img.Width, $img.Height }

# Recortes de las cuatro vistas en la ficha (px de la imagen original 1536x1024)
$views = [ordered]@{
  "frontal"      = New-Object System.Drawing.Rectangle 490, 120, 195, 225
  "tres-cuartos" = New-Object System.Drawing.Rectangle 670, 110, 200, 240
  "lateral"      = New-Object System.Drawing.Rectangle 850, 120, 175, 225
  "posterior"    = New-Object System.Drawing.Rectangle 1010, 120, 190, 225
}
$tag = "BLOCKOUT " + $Version.ToUpper()

if ($Version -eq "v1") {
  foreach ($body in "concepto", "ficha") {
    foreach ($v in $views.Keys) {
      $r = [System.Drawing.Image]::FromFile("$renderDir\$body-$v.png")
      New-Pair "$body-$v" $sheet $views[$v] "REFERENCIA - ficha ($v)" $r (Get-Full $r) $tag
      $r.Dispose()
    }
    $r = [System.Drawing.Image]::FromFile("$renderDir\$body-heroe.png")
    New-Pair "$body-heroe" $concept (Get-Full $concept) "REFERENCIA - imagen conceptual" $r (Get-Full $r) $tag
    $r.Dispose()
  }
} else {
  $body = "hibrido"
  $v1Dir = "$sheetModel\v1\renders"
  foreach ($v in $views.Keys) {
    $r = [System.Drawing.Image]::FromFile("$renderDir\$body-$v.png")
    New-Pair "$v" $sheet $views[$v] "REFERENCIA - ficha ($v)" $r (Get-Full $r) $tag
    $old = [System.Drawing.Image]::FromFile("$v1Dir\concepto-$v.png")
    New-Pair "v1-vs-v2-$v" $old (Get-Full $old) "BLOCKOUT V1 (concepto)" $r (Get-Full $r) $tag
    $old.Dispose(); $r.Dispose()
  }
  $r = [System.Drawing.Image]::FromFile("$renderDir\$body-principal.png")
  New-Pair "principal" $concept (Get-Full $concept) "REFERENCIA - imagen conceptual" $r (Get-Full $r) "$tag - vista principal"
  $old = [System.Drawing.Image]::FromFile("$v1Dir\concepto-heroe.png")
  New-Pair "v1-vs-v2-principal" $old (Get-Full $old) "BLOCKOUT V1 (concepto)" $r (Get-Full $r) $tag
  $old.Dispose(); $r.Dispose()
}
$sheet.Dispose(); $concept.Dispose()
Get-ChildItem $outDir | ForEach-Object { $_.Name }
