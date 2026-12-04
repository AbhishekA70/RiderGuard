# Find any gradle distributions on the system
Write-Output "=== Searching for Gradle ==="
(Get-ChildItem C:\ -Recurse -Directory -ErrorAction SilentlyContinue) | 
    Where-Object { $_.FullName -match '(?i)gradle' } | 
    Select-Object -First 10 | 
    ForEach-Object { Write-Output $_.FullName }
Write-Output "=== Search complete ==="
