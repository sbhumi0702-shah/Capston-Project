-- =============================================
-- Database Schema for Online Product Management
-- Run this in MySQL Workbench
-- =============================================

CREATE DATABASE IF NOT EXISTS product_management_db;
USE product_management_db;

-- 1. Products Table
CREATE TABLE IF NOT EXISTS products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  quantity INT NOT NULL,
  category VARCHAR(100) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. Contact / Feedback Messages Table
CREATE TABLE IF NOT EXISTS contact_messages (
  id BIGINT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 3. Initial Sample Products
INSERT INTO products (id, name, price, quantity, category) VALUES
  (101, 'Laptop', 55000.00, 10, 'Electronics'),
  (102, 'Mobile', 25000.00, 20, 'Electronics'),
  (103, 'Shoes', 3000.00, 15, 'Fashion'),
  (104, 'Watch', 5000.00, 8, 'Accessories')
ON DUPLICATE KEY UPDATE 
  name = VALUES(name),
  price = VALUES(price),
  quantity = VALUES(quantity),
  category = VALUES(category);
