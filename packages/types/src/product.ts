export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  images: string[];
  stock: number;
  category: string;
  createdAt: Date;
}

export interface CreateProductDto {
  name: string;
  description: string;
  price: number;
  images: string[];
  stock: number;
  category: string;
}
