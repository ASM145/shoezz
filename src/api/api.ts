// src/api/api.ts
import axios from 'axios';
import {
  LoginData,
  RegisterData,
  Shoe,
  CartItemType,
  ForgotPasswordData,
  ResetPasswordData,
} from '../type';

const api = axios.create({
  baseURL: 'http://localhost:3001',
  headers: {
    'Content-Type': 'application/json',
  },
});

// ---------- AUTH API ----------
export const authApi = {
  login: async (data: LoginData) => {
    try {
      const response = await api.post('api/auth/login', data);
      return response.data;
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Login failed');
    }
  },

  register: async (data: RegisterData) => {
    try {
      const response = await api.post('api/auth/register', data);
      return response.data;
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Registration failed');
    }
  },

  // 🔐 FORGOT PASSWORD (Send recovery email)
  forgotPassword: async (data: ForgotPasswordData) => {
    try {
      const response = await api.post('api/auth/forgot-password', data);
      return response.data;
    } catch (error: any) {
      throw new Error(
        error.response?.data?.message || 'Failed to send recovery email'
      );
    }
  },

  // 🔑 RESET PASSWORD (Set new password)
  resetPassword: async (data: ResetPasswordData) => {
    try {
      const response = await api.post('api/auth/reset-password', data);
      return response.data;
    } catch (error: any) {
      throw new Error(
        error.response?.data?.message || 'Failed to reset password'
      );
    }
  },
};

// ---------- PRODUCTS API ----------
export const productApi = {
  getAllShoes: async (): Promise<Shoe[]> => {
    try {
      const response = await api.get('/shoes');
      return response.data;
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Failed to fetch shoes');
    }
  },

  getShoeById: async (id: number): Promise<Shoe> => {
    try {
      const response = await api.get(`/shoes/${id}`);
      return response.data;
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Failed to fetch shoe');
    }
  },
};

// ---------- CART API ----------
export const cartApi = {
  getCartItems: async (): Promise<CartItemType[]> => {
    try {
      const response = await api.get('/cart');
      return response.data;
    } catch (error: any) {
      throw new Error(
        error.response?.data?.message || 'Failed to fetch cart items'
      );
    }
  },

  addToCart: async (item: CartItemType) => {
    try {
      const response = await api.post('/cart', item);
      return response.data;
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Failed to add to cart');
    }
  },

  updateCartItem: async (id: number, quantity: number) => {
    try {
      const response = await api.put(`/cart/${id}`, { quantity });
      return response.data;
    } catch (error: any) {
      throw new Error(
        error.response?.data?.message || 'Failed to update cart item'
      );
    }
  },

  removeCartItem: async (id: number) => {
    try {
      const response = await api.delete(`/cart/${id}`);
      return response.data;
    } catch (error: any) {
      throw new Error(
        error.response?.data?.message || 'Failed to remove cart item'
      );
    }
  },
};

export default api;
