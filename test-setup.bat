@echo off
setlocal enabledelayedexpansion

echo ========================================
echo E-Commerce Project - System Check
echo ========================================
echo.
echo Performing full system check...
echo.

:: Initialize counters
set "checks_passed=0"
set "checks_failed=0"
set "checks_warning=0"

:: Check 1: Java
echo 1. Checking Java installation...
java -version >nul 2>&1
if !errorlevel! equ 0 (
    echo [OK] Java is installed
    set /a checks_passed+=1
) else (
    echo [MISSING] Java not found! Please install Java 17+
    set /a checks_failed+=1
)
echo.

:: Check 2: Node.js
echo 2. Checking Node.js installation...
node --version >nul 2>&1
if !errorlevel! equ 0 (
    echo [OK] Node.js is installed
    set /a checks_passed+=1
) else (
    echo [MISSING] Node.js not found! Please install Node.js 16+
    set /a checks_failed+=1
)
echo.

:: Check 3: Maven
echo 3. Checking Maven installation...
mvn --version >nul 2>&1
if !errorlevel! equ 0 (
    echo [OK] Maven is installed
    set /a checks_passed+=1
) else (
    echo [MISSING] Maven not found! Please install Maven 3.6+
    set /a checks_failed+=1
)
echo.

:: Check 4: MySQL
echo 4. Checking MySQL availability...
mysql --version >nul 2>&1
if !errorlevel! equ 0 (
    echo [OK] MySQL is available
    set /a checks_passed+=1
) else (
    echo [WARNING] MySQL command not found in PATH
    set /a checks_warning+=1
)
echo.

:: Check 5: Port 8080
echo 5. Checking port availability...
netstat -an | findstr :8080 >nul 2>&1
if !errorlevel! equ 0 (
    echo [IN USE] Port 8080 is already in use
    set /a checks_warning+=1
) else (
    echo [FREE] Port 8080
    set /a checks_passed+=1
)

:: Check 6: Port 3000
netstat -an | findstr :3000 >nul 2>&1
if !errorlevel! equ 0 (
    echo [IN USE] Port 3000 is already in use
    set /a checks_warning+=1
) else (
    echo [FREE] Port 3000
    set /a checks_passed+=1
)
echo.

:: Summary
echo ========================================
echo System Check Summary
echo ========================================
echo Checks Passed: !checks_passed!
echo Checks Failed: !checks_failed!
echo Warnings: !checks_warning!
echo.

if !checks_failed! equ 0 (
    echo [READY] System is ready for E-Commerce setup!
    echo You can now run: setup-and-run.bat
) else (
    echo [NOT READY] Please install missing prerequisites before continuing.
)
echo.

echo ========================================
echo.
pause