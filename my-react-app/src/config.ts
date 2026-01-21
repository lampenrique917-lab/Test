import { BasketConfig } from './types';

// Configuration for products, delivery rules, and special offers
export const basketConfig: BasketConfig = {
  products: [
    { code: 'R01', name: 'Red Widget', price: 32.95 },
    { code: 'G01', name: 'Green Widget', price: 24.95 },
    { code: 'B01', name: 'Blue Widget', price: 7.95 },
  ],

  deliveryRules: [
    { minAmount: 90, cost: 0 },
    { minAmount: 50, cost: 2.95 },
    { minAmount: 0, cost: 4.95 },
  ],

  offers: [
    {
      productCode: 'R01',
      description: 'Buy one red widget, get the second half price',
      // Calculate discount for red widget pairs (50% off second item)
      apply: (items: string[]): number => {
        const redWidgetCount = items.filter(code => code === 'R01').length;
        const pairs = Math.floor(redWidgetCount / 2);
        const discountPerPair = 32.95 * 0.5;
        return pairs * discountPerPair;
      },
    },
  ],
};
