import { useState, useMemo, useCallback } from 'react';
import { Basket } from '../Basket';
import { basketConfig } from '../config';
import type { Product } from '../types';

// Custom hook for managing basket state and operations
export function useBasket() {
  const basket = useMemo(() => new Basket(basketConfig), []);
  const [items, setItems] = useState<string[]>([]);
  const [total, setTotal] = useState<number>(0);

  // Add a product to the basket
  const addProduct = useCallback((productCode: string) => {
    basket.add(productCode);
    const newItems = basket.getItems();
    setItems(newItems);
    setTotal(basket.total());
  }, [basket]);

  // Remove an item from the basket by index
  const removeItem = useCallback((index: number) => {
    basket.remove(index);
    const newItems = basket.getItems();
    setItems(newItems);
    setTotal(basket.total());
  }, [basket]);

  // Clear all items from the basket
  const clearBasket = useCallback(() => {
    basket.clear();
    setItems([]);
    setTotal(0);
  }, [basket]);

  // Get product by code
  const getProduct = useCallback((code: string): Product | undefined => {
    return basketConfig.products.find(p => p.code === code);
  }, []);

  return {
    items,
    total,
    addProduct,
    removeItem,
    clearBasket,
    getProduct,
  };
}
