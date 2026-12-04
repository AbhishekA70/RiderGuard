$ErrorActionPreference = "Continue"

Write-Output "BUILD-START"

$env:ANDROID_HOME = "C:\Users\kevin\AppData\Local\Android\Sdk"
$env:ANDROID_SDK_ROOT = "C:\Users\kevin\AppData\Local\Android\Sdk"
$env:JAVA_HOME = "C:\Program Files\Android\Android Studio\jbr"
$env:Path = "C:\Program Files\Android\Android Studio\jbr\bin;" + $env:Path

Write-Output "ANDROID_HOME=$env:ANDROID_HOME"
Write-Output "JAVA_HOME=$env:JAVA_HOME"

$cmd = "& .\android\gradlew.bat assembleDebug --no-daemon -Dorg.gradle.daemon=false"
Write-Output "RUN: $cmd"

Invoke-Expression $cmd

Write-Output "BUILD-FINISHED"
