# Quick Start Guide

## Getting Started in 3 Steps

### Step 1: Install Dependencies
```bash
cd agri-platform
npm install
```

### Step 2: Start the Application
```bash
npm start
```

### Step 3: Access the Application
Open your browser and go to: `http://localhost:3000`

## Navigation Guide

### Landing Page (/)
- Choose your role: Admin, Farmer, or Buyer
- Click on the respective login button

### Admin Access
1. Click "Admin Login"
2. Enter any email and password
3. Access admin dashboard with:
   - Analytics overview
   - User management
   - Product approval
   - Transaction monitoring

### Farmer Access
1. Click "Farmer Login" (or Register if new)
2. Enter any credentials
3. Access farmer dashboard with:
   - Product management
   - Add new products
   - View orders
   - Track inventory

### Buyer Access
1. Click "Buyer Login" (or Register if new)
2. Enter any credentials
3. Browse products with:
   - Search functionality
   - Category filters
   - Shopping cart
   - Checkout process
   - Order history

## Key Features to Demo

### For Admin Demo:
- View dashboard analytics
- Browse farmers and buyers list
- Approve/reject products
- Monitor transactions

### For Farmer Demo:
- Add a new product
- View product list
- Check order status
- View dashboard statistics

### For Buyer Demo:
- Search and filter products
- View product details
- Add items to cart
- Complete checkout
- View order history

## Troubleshooting

### Port Already in Use
If port 3000 is busy, the app will prompt to use another port (usually 3001).

### Dependencies Not Installing
Try:
```bash
npm cache clean --force
npm install
```

### Tailwind Styles Not Loading
Ensure tailwind.config.js and postcss.config.js are present in the root directory.

## Project Structure Overview

```
src/
├── components/common/    # Reusable components
├── pages/               # All page components
│   ├── admin/          # Admin module
│   ├── farmer/         # Farmer module
│   └── buyer/          # Buyer module
├── data/               # Dummy data
└── App.js              # Main routing
```

## Important Notes

- This is a frontend-only demo
- All authentication is simulated
- Data is static (no backend)
- Changes won't persist on refresh
- Images are from Unsplash CDN

## Support

For issues or questions about the project, refer to the main README.md file.

---
Happy Coding! 🚀
