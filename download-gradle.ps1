# Direct download of Gradle distribution
$sdk = "C:\Users\kevin\AppData\Local\Android\Sdk"
$gz = "$sdk\gradle-8.11.1-all.zip"

# Remove existing incomplete file
if (Test-Path $gz) {
    Remove-Item $gz -Force
    Write-Output "Removed existing file: $gz"
}

Write-Output "Starting direct download of gradle-8.11.1-all.zip..."
try {
    $wc = New-Object System.Net.WebClient
    $wc.ProgressChanged += {
        param($sender, $e)
        Write-Output "$($e.ProgressPercentage)% - $([Math]::Round($e.BytesReceived/1MB,2))MB / $([Math]::Round($e.TotalBytesToReceive/1MB,2))MB"
    }
    $wc.DownloadFile("https://services.gradle.org/distributions/gradle-8.11.1-all.zip", $gz)
    $si = Get-Item $gz
    Write-Output "Download complete! Size: $($si.Length) bytes"
    exit 0
} catch {
    Write-Output "Error: $_"
    exit 1
}
