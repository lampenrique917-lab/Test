import { basketConfig } from '../../config';
import './InfoBox.css';

export function InfoBox() {
  return (
    <div className="info-box">
      <h3>Special Offers</h3>
      <ul>
        {basketConfig.offers.map((offer, index) => (
          <li key={index}>{offer.description}</li>
        ))}
      </ul>
      <h3>Delivery Charges</h3>
      <ul>
        <li>Orders under $50: $4.95</li>
        <li>Orders $50-$89.99: $2.95</li>
        <li>Orders $90+: Free delivery</li>
      </ul>
    </div>
  );
}
