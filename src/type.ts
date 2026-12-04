/* ================= AUTH ================= */

export interface LoginData {
  email: string;
  password: string;
  captcha?: string | null;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  captcha?: string | null;
}

/* ================= MEDIA ================= */

export type Media = {
  type: 'image' | 'video';
  src: string;
};

/* ================= PRODUCT / SHOE ================= */

export interface Category {
  id: string;
  name: string;
}

export interface Brand {
  id: string;
  name: string;
}

export interface Shoe {
  id: string | number;
  name: string;
  description?: string | null;
  rating?: number | null;
  isFeatured?: boolean;
  createdAt?: string;
  brand?: Brand;
  category?: Category;
  priceRange?: { min: number; max: number };
  lowestPrice?: number;
  inStock?: boolean;
  variants?: any[]; // Can refine type if needed
  availableSizes?: string[];
  availableColors?: string[];
  media?: Media[];
  images?: Media[];
  price?: number;
  sizes?: (number | string)[];

}

/* ================= FILTERS ================= */

export interface ProductFilters {
  brands?: string[];
  categories?: string[];
  sizes?: string[];
  colors?: string[];
  minPrice?: number;
  maxPrice?: number;
  inStockOnly?: boolean;
  search?: string;
  isFeatured?: boolean;
  sortBy?: 'name' | 'price' | 'rating' | 'createdAt';
  sortOrder?: 'ASC' | 'DESC';
  page?: number;
  limit?: number;
}

export interface FacetItem {
  id?: string;
  name: string;
  count: number;
}

export interface FilterOptions {
  brands: Brand[];
  categories: Category[];
  sizes: string[];
  colors: string[];
}

export interface PaginatedProducts {
  products: Shoe[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  facets?: {
    brands: FacetItem[];
    categories: FacetItem[];
    sizes: FacetItem[];
    colors: FacetItem[];
  };
  priceRange?: { min: number; max: number };
}

/* ================= CART ================= */

export interface CartItem {
  shoe: Shoe;
  size: number | string;
  quantity: number;
}

/* ================= AUTH SUPPORT ================= */

export interface ForgotPasswordData {
  email: string;
}

export interface ResetPasswordData {
  token: string;
  password: string;
}
