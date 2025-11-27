# Setup Instructions for Clothing Business Analytics System

## Prerequisites
1. XAMPP installed and running
2. MySQL running in XAMPP
3. Node.js and npm installed

## Step 1: Setup Database

1. Open phpMyAdmin: http://localhost/phpmyadmin
2. Import the database file: `database/clothing_db.sql`
   - Click "Import" tab
   - Choose file: `database/clothing_db.sql`
   - Click "Go"

## Step 2: Setup PHP API Files

**IMPORTANT:** The PHP API files need to be in XAMPP's htdocs directory.

### Option A: Copy files to XAMPP htdocs (Recommended)
1. Copy the entire `htdocs/clothing-api/` folder to:
   - `C:\xampp\htdocs\clothing-api\`
2. The API will be accessible at: `http://localhost/clothing-api/`

### Option B: Use current location
If your XAMPP htdocs is at `C:\xamppp\htdocs\`, then:
1. Make sure files are at: `C:\xamppp\htdocs\v2\my-app\htdocs\clothing-api\`
2. The API will be at: `http://localhost/v2/my-app/htdocs/clothing-api/`

## Step 3: Test API

1. Make sure Apache is running in XAMPP
2. Test the API in browser:
   - http://localhost/clothing-api/test.php (should show: {"status":"ok","message":"API is working!"})
   - http://localhost/clothing-api/get_sales.php (should show JSON data)

## Step 4: Setup Next.js Frontend

1. Open terminal in project root: `C:\xamppp\htdocs\v2\my-app`
2. Install dependencies (if not done):
   ```bash
   npm install
   ```
3. Start development server:
   ```bash
   npm run dev
   ```
4. Open browser: http://localhost:3000

## Step 5: Verify Database Connection

Edit `htdocs/clothing-api/db.php` if needed:
- Default: username `root`, password `` (empty)
- If your MySQL has a password, update it in `db.php`

## Troubleshooting

### "Failed to fetch" Error
1. Check if Apache is running in XAMPP
2. Verify API files are in correct location
3. Test API directly in browser: http://localhost/clothing-api/test.php
4. Check browser console for CORS errors

### Database Connection Error
1. Make sure MySQL is running in XAMPP
2. Verify database `clothing_db` exists in phpMyAdmin
3. Check `db.php` credentials match your MySQL setup

### API Not Found (404)
1. Verify files are in: `C:\xampp\htdocs\clothing-api\` (or your XAMPP htdocs path)
2. Check Apache is running
3. Try accessing: http://localhost/clothing-api/test.php

## File Structure

```
my-app/
├── app/                    # Next.js frontend
│   ├── page.jsx           # Home page
│   ├── sales/page.jsx     # Sales analytics
│   └── products/page.jsx  # Product management
├── htdocs/clothing-api/   # PHP backend API
│   ├── db.php             # Database connection
│   ├── get_sales.php      # Get sales data
│   ├── get_products.php   # Get products
│   ├── add_product.php    # Add product
│   ├── update_product.php # Update product
│   ├── delete_product.php # Delete product
│   └── test.php           # API test endpoint
└── database/
    └── clothing_db.sql    # Database schema and data
```

## Quick Test Checklist

- [ ] Apache running in XAMPP
- [ ] MySQL running in XAMPP
- [ ] Database imported in phpMyAdmin
- [ ] API files in correct htdocs location
- [ ] http://localhost/clothing-api/test.php works
- [ ] Next.js dev server running (npm run dev)
- [ ] http://localhost:3000 opens successfully

