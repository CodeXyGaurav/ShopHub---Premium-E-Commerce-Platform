# 🛒 ShopHub - Premium E-Commerce Platform

A modern, full-stack e-commerce application with a beautiful cream-themed UI, built with React and Spring Boot.

![ShopHub](https://via.placeholder.com/800x400/f7f3e9/8b7355?text=ShopHub+E-Commerce+Platform)

## ✨ Features

### 🎨 **Beautiful UI/UX**
- Elegant cream color theme with warm, inviting design
- Fully responsive design for all devices
- Smooth animations and transitions
- Modern card-based layout

### 🛍️ **Shopping Experience**
- Advanced product search and filtering
- Category-based browsing
- Product ratings and reviews
- Shopping cart with real-time updates
- Secure checkout process

### 👤 **User Management**
- User registration and authentication
- JWT-based secure sessions
- User profiles and order history
- Admin dashboard for management

### 📱 **Modern Tech Stack**
- **Frontend**: React 18, Redux Toolkit, Tailwind CSS
- **Backend**: Spring Boot 3.2, Spring Security, JPA/Hibernate
- **Database**: MySQL 8.0+
- **Authentication**: JWT tokens

## 🚀 Quick Start

### **One-Click Setup**
Simply run the setup script and everything will be configured automatically:

```bash
setup-and-run.bat
```

That's it! The script will:
1. ✅ Start MySQL service
2. ✅ Create database and tables
3. ✅ Build and start the backend
4. ✅ Install frontend dependencies
5. ✅ Start the React app
6. ✅ Open your browser automatically

## 📋 Prerequisites

- **Java 17+** (for Spring Boot backend)
- **Node.js 16+** (for React frontend)
- **MySQL 8.0+** (database)
- **Maven** (for backend build)

## 🔑 Default Credentials

### Admin Account
- 📧 **Email**: `admin@ecommerce.com`
- 🔐 **Password**: `admin123`

### Test User Account
- 📧 **Email**: `user@test.com`
- 🔐 **Password**: `password123`

## 🌐 Application URLs

- **Frontend**: http://localhost:3001
- **Backend API**: http://localhost:8080
- **API Documentation**: http://localhost:8080/swagger-ui.html

## 📁 Project Structure

```
ShopHub/
├── 📂 ecommerce-frontend/          # React frontend
│   ├── 📂 src/
│   │   ├── 📂 components/          # Reusable UI components
│   │   ├── 📂 pages/               # Page components
│   │   ├── 📂 redux/               # State management
│   │   └── 📂 services/            # API services
│   └── 📄 package.json
├── 📂 ecommerce-backend/           # Spring Boot backend
│   ├── 📂 src/main/java/com/ecommerce/
│   │   ├── 📂 config/              # Configuration classes
│   │   ├── 📂 controller/          # REST controllers
│   │   ├── 📂 model/               # JPA entities
│   │   ├── 📂 repository/          # Data repositories
│   │   ├── 📂 service/             # Business logic
│   │   └── 📂 security/            # Security configuration
│   └── 📄 pom.xml
└── 📄 setup-and-run.bat           # One-click setup script
```

## 🎯 Key Features Implemented

### Frontend Features
- ✅ Modern cream-themed responsive design
- ✅ Product catalog with search and filtering
- ✅ Shopping cart functionality
- ✅ User authentication (login/register)
- ✅ Product cards with ratings and reviews
- ✅ Category-based navigation
- ✅ Loading states and animations

### Backend Features
- ✅ RESTful API with Spring Boot
- ✅ JWT authentication and authorization
- ✅ MySQL database with JPA/Hibernate
- ✅ User and product management
- ✅ Shopping cart and order processing
- ✅ Admin functionality
- ✅ Automatic sample data generation

## 🛠️ Manual Setup (if needed)

### Backend Setup
```bash
cd ecommerce-backend
mvn clean install
mvn spring-boot:run
```

### Frontend Setup
```bash
cd ecommerce-frontend
npm install
npm start
```

### Database Setup
```sql
CREATE DATABASE IF NOT EXISTS ecommerce_db;
```

## 📊 Sample Data

The application automatically creates:
- **25+ sample products** across 6 categories
- **Admin user** for management
- **Test user** for shopping
- **Product ratings and reviews**
- **Realistic product data** with descriptions and pricing

## 🎨 Design Highlights

- **Cream Color Palette**: Warm, elegant, and professional
- **Modern Typography**: Clean, readable fonts
- **Smooth Animations**: Engaging user interactions
- **Card-Based Layout**: Modern, Pinterest-style product grid
- **Responsive Design**: Perfect on desktop, tablet, and mobile

## 🔧 Troubleshooting

### Common Issues:

**MySQL Connection Error:**
- Ensure MySQL is running: `net start mysql`
- Check credentials in `application.properties`

**Port Already in Use:**
- Frontend runs on port 3001
- Backend runs on port 8080
- Change ports if needed in configuration files

**Build Errors:**
- Ensure Java 17+ is installed
- Ensure Node.js 16+ is installed
- Run `mvn clean install` for backend
- Run `npm install` for frontend

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🎉 Enjoy Shopping with ShopHub!

Experience the future of e-commerce with our modern, elegant platform. Happy shopping! 🛍️