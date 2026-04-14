export interface ShippingStrategy {
  calculate(subtotal: number): number;
}

export class NormalShippingStrategy implements ShippingStrategy {
  calculate(subtotal: number) { return subtotal > 150 ? 0 : 8; }
}

export class ExpressShippingStrategy implements ShippingStrategy {
  calculate(subtotal: number) { return subtotal > 200 ? 5 : 18; }
}

export class PickupShippingStrategy implements ShippingStrategy {
  calculate() { return 0; }
}

export class FreeShippingStrategy implements ShippingStrategy {
  calculate() { return 0; }
}

export class ShippingFactory {
  static getStrategy(type: string, coupon: string): ShippingStrategy {
    if (coupon === 'FREESHIP') return new FreeShippingStrategy();
    
    switch (type) {
      case 'normal': return new NormalShippingStrategy();
      case 'express': return new ExpressShippingStrategy();
      case 'pickup': return new PickupShippingStrategy();
      default: return new NormalShippingStrategy();
    }
  }
}
