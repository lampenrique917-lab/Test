import { BasketItem } from '../BasketItem/BasketItem';
import { InfoBox } from '../InfoBox/InfoBox';
import type { Product } from '../../types';
import './Basket.css';

interface BasketProps {
  items: string[];
  total: number;
  getProduct: (code: string) => Product | undefined;
  onRemove: (index: number) => void;
  onClear: () => void;
}

export function Basket({ items, total, getProduct, onRemove, onClear }: BasketProps) {
  return (
    <section className="basket-section">
      <div className="basket-header">
        <h2>Your Basket</h2>
        {items.length > 0 && (
          <button onClick={onClear} className="clear-button">
            Clear Basket
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <p className="empty-basket">Your basket is empty</p>
      ) : (
        <>
          <div className="basket-items">
            {items.map((code, index) => {
              const product = getProduct(code);
              if (!product) return null;
              return (
                <BasketItem
                  key={`${code}-${index}`}
                  product={product}
                  onRemove={() => onRemove(index)}
                />
              );
            })}
          </div>
          <div className="basket-total">
            <strong>Total: ${total.toFixed(2)}</strong>
          </div>
        </>
      )}

      <InfoBox />
    </section>
  );
}
