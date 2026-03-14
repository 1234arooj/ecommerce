import api from './api';

export const productService = {
  // Get all products with filters
  async getProducts(params = {}) {
    const response = await api.get('/products', { params });
    return response.data;
  },

  // Get single product by ID
  async getProductById(id) {
    const response = await api.get(`/products/${id}`);
    return response.data;
  },

  // Get products by category
  async getProductsByCategory(category, limit = 10) {
    const response = await api.get(`/products/category/${category}?limit=${limit}`);
    return response.data;
  },

  // Get featured products
  async getFeaturedProducts() {
    const response = await api.get('/products/featured');
    return response.data;
  },

  // Get top products (alias for featured, used in Home.js)
  async getTopProducts() {
    const response = await api.get('/products/featured');
    return response.data;
  },

  // Get bestseller products
  async getBestsellerProducts() {
    const response = await api.get('/products/bestsellers');
    return response.data;
  },

  // Get new arrivals
  async getNewArrivals() {
    const response = await api.get('/products/new');
    return response.data;
  },

  // Get all categories
  async getCategories() {
    const response = await api.get('/products/categories');
    return response.data;
  }
};