-- =====================================
-- Healthcare Patient Monitoring System
-- Database Schema
-- =====================================

CREATE TABLE patient
(
    patient_id SERIAL PRIMARY KEY,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    gender VARCHAR(20),
    date_of_birth DATE,
    phone VARCHAR(20) UNIQUE,
    email VARCHAR(100) UNIQUE,
    address TEXT,
    created_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);