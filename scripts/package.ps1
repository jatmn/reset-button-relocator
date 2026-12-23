param(
  [string]$OutputDirectory = (Join-Path $PSScriptRoot '..\dist')
)

$ErrorActionPreference = 'Stop'
& bun (Join-Path $PSScriptRoot 'package.ts') $OutputDirectory
if ($LASTEXITCODE -ne 0) {
  throw "Bun packaging failed with exit code $LASTEXITCODE"
}
