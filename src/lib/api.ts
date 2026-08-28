import { Product, Order, User } from '../types';

const INITIAL_PRODUCTS: Product[] = [
  { id: "1", name: "Tumbled Leather Tote Bag", price: 152300, category: "BAGS & LEATHER GOODS", image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&q=80&w=800", isNew: true },
  { id: "2", name: "Tumbled Leather Duffle", price: 253850, category: "BAGS & LEATHER GOODS", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=800", isNew: true },
  { id: "3", name: "Tumbled Leather Bi-Fold Wallet", price: 28600, category: "ACCESSORIES", image: "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&q=80&w=800", isNew: true },
  { id: "4", name: "Tumbled Leather Passport Holder", price: 25400, category: "ACCESSORIES", image: "https://images.unsplash.com/photo-1584916201218-f4242ceb4809?auto=format&fit=crop&q=80&w=800", isNew: true },
  { id: "5", name: "Classic Cotton Tee", price: 12000, category: "TEES & POLOS", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=800", isNew: false },
  { id: "6", name: "Wool Blend Sweater", price: 45000, category: "SWEATERS", image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&q=80&w=800", isNew: false },
  { id: "7", name: "Tailored Trousers", price: 32000, category: "PANTS", image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&q=80&w=800", isNew: false },
  { id: "8", name: "Canvas Sneakers", price: 22000, category: "FOOTWEAR", image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&q=80&w=800", isNew: true },
  { id: "9", name: "Heavyweight Hoodie", price: 35000, category: "SWEATSHIRTS", image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=800", isNew: false },
  { id: "10", name: "Oxford Button-Down", price: 24000, category: "SHIRTING", image: "https://images.unsplash.com/photo-1596755094514-f87e32f85e2c?auto=format&fit=crop&q=80&w=800", isNew: true },
  { id: "11", name: "Fleece Joggers", price: 28000, category: "SWEATPANTS", image: "https://images.unsplash.com/photo-1580906853149-f82f7601d205?auto=format&fit=crop&q=80&w=800", isNew: false },
  { id: "12", name: "Nylon Swim Shorts", price: 18000, category: "SHORTS", image: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?auto=format&fit=crop&q=80&w=800", isNew: false },
  { id: "13", name: "Quilted Jacket", price: 85000, category: "OUTERWEAR", image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&q=80&w=800", isNew: true },
  { id: "14", name: "Cotton Twill Cap", price: 15000, category: "HEADWEAR", image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&q=80&w=800", isNew: true }
];

// Helper to simulate network delay for realism
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const api = {
  getProducts: async (): Promise<Product[]> => {
    await delay(300);
    return INITIAL_PRODUCTS;
  },
  
  getProduct: async (id: string): Promise<Product> => {
    await delay(300);
    const product = INITIAL_PRODUCTS.find(p => p.id === id);
    if (!product) throw new Error("Product not found");
    return product;
  },
  
  createOrder: async (data: any): Promise<Order> => {
    await delay(500);
    const orders = JSON.parse(localStorage.getItem('jde_orders') || '[]');
    const newOrder = {
      ...data,
      id: `ord_${Math.random().toString(36).substr(2, 9)}`,
      status: 'Processing',
      createdAt: new Date().toISOString()
    };
    orders.push(newOrder);
    localStorage.setItem('jde_orders', JSON.stringify(orders));
    return newOrder;
  },
  
  getOrder: async (id: string): Promise<Order> => {
    await delay(300);
    const orders = JSON.parse(localStorage.getItem('jde_orders') || '[]');
    const order = orders.find((o: any) => o.id === id);
    if (!order) throw new Error("Order not found");
    return order;
  },
  
  register: async (data: any): Promise<User> => {
    await delay(500);
    const users = JSON.parse(localStorage.getItem('jde_users') || '[]');
    if (users.find((u: any) => u.email === data.email)) {
      throw new Error("User already exists");
    }
    const newUser = { id: `usr_${Date.now()}`, ...data };
    users.push(newUser);
    localStorage.setItem('jde_users', JSON.stringify(users));
    return { id: newUser.id, email: newUser.email, name: newUser.name };
  },
  
  login: async (data: any): Promise<User> => {
    await delay(500);
    const users = JSON.parse(localStorage.getItem('jde_users') || '[]');
    const user = users.find((u: any) => u.email === data.email && u.password === data.password);
    if (!user) throw new Error("Invalid credentials");
    return { id: user.id, email: user.email, name: user.name };
  }
};
