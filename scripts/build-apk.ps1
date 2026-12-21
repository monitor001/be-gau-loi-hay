# Build APK Bé Gấu Lời Hay (debug)
$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $PSScriptRoot
Set-Location $root

$jdk21 = Get-ChildItem "C:\Program Files\Microsoft" -Directory -ErrorAction SilentlyContinue |
  Where-Object { $_.Name -like "jdk-21*" } |
  Select-Object -First 1
if (-not $jdk21) {
  Write-Error "Can JDK 21 (Microsoft.OpenJDK.21)."
}
$env:JAVA_HOME = $jdk21.FullName
$env:ANDROID_HOME = "$env:LOCALAPPDATA\Android\Sdk"
$env:ANDROID_SDK_ROOT = $env:ANDROID_HOME
$env:Path = "$env:JAVA_HOME\bin;$env:Path"

Write-Host "JAVA_HOME=$env:JAVA_HOME"
node scripts/copy-www.mjs
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

if (-not (Test-Path (Join-Path $root "android"))) {
  npx cap add android
  if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
}

npx cap sync android
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

python scripts/apply-android-icons.py
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

Set-Location "$root\android"
.\gradlew.bat assembleDebug --no-daemon
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

$apk = Join-Path $root "android\app\build\outputs\apk\debug\app-debug.apk"
$outDir = Join-Path $root "dist-apk"
New-Item -ItemType Directory -Force -Path $outDir | Out-Null
$dest = Join-Path $outDir "BeGau-LoiHay-v1.0-debug.apk"
Copy-Item $apk $dest -Force
Write-Host ""
Write-Host "APK san sang:"
Write-Host $dest
