import { storeRepository } from '../../domain/repositories/StoreRepository';
import { DiscountFactory } from '../../domain/strategies/DiscountStrategy';
import { ShippingFactory } from '../../domain/strategies/ShippingStrategy';
import type { Product } from '../../domain/types';

export class ShopFacade {
  
  static addToCart(productId: number, currentRole: string): string {
    if (currentRole === 'guest') return 'Please login before adding products.';
    
    const product = storeRepository.getProduct(productId);
    if (!product) return 'Product not found.';
    if (product.stock <= 0) return 'No stock available.';

    storeRepository.updateStock(productId, -1);
    storeRepository.addCartItem(productId, 1);
    storeRepository.logAudit(`added to cart: ${product.name}`);
    return `${product.name} added to cart.`;
  }

  static removeFromCart(productId: number): string {
    const product = storeRepository.getProduct(productId);
    if (product) {
      storeRepository.updateStock(productId, 1);
    }
    storeRepository.removeCartItem(productId);
    storeRepository.logAudit(`removed from cart productId=${productId}`);
    return 'Item removed from cart.';
  }

  static calculateSubtotal(): number {
    const cart = storeRepository.getCart();
    return cart.reduce((acc, item) => {
      const p = storeRepository.getProduct(item.productId);
      return acc + (p ? p.price * item.qty : 0);
    }, 0);
  }

  static calculateDiscount(subtotal: number, coupon: string): number {
    const strategy = DiscountFactory.getStrategy(coupon);
    return strategy.calculate(subtotal, storeRepository.getCart(), (id) => storeRepository.getProduct(id));
  }

  static calculateShipping(subtotal: number, shippingType: string, coupon: string): number {
    const strategy = ShippingFactory.getStrategy(shippingType, coupon);
    return strategy.calculate(subtotal);
  }

  static placeOrder(coupon: string, shippingType: string): { message: string; success: boolean } {
    const cart = storeRepository.getCart();
    if (cart.length === 0) return { message: 'Cart is empty.', success: false };

    const subtotal = ShopFacade.calculateSubtotal();
    const discount = ShopFacade.calculateDiscount(subtotal, coupon);
    const shipping = ShopFacade.calculateShipping(subtotal, shippingType, coupon);
    const total = subtotal - discount + shipping;

    storeRepository.logAudit(`order placed | subtotal=${subtotal} discount=${discount} shipping=${shipping} total=${total}`);
    storeRepository.clearCart();
    
    return { message: `Order created successfully. Total: $${total.toFixed(2)}`, success: true };
  }

  static createProduct(name: string, category: string, price: string, stock: string, currentRole: string): string {
    if (currentRole !== 'admin') return 'Only admin can create products.';
    if (!name || !price || !stock) return 'All product fields are required.';

    const parsedPrice = Number(price);
    const parsedStock = Number(stock);
    if (Number.isNaN(parsedPrice) || Number.isNaN(parsedStock)) return 'Price and stock must be numbers.';

    storeRepository.addProduct({
      id: Math.floor(Math.random() * 90000),
      name,
      category: category as Product['category'],
      stock: parsedStock,
      price: parsedPrice,
      description: `New ${category} product created by admin.`,
    });

    storeRepository.logAudit(`product created: ${name}`);
    return 'Product created.';
  }
}
