Add-Type -AssemblyName System.Drawing
$iconDirectory = [System.IO.Path]::GetFullPath((Join-Path $PSScriptRoot '../app/public'))
$canvas = [System.Drawing.Bitmap]::new(512, 512)
$graphics = [System.Drawing.Graphics]::FromImage($canvas)
$graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
$graphics.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit
$graphics.Clear([System.Drawing.ColorTranslator]::FromHtml('#9d3a2b'))
$font = [System.Drawing.Font]::new('Segoe UI', 158, [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
$brush = [System.Drawing.SolidBrush]::new([System.Drawing.ColorTranslator]::FromHtml('#fbf8f1'))
$format = [System.Drawing.StringFormat]::new()
$format.Alignment = [System.Drawing.StringAlignment]::Center
$format.LineAlignment = [System.Drawing.StringAlignment]::Center
# Keep all lettering inside the central maskable-icon safe area.
$graphics.DrawString('CJB', $font, $brush, [System.Drawing.RectangleF]::new(0, 0, 512, 512), $format)
foreach ($item in @(@('icon-512.png',512), @('icon-192.png',192), @('apple-touch-icon.png',180), @('favicon-32.png',32), @('cjb-icon-512-v2.png',512), @('cjb-icon-192-v2.png',192), @('apple-touch-icon-cjb-v2.png',180), @('favicon-cjb-v2.png',32))) {
  $bitmap = [System.Drawing.Bitmap]::new([int]$item[1], [int]$item[1])
  $target = [System.Drawing.Graphics]::FromImage($bitmap)
  $target.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $target.DrawImage($canvas, 0, 0, [int]$item[1], [int]$item[1])
  $bitmap.Save((Join-Path $iconDirectory $item[0]), [System.Drawing.Imaging.ImageFormat]::Png)
  $target.Dispose()
  $bitmap.Dispose()
}
$format.Dispose()
$brush.Dispose()
$font.Dispose()
$graphics.Dispose()
$canvas.Dispose()
