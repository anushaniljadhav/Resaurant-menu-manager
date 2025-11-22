CREATE DATABASE IF NOT EXISTS restaurant_db CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;
USE restaurant_db;


-- categories table
CREATE TABLE IF NOT EXISTS categories (
id INT AUTO_INCREMENT PRIMARY KEY,
name VARCHAR(100) NOT NULL UNIQUE,
description VARCHAR(255),
created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;


-- menu_items table
CREATE TABLE IF NOT EXISTS menu_items (
id INT AUTO_INCREMENT PRIMARY KEY,
category_id INT,
name VARCHAR(150) NOT NULL,
description TEXT,
price DECIMAL(10,2) NOT NULL DEFAULT 0.00,
is_special TINYINT(1) DEFAULT 0,
is_visible TINYINT(1) DEFAULT 1,
image_url VARCHAR(255),
created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL
) ENGINE=InnoDB;


-- sample data
INSERT INTO categories (name, description)
VALUES ('Starters', 'Appetizers and small plates'),
('Main Course', 'Hearty mains'),
('Desserts', 'Sweet treats'),
('Beverages', 'Drinks and shakes');


INSERT INTO menu_items (category_id, name, description, price, is_special, is_visible)
VALUES
(1, 'Garlic Bread', 'Toasted bread with garlic butter', 3.99, 0, 1),
(1, 'Bruschetta', 'Tomatoes, basil, olive oil on toasted baguette', 5.50, 1, 1),
(2, 'Grilled Chicken', 'Served with veggies and mashed potatoes', 12.99, 0, 1),
(2, 'Pasta Alfredo', 'Creamy Alfredo sauce with fettuccine', 10.50, 1, 1),
(3, 'Chocolate Lava Cake', 'Molten chocolate center', 6.00, 0, 1),
(4, 'Iced Tea', 'Lemon iced tea', 2.50, 0, 1);
