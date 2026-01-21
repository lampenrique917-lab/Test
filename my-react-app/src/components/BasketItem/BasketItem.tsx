import type { Product } from '../../types';
import './BasketItem.css';

interface BasketItemProps {
  product: Product;
  onRemove: () => void;
}

export function BasketItem({ product, onRemove }: BasketItemProps) {
  return (
    <div className="basket-item">
      <span className="basket-item-name">{product.name}</span>
      <div className="basket-item-right">
        <span className="basket-item-price">${product.price.toFixed(2)}</span>
        <button
          onClick={onRemove}
          className="remove-button"
          aria-label={`Remove ${product.name} from basket`}
        >
          ×
        </button>
      </div>
    </div>
  );
}
