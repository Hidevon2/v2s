-- Create database
CREATE DATABASE IF NOT EXISTS clothing_db;
USE clothing_db;

-- Create products table
CREATE TABLE IF NOT EXISTS products (
    product_id INT AUTO_INCREMENT PRIMARY KEY,
    product_name VARCHAR(255) NOT NULL,
    category VARCHAR(100) NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    stock_qty INT NOT NULL,
    date_added DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Create sales table
CREATE TABLE IF NOT EXISTS sales (
    sale_id INT AUTO_INCREMENT PRIMARY KEY,
    product_id INT NOT NULL,
    month VARCHAR(20) NOT NULL,
    quantity_sold INT NOT NULL,
    event VARCHAR(100),
    sale_date DATE NOT NULL,
    FOREIGN KEY (product_id) REFERENCES products(product_id) ON DELETE CASCADE
);

-- Insert 5 sample products
INSERT INTO products (product_name, category, price, stock_qty) VALUES
('Classic White T-Shirt', 'Tops', 29.99, 150),
('Denim Jeans', 'Bottoms', 79.99, 100),
('Winter Jacket', 'Outerwear', 149.99, 75),
('Running Sneakers', 'Footwear', 89.99, 120),
('Summer Dress', 'Dresses', 59.99, 90);

-- Insert 20 sales records showing seasonal trends
-- Normal (Jan-Aug): Lower sales
-- Rise (September): Early shopping
-- High October (PH early Christmas): Big jump
-- Spike November (11.11): Higher
-- Peak December (Christmas): Highest

INSERT INTO sales (product_id, month, quantity_sold, event, sale_date) VALUES
-- January-August: Normal sales (12 records total) - Distributed across days
(1, 'January', 45, 'Normal', '2024-01-15'),
(2, 'January', 30, 'Normal', '2024-01-22'),
(1, 'February', 50, 'Normal', '2024-02-10'),
(3, 'February', 25, 'Normal', '2024-02-18'),
(2, 'March', 35, 'Normal', '2024-03-05'),
(4, 'March', 20, 'Normal', '2024-03-20'),
(1, 'April', 55, 'Normal', '2024-04-12'),
(5, 'April', 25, 'Normal', '2024-04-25'),
(3, 'May', 40, 'Normal', '2024-05-08'),
(4, 'May', 30, 'Normal', '2024-05-22'),
(2, 'June', 38, 'Normal', '2024-06-14'),
(5, 'July', 32, 'Normal', '2024-07-19'),
(3, 'August', 42, 'Normal', '2024-08-11'),
-- September: Rise (2 records)
(1, 'September', 80, 'Early Shopping', '2024-09-15'),
(3, 'September', 70, 'Early Shopping', '2024-09-28'),
-- October: High (PH early Christmas) - Big jump (3 records)
(1, 'October', 150, 'PH Early Christmas', '2024-10-05'),
(2, 'October', 140, 'PH Early Christmas', '2024-10-15'),
(4, 'October', 135, 'PH Early Christmas', '2024-10-25'),
-- November: Spike (11.11 Sale) - Higher (2 records)
(3, 'November', 180, '11.11 Sale', '2024-11-11'),
(5, 'November', 160, '11.11 Sale', '2024-11-18'),
-- December: Peak (Christmas) - Highest (1 record)
(1, 'December', 300, 'Christmas', '2024-12-20');

