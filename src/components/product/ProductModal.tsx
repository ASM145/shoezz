import { Shoe } from '../../type';
import ProductDetail from './ProductDetail';
import './Product.css';

interface Props {
  product: Shoe | null;
  open: boolean;
  onClose: () => void;
  onAddToCart?: (shoe: Shoe, size: number) => void; // optional
}

export default function ProductModal({
  product,
  open,
  onClose,
}: Props) {
  if (!open || !product) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <button className="modal-close" onClick={onClose}>
          ✕
        </button>

        {/* Just display the product for now */}
        <ProductDetail product={product} />
      </div>
    </div>
  );
}
