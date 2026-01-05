import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import AuthPage from './components/Auth/AuthPage';
import Home from './components/pages/Home';
import CartPage from './components/cart/CartPage';
import Navbar from './components/layout/Navbar';
import ProductDetailWrapper from './components/product/ProductDetailWrapper';
import ErrorPage from './components/pages/ErrorPage';
import ResetPassword from "./components/Auth/ResetPassword";

import { CartProvider } from './components/cart/CartContext';

import './styles/theme.css';

const App: React.FC = () => {
  return (
    <CartProvider>
      <Router>
        <Routes>
          {/* Redirect root to login */}
          <Route path="/" element={<Navigate to="/login" />} />

          {/* Auth page */}
          <Route path="/login" element={<AuthPage />} />

          {/* Home page with Navbar */}
          <Route
            path="/home"
            element={
              <>
                <Navbar />
                <Home />
              </>
            }
          />

          {/* Cart page with Navbar */}
          <Route
            path="/cart"
            element={
              <>
                <Navbar />
                <CartPage />
              </>
            }
          />

          {/* Product Detail page with Navbar */}
          <Route
            path="/product/:id"
            element={
              <>
                <Navbar />
                <ProductDetailWrapper />
              </>
            }
          />

          {/* Catch-all route for any unmatched URL */}
          <Route
            path="*"
            element={
              <>
                <ErrorPage />
              </>
            }
          />
          <Route path="/reset-password" element={<ResetPassword />} />
        </Routes>
  
      </Router>
    </CartProvider>
  );
};

export default App;
