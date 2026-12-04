@echo off
set JDKDIR=C:\Users\kevin\.jdks
set ZIP=%JDKDIR%\temurin21.zip
set LOG=C:\Users\kevin\Desktop\Riderguard\extract-jdk21.log
echo STEP1_LIST > %LOG%
tar -tf "%ZIP%" > nul 2>>%LOG%
if errorlevel 1 ( echo ZIP_INVALID >> %LOG% & exit /b 1 ) else ( echo ZIP_VALID >> %LOG% )
echo STEP2_EXTRACT >> %LOG%
tar -xf "%ZIP%" -C "%JDKDIR%" 2>>%LOG%
if errorlevel 1 ( echo EXTRACT_FAIL >> %LOG% & exit /b 1 ) else ( echo EXTRACT_OK >> %LOG% )
echo STEP3_RENAME >> %LOG%
for /d %%D in ("%JDKDIR%\jdk-*") do (
  if exist "%%D\bin\java.exe" (
    if exist "%JDKDIR%\temurin-21" rmdir /s /q "%JDKDIR%\temurin-21"
    move "%%D" "%JDKDIR%\temurin-21" > nul
    echo RENAMED_FROM=%%D >> %LOG%
  )
)
if exist "%JDKDIR%\temurin-21\bin\java.exe" ( echo JAVA_OK >> %LOG% ) else ( echo JAVA_MISSING >> %LOG% & exit /b 1 )
"%JDKDIR%\temurin-21\bin\java.exe" -version >> %LOG% 2>&1
echo ALL_DONE >> %LOG%
