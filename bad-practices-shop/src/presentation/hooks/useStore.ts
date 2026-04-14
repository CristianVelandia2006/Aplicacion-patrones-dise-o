import { useState, useEffect } from 'react';
import { storeRepository } from '../../domain/repositories/StoreRepository';

export function useStore() {
  const [, setStamp] = useState(0);

  useEffect(() => {
    return storeRepository.subscribe(() => {
      setStamp(s => s + 1);
    });
  }, []);

  return {
    products: storeRepository.getProducts(),
    cart: storeRepository.getCart(),
    audit: storeRepository.getAudit(),
    getProduct: (id: number) => storeRepository.getProduct(id),
  };
}
