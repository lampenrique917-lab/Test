// Type definitions for the basket system

export interface Product {
  code: string;
  name: string;
  price: number;
}

export interface DeliveryRule {
  minAmount: number; // Minimum order amount for this rule
  cost: number;      // Delivery cost
}

export interface Offer {
  productCode: string;
  description: string;
  apply: (items: string[]) => number; // Calculates discount amount
}

export interface BasketConfig {
  products: Product[];
  deliveryRules: DeliveryRule[];
  offers: Offer[];
}
