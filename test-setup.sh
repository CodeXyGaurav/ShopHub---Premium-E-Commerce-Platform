#!/bin/bash

echo "========================================"
echo "ShopHub E-Commerce - System Check"
echo "========================================"
echo

echo "Checking prerequisites..."
echo

echo "1. Checking Java version..."
if java -version 2>&1 >/dev/null; then
    echo "✅ Java is installed"
    java -version
else
    echo "❌ Java not found! Please install Java 17 or higher."
    exit 1
fi
echo

echo "2. Checking Node.js version..."
if node --version 2>&1 >/dev/null; then
    echo "✅ Node.js is installed"
    node --version
else
    echo "❌ Node.js not found! Please install Node.js 16 or higher."
    exit 1
fi
echo

echo "3. Checking Maven..."
if mvn --version 2>&1 >/dev/null; then
    echo "✅ Maven is installed"
    mvn --version | head -1
else
    echo "❌ Maven not found! Please install Maven 3.6 or higher."
    exit 1
fi
echo

echo "4. Checking MySQL connection..."
if mysql --version 2>&1 >/dev/null; then
    echo "✅ MySQL is available"
    mysql --version
else
    echo "⚠️ MySQL command not found in PATH, but it might still be installed"
fi
echo

echo "5. Checking if ports are available..."
if lsof -i :8080 >/dev/null 2>&1; then
    echo "⚠️ Port 8080 is already in use"
else
    echo "✅ Port 8080 is available"
fi

if lsof -i :3000 >/dev/null 2>&1; then
    echo "⚠️ Port 3000 is already in use"
else
    echo "✅ Port 3000 is available"
fi
echo

echo "========================================"
echo "System Check Complete!"
echo "========================================"
echo
echo "If all checks passed, you can run:"
echo "  ./setup-and-run.sh"
echo
echo "If there are issues, please install the missing prerequisites."
echo

read -p "Press Enter to continue..."