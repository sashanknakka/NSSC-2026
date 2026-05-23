Add-Type -AssemblyName System.Drawing

function Process-Image {
    param(
        [string]$Path,
        [string]$NewPath,
        [int]$Width,
        [int]$Height
    )
    $img = [System.Drawing.Image]::FromFile($Path)
    $bmp = New-Object System.Drawing.Bitmap($Width, $Height)
    $graph = [System.Drawing.Graphics]::FromImage($bmp)
    
    $graph.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $graph.DrawImage($img, 0, 0, $Width, $Height)
    
    # Pure Pink (Matches Palette)
    $pinkR = 255
    $pinkG = 0
    $pinkB = 170
    
    for ($y = 0; $y -lt $bmp.Height; $y++) {
        for ($x = 0; $x -lt $bmp.Width; $x++) {
            $pixel = $bmp.GetPixel($x, $y)
            if ($pixel.A -gt 0) {
                $gray = [int]($pixel.R * 0.3 + $pixel.G * 0.59 + $pixel.B * 0.11)
                
                # If it's a lighter pixel (the body of the cursor), tint it Pink!
                if ($gray -gt 100) {
                    $newColor = [System.Drawing.Color]::FromArgb($pixel.A, $pinkR, $pinkG, $pinkB)
                    $bmp.SetPixel($x, $y, $newColor)
                } else {
                    # It's a dark pixel (border or shadow), leave it pure black to preserve contrast
                    $newColor = [System.Drawing.Color]::FromArgb($pixel.A, 0, 0, 0)
                    $bmp.SetPixel($x, $y, $newColor)
                }
            }
        }
    }
    
    $bmp.Save($NewPath, [System.Drawing.Imaging.ImageFormat]::Png)
    
    $graph.Dispose()
    $bmp.Dispose()
    $img.Dispose()
}

$dir = "c:\spatsprojects\NSSC\nssc-2026\public\Assets"
Process-Image -Path "$dir\cursor.png" -NewPath "$dir\cursor-small.png" -Width 32 -Height 32
Process-Image -Path "$dir\pointer.png" -NewPath "$dir\pointer-small.png" -Width 32 -Height 32
