# Đóng gói bản Web/PWA vào dist-web/ và xuất bản lên nhánh gh-pages (GitHub Pages)
$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $PSScriptRoot
Set-Location $root

node scripts/build-web-publish.mjs
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

$remoteUrl = (git remote get-url origin).Trim()
if (-not $remoteUrl) { Write-Error "Khong tim thay git remote origin" }

$authorName = (git -C $root config user.name)
if (-not $authorName) { $authorName = "Be Gau Deploy" }

$authorEmail = (git -C $root config user.email)
if (-not $authorEmail) { $authorEmail = "nguyenthanhvc@gmail.com" }

$distWeb = Join-Path $root "dist-web"
Push-Location $distWeb
try {
  if (Test-Path ".git") { Remove-Item -Recurse -Force ".git" }
  git init -b gh-pages | Out-Null
  git config core.autocrlf false
  git config user.name "$authorName"
  git config user.email "$authorEmail"
  git add -A
  git commit -m "Deploy Be Gau Loi Hay Web/PWA"
  if ($LASTEXITCODE -ne 0) { throw "git commit failed" }
  git remote add origin $remoteUrl
  git push --force origin gh-pages
  if ($LASTEXITCODE -ne 0) { throw "git push failed" }
} finally {
  if (Test-Path ".git") { Remove-Item -Recurse -Force ".git" }
  Pop-Location
}

Write-Host ""
Write-Host "Da xuat ban ban Web/PWA len nhanh gh-pages:"
Write-Host "https://monitor001.github.io/be-gau-loi-hay/"
