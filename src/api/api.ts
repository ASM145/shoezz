// src/api/api.ts
import axios from 'axios';
import {
  LoginData,
  RegisterData,
  ForgotPasswordData,
  ResetPasswordData,
  ProductFilters,
  PaginatedProducts,
  FilterOptions,
  Shoe,
  Brand,
  Category,
} from '../type';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001/api/v1',
  headers: { 'Content-Type': 'application/json' },
});

/* ================= AUTH API ================= */

export const authApi = {
  login: (data: LoginData) => api.post('/auth/login', data).then(res => res.data),
  register: (data: RegisterData) => api.post('/auth/register', data).then(res => res.data),
  forgotPassword: (data: ForgotPasswordData) =>
    api.post('/auth/forgot-password', data).then(res => res.data),
  resetPassword: (data: ResetPasswordData) =>
    api.post('/auth/reset-password', data).then(res => res.data),

  getOAuthUrl: (provider: 'google' | 'github' | 'linkedin', redirectPath: string) => {
    const baseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001/api/v1';
    return `${baseUrl}/auth/oauth/${provider}?redirect=${encodeURIComponent(redirectPath)}`;
  },
};

/* ================= PRODUCTS API ================= */

export const productApi = {
  // ✅ ONE products API – filtered view of same dataset
  getAllProducts: async (filters?: ProductFilters): Promise<PaginatedProducts> => {
    const params = new URLSearchParams();

    if (filters?.page) params.append('page', String(filters.page));
    if (filters?.limit) params.append('limit', String(filters.limit));

    if (filters?.brands?.length) {
      params.append('brands', filters.brands.join(','));
    }

    if (filters?.categories?.length) {
      params.append('categories', filters.categories.join(','));
    }

    if (filters?.search) params.append('search', filters.search);
    if (filters?.isFeatured !== undefined) {
      params.append('isFeatured', String(filters.isFeatured));
    }

    if (filters?.sortBy) params.append('sortBy', filters.sortBy);
    if (filters?.sortOrder) params.append('sortOrder', filters.sortOrder);

    const response = await api.get('/products', { params });

    const payload = response.data;

    // Supports array OR paginated response
    if (Array.isArray(payload)) {
      const total = payload.length;
      const limit = filters?.limit || 20;
      return {
        products: payload,
        total,
        page: filters?.page || 1,
        limit,
        totalPages: Math.ceil(total / limit),
      };
    }

    return {
      products: payload.products ?? [],
      total: payload.total ?? 0,
      page: payload.page ?? 1,
      limit: payload.limit ?? 20,
      totalPages: payload.totalPages ?? 1,
    };
  },

  // Featured
  getFeaturedProducts: async (limit = 8): Promise<Shoe[]> => {
    const res = await api.get('/products/featured', { params: { limit } });
    return res.data.products || res.data;
  },

  // ✅ Filter options from SAME products domain
  getFilterOptions: async (): Promise<FilterOptions> => {
    try {
      const res = await api.get('/products/filters/all');
      return res.data;
    } catch {
      // 🔥 Fallback: derive from products
      const res = await api.get<Shoe[]>('/products');
      const brandsMap = new Map<string, Brand>();
      const categoriesMap = new Map<string, Category>();
      const sizes = new Set<string>();
      const colors = new Set<string>();

      res.data.forEach(p => {
        if (p.brand) brandsMap.set(p.brand.id, p.brand);
        if (p.category) categoriesMap.set(p.category.id, p.category);
        p.availableSizes?.forEach(size => sizes.add(size));
        p.availableColors?.forEach(color => colors.add(color));
      });

      return {
        brands: Array.from(brandsMap.values()),
        categories: Array.from(categoriesMap.values()),
        sizes: Array.from(sizes),
        colors: Array.from(colors),
      };
    }
  },

  getProductById: async (id: string | number): Promise<Shoe> => {
    const res = await api.get(`/products/${id}`);
    return res.data;
  },
};

export default api; 