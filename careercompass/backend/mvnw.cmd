@echo off
setlocal enabledelayedexpansion

set "DIR=%~dp0"
set "MAVEN_DIR=%DIR%\.mvn\apache-maven-3.9.6"
set "MAVEN_ZIP=%DIR%\.mvn\apache-maven-3.9.6-bin.zip"
set "MVN_EXE=%MAVEN_DIR%\bin\mvn.cmd"

if exist "%MVN_EXE%" goto execute

if not exist "%DIR%\.mvn" mkdir "%DIR%\.mvn"

echo Maven not found on system PATH.
echo Downloading standalone Apache Maven 3.9.6 for portable execution...
powershell -Command "[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12; (New-Object Net.WebClient).DownloadFile('https://archive.apache.org/dist/maven/maven-3/3.9.6/binaries/apache-maven-3.9.6-bin.zip', '%MAVEN_ZIP%')"

echo Extracting Apache Maven...
powershell -Command "Expand-Archive -Path '%MAVEN_ZIP%' -DestinationPath '%DIR%\.mvn' -Force"

:execute
if exist "%MVN_EXE%" (
    call "%MVN_EXE%" %*
) else (
    echo Error: Could not locate Maven executable.
    exit /b 1
)
