@echo off
set JDKDIR=C:\Users\kevin\.jdks
set ZIP=%JDKDIR%\temurin17.zip
set LOG=C:\Users\kevin\Desktop\Riderguard\dl-jdk17.log
if not exist "%JDKDIR%" mkdir "%JDKDIR%"
echo START_DOWNLOAD > %LOG%
curl.exe -L --retry 8 --retry-delay 5 --retry-all-errors -C - -o "%ZIP%" --silent --show-error --write-out "HTTPCODE=%%{http_code} DOWNLOADED=%%{size_download}\n" "https://api.adoptium.net/v3/binary/latest/17/ga/windows/x64/jdk/hotspot/normal/eclipse" >> %LOG% 2>&1
echo CURL_DONE >> %LOG%
