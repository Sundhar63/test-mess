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
