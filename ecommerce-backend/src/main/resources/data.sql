-- Insert admin user (password: admin123)
INSERT IGNORE INTO users (id, first_name, last_name, email, password, role, created_at, updated_at) 
VALUES (1, 'Admin', 'User', 'admin@ecommerce.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2uheWG/igi.', 'ADMIN', NOW(), NOW());

-- Insert sample products
INSERT IGNORE INTO products (id, name, description, price, stock_quantity, category, brand, image_url, created_at, updated_at) VALUES
(1, 'iPhone 14 Pro', 'Latest Apple iPhone with advanced camera system', 999.99, 50, 'Electronics', 'Apple', 'https://via.placeholder.com/300x300?text=iPhone+14+Pro', NOW(), NOW()),
(2, 'Samsung Galaxy S23', 'Flagship Android smartphone with excellent display', 899.99, 30, 'Electronics', 'Samsung', 'https://via.placeholder.com/300x300?text=Galaxy+S23', NOW(), NOW()),
(3, 'MacBook Air M2', 'Lightweight laptop with Apple M2 chip', 1199.99, 25, 'Electronics', 'Apple', 'https://via.placeholder.com/300x300?text=MacBook+Air', NOW(), NOW()),
(4, 'Nike Air Max 270', 'Comfortable running shoes with air cushioning', 150.00, 100, 'Fashion', 'Nike', 'https://via.placeholder.com/300x300?text=Nike+Air+Max', NOW(), NOW()),
(5, 'Adidas Ultraboost 22', 'Premium running shoes with boost technology', 180.00, 75, 'Fashion', 'Adidas', 'https://via.placeholder.com/300x300?text=Ultraboost+22', NOW(), NOW()),
(6, 'Sony WH-1000XM4', 'Wireless noise-canceling headphones', 349.99, 40, 'Electronics', 'Sony', 'https://via.placeholder.com/300x300?text=Sony+Headphones', NOW(), NOW()),
(7, 'Levi''s 501 Jeans', 'Classic straight-fit denim jeans', 89.99, 200, 'Fashion', 'Levi''s', 'https://via.placeholder.com/300x300?text=Levis+Jeans', NOW(), NOW()),
(8, 'The Great Gatsby', 'Classic American novel by F. Scott Fitzgerald', 12.99, 500, 'Books', 'Scribner', 'https://via.placeholder.com/300x300?text=Great+Gatsby', NOW(), NOW()),
(9, 'Instant Pot Duo 7-in-1', 'Multi-functional electric pressure cooker', 79.99, 60, 'Home & Kitchen', 'Instant Pot', 'https://via.placeholder.com/300x300?text=Instant+Pot', NOW(), NOW()),
(10, 'Yoga Mat Premium', 'Non-slip exercise mat for yoga and fitness', 29.99, 150, 'Sports', 'Gaiam', 'https://via.placeholder.com/300x300?text=Yoga+Mat', NOW(), NOW());