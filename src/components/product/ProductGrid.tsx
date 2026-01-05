import { Shoe } from '../../type';
import ProductCard from './ProductCard';
import './Product.css';

interface Props {
  products: Shoe[];
  onAddToCart: (shoe: Shoe, size: number) => void;
}

const ProductGrid = ({ products, onAddToCart }: Props) => {
  return (
    <div className="product-grid">
      {products.map((shoe) => (
        <ProductCard
          key={shoe.id}
          shoe={shoe}
          onAddToCart={onAddToCart}
        />
      ))}
    </div>
  );
};

export default ProductGrid;
