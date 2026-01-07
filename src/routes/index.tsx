import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import AuthPage from '../components/Auth/AuthPage';
import ResetPassword from '../components/Auth/ResetPassword';
import Home from '../components/pages/Home';
import CartPage from '../components/cart/CartPage';
import ProductDetailWrapper from '../components/product/ProductDetailWrapper';
import ErrorPage from '../components/pages/ErrorPage';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer'; 
import '../styles/theme.css';

const AppRoutes: React.FC = () => {
  return (
    <Routes>
      {/* Redirect root "/" to login */}
      <Route path="/" element={<Navigate to="/login" />} />

      {/* Auth page */}
      <Route path="/login" element={<AuthPage />} caseSensitive />
      <Route path="/login/*" element={<ErrorPage />} />

      {/* Reset password */}
      <Route path="/reset-password" element={<ResetPassword />} caseSensitive />
      <Route path="/reset-password/*" element={<ErrorPage />} />

      {/* Home page */}
      <Route
        path="/home"
        element={
          <>
            <Navbar />
            <Home />
            <Footer /> {/* added footer */}
          </>
        }
        caseSensitive
      />
      <Route path="/home/*" element={<ErrorPage />} />

      {/* Cart page */}
      <Route
        path="/cart"
        element={
          <>
            <Navbar />
            <CartPage />
            <Footer /> {/* added footer */}
          </>
        }
        caseSensitive
      />
      <Route path="/cart/*" element={<ErrorPage />} />

      {/* Product Detail page */}
      <Route
        path="/product/:id"
        element={
          <>
            <Navbar />
            <ProductDetailWrapper />
            <Footer /> {/* added footer */}
          </>
        }
        caseSensitive
      />
      <Route path="/product/:id/*" element={<ErrorPage />} />

      {/* Catch-all route */}
      <Route path="*" element={<ErrorPage />} />
    </Routes>
  );
};

export default AppRoutes;
