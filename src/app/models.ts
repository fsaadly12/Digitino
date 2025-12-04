// src/app/models.ts
export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  category: string;    // 'games'|'ebooks'|'cards'
  tags: string[];      // ['ps','gift']
  stock: number;
  image?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}
export interface OrderItem {
  productId: string;
  title: string;
  price: number;
  quantity: number;
}

export interface Order {
  id: string;
  name: string;
  email: string;
  phone?: string;
  address?: string;
  items: OrderItem[];
  total: number;
  createdAt: string;
  status: 'pending' | 'confirmed' | 'cancelled';
}

