# 🚀 ShopHub Setup Guide

Complete step-by-step guide to set up and run the ShopHub E-Commerce application.

## 📋 Prerequisites Check

Before starting, ensure you have all required software installed:

### Required Software
- ☕ **Java 17+** - [Download](https://adoptium.net/)
- 🟢 **Node.js 16+** - [Download](https://nodejs.org/)
- 🐬 **MySQL 8.0+** - [Download](https://dev.mysql.com/downloads/)
- 📦 **Maven 3.6+** - [Download](https://maven.apache.org/download.cgi)

### Quick Check
Run the system checker:
```bash
# Windows
test-setup.bat

# Mac/Linux
chmod +x test-setup.sh && ./test-setup.sh
```

## 🎯 Automated Setup (Recommended)

### Windows Users
```bash
# 1. Check system requirements
test-setup.bat

# 2. Run setup (if all requirements are met)
setup-and-run.bat
```

### Mac/Linux Users
```bash
# 1. Make scripts executable
chmod +x test-setup.sh setup-and-run.sh

# 2. Check system requirements
./test-setup.sh

# 3. Run setup (if all requirements are met)
./setup-and-run.sh
```

## 🔧 Manual Setup

If the automated setup doesn't work, follow these manual steps:

### Step 1: Database Setup

1. **Start MySQL Service**:
   ```bash
   # Windows
   net start mysql
   
   # Mac
   brew services start mysql
   
   # Linux
   sudo systemctl start mysql
   ```

2. **Create Database**:
   ```sql
   # Connect to MySQL
   mysql -u root -p
   
   # Create database
   CREATE DATABASE ecommerce_db;
   
   # Verify creation
   SHOW DATABASES;
   
   # Exit
   EXIT;
   ```

### Step 2: Backend Setup

1. **Navigate to backend directory**:
   ```bash
   cd ecommerce-backend
   ```

2. **Install dependencies**:
   ```bash
   # Using Maven
   mvn clean install
   
   # Or using Maven Wrapper (if Maven not installed)
   ./mvnw clean install     # Mac/Linux
   mvnw.cmd clean install   # Windows
   ```

3. **Configure database** (if needed):
   Edit `src/main/resources/application.properties`:
   ```properties
   spring.datasource.username=root
   spring.datasource.password=your_mysql_password
   ```

4. **Start backend**:
   ```bash
   # Using Maven
   mvn spring-boot:run
   
   # Or using Maven Wrapper
   ./mvnw spring-boot:run     # Mac/Linux
   mvnw.cmd spring-boot:run   # Windows
   ```

5. **Verify backend**:
   - Open http://localhost:8080
   - Should see Spring Boot default page or API response

### Step 3: Frontend Setup

1. **Open new terminal** and navigate to frontend:
   ```bash
   cd ecommerce-frontend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start frontend**:
   ```bash
   npm start
   ```

4. **Verify frontend**:
   - Open http://localhost:3000
   - Should see beautiful ShopHub homepage

## 🐛 Common Issues & Solutions

### Database Issues

**Issue**: `Access denied for user 'root'@'localhost'`
**Solution**:
```bash
# Try different password combinations:
mysql -u root                    # No password
mysql -u root -proot            # Password: root
mysql -u root -ppassword        # Password: password
mysql -u root -p                # Prompt for password
```

**Issue**: `Can't connect to MySQL server`
**Solution**:
```bash
# Windows - Start MySQL service
net start mysql

# Check if MySQL is running
tasklist | findstr mysql

# Mac - Start MySQL
brew services start mysql

# Linux - Start MySQL
sudo systemctl start mysql
```

### Backend Issues

**Issue**: `mvn: command not found`
**Solution**:
```bash
# Use Maven Wrapper instead
cd ecommerce-backend
./mvnw clean install     # Mac/Linux
mvnw.cmd clean install   # Windows
```

**Issue**: Port 8080 already in use
**Solution**:
```bash
# Find process using port 8080
netstat -ano | findstr :8080

# Kill the process (replace PID with actual number)
taskkill /PID <PID> /F
```

### Frontend Issues

**Issue**: `npm: command not found`
**Solution**:
- Install Node.js from https://nodejs.org/
- Restart terminal after installation

**Issue**: Port 3000 already in use
**Solution**:
```bash
# Kill process on port 3000
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Or use different port
npm start -- --port 3001
```

## 🎯 Verification Steps

After setup, verify everything is working:

### 1. Check Services
- ✅ Backend: http://localhost:8080
- ✅ Frontend: http://localhost:3000
- ✅ Database: Can connect via MySQL client

### 2. Test Login
- Go to http://localhost:3000
- Click Login
- Use: admin@ecommerce.com / admin123
- Should redirect to homepage with admin features

### 3. Test Shopping
- Browse products on homepage
- Add items to cart
- View cart and checkout process

### 4. Test Admin Features
- Login as admin
- Access Admin dashboard
- Try adding/editing products

## 🔄 Restart Instructions

If you need to restart the application:

### Quick Restart
```bash
# Windows
setup-and-run.bat

# Mac/Linux
./setup-and-run.sh
```

### Manual Restart
```bash
# Backend
cd ecommerce-backend
mvn spring-boot:run

# Frontend (new terminal)
cd ecommerce-frontend
npm start
```

## 📞 Getting Help

If you're still having issues:

1. **Check the terminal output** for specific error messages
2. **Verify all prerequisites** are installed correctly
3. **Check firewall settings** aren't blocking ports 3000 or 8080
4. **Try running as administrator** if permission issues occur
5. **Check MySQL service** is running and accessible

## 🎉 Success!

When everything is working, you should see:
- Beautiful gradient homepage at http://localhost:3000
- Working login system
- Functional shopping cart
- Admin dashboard access
- Product browsing and management

Enjoy your ShopHub E-Commerce application! 🛒✨