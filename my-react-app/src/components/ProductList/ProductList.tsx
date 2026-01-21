import { ProductCard } from '../ProductCard/ProductCard';
import type { Product } from '../../types';
import './ProductList.css';

interface ProductListProps {
  products: Product[];
  onAddToBasket: (productCode: string) => void;
}

export function ProductList({ products, onAddToBasket }: ProductListProps) {
  return (
    <section className="products-section">
      <h2>Products</h2>
      <div className="products-grid">
        {products.map(product => (
          <ProductCard
            key={product.code}
            product={product}
            onAddToBasket={onAddToBasket}
          />
        ))}
      </div>
    </section>
  );
}
