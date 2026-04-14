export type UserRole = 'guest' | 'customer' | 'admin';

export type Product = {
  id: number;
  name: string;
  category: 'tech' | 'home' | 'books';
  stock: number;
  price: number;
  description: string;
};

export type CartItem = {
  productId: number;
  qty: number;
};
