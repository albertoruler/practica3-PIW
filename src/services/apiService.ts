import type { Product, ProductListResponse } from '../types/Product';

const API_BASE_URL = 'https://dummyjson.com';

// Mapea la respuesta de DummyJSON al formato esperado por la app
const mapDummyJsonProduct = (data: any): Product => ({
  id: data.id,
  title: data.title,
  description: data.description,
  price: data.price,
  image: data.thumbnail, // DummyJSON usa 'thumbnail' para la imagen principal
  images: data.images || [],
  category: data.category,
  brand: data.brand || '',
  stock: data.stock || 0,
});

export const apiService = {
  // Obtener todos los productos
  getAllProducts: async (limit: number = 30, skip: number = 0): Promise<ProductListResponse> => {
    const response = await fetch(`${API_BASE_URL}/products?limit=${limit}&skip=${skip}`);
    if (!response.ok) throw new Error('Failed to fetch products');
    const data = await response.json();
    return {
      products: data.products.map(mapDummyJsonProduct),
      total: data.total,
      skip: data.skip,
      limit: data.limit,
    };
  },

  // Obtener producto por ID
  getProductById: async (id: number): Promise<Product> => {
    const response = await fetch(`${API_BASE_URL}/products/${id}`);
    if (!response.ok) throw new Error('Failed to fetch product');
    const data = await response.json();
    return mapDummyJsonProduct(data);
  },

  // Buscar productos
  searchProducts: async (query: string): Promise<ProductListResponse> => {
    const response = await fetch(`${API_BASE_URL}/products/search?q=${encodeURIComponent(query)}`);
    if (!response.ok) throw new Error('Failed to search products');
    const data = await response.json();
    return {
      products: data.products.map(mapDummyJsonProduct),
      total: data.total,
      skip: data.skip,
      limit: data.limit,
    };
  },

  // Obtener productos por categoría
  getProductsByCategory: async (category: string): Promise<ProductListResponse> => {
    const response = await fetch(`${API_BASE_URL}/products/category/${category}`);
    if (!response.ok) throw new Error('Failed to fetch products by category');
    const data = await response.json();
    return {
      products: data.products.map(mapDummyJsonProduct),
      total: data.total,
      skip: data.skip,
      limit: data.limit,
    };
  },
};
