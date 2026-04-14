import type { CartItem, Product } from '../types';

export interface DiscountStrategy {
  calculate(subtotal: number, cart: CartItem[], getProduct: (id: number) => Product | undefined): number;
}

export class Promo10Strategy implements DiscountStrategy {
  calculate(subtotal: number) { return subtotal * 0.1; }
}

export class Promo20Strategy implements DiscountStrategy {
  calculate(subtotal: number) { return subtotal > 100 ? subtotal * 0.2 : 0; }
}

export class Book5Strategy implements DiscountStrategy {
  calculate(_subtotal: number, cart: CartItem[], getProduct: (id: number) => Product | undefined) {
    const hasBook = cart.some(item => {
      const p = getProduct(item.productId);
      return p?.category === 'books';
    });
    return hasBook ? 5 : 0;
  }
}

export class FreeShipDiscountStrategy implements DiscountStrategy {
  calculate() { return 0; }
}

export class DefaultDiscountStrategy implements DiscountStrategy {
  calculate() { return 0; }
}

export class DiscountFactory {
  static getStrategy(coupon: string): DiscountStrategy {
    switch (coupon) {
      case 'PROMO10': return new Promo10Strategy();
      case 'PROMO20': return new Promo20Strategy();
      case 'BOOK5': return new Book5Strategy();
      case 'FREESHIP': return new FreeShipDiscountStrategy();
      default: return new DefaultDiscountStrategy();
    }
  }
}
