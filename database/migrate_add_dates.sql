-- Migration script to add sale_date column to existing sales table
-- Run this if you already have the database with data

USE clothing_db;

-- Add sale_date column if it doesn't exist
ALTER TABLE sales 
ADD COLUMN IF NOT EXISTS sale_date DATE;

-- Update existing records with dates based on their month
UPDATE sales SET sale_date = '2024-01-15' WHERE month = 'January' AND sale_date IS NULL LIMIT 2;
UPDATE sales SET sale_date = '2024-01-22' WHERE month = 'January' AND sale_date IS NULL LIMIT 1;
UPDATE sales SET sale_date = '2024-02-10' WHERE month = 'February' AND sale_date IS NULL LIMIT 1;
UPDATE sales SET sale_date = '2024-02-18' WHERE month = 'February' AND sale_date IS NULL LIMIT 1;
UPDATE sales SET sale_date = '2024-03-05' WHERE month = 'March' AND sale_date IS NULL LIMIT 1;
UPDATE sales SET sale_date = '2024-03-20' WHERE month = 'March' AND sale_date IS NULL LIMIT 1;
UPDATE sales SET sale_date = '2024-04-12' WHERE month = 'April' AND sale_date IS NULL LIMIT 1;
UPDATE sales SET sale_date = '2024-04-25' WHERE month = 'April' AND sale_date IS NULL LIMIT 1;
UPDATE sales SET sale_date = '2024-05-08' WHERE month = 'May' AND sale_date IS NULL LIMIT 1;
UPDATE sales SET sale_date = '2024-05-22' WHERE month = 'May' AND sale_date IS NULL LIMIT 1;
UPDATE sales SET sale_date = '2024-06-14' WHERE month = 'June' AND sale_date IS NULL LIMIT 1;
UPDATE sales SET sale_date = '2024-07-19' WHERE month = 'July' AND sale_date IS NULL LIMIT 1;
UPDATE sales SET sale_date = '2024-08-11' WHERE month = 'August' AND sale_date IS NULL LIMIT 1;
UPDATE sales SET sale_date = '2024-09-15' WHERE month = 'September' AND sale_date IS NULL LIMIT 1;
UPDATE sales SET sale_date = '2024-09-28' WHERE month = 'September' AND sale_date IS NULL LIMIT 1;
UPDATE sales SET sale_date = '2024-10-05' WHERE month = 'October' AND sale_date IS NULL LIMIT 1;
UPDATE sales SET sale_date = '2024-10-15' WHERE month = 'October' AND sale_date IS NULL LIMIT 1;
UPDATE sales SET sale_date = '2024-10-25' WHERE month = 'October' AND sale_date IS NULL LIMIT 1;
UPDATE sales SET sale_date = '2024-11-11' WHERE month = 'November' AND sale_date IS NULL LIMIT 1;
UPDATE sales SET sale_date = '2024-11-18' WHERE month = 'November' AND sale_date IS NULL LIMIT 1;
UPDATE sales SET sale_date = '2024-12-20' WHERE month = 'December' AND sale_date IS NULL LIMIT 1;

-- Make sale_date NOT NULL after updating all records
ALTER TABLE sales MODIFY COLUMN sale_date DATE NOT NULL;

