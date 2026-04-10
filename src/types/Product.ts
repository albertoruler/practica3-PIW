export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  image: string;
  images: string[];
  category: string;
  brand: string;
  stock: number;
}

export interface ProductDetailResponse {
  id: number;
  title: string;
  description: string;
  price: number;
  image: string;
  images: string[];
  category: string;
  brand: string;
  stock: number;
}

export interface ProductListResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}
