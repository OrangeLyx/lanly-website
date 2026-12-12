CREATE DATABASE IF NOT EXISTS lanly;
USE lanly;

CREATE TABLE IF NOT EXISTS contact_submissions (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(160) NOT NULL,
  company VARCHAR(160),
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(80),
  address VARCHAR(255),
  city VARCHAR(120),
  state VARCHAR(120),
  zip VARCHAR(40),
  product VARCHAR(255),
  processes JSON NOT NULL,
  temperature VARCHAR(120),
  moisture VARCHAR(120),
  line_speeds VARCHAR(120),
  cycle_times VARCHAR(120),
  utilities JSON NOT NULL,
  notes TEXT,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);
