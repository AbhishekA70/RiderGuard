# ===== RiderGuard Android APK Build ============================
Write-Output "=== Build script started ==="

# Paths
$SdkDir = "C:\Users\kevin\AppData\Local\Android\Sdk"
$JbrDir = "C:\Program Files\Android\Android Studio\jbr"
$ProjectDir = "C:\Users\kevin\Desktop\Riderguard"
$AndroidDir = "$ProjectDir\android"

# Set environment variables (Process scope for this script)
$env:ANDROID_HOME = $SdkDir
$env:ANDROID_SDK_ROOT = $SdkDir
$env:JAVA_HOME = $JbrDir
$env:Path = "$JbrDir\bin;" + $env:Path

Write-Output "ANDROID_HOME=$env:ANDROID_HOME"
Write-Output "ANDROID_SDK_ROOT=$env:ANDROID_SDK_ROOT"
Write-Output "JAVA_HOME=$env:JAVA_HOME"

# Verify paths
if (-not (Test-Path $SdkDir)) { Write-Output "FATAL: SDK not found at $SdkDir"; exit 1 }
if (-not (Test-Path $JbrDir)) { Write-Output "FATAL: JBR not found at $JbrDir"; exit 1 }

# Verify SDK contents
if (-not (Test-Path "$SdkDir\platforms\android-37.0")) { Write-Output "WARNING: android-37.0 not found"; }
if (-not (Test-Path "$SdkDir\build-tools\36.0.0")) { Write-Output "WARNING: build-tools 36.0.0 not found"; }

# Verify gradlew
if (-not (Test-Path "$AndroidDir\gradlew.bat")) { Write-Output "FATAL: gradlew.bat not found"; exit 1 }

# Run Gradle build
Write-Output "=== Running gradlew assembleDebug ==="
& "$AndroidDir\gradlew.bat" assembleDebug --no-daemon -Dorg.gradle.daemon=false
$gradleExitCode = $LASTEXITCODE

Write-Output "=== Gradle exit code: $gradleExitCode ==="

# Check for APK output
$APKDir = "$AndroidDir\app\build\outputs\apk\debug"
if (Test-Path $APKDir) {
    Write-Output "=== APK OUTPUT DIR EXISTS ==="
    Get-ChildItem $APKDir -Recurse -Filter "*.apk" | Select-Object FullName, Length | ForEach-Object {
        Write-Output ("  " + $_.FullName + " (" + [math]::Round($_.Length/1024) + " KB)")
    }
} else {
    Write-Output "=== APK OUTPUT DIR NOT FOUND: $APKDir ==="
}

Write-Output "=== Build script finished (exit $gradleExitCode) ==="
exit $gradleExitCode
