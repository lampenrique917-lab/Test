import type { Product } from '../../types';
import './ProductCard.css';

interface ProductCardProps {
  product: Product;
  onAddToBasket: (productCode: string) => void;
}

export function ProductCard({ product, onAddToBasket }: ProductCardProps) {
  return (
    <div className="product-card">
      <h3>{product.name}</h3>
      <p className="product-code">Code: {product.code}</p>
      <p className="product-price">${product.price.toFixed(2)}</p>
      <button
        onClick={() => onAddToBasket(product.code)}
        className="add-button"
      >
        Add to Basket
      </button>
    </div>
  );
}
