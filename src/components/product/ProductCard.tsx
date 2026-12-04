import { Shoe } from '../../type';
import './Product.css';

interface Props {
  product: Shoe;
  onClick: () => void;
}

export default function ProductCard({ product, onClick }: Props) {
  // Use first media image or placeholder
  const image = product.media?.[0]?.src || 'https://via.placeholder.com/300x300?text=No+Image';

  // Show price: if product.price exists, use it, else use priceRange.max
  const price = product.price ?? product.priceRange?.max ?? 0;

  return (
    <div className="product-card" onClick={onClick}>
      <div className="product-image-wrapper">
        <img src={image} alt={product.name} className="product-image" />
      </div>

      <div className="product-info">
        <h3>{product.name}</h3>
        <div className="price">${price}</div>
      </div>
    </div>
  );
}
