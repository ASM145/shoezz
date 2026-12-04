import { Shoe } from '../../type';
import ProductCard from './ProductCard';
import './Product.css';

interface Props {
  products: Shoe[];
  onCardClick: (product: Shoe) => void;
}

export default function ProductGrid({ products, onCardClick }: Props) {
  if (!products || products.length === 0) {
    return <p style={{ padding: '1rem' }}>No products available.</p>;
  }

  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard
          key={String(product.id)}
          product={product}
          onClick={() => onCardClick(product)}
        />
      ))}
    </div>
  );
}
