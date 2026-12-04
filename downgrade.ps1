# BITS Download Gradle distribution
$sdk = "C:\Users\kevin\AppData\Local\Android\Sdk"
$gz = "$sdk\gradle-8.11.1-all.zip"

# Remove incomplete file if exists
if (Test-Path $gz) {
    Remove-Item $gz -Force
}

Write-Output "Starting BITS download..."
Start-BitsTransfer -Source "https://services.gradle.org/distributions/gradle-8.11.1-all.zip" -Destination $gz

Write-Output "Wait for download to complete..."
for ($i = 0; $i -lt 30; $i++) {
    Start-Sleep -Seconds 10
    if (Test-Path $gz) {
        $si = Get-Item $gz
        if ($si.Length -gt 10000000) {  # > 10MB
            Write-Output "Download complete: $($si.Length) bytes"
            exit 0
        }
    }
}
Write-Output "Download timed out or failed"
exit 1
