@echo off
set JAVA_HOME=C:\Users\kevin\.jdks\temurin-21
set ANDROID_HOME=C:\Users\kevin\AppData\Local\Android\Sdk
set ANDROID_SDK_ROOT=C:\Users\kevin\AppData\Local\Android\Sdk
set PATH=%JAVA_HOME%\bin;C:\Program Files\nodejs;%PATH%
cd /d C:\Users\kevin\Desktop\Riderguard\android
call gradlew.bat assembleDebug > C:\Users\kevin\Desktop\Riderguard\gradle-build2.log 2>&1
echo GRADLE_EXIT=%ERRORLEVEL% >> C:\Users\kevin\Desktop\Riderguard\gradle-build2.log
