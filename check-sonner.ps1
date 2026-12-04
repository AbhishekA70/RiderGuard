# Verify globals.css content and test sonner
$cssFile = "C:\Users\kevin\Desktop\Riderguard\src\app\globals.css"
Write-Output "=== GLOBALS.CSS ==="
Get-Content $cssFile -Raw | Write-Output

Write-Output "=== TESTING SONNER ==="
& 'C:\Program Files\nodejs\node.exe' -e "try { require('sonner'); console.log('sonner works'); } catch(e) { console.log('sonner error: ' + e.message); }"