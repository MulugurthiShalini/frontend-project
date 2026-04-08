# Component Breakdown Documentation

## Overview
This document provides detailed information about each component in the AgriBusiness Platform.

---

## 🔧 Common Components

### 1. Navbar.js
**Purpose**: Reusable navigation bar for all user roles

**Props**:
- `role`: String ('admin', 'farmer', 'buyer')

**Features**:
- Dynamic navigation links based on user role
- Logout functionality
- Responsive design
- Brand logo and name

**Usage**:
```jsx
<Navbar role="admin" />
```

---

### 2. Footer.js
**Purpose**: Consistent footer across all pages

**Features**:
- About section
- Quick links
- Contact information
- Copyright notice
- Responsive grid layout

**Usage**:
```jsx
<Footer />
```

---

### 3. Card.js
**Purpose**: Display statistics and key metrics

**Props**:
- `title`: String - Card title
- `value`: String/Number - Main value to display
- `icon`: String - Emoji or icon
- `color`: String - Color theme ('blue', 'green', 'yellow', 'red', 'purple')

**Usage**:
```jsx
<Card title="Total Products" value={25} icon="📦" color="green" />
```

---

## 👨‍💼 Admin Module Components

### 1. AdminLogin.js
**Route**: `/admin/login`

**Features**:
- Email and password input
- Form validation
- Navigation to dashboard on success
- Back to home button

---

### 2. AdminDashboard.js
**Route**: `/admin/dashboard`

**Features**:
- Statistics cards (farmers, buyers, products, transactions)
- Revenue and pending approvals
- Recent transactions table
- Responsive grid layout

**Data Used**:
- `adminStats` from dummyData
- `orders` from dummyData

---

### 3. AdminUsers.js
**Route**: `/admin/users`

**Features**:
- Tab switching (Farmers/Buyers)
- User list table
- User status display
- Action buttons (View, Block)

**Data Used**:
- `farmers` from dummyData
- `buyers` from dummyData

---

### 4. AdminProducts.js
**Route**: `/admin/products`

**Features**:
- Product grid display
- Product status badges
- Approve/Reject buttons
- Product details (price, stock, farmer)

**Data Used**:
- `products` from dummyData

**State Management**:
- Local state for product approval status

---

### 5. AdminTransactions.js
**Route**: `/admin/transactions`

**Features**:
- Transaction summary cards
- Detailed transaction table
- Revenue calculations
- Order status display

**Data Used**:
- `orders` from dummyData

---

## 👨‍🌾 Farmer Module Components

### 1. FarmerLogin.js
**Route**: `/farmer/login`

**Features**:
- Login form
- Link to registration
- Navigation to dashboard

---

### 2. FarmerRegister.js
**Route**: `/farmer/register`

**Features**:
- Multi-field registration form
- Password confirmation
- Form validation
- Link to login page

---

### 3. FarmerDashboard.js
**Route**: `/farmer/dashboard`

**Features**:
- Statistics cards (products, inventory, orders)
- Recent orders table
- Product status overview
- Filtered data by farmer ID

**Data Used**:
- `products` filtered by farmerId
- `orders` filtered by farmerId

---

### 4. FarmerAddProduct.js
**Route**: `/farmer/add-product`

**Features**:
- Product form with all fields
- Category dropdown
- Unit selection
- Image upload UI
- Form validation

**Data Used**:
- `categories` from dummyData

---

### 5. FarmerProducts.js
**Route**: `/farmer/products`

**Features**:
- Product grid display
- Edit/Delete buttons
- Product status badges
- Add new product button
- Empty state handling

**State Management**:
- Local state for product list
- Delete functionality

---

### 6. FarmerOrders.js
**Route**: `/farmer/orders`

**Features**:
- Orders table
- Order status display
- Action buttons (View Details, Message Buyer)
- Empty state handling

**Data Used**:
- `orders` filtered by farmerId

---

## 🛒 Buyer Module Components

### 1. BuyerLogin.js
**Route**: `/buyer/login`

**Features**:
- Login form
- Link to registration
- Navigation to home

---

### 2. BuyerRegister.js
**Route**: `/buyer/register`

**Features**:
- Registration form
- Company/individual fields
- Password confirmation
- Link to login

---

### 3. BuyerHome.js
**Route**: `/buyer/home`

**Features**:
- Hero section
- Search functionality
- Category filter dropdown
- Product grid display
- Add to cart button
- Click to view details

**State Management**:
- Search term state
- Selected category state
- Filtered products logic

**Data Used**:
- `products` (approved only)
- `categories` from dummyData

---

### 4. BuyerProductDetails.js
**Route**: `/buyer/product/:id`

**Features**:
- Product image and details
- Quantity selector
- Price calculation
- Add to cart / Buy now buttons
- Review submission form
- Sample reviews display
- Star rating system

**State Management**:
- Quantity state
- Rating state
- Review text state

**Data Used**:
- `products` by ID

---

### 5. BuyerCart.js
**Route**: `/buyer/cart`

**Features**:
- Cart items list
- Quantity adjustment (+/-)
- Remove item button
- Order summary
- Price calculations
- Empty cart state

**State Management**:
- Cart items state
- Update/remove functions

---

### 6. BuyerCheckout.js
**Route**: `/buyer/checkout`

**Features**:
- Shipping information form
- Payment method selection
- Order summary sidebar
- Form validation
- Place order button

**State Management**:
- Form data state

---

### 7. BuyerOrders.js
**Route**: `/buyer/orders`

**Features**:
- Order history cards
- Order status display
- View details button
- Rate product button (for delivered)
- Empty state handling

**Data Used**:
- `orders` filtered by buyerId

---

## 🏠 Landing Page

### Landing.js
**Route**: `/`

**Features**:
- Hero section
- Three role cards (Admin, Farmer, Buyer)
- Why choose us section
- Hover animations
- Navigation to login pages

---

## 📊 Data Structure (dummyData.js)

### Farmers Array
- id, name, email, phone, location, joinedDate, status

### Buyers Array
- id, name, email, phone, location, joinedDate, status

### Products Array
- id, name, category, price, quantity, unit, description, image
- farmerId, farmerName, status, rating, reviews

### Orders Array
- id, productId, productName, buyerId, buyerName
- farmerId, farmerName, quantity, totalPrice
- status, orderDate, deliveryDate

### Categories Array
- List of product categories

### Admin Stats Object
- totalFarmers, totalBuyers, totalProducts
- totalTransactions, revenue, pendingApprovals

---

## 🎨 Styling Conventions

### Color Scheme
- **Admin**: Blue (#2563eb)
- **Farmer**: Green (#16a34a)
- **Buyer**: Purple (#9333ea)
- **Success**: Green
- **Warning**: Yellow
- **Danger**: Red

### Responsive Breakpoints
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

### Common Classes
- Cards: `bg-white rounded-lg shadow-md p-6`
- Buttons: `bg-{color}-600 text-white py-3 px-6 rounded-lg hover:bg-{color}-700`
- Inputs: `w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2`

---

## 🔄 State Management

This application uses React's built-in state management:
- **useState**: For component-level state
- **localStorage**: For simulating authentication
- **Props**: For passing data between components

No external state management library (Redux, Context API) is used to keep the project simple.

---

## 🚀 Future Enhancements (Optional)

1. Add backend API integration
2. Implement real authentication
3. Add database for persistent storage
4. Implement real-time notifications
5. Add payment gateway integration
6. Implement chat/messaging system
7. Add analytics charts (Chart.js)
8. Implement file upload functionality

---

**End of Component Breakdown Documentation**
