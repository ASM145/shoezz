// src/type.ts

/* ================= AUTH ================= */

export interface LoginData {
  email: string;
  password: string;
  captcha?: string | null; // optional for captcha token
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  captcha?: string | null; // optional for captcha token
}

/* ================= MEDIA ================= */

export type Media = {
  type: 'image' | 'video';
  src: string;
};

/* ================= PRODUCT / SHOE ================= */

export type Shoe = {
  id: number;
  name: string;
  price: string;            // keep string for API compatibility
  description?: string;     // optional (safe for existing data)
  sizes?: number[];          // optional (fallback handled in UI)
  media: Media[];
};

/* ================= CART ================= */

export interface CartItem {
  shoe: Shoe;
  size: number;
  quantity: number;
}

/* ================= LEGACY / OPTIONAL ================= */

export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  quantity?: number;
}

export interface CartItemType extends Product {
  quantity: number;
}

export interface ForgotPasswordData {
  email: string;
}

export interface ResetPasswordData {
  token: string;
  password: string;
}

