# finalize.ps1 — 8 ta demo uchun FFmpeg export + preview generatsiyasi
# Ishlatish: powershell -ExecutionPolicy Bypass -File finalize.ps1
# Talab: render allaqachon tugagan bo'lishi kerak (render-all.mjs)

$ErrorActionPreference = 'Continue'
$root   = 'D:\TEYNEX\MotionStudio\ArtifactVault'
$proj   = Join-Path $root 'Benchmarks\demo-project'
$outDir = Join-Path $root 'Demos\output'
$prvDir = Join-Path $root 'Demos\preview'
$ffmpeg = 'D:\TEYNEX\VideoStudio\node_modules\@ffmpeg-installer\win32-x64\ffmpeg.exe'
$errLog = Join-Path $root 'Demos\ffmpeg_err.log'

New-Item -ItemType Directory -Path $outDir, $prvDir -Force | Out-Null

$ids = @(
  'demo01-productreveal',
  'demo02-logoreveal',
  'demo03-kinetictype',
  'demo04-liquidtransition',
  'demo05-smartphoneshowcase',
  'demo06-saaspromo',
  'demo07-particlelogo',
  'demo08-premiumtechad',
  'demo09-apppromo'
)

# ffmpeg stderr → faylga (cmd /c orqali; aks holda PS NativeCommandError + deadlock xavfi)
function Invoke-FFmpeg {
  param([string[]]$ArgList, [string]$LogPath)
  $joined = $ArgList -join ' '
  cmd /c "$ffmpeg $joined 2>$LogPath"
  return $LASTEXITCODE
}

$manifest = @()
foreach ($id in $ids) {
  $src = Join-Path $proj "output\$id.mp4"
  if (-not (Test-Path $src)) { Write-Output "SKIP (yo'q): $id"; continue }

  # 1) FFmpeg export: qayta kodlash (yuv420p + faststart — YouTube/Telegram uchun tayyor)
  $final = Join-Path $outDir "$id.mp4"
  $code = Invoke-FFmpeg @('-y','-i',$src,'-c:v','libx264','-preset','slow','-crf','16','-pix_fmt','yuv420p','-movflags','+faststart','-an',$final) $errLog
  if ($code -ne 0) { Write-Output "FFMPEG XATO: $id (kod $code, qarang $errLog)"; continue }

  # 2) Preview: 1.5s dan bir frame PNG (1080x1920 to'liq sifatda)
  $preview = Join-Path $prvDir "$id.png"
  $code = Invoke-FFmpeg @('-y','-ss','1.5','-i',$src,'-frames:v','1','-update','1',$preview) $errLog
  if ($code -ne 0) { Write-Output "PREVIEW XATO: $id (kod $code)"; continue }

  # 3) Tekshiruv: o'lcham va fps (stderr → fayl, keyin o'qish)
  $null = Invoke-FFmpeg @('-hide_banner','-i',$final,'-f','null','-') $errLog
  $info = Get-Content $errLog -Raw
  $res  = if ($info -match '(\d{3,4})x(\d{3,4})') { "$($Matches[1])x$($Matches[2])" } else { '?' }
  $fps  = if ($info -match '(\d+(?:\.\d+)?) fps') { $Matches[1] } else { '?' }
  $sizeKB = [math]::Round((Get-Item $final).Length / 1KB, 0)
  $pvKB   = [math]::Round((Get-Item $preview).Length / 1KB, 0)
  Write-Output ("OK {0,-28} {1} @{2}fps  MP4 {3} KB  PNG {4} KB" -f $id, $res, $fps, $sizeKB, $pvKB)
  $manifest += [pscustomobject]@{ id=$id; res=$res; fps=$fps; mp4KB=$sizeKB; pngKB=$pvKB }
}

$manifest | ConvertTo-Json | Set-Content -Encoding UTF8 (Join-Path $root 'Demos\manifest.json')
Write-Output "=== TUGADI: $($manifest.Count)/8 ta ==="
