# Download Gradle distribution - simple version
$sdk = "C:\Users\kevin\AppData\Local\Android\Sdk"
$gz = "$sdk\gradle-8.11.1-all.zip"

if (Test-Path $gz) {
    Remove-Item $gz -Force
    Write-Output "Removed existing file."
}

Write-Output "Starting download of gradle-8.11.1-all.zip (this may take a while)..."
try {
    Invoke-WebRequest -Uri "https://services.gradle.org/distributions/gradle-8.11.1-all.zip" -OutFile $gz -TimeoutSec 0
    if (Test-Path $gz) {
        $si = Get-Item $gz
        Write-Output "Download complete! Size: $($si.Length) bytes"
        exit 0
    } else {
        Write-Output "File not created."
        exit 1
    }
} catch {
    Write-Output "Error: $_"
    exit 1
}
