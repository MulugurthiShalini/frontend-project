import React from 'react';

// Reusable Footer component
const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white mt-auto">
      <div className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <h3 className="text-lg font-bold mb-2">About Us</h3>
            <p className="text-gray-400 text-sm">
              Empowering farmers to create value-added products and connect with global buyers.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-2">Quick Links</h3>
            <ul className="text-gray-400 text-sm space-y-1">
              <li>Privacy Policy</li>
              <li>Terms of Service</li>
              <li>Contact Us</li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-2">Contact</h3>
            <p className="text-gray-400 text-sm">
              Email: support@agribusiness.com<br />
              Phone: +91 1800-123-4567
            </p>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-6 pt-4 text-center text-gray-400 text-sm">
          © 2024 AgriBusiness Platform. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
