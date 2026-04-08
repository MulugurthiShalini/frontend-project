import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Landing Page
import Landing from './pages/Landing';

// Admin Pages
import AdminLogin from './pages/admin/AdminLogin';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminUsers from './pages/admin/AdminUsers';
import AdminProducts from './pages/admin/AdminProducts';
import AdminTransactions from './pages/admin/AdminTransactions';

// Farmer Pages
import FarmerLogin from './pages/farmer/FarmerLogin';
import FarmerRegister from './pages/farmer/FarmerRegister';
import FarmerDashboard from './pages/farmer/FarmerDashboard';
import FarmerAddProduct from './pages/farmer/FarmerAddProduct';
import FarmerProducts from './pages/farmer/FarmerProducts';
import FarmerOrders from './pages/farmer/FarmerOrders';

// Buyer Pages
import BuyerLogin from './pages/buyer/BuyerLogin';
import BuyerRegister from './pages/buyer/BuyerRegister';
import BuyerHome from './pages/buyer/BuyerHome';
import BuyerProductDetails from './pages/buyer/BuyerProductDetails';
import BuyerCart from './pages/buyer/BuyerCart';
import BuyerCheckout from './pages/buyer/BuyerCheckout';
import BuyerOrders from './pages/buyer/BuyerOrders';

function App() {
  return (
    <Router>
      <Routes>
        {/* Landing Page */}
        <Route path="/" element={<Landing />} />

        {/* Admin Routes */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/users" element={<AdminUsers />} />
        <Route path="/admin/products" element={<AdminProducts />} />
        <Route path="/admin/transactions" element={<AdminTransactions />} />

        {/* Farmer Routes */}
        <Route path="/farmer/login" element={<FarmerLogin />} />
        <Route path="/farmer/register" element={<FarmerRegister />} />
        <Route path="/farmer/dashboard" element={<FarmerDashboard />} />
        <Route path="/farmer/add-product" element={<FarmerAddProduct />} />
        <Route path="/farmer/products" element={<FarmerProducts />} />
        <Route path="/farmer/orders" element={<FarmerOrders />} />

        {/* Buyer Routes */}
        <Route path="/buyer/login" element={<BuyerLogin />} />
        <Route path="/buyer/register" element={<BuyerRegister />} />
        <Route path="/buyer/home" element={<BuyerHome />} />
        <Route path="/buyer/product/:id" element={<BuyerProductDetails />} />
        <Route path="/buyer/cart" element={<BuyerCart />} />
        <Route path="/buyer/checkout" element={<BuyerCheckout />} />
        <Route path="/buyer/orders" element={<BuyerOrders />} />

        {/* Redirect unknown routes to landing */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;
