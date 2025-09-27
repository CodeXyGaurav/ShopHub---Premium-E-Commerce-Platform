#!/bin/bash

# Color codes
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

echo "========================================"
echo "   E-Commerce Application Setup"
echo "========================================"
echo

# Check if directories exist
if [ ! -d "ecommerce-backend" ]; then
    echo -e "${RED}❌ Error: ecommerce-backend directory not found!${NC}"
    echo "Please make sure you're running this from the project root directory."
    exit 1
fi

if [ ! -d "ecommerce-frontend" ]; then
    echo -e "${RED}❌ Error: ecommerce-frontend directory not found!${NC}"
    echo "Please make sure you're running this from the project root directory."
    exit 1
fi

echo "[1/5] Creating MySQL database..."
echo "Trying to connect to MySQL..."

# Try with root/root first
if mysql -u root -proot -e "CREATE DATABASE IF NOT EXISTS ecommerce_db; SHOW DATABASES;" 2>/dev/null; then
    echo -e "${GREEN}✅ Database created successfully with root/root${NC}"
else
    echo "Trying with root and password prompt..."
    if mysql -u root -p -e "CREATE DATABASE IF NOT EXISTS ecommerce_db; SHOW DATABASES;"; then
        echo -e "${GREEN}✅ Database created successfully${NC}"
    else
        echo -e "${RED}❌ Failed to create database. Please check MySQL installation.${NC}"
        exit 1
    fi
fi

echo
echo "[2/5] Installing Backend dependencies..."
cd ecommerce-backend
echo "Running: mvn clean install"
if mvn clean install -q; then
    echo -e "${GREEN}✅ Backend dependencies installed${NC}"
else
    echo -e "${RED}❌ Maven build failed!${NC}"
    cd ..
    exit 1
fi

echo
echo "[3/5] Starting Backend server..."
if command -v gnome-terminal &> /dev/null; then
    gnome-terminal --title="E-Commerce Backend" -- bash -c "echo 'Starting Spring Boot...' && mvn spring-boot:run; exec bash" &
elif command -v xterm &> /dev/null; then
    xterm -T "E-Commerce Backend" -e "echo 'Starting Spring Boot...' && mvn spring-boot:run; bash" &
elif command -v osascript &> /dev/null; then
    osascript -e "tell app \"Terminal\" to do script \"cd $(pwd) && echo 'Starting Spring Boot...' && mvn spring-boot:run\"" &
else
    echo "Starting backend in background..."
    nohup mvn spring-boot:run > backend.log 2>&1 &
    echo "Backend logs available in: ecommerce-backend/backend.log"
fi
cd ..

echo
echo "[4/5] Installing Frontend dependencies..."
cd ecommerce-frontend
echo "Running: npm install"
if npm install --silent; then
    echo -e "${GREEN}✅ Frontend dependencies installed${NC}"
else
    echo -e "${RED}❌ npm install failed!${NC}"
    cd ..
    exit 1
fi

echo
echo "[5/5] Starting Frontend server..."
echo "Waiting 20 seconds for backend to initialize..."
sleep 20

if command -v gnome-terminal &> /dev/null; then
    gnome-terminal --title="E-Commerce Frontend" -- bash -c "echo 'Starting React App...' && npm start; exec bash" &
elif command -v xterm &> /dev/null; then
    xterm -T "E-Commerce Frontend" -e "echo 'Starting React App...' && npm start; bash" &
elif command -v osascript &> /dev/null; then
    osascript -e "tell app \"Terminal\" to do script \"cd $(pwd) && echo 'Starting React App...' && npm start\"" &
else
    echo "Starting frontend in background..."
    nohup npm start > frontend.log 2>&1 &
    echo "Frontend logs available in: ecommerce-frontend/frontend.log"
fi
cd ..

echo
echo "========================================"
echo -e "${GREEN}   🎉 Setup Complete! 🎉${NC}"
echo "========================================"
echo
echo -e "${BLUE}🌐 Frontend: http://localhost:3000${NC}"
echo -e "${BLUE}🔧 Backend:  http://localhost:8080${NC}"
echo -e "${BLUE}📚 API Docs: http://localhost:8080/swagger-ui.html${NC}"
echo
echo -e "${YELLOW}🔑 Admin Login Credentials:${NC}"
echo "   Email: admin@ecommerce.com"
echo "   Password: admin123"
echo
echo -e "${YELLOW}⏳ Please wait a few moments for both servers to fully start...${NC}"
echo "   The frontend will be available at http://localhost:3000"
echo
echo -e "${YELLOW}📝 Note: If you see any errors, check the terminal windows${NC}"
echo "   that opened for the backend and frontend servers."
echo