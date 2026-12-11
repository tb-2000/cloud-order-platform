export interface Product {
  id: number;
  name: string;
  description: string | null;
  price: number;
  stock: number;
  createdAt: string;
}

export interface ProductRequest {
  name: string;
  description: string | null;
  price: number;
  stock: number;
}

export interface StockUpdateRequest {
  stock: number;
}