# Clothing Business Analytics System

A full-stack business analytics system for a clothing store built with Next.js (frontend), PHP (backend), and MySQL (database).

## Project Structure

```
├── database/
│   └── clothing_db.sql          # Database schema and sample data
├── htdocs/
│   └── clothing-api/
│       ├── db.php               # Database connection
│       ├── get_sales.php        # API endpoint for sales data
│       ├── get_products.php     # API endpoint for products
│       └── add_product.php     # API endpoint to add products
├── app/
│   ├── layout.jsx              # Root layout
│   ├── page.jsx                # Home page
│   └── sales/
│       └── page.jsx            # Sales analytics page
└── package.json                # Next.js dependencies

```

## Setup Instructions

### 1. Database Setup

1. Open MySQL (XAMPP/WAMP/MAMP or standalone MySQL)
2. Import the database:
   ```sql
   mysql -u root -p < database/clothing_db.sql
   ```
   Or use phpMyAdmin to import `database/clothing_db.sql`

### 2. PHP Backend Setup

1. Copy the `htdocs/clothing-api` folder to your web server's htdocs directory:
   - **XAMPP**: `C:\xampp\htdocs\clothing-api`
   - **WAMP**: `C:\wamp64\www\clothing-api`
   - **MAMP**: `/Applications/MAMP/htdocs/clothing-api`

2. Update `htdocs/clothing-api/db.php` with your MySQL credentials if different from default:
   ```php
   $username = 'root';
   $password = '';
   ```

3. Test the API endpoints:
   - `http://localhost/clothing-api/get_sales.php`
   - `http://localhost/clothing-api/get_products.php`

### 3. Next.js Frontend Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000/sales](http://localhost:3000/sales) in your browser

## Features

- **Database**: MySQL with products and sales tables
- **Backend API**: PHP REST API with CORS support
- **Frontend**: Next.js with React hooks (useState, useEffect)
- **Sales Analytics**: Monthly sales summary table showing seasonal trends

## API Endpoints

- `GET /clothing-api/get_sales.php` - Returns monthly aggregated sales data
- `GET /clothing-api/get_products.php` - Returns all products
- `POST /clothing-api/add_product.php` - Adds a new product

## Expected Sales Pattern

The sales data shows seasonal trends:
- **Jan-Aug**: Normal sales (lower volume)
- **September**: Rise in sales (early shopping)
- **October**: High sales (PH early Christmas)
- **November**: Spike in sales (11.11 Sale)
- **December**: Peak sales (Christmas)

