-- ============================================================
-- Mess Reduction – Database Setup
-- Run this in psql while connected to your "mess" database:
--   psql -U leo -d mess -f init.sql
-- ============================================================

-- Students / Users table
CREATE TABLE IF NOT EXISTS users (
    id       SERIAL PRIMARY KEY,
    name     VARCHAR(100) NOT NULL,
    email    VARCHAR(150) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    roll_no  VARCHAR(50),
    hostel_name VARCHAR(100),
    course_name VARCHAR(100),
    year_of_study INTEGER,
    created_at TIMESTAMP DEFAULT NOW()
);

-- OTP verification table
CREATE TABLE IF NOT EXISTS otps (
    id SERIAL PRIMARY KEY,
    email VARCHAR(150) NOT NULL UNIQUE,
    otp_code VARCHAR(6) NOT NULL,
    expires_at TIMESTAMP NOT NULL,
    created_at TIMESTAMP DEFAULT NOW()
);

-- Caretakers table
CREATE TABLE IF NOT EXISTS caretakers (
    id       SERIAL PRIMARY KEY,
    name     VARCHAR(100) NOT NULL,
    email    VARCHAR(150) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT NOW()
);
