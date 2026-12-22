-- What U Wear ? — Normalized Reference Schema (MySQL 8+)
-- Note: The current app runs as 100% static HTML/CSS/JS using localStorage & IndexedDB.
-- Use this schema if you later attach a backend API (Node.js / PHP / Python).

CREATE DATABASE IF NOT EXISTS what_u_wear
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE what_u_wear;

CREATE TABLE account (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  username_account VARCHAR(100) NOT NULL,
  email_account VARCHAR(190) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  role ENUM('member', 'admin') NOT NULL DEFAULT 'member',
  avatar_path VARCHAR(255) DEFAULT 'default_images.jpg',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE address_account (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id INT UNSIGNED NOT NULL UNIQUE,
  home_number VARCHAR(50),
  village VARCHAR(120),
  moo VARCHAR(20),
  soi VARCHAR(120),
  road VARCHAR(120),
  sub_district VARCHAR(120),
  district VARCHAR(120),
  province VARCHAR(120),
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_address_user FOREIGN KEY (user_id) REFERENCES account(id) ON DELETE CASCADE
);

CREATE TABLE choice (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id INT UNSIGNED NULL,
  gender ENUM('w', 'm') NOT NULL,
  shape VARCHAR(40) NULL,
  style ENUM('Minimal', 'Vintage', 'Street', 'Classic') NOT NULL,
  occasion ENUM('Work', 'TravelVacation', 'SocialParty', 'WorkoutStayinghome') NOT NULL,
  formal ENUM('HighFormal', 'SemiFormal', 'Casual') NOT NULL DEFAULT 'Casual',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_choice_user FOREIGN KEY (user_id) REFERENCES account(id) ON DELETE SET NULL
);

CREATE TABLE image_customs (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id INT UNSIGNED NOT NULL,
  title VARCHAR(150) NOT NULL,
  style ENUM('Minimal', 'Vintage', 'Street', 'Classic') NOT NULL,
  occasion ENUM('Work', 'TravelVacation', 'SocialParty', 'WorkoutStayinghome') NOT NULL,
  image_path VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_costume_user FOREIGN KEY (user_id) REFERENCES account(id) ON DELETE CASCADE
);

CREATE TABLE report (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id INT UNSIGNED NULL,
  category VARCHAR(40) NOT NULL DEFAULT 'General',
  report_value TEXT NOT NULL,
  status ENUM('received', 'in_progress', 'resolved') NOT NULL DEFAULT 'received',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_report_user FOREIGN KEY (user_id) REFERENCES account(id) ON DELETE SET NULL
);
