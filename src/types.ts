export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
  isNew: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface User {
  id: string;
  email: string;
  name: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  shippingAddress: string;
  email: string;
  guest: boolean;
  status: string;
  createdAt: string;
}
