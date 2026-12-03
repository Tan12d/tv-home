# Build, sign, install and open TV Home. TV must be on with Developer Mode on.
$ErrorActionPreference = 'Stop'
$tizen = 'C:\tizen-studio\tools\ide\bin\tizen.bat'
$sdb = 'C:\tizen-studio\tools\sdb.exe'
$tv = '192.168.1.4'
function Assert-Ok($step) { if ($LASTEXITCODE -ne 0) { throw "$step failed" } }

Set-Location "$PSScriptRoot\app"
# The TV cannot list folders, so write the wallpaper list for it.
$walls = Get-ChildItem wallpapers -File | Where-Object Extension -match '^\.(jpe?g|png|webp|svg)$' |
  ForEach-Object { "'wallpapers/" + ($_.Name -replace "'", "\'") + "'" }
if (-not $walls) { throw 'Add at least one image to app\wallpapers' }
"window.WALLPAPER_FILES = [$($walls -join ', ')];" | Set-Content wallpapers\list.js -Encoding utf8
# Same for the songs the turntable plays (the folder may be empty).
$songs = Get-ChildItem music -File | Where-Object Extension -match '^\.(mp3|m4a|aac|ogg|wav|flac)$' |
  ForEach-Object { "'music/" + ($_.Name -replace "'", "\'") + "'" }
"window.MUSIC_FILES = [$($songs -join ', ')];" | Set-Content music\list.js -Encoding utf8
if (Test-Path .buildResult) { Remove-Item .buildResult -Recurse -Force }
& $tizen build-web -- . -out .buildResult; Assert-Ok 'Build'
& $tizen package -t wgt -s tvhome -- .buildResult; Assert-Ok 'Signing'
Set-Location .buildResult
Move-Item 'TV Home.wgt' TvHome.wgt
& $sdb connect $tv
& $tizen install -n TvHome.wgt -s "${tv}:26101"; Assert-Ok 'Install'
& $tizen run -p TvHomeApp1.TvHome -s "${tv}:26101"; Assert-Ok 'Open'
