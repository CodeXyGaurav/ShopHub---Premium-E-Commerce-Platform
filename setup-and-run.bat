@echo off
setlocal enabledelayedexpansion

echo ========================================
echo    🛒 ShopHub E-Commerce Setup
echo ========================================
echo.

:: Check if directories exist
if not exist "ecommerce-backend" (
    echo ❌ Error: ecommerce-backend directory not found!
    echo Please make sure you're running this from the project root directory.
    pause
    exit /b 1
)

if not exist "ecommerce-frontend" (
    echo ❌ Error: ecommerce-frontend directory not found!
    echo Please make sure you're running this from the project root directory.
    pause
    exit /b 1
)

echo [1/6] Starting MySQL service...
net start mysql >nul 2>&1
if !errorLevel! equ 0 (
    echo ✅ MySQL service started
) else (
    echo ⚠️  MySQL service already running or failed to start
)

echo.
echo [2/6] Setting up MySQL database...
echo Trying different MySQL configurations...

:: Try different common MySQL configurations
echo Attempting connection with root (no password)...
mysql -u root -e "CREATE DATABASE IF NOT EXISTS ecommerce_db; USE ecommerce_db; SELECT 'Database ready!' as status;" 2>nul
if !errorLevel! equ 0 (
    echo ✅ Database created successfully with root (no password)
    goto database_success
)

echo Attempting connection with root/root...
mysql -u root -proot -e "CREATE DATABASE IF NOT EXISTS ecommerce_db; USE ecommerce_db; SELECT 'Database ready!' as status;" 2>nul
if !errorLevel! equ 0 (
    echo ✅ Database created successfully with root/root
    goto database_success
)

echo Attempting connection with root/password...
mysql -u root -ppassword -e "CREATE DATABASE IF NOT EXISTS ecommerce_db; USE ecommerce_db; SELECT 'Database ready!' as status;" 2>nul
if !errorLevel! equ 0 (
    echo ✅ Database created successfully with root/password
    goto database_success
)

echo ❌ Could not connect to MySQL with common credentials.
echo Please ensure MySQL is installed and running, then try again.
echo.
echo Common solutions:
echo 1. Install MySQL from https://dev.mysql.com/downloads/mysql/
echo 2. Start MySQL service: net start mysql
echo 3. Reset MySQL root password if needed
echo.
pause
exit /b 1

:database_success

echo.
echo [3/6] Building Backend...
cd ecommerce-backend
echo Installing dependencies and building...
call mvn clean install -q
if !errorLevel! neq 0 (
    echo ❌ Backend build failed! Checking for Maven Wrapper...
    if exist "mvnw.cmd" (
        call mvnw.cmd clean install -q
        if !errorLevel! neq 0 (
            echo ❌ Build failed with Maven Wrapper too!
            cd ..
            pause
            exit /b 1
        )
    ) else (
        echo ❌ Maven not found! Please install Maven or use Maven Wrapper.
        cd ..
        pause
        exit /b 1
    )
)
echo ✅ Backend built successfully

echo.
echo [4/6] Starting Backend Server...
start "ShopHub Backend" cmd /k "echo 🚀 Starting Spring Boot Backend... && echo. && mvn spring-boot:run"
cd ..

echo.
echo [5/6] Setting up Frontend...
cd ecommerce-frontend
echo Installing Node.js dependencies...
call npm install --silent 2>nul
if !errorLevel! neq 0 (
    echo ❌ npm install failed! Please check Node.js installation.
    cd ..
    pause
    exit /b 1
)
echo ✅ Frontend dependencies installed

echo.
echo [6/6] Starting Frontend Server...
echo ⏳ Waiting 25 seconds for backend to fully initialize...
timeout /t 25 /nobreak >nul

start "ShopHub Frontend" cmd /k "echo 🌐 Starting React Frontend... && echo. && npm start"
cd ..

echo.
echo ========================================
echo    🎉 ShopHub Setup Complete! 🎉
echo ========================================
echo.
echo 🌐 Frontend: http://localhost:3001
echo 🔧 Backend:  http://localhost:8080
echo 📚 API Docs: http://localhost:8080/swagger-ui.html
echo.
echo 🔑 Default Admin Credentials:
echo    📧 Email: admin@ecommerce.com
echo    🔐 Password: admin123
echo.
echo 👤 Test User Credentials:
echo    📧 Email: user@test.com
echo    🔐 Password: password123
echo.
echo ⏳ Waiting for frontend to start...
timeout /t 15 /nobreak >nul

echo 🚀 Opening ShopHub in your browser...
if exist "C:\Program Files\Google\Chrome\Application\chrome.exe" (
    start "" "C:\Program Files\Google\Chrome\Application\chrome.exe" "http://localhost:3001"
) else if exist "C:\Program Files (x86)\Google\Chrome\Application\chrome.exe" (
    start "" "C:\Program Files (x86)\Google\Chrome\Application\chrome.exe" "http://localhost:3001"
) else (
    start "" "http://localhost:3001"
)

echo.
echo ✅ ShopHub is now running!
echo.
echo 💡 Tips:
echo    • Both backend and frontend are running in separate windows
echo    • Close those windows to stop the servers
echo    • Check the console windows for any errors
echo    • Visit the API docs to test backend endpoints
echo.
echo 🛍️ Happy Shopping with ShopHub!
echo.
pause