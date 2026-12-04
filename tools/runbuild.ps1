param(
  [string]$OutLog
)
$np = 'C:\Program Files\nodejs\node.exe'
$work = 'C:\Users\kevin\Desktop\Riderguard'
$env:PATH = 'C:\Program Files\nodejs;' + $env:PATH
Set-Location $work
&$np tools\runguard.js > $OutLog 2>&1
$exit = $LASTEXITCODE
Write-Output "BUILD_EXIT_CODE=$exit" | Out-File -FilePath $OutLog -Append
exit $exit
