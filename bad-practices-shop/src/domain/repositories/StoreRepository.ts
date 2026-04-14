import type { Product, CartItem } from '../types';

type Listener = () => void;

class StoreRepository {
  private products: Product[];
  private cart: CartItem[];
  private audit: string[];
  private listeners: Listener[] = [];

  constructor() {
    this.products = [
      { id: 1, name: 'Aurora Headphones', category: 'tech', stock: 7, price: 89, description: 'Noise cancelling headphones for long sessions.' },
      { id: 2, name: 'Smart Desk Lamp', category: 'home', stock: 4, price: 45, description: 'RGB desk lamp with app control.' },
      { id: 3, name: 'Clean Architecture Notes', category: 'books', stock: 11, price: 25, description: 'A practical engineering notebook.' },
      { id: 4, name: 'Mini Mechanical Keyboard', category: 'tech', stock: 5, price: 120, description: 'Compact keyboard for travel and coding.' },
    ];
    this.cart = [];
    this.audit = [];
  }

  subscribe(listener: Listener) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  private notify() {
    for (const listener of this.listeners) {
      listener();
    }
  }

  getProducts() { return this.products; }
  getCart() { return this.cart; }
  getAudit() { return this.audit; }

  getProduct(id: number) { return this.products.find(p => p.id === id); }

  addProduct(product: Product) {
    this.products = [...this.products, product];
    this.notify();
  }

  updateStock(id: number, offset: number) {
    this.products = this.products.map(product => 
      product.id === id ? { ...product, stock: product.stock + offset } : product
    );
    this.notify();
  }

  addCartItem(productId: number, qty: number) {
    const existing = this.cart.find(c => c.productId === productId);
    if (existing) {
      this.cart = this.cart.map(c => 
        c.productId === productId ? { ...c, qty: c.qty + qty } : c
      );
    } else {
      this.cart = [...this.cart, { productId, qty }];
    }
    this.notify();
  }

  removeCartItem(productId: number) {
    const existing = this.cart.find(c => c.productId === productId);
    if (existing) {
      if (existing.qty - 1 <= 0) {
        this.cart = this.cart.filter(c => c.productId !== productId);
      } else {
        this.cart = this.cart.map(c => 
          c.productId === productId ? { ...c, qty: c.qty - 1 } : c
        );
      }
      this.notify();
    }
  }

  clearCart() {
    this.cart = [];
    this.notify();
  }

  logAudit(message: string) {
    this.audit = [...this.audit, message];
    this.notify();
  }
}

export const storeRepository = new StoreRepository();
