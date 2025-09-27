package com.ecommerce.config;

import com.ecommerce.model.Product;
import com.ecommerce.model.Role;
import com.ecommerce.model.User;
import com.ecommerce.repository.ProductRepository;
import com.ecommerce.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        System.out.println("🔄 Initializing database with sample data...");
        
        // Create admin user if not exists
        if (userRepository.findByEmail("admin@ecommerce.com").isEmpty()) {
            User admin = new User();
            admin.setFirstName("Admin");
            admin.setLastName("User");
            admin.setEmail("admin@ecommerce.com");
            admin.setPassword(passwordEncoder.encode("admin123"));
            admin.setRole(Role.ADMIN);
            admin.setPhone("+1-555-0100");
            admin.setAddress("123 Admin Street, Admin City, AC 12345");
            userRepository.save(admin);
            System.out.println("✅ Admin user created: admin@ecommerce.com / admin123");
        }

        // Create test user if not exists
        if (userRepository.findByEmail("user@test.com").isEmpty()) {
            User testUser = new User();
            testUser.setFirstName("John");
            testUser.setLastName("Doe");
            testUser.setEmail("user@test.com");
            testUser.setPassword(passwordEncoder.encode("password123"));
            testUser.setRole(Role.USER);
            testUser.setPhone("+1-555-0200");
            testUser.setAddress("456 User Avenue, User City, UC 67890");
            userRepository.save(testUser);
            System.out.println("✅ Test user created: user@test.com / password123");
        }

        // Create sample products if none exist
        if (productRepository.count() == 0) {
            createSampleProducts();
            System.out.println("✅ Sample products created");
        }
        
        System.out.println("🎉 Database initialization completed!");
    }

    private void createSampleProducts() {
        Product[] products = {
            // Electronics
            new Product("iPhone 15 Pro Max", "Latest Apple smartphone with A17 Pro chip, titanium design, and advanced camera system with 5x zoom", 
                       new BigDecimal("1199.99"), 50, "Electronics"),
            new Product("Samsung Galaxy S24 Ultra", "Premium Android smartphone with S Pen, 200MP camera, and AI features", 
                       new BigDecimal("1299.99"), 30, "Electronics"),
            new Product("MacBook Air M3", "Ultra-thin laptop with M3 chip, 18-hour battery life, and stunning Liquid Retina display", 
                       new BigDecimal("1299.99"), 25, "Electronics"),
            new Product("iPad Pro 12.9", "Professional tablet with M2 chip, Liquid Retina XDR display, and Apple Pencil support", 
                       new BigDecimal("1099.99"), 35, "Electronics"),
            new Product("AirPods Pro 2", "Active noise cancellation with spatial audio and adaptive transparency", 
                       new BigDecimal("249.99"), 100, "Electronics"),
            new Product("Sony WH-1000XM5", "Industry-leading noise canceling headphones with 30-hour battery", 
                       new BigDecimal("399.99"), 60, "Electronics"),
            new Product("Nintendo Switch OLED", "Gaming console with vibrant OLED screen and enhanced audio", 
                       new BigDecimal("349.99"), 40, "Electronics"),
            new Product("Dell XPS 13", "Premium ultrabook with InfinityEdge display and Intel Core i7", 
                       new BigDecimal("1199.99"), 20, "Electronics"),
            new Product("Apple Watch Series 9", "Advanced smartwatch with health monitoring and fitness tracking", 
                       new BigDecimal("399.99"), 75, "Electronics"),
            new Product("Sony PlayStation 5", "Next-gen gaming console with 4K gaming and ray tracing", 
                       new BigDecimal("499.99"), 15, "Electronics"),
            
            // Fashion
            new Product("Nike Air Jordan 1", "Iconic basketball sneakers with premium leather construction", 
                       new BigDecimal("170.99"), 100, "Fashion"),
            new Product("Adidas Ultraboost 22", "Premium running shoes with Boost midsole and Primeknit upper", 
                       new BigDecimal("179.99"), 75, "Fashion"),
            new Product("Levi's 501 Original Jeans", "Classic straight-leg denim jeans with authentic fit", 
                       new BigDecimal("69.99"), 120, "Fashion"),
            new Product("Ray-Ban Aviator Classic", "Iconic pilot-style sunglasses with crystal lenses", 
                       new BigDecimal("154.99"), 80, "Fashion"),
            new Product("The North Face Nuptse Jacket", "Insulated puffer jacket for extreme weather conditions", 
                       new BigDecimal("299.99"), 45, "Fashion"),
            new Product("Gucci Ace Sneakers", "Luxury leather sneakers with signature green and red stripe", 
                       new BigDecimal("590.99"), 25, "Fashion"),
            new Product("Calvin Klein Underwear Set", "Premium cotton underwear with modern fit", 
                       new BigDecimal("49.99"), 200, "Fashion"),
            new Product("Tommy Hilfiger Polo Shirt", "Classic polo shirt with signature flag logo", 
                       new BigDecimal("79.99"), 150, "Fashion"),
            
            // Books
            new Product("The Great Gatsby", "F. Scott Fitzgerald's masterpiece of American literature", 
                       new BigDecimal("12.99"), 200, "Books"),
            new Product("To Kill a Mockingbird", "Harper Lee's Pulitzer Prize-winning novel about justice and morality", 
                       new BigDecimal("13.99"), 150, "Books"),
            new Product("1984", "George Orwell's dystopian masterpiece about surveillance and control", 
                       new BigDecimal("14.99"), 180, "Books"),
            new Product("Harry Potter Complete Series", "All 7 books in the magical Harry Potter series", 
                       new BigDecimal("89.99"), 60, "Books"),
            new Product("The Psychology of Money", "Morgan Housel's insights on wealth, greed, and happiness", 
                       new BigDecimal("16.99"), 120, "Books"),
            new Product("Atomic Habits", "James Clear's guide to building good habits and breaking bad ones", 
                       new BigDecimal("18.99"), 100, "Books"),
            
            // Home & Kitchen
            new Product("Ninja Foodi Coffee Maker", "12-cup programmable coffee maker with thermal carafe and frother", 
                       new BigDecimal("199.99"), 40, "Home & Kitchen"),
            new Product("Instant Pot Duo 7-in-1", "Multi-use pressure cooker, slow cooker, rice cooker, and more", 
                       new BigDecimal("89.99"), 65, "Home & Kitchen"),
            new Product("Dyson V15 Detect", "Cordless vacuum with laser dust detection and LCD screen", 
                       new BigDecimal("749.99"), 25, "Home & Kitchen"),
            new Product("KitchenAid Stand Mixer", "Professional 5-quart stand mixer with 10 speeds", 
                       new BigDecimal("379.99"), 30, "Home & Kitchen"),
            new Product("Vitamix Professional Blender", "High-performance blender for smoothies and food prep", 
                       new BigDecimal("449.99"), 35, "Home & Kitchen"),
            new Product("Le Creuset Dutch Oven", "Enameled cast iron cookware for braising and roasting", 
                       new BigDecimal("299.99"), 20, "Home & Kitchen"),
            new Product("Nespresso Vertuo Coffee Machine", "Single-serve coffee maker with centrifusion technology", 
                       new BigDecimal("199.99"), 50, "Home & Kitchen"),
            
            // Sports
            new Product("Peloton Yoga Mat", "Premium non-slip exercise mat with alignment lines", 
                       new BigDecimal("49.99"), 80, "Sports"),
            new Product("Bowflex Adjustable Dumbbells", "Space-saving adjustable weight dumbbells 5-52.5 lbs", 
                       new BigDecimal("399.99"), 35, "Sports"),
            new Product("TRX Suspension Trainer", "Complete bodyweight training system with door anchor", 
                       new BigDecimal("195.99"), 60, "Sports"),
            new Product("NordicTrack Treadmill", "Folding treadmill with iFit technology and incline training", 
                       new BigDecimal("1299.99"), 15, "Sports"),
            new Product("Hydro Flask Water Bottle", "Insulated stainless steel bottle that keeps drinks cold for 24 hours", 
                       new BigDecimal("39.99"), 200, "Sports"),
            new Product("Fitbit Charge 5", "Advanced fitness tracker with GPS and health monitoring", 
                       new BigDecimal("179.99"), 90, "Sports"),
            
            // Beauty
            new Product("Fenty Beauty Foundation", "Inclusive foundation with 40 shades for all skin tones", 
                       new BigDecimal("36.99"), 150, "Beauty"),
            new Product("Dyson Supersonic Hair Dryer", "Professional hair dryer with intelligent heat control", 
                       new BigDecimal("429.99"), 30, "Beauty"),
            new Product("Urban Decay Naked Palette", "Eyeshadow palette with 12 neutral shades", 
                       new BigDecimal("54.99"), 70, "Beauty"),
            new Product("The Ordinary Skincare Set", "Complete skincare routine with serums and moisturizers", 
                       new BigDecimal("79.99"), 90, "Beauty"),
            new Product("Charlotte Tilbury Lipstick", "Luxury matte lipstick with long-lasting formula", 
                       new BigDecimal("38.99"), 100, "Beauty"),
            new Product("Glossier Cloud Paint", "Gel-cream blush for a natural, dewy finish", 
                       new BigDecimal("22.99"), 120, "Beauty")
        };

        for (Product product : products) {
            product.setBrand(getBrandForCategory(product.getCategory()));
            product.setImageUrl(getRealImageUrl(product.getName(), product.getCategory()));
            product.setAverageRating(3.5 + (Math.random() * 1.5)); // Random rating between 3.5-5.0
            product.setReviewCount((int)(Math.random() * 200) + 20); // Random review count 20-220
            productRepository.save(product);
        }
    }

    private String getBrandForCategory(String category) {
        return switch (category) {
            case "Electronics" -> getRandomFromArray(new String[]{"Apple", "Samsung", "Sony", "LG", "Dell", "HP"});
            case "Fashion" -> getRandomFromArray(new String[]{"Nike", "Adidas", "Levi's", "Ray-Ban", "North Face", "Zara"});
            case "Books" -> getRandomFromArray(new String[]{"Penguin Classics", "Harper Collins", "Random House", "Vintage Books"});
            case "Home & Kitchen" -> getRandomFromArray(new String[]{"Ninja", "Instant Pot", "Dyson", "KitchenAid", "Cuisinart"});
            case "Sports" -> getRandomFromArray(new String[]{"Nike", "Adidas", "Under Armour", "Reebok", "Puma"});
            case "Beauty" -> getRandomFromArray(new String[]{"L'Oreal", "Maybelline", "Urban Decay", "Sephora", "MAC"});
            default -> "Premium Brand";
        };
    }
    
    private String getRandomFromArray(String[] array) {
        return array[(int)(Math.random() * array.length)];
    }
    
    private String getRealImageUrl(String productName, String category) {
        // Use Unsplash for real product images
        String query = getImageQuery(productName, category);
        return "https://images.unsplash.com/photo-" + getImageId(productName) + "?w=400&h=400&fit=crop&crop=center";
    }
    
    private String getImageQuery(String productName, String category) {
        if (productName.contains("iPhone")) return "iphone";
        if (productName.contains("Samsung")) return "samsung-phone";
        if (productName.contains("MacBook")) return "macbook";
        if (productName.contains("iPad")) return "ipad";
        if (productName.contains("AirPods")) return "airpods";
        if (productName.contains("Sony")) return "headphones";
        if (productName.contains("Nintendo")) return "nintendo-switch";
        if (productName.contains("Dell")) return "laptop";
        if (productName.contains("Apple Watch")) return "apple-watch";
        if (productName.contains("PlayStation")) return "playstation";
        if (productName.contains("Nike")) return "nike-shoes";
        if (productName.contains("Adidas")) return "adidas-shoes";
        if (productName.contains("Levi")) return "jeans";
        if (productName.contains("Ray-Ban")) return "sunglasses";
        if (productName.contains("North Face")) return "jacket";
        if (productName.contains("Gucci")) return "luxury-sneakers";
        return category.toLowerCase().replace(" ", "-");
    }
    
    private String getImageId(String productName) {
        // Map products to specific Unsplash image IDs for consistency
        return switch (productName) {
            case "iPhone 15 Pro Max" -> "1592478042596-54c2e72825cb";
            case "Samsung Galaxy S24 Ultra" -> "1511707171634-5f897ff02aa9";
            case "MacBook Air M3" -> "1517336714731-489689fd1ca8";
            case "iPad Pro 12.9" -> "1544244015-0cb0c2d4d2b7";
            case "AirPods Pro 2" -> "1606220945770-3269e2f24c61";
            case "Sony WH-1000XM5" -> "1505740420928-5e560c06d30e";
            case "Nintendo Switch OLED" -> "1606144042614-b2417e99c4e3";
            case "Dell XPS 13" -> "1496181133206-80ce9b88a853";
            case "Apple Watch Series 9" -> "1434494878577-86c23bcb06b9";
            case "Sony PlayStation 5" -> "1606144042614-b2417e99c4e3";
            case "Nike Air Jordan 1" -> "1542291026-7eec264764d7";
            case "Adidas Ultraboost 22" -> "1549298916-b41d501d3772";
            case "Levi's 501 Original Jeans" -> "1541099649105-f69ad21f3246";
            case "Ray-Ban Aviator Classic" -> "1473496169904-658ba7c44d8a";
            case "The North Face Nuptse Jacket" -> "1544966503-7ad5ac882d5d";
            case "Gucci Ace Sneakers" -> "1560472354-b33ff0c44a43";
            case "The Great Gatsby" -> "1481627834876-b7833e8f006f";
            case "Harry Potter Complete Series" -> "1507003211169-0a1dd7a0cc25";
            case "Ninja Foodi Coffee Maker" -> "1495474472287-5bd95a78e5d3";
            case "Instant Pot Duo 7-in-1" -> "1556909114-f6e7ad7d3136";
            case "Dyson V15 Detect" -> "1558618047-3c512c78c7e4";
            case "KitchenAid Stand Mixer" -> "1556909114-f6e7ad7d3136";
            case "Peloton Yoga Mat" -> "1544367567-0f2fcb009e0b";
            case "Bowflex Adjustable Dumbbells" -> "1571019613454-1cb2f99b2d8b";
            case "Fenty Beauty Foundation" -> "1596462502726-27b537308e9c";
            case "Dyson Supersonic Hair Dryer" -> "1522337360788-8b13dee7a37e";
            default -> "1560472354-b33ff0c44a43";
        };
    }
}