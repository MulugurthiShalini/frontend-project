# AgriBusiness Platform - FSAD Project

A professional, responsive frontend web application that helps farmers convert raw agricultural produce into value-added products and connect them with global buyers.

## 🌟 Project Overview

This platform supports farmers in producing value-added agricultural products for promoting rural entrepreneurship. It provides three distinct user modules:
- **Admin Module**: Platform management and oversight
- **Farmer Module**: Product listing and order management
- **Buyer Module**: Product browsing and purchasing

## 🚀 Tech Stack

- **Frontend Framework**: React.js
- **Styling**: Tailwind CSS
- **Routing**: React Router DOM
- **Data**: Static/Dummy JSON data
- **Design**: Mobile-responsive and accessible UI

## 📁 Project Structure

```
agri-platform/
├── public/
├── src/
│   ├── components/
│   │   └── common/
│   │       ├── Navbar.js          # Reusable navigation bar
│   │       ├── Footer.js          # Reusable footer
│   │       └── Card.js            # Reusable card component
│   ├── pages/
│   │   ├── admin/
│   │   │   ├── AdminLogin.js      # Admin authentication
│   │   │   ├── AdminDashboard.js  # Analytics dashboard
│   │   │   ├── AdminUsers.js      # User management
│   │   │   ├── AdminProducts.js   # Product approval
│   │   │   └── AdminTransactions.js # Transaction overview
│   │   ├── farmer/
│   │   │   ├── FarmerLogin.js     # Farmer authentication
│   │   │   ├── FarmerRegister.js  # Farmer registration
│   │   │   ├── FarmerDashboard.js # Farmer overview
│   │   │   ├── FarmerAddProduct.js # Add new products
│   │   │   ├── FarmerProducts.js  # Product management
│   │   │   └── FarmerOrders.js    # Order management
│   │   ├── buyer/
│   │   │   ├── BuyerLogin.js      # Buyer authentication
│   │   │   ├── BuyerRegister.js   # Buyer registration
│   │   │   ├── BuyerHome.js       # Product browsing
│   │   │   ├── BuyerProductDetails.js # Product details
│   │   │   ├── BuyerCart.js       # Shopping cart
│   │   │   ├── BuyerCheckout.js   # Checkout process
│   │   │   └── BuyerOrders.js     # Order history
│   │   └── Landing.js             # Landing page
│   ├── data/
│   │   └── dummyData.js           # Static data
│   ├── App.js                     # Main app with routing
│   └── index.css                  # Tailwind styles
├── package.json
└── README.md
```

## 🎯 Features

### Admin Module
- ✅ Secure admin login
- ✅ Analytics dashboard with key metrics
- ✅ User management (farmers and buyers)
- ✅ Product approval system
- ✅ Transaction monitoring

### Farmer Module
- ✅ Farmer registration and login
- ✅ Dashboard with product and order statistics
- ✅ Add/Edit/Delete products
- ✅ Product inventory management
- ✅ Order tracking and management

### Buyer Module
- ✅ Buyer registration and login
- ✅ Product browsing with search and filters
- ✅ Detailed product pages with reviews
- ✅ Shopping cart functionality
- ✅ Checkout process
- ✅ Order history tracking

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Steps to Run Locally

1. **Navigate to project directory**
   ```bash
   cd agri-platform
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm start
   ```

4. **Open in browser**
   ```
   http://localhost:3000
   ```

## 🔐 Login Credentials (Demo)

Since this is a frontend-only application with dummy authentication:

- **Admin**: Any email and password
- **Farmer**: Any email and password
- **Buyer**: Any email and password

Simply enter any credentials to access respective dashboards.

## 📱 Responsive Design

The application is fully responsive and works seamlessly on:
- 📱 Mobile devices (320px and up)
- 📱 Tablets (768px and up)
- 💻 Desktops (1024px and up)

## 🎨 Key Components

### Reusable Components
- **Navbar**: Role-based navigation with logout
- **Footer**: Consistent footer across all pages
- **Card**: Statistics and information display

### Pages by Role
- **Landing**: Role selection page
- **Admin**: 5 pages (login, dashboard, users, products, transactions)
- **Farmer**: 6 pages (login, register, dashboard, add product, products, orders)
- **Buyer**: 7 pages (login, register, home, product details, cart, checkout, orders)

## 📊 Dummy Data

The application includes realistic dummy data for:
- 4 Farmers
- 3 Buyers
- 6 Products (with images from Unsplash)
- 4 Orders/Transactions
- Multiple product categories

## 🚀 Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build/` folder.

## 🎓 Project Purpose

This project is developed for:
- **Course**: FSAD (Full Stack Application Development)
- **Project Code**: PS01
- **Objective**: Support farmers to produce value-added agricultural products for promoting rural entrepreneurship
- **Type**: College project demonstration

## 🌐 Features Highlights

- Clean, modern, professional UI
- Intuitive navigation
- Role-based access control
- Product search and filtering
- Shopping cart management
- Order tracking
- Product reviews and ratings
- Responsive design
- Accessible UI components

## 📝 Notes

- This is a **frontend-only** application
- All data is **static/dummy** data
- No backend or database integration
- Authentication is simulated (UI only)
- Image uploads are UI only (no actual file handling)

## 🤝 Contributing

This is a college project. For educational purposes only.

## 📄 License

This project is created for educational purposes.

---

**Developed for FSAD Project - Supporting Rural Entrepreneurship through Agricultural Value Addition**
