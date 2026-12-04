@echo off
set DISTDIR=C:\Users\kevin\.gradle\wrapper\dists\gradle-8.11.1-all\2qik7nd48slq1ooc2496ixf4i
set LOG=C:\Users\kevin\Desktop\Riderguard\extract-gradle.log
echo STEP1_RENAME > %LOG%
move /y "%DISTDIR%\gradle-8.11.1-all.zip.dl" "%DISTDIR%\gradle-8.11.1-all.zip" >> %LOG% 2>&1
echo STEP2_LIST >> %LOG%
tar -tf "%DISTDIR%\gradle-8.11.1-all.zip" > nul 2>>%LOG%
if errorlevel 1 ( echo ZIP_INVALID >> %LOG% & exit /b 1 ) else ( echo ZIP_VALID >> %LOG% )
echo STEP3_EXTRACT >> %LOG%
tar -xf "%DISTDIR%\gradle-8.11.1-all.zip" -C "%DISTDIR%" 2>>%LOG%
if errorlevel 1 ( echo EXTRACT_FAIL >> %LOG% & exit /b 1 ) else ( echo EXTRACT_OK >> %LOG% )
if exist "%DISTDIR%\gradle-8.11.1\bin\gradle.bat" ( echo GRADLE_BAT_OK >> %LOG% ) else ( echo GRADLE_BAT_MISSING >> %LOG% & exit /b 1 )
echo STEP4_MARKER >> %LOG%
type nul > "%DISTDIR%\gradle-8.11.1-all.zip.ok"
echo ALL_DONE >> %LOG%
