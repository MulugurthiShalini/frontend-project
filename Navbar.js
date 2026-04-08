import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

// Reusable Navbar component for all user roles
const Navbar = ({ role }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('userRole');
    navigate('/');
  };

  const getLinks = () => {
    switch (role) {
      case 'admin':
        return [
          { path: '/admin/dashboard', label: 'Dashboard' },
          { path: '/admin/users', label: 'Users' },
          { path: '/admin/products', label: 'Products' },
          { path: '/admin/transactions', label: 'Transactions' },
        ];
      case 'farmer':
        return [
          { path: '/farmer/dashboard', label: 'Dashboard' },
          { path: '/farmer/products', label: 'My Products' },
          { path: '/farmer/add-product', label: 'Add Product' },
          { path: '/farmer/orders', label: 'Orders' },
        ];
      case 'buyer':
        return [
          { path: '/buyer/home', label: 'Home' },
          { path: '/buyer/cart', label: 'Cart' },
          { path: '/buyer/orders', label: 'My Orders' },
        ];
      default:
        return [];
    }
  };

  return (
    <nav className="bg-green-600 text-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <Link to="/" className="text-2xl font-bold">
            🌾 AgriBusiness Platform
          </Link>
          <div className="flex items-center space-x-6">
            {getLinks().map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="hover:text-green-200 transition"
              >
                {link.label}
              </Link>
            ))}
            <button
              onClick={handleLogout}
              className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded transition"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
