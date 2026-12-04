@echo off
set DISTDIR=C:\Users\kevin\.gradle\wrapper\dists\gradle-8.11.1-all\2qik7nd48slq1ooc2496ixf4i
set ZIPOUT=%DISTDIR%\gradle-8.11.1-all.zip.dl
set LOG=C:\Users\kevin\Desktop\Riderguard\dl-gradle.log
del /q "%DISTDIR%\*.part" 2>nul
del /q "%DISTDIR%\*.lck" 2>nul
del /q "%ZIPOUT%" 2>nul
echo START_DOWNLOAD > %LOG%
curl.exe -L --retry 8 --retry-delay 5 --retry-all-errors -C - -o "%ZIPOUT%" --silent --show-error --write-out "HTTPCODE=%%{http_code} DOWNLOADED=%%{size_download}\n" https://services.gradle.org/distributions/gradle-8.11.1-all.zip >> %LOG% 2>&1
echo CURL_EXIT=%%ERRORLEVEL%% >> %LOG%
