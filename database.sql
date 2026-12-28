CREATE DATABASE IF NOT EXISTS mini_ecommerce;
USE mini_ecommerce;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE categories (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  description TEXT,
  price DECIMAL(10,2) NOT NULL,
  stock INT NOT NULL DEFAULT 0,
  image VARCHAR(255),
  category_id INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE RESTRICT
);

INSERT INTO users (name, email) VALUES ('Sok Dara','dara@example.com'), ('Chan Lina','lina@example.com');
INSERT INTO categories (name, description) VALUES ('Computers','Laptops and PCs'), ('Phones','Smartphones');
INSERT INTO products (name, description, price, stock, category_id) VALUES
('Laptop Pro','14 inch laptop',899.99,10,1), ('Smart Phone X','6.5 inch phone',399.50,25,2);
