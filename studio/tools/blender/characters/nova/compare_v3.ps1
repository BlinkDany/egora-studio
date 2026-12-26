# compare_v3.ps1 — Comparativas del blockout v3 de NOVA (y de cualquier versión renderizada con review_render.py).
# Uso (desde studio/):
#   powershell -NoProfile -ExecutionPolicy Bypass -File tools/blender/characters/nova/compare_v3.ps1
# Requiere renders de review_render.py en renders/blender/nova/revision/{v1,v2,v3} (mismo encuadre y escala:
# la cámara se ajusta a la altura total de cada modelo). Lee las referencias SIN modificarlas.
# Escribe en docs/personajes/nova/hoja-modelo/v3/comparativas/.
$ErrorActionPreference = "Stop"
Add-Type -AssemblyName System.Drawing

$repo = (Resolve-Path "$PSScriptRoot\..\..\..\..\..").Path
$refDir = "$repo\docs\personajes\nova\referencias"
$rev = "$repo\studio\renders\blender\nova\revision"
$outDir = "$repo\docs\personajes\nova\hoja-modelo\v3\comparativas"
New-Item -ItemType Directory -Force $outDir | Out-Null

$sheet = [System.Drawing.Image]::FromFile("$refDir\nova-character-sheet-v1.png.png")
$concept = [System.Drawing.Image]::FromFile("$refDir\nova-concept-original.png.png")
$font = New-Object System.Drawing.Font "Segoe UI", 20, ([System.Drawing.FontStyle]::Bold)

function Get-Full($img) { New-Object System.Drawing.Rectangle 0, 0, $img.Width, $img.Height }

# Fila de paneles con la misma altura: lista de @(imagen, recorte, etiqueta)
function New-Row($name, $panels) {
  $h = 900
  $widths = New-Object int[] $panels.Count
  $total = 10
  for ($i = 0; $i -lt $panels.Count; $i++) { $widths[$i] = [int]($panels[$i][1].Width * $h / $panels[$i][1].Height); $total += $widths[$i] + 10 }
  $bmp = New-Object System.Drawing.Bitmap $total, ($h + 60)
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.Clear([System.Drawing.Color]::FromArgb(17, 18, 22))
  $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $x = 10
  for ($i = 0; $i -lt $panels.Count; $i++) {
    $p = $panels[$i]
    $g.DrawImage($p[0], (New-Object System.Drawing.Rectangle $x, 50, $widths[$i], $h), $p[1], [System.Drawing.GraphicsUnit]::Pixel)
    $g.DrawString($p[2], $font, [System.Drawing.Brushes]::White, $x, 8)
    $x += $widths[$i] + 10
  }
  $bmp.Save("$outDir\$name.png", [System.Drawing.Imaging.ImageFormat]::Png)
  $g.Dispose(); $bmp.Dispose()
}

$views = [ordered]@{
  "frontal"      = New-Object System.Drawing.Rectangle 490, 120, 195, 225
  "tres-cuartos" = New-Object System.Drawing.Rectangle 670, 110, 200, 240
  "lateral"      = New-Object System.Drawing.Rectangle 850, 120, 175, 225
  "posterior"    = New-Object System.Drawing.Rectangle 1010, 120, 190, 225
}
$open = @()
function Open-Img($p) { $i = [System.Drawing.Image]::FromFile($p); $script:open += $i; return $i }

foreach ($v in $views.Keys) {
  $a = Open-Img "$rev\v1\$v.png"; $b = Open-Img "$rev\v2\$v.png"; $c = Open-Img "$rev\v3\$v.png"
  New-Row "$v" @(@($sheet, $views[$v], "REFERENCIA - ficha ($v)"), @($c, (Get-Full $c), "BLOCKOUT V3"))
  New-Row "v1-v2-v3-$v" @(@($a, (Get-Full $a), "V1"), @($b, (Get-Full $b), "V2"), @($c, (Get-Full $c), "V3"))
}
$a = Open-Img "$rev\v1\principal.png"; $b = Open-Img "$rev\v2\principal.png"; $c = Open-Img "$rev\v3\principal.png"
New-Row "concepto-vs-v3" @(@($concept, (Get-Full $concept), "REFERENCIA - imagen conceptual"), @($c, (Get-Full $c), "BLOCKOUT V3 - vista principal"))
New-Row "v1-v2-v3-principal" @(@($a, (Get-Full $a), "V1"), @($b, (Get-Full $b), "V2"), @($c, (Get-Full $c), "V3"))
$n = Open-Img "$rev\v3\neutra-principal.png"
New-Row "concepto-vs-v3-neutra" @(@($concept, (Get-Full $concept), "REFERENCIA - imagen conceptual"), @($n, (Get-Full $n), "V3 - geometria neutra"))
$p = Open-Img "$rev\v3\presentacion.png"
New-Row "concepto-vs-v3-presentacion" @(@($concept, (Get-Full $concept), "REFERENCIA - imagen conceptual"), @($p, (Get-Full $p), "V3 - presentacion (materiales provisionales)"))
# primeros planos: referencia (zona de la cubierta de la imagen conceptual) frente a v2 y v3
$capRef = New-Object System.Drawing.Rectangle 340, 60, 680, 567
$a = Open-Img "$rev\v2\primer-plano-cubierta.png"; $c = Open-Img "$rev\v3\primer-plano-cubierta.png"
New-Row "cubierta-v2-v3" @(@($concept, $capRef, "REFERENCIA"), @($a, (Get-Full $a), "V2"), @($c, (Get-Full $c), "V3"))
$a = Open-Img "$rev\v2\primer-plano-manos.png"; $c = Open-Img "$rev\v3\primer-plano-manos.png"
New-Row "manos-v2-v3" @(@($a, (Get-Full $a), "V2"), @($c, (Get-Full $c), "V3 (x1,2)"))
$open | ForEach-Object { $_.Dispose() }
$sheet.Dispose(); $concept.Dispose()
Get-ChildItem $outDir | ForEach-Object { $_.Name }
