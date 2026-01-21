import { BasketConfig, Product, DeliveryRule, Offer } from './types';

// Shopping basket class for managing products, offers, and delivery charges
export class Basket {
  private items: string[] = [];
  private products: Map<string, Product>;
  private deliveryRules: DeliveryRule[];
  private offers: Offer[];

  constructor(config: BasketConfig) {
    this.products = new Map(
      config.products.map(product => [product.code, product])
    );
    this.deliveryRules = [...config.deliveryRules].sort((a, b) => b.minAmount - a.minAmount);
    this.offers = config.offers;
  }

  // Add a product to the basket by product code
  add(productCode: string): void {
    if (!this.products.has(productCode)) {
      throw new Error(`Product with code ${productCode} not found in catalog`);
    }
    this.items.push(productCode);
  }

  // Calculate total cost including products, discounts, and delivery
  total(): number {
    const subtotal = this.items.reduce((sum, code) => {
      const product = this.products.get(code);
      return sum + (product?.price || 0);
    }, 0);

    const discount = this.calculateDiscount();
    const orderValue = subtotal - discount;
    const deliveryCost = this.calculateDeliveryCost(orderValue);
    const total = subtotal - discount + deliveryCost;

    return Math.round(total * 100) / 100;
  }

  // Calculate total discount from all applicable offers
  private calculateDiscount(): number {
    return this.offers.reduce((totalDiscount, offer) => {
      return totalDiscount + offer.apply([...this.items]);
    }, 0);
  }

  // Calculate delivery cost based on order value after discounts
  private calculateDeliveryCost(orderValue: number): number {
    const applicableRule = this.deliveryRules.find(
      rule => orderValue >= rule.minAmount
    );
    return applicableRule?.cost || 0;
  }

  // Get a copy of current items in the basket
  getItems(): string[] {
    return [...this.items];
  }

  // Remove an item from the basket by index
  remove(index: number): void {
    if (index < 0 || index >= this.items.length) {
      throw new Error(`Index ${index} is out of bounds`);
    }
    this.items.splice(index, 1);
  }

  // Clear all items from the basket
  clear(): void {
    this.items = [];
  }

  // Get the number of items in the basket
  getItemCount(): number {
    return this.items.length;
  }
}
