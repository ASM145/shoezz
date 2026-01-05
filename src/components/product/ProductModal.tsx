import { useState } from 'react';
import { Shoe } from '../../type';
import './Product.css';

interface Props {
  shoe: Shoe;
  onClose: () => void;
  onAddToCart: (shoe: Shoe, size: number) => void;
}

const sizes = [7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 12];

const ProductModal = ({ shoe, onClose, onAddToCart }: Props) => {
  const [selectedSize, setSelectedSize] = useState<number | null>(null);
  const image = shoe.media.find(m => m.type === 'image');

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        {image && <img src={image.src} alt={shoe.name} />}

        <h2>{shoe.name}</h2>
        <p><strong>${shoe.price}</strong></p>
        <p>{shoe.description}</p>

        <div style={{ margin: '1rem 0' }}>
          <strong>Size:</strong>
          <div style={{ display: 'flex', flexWrap: 'wrap', marginTop: '6px' }}>
            {sizes.map(size => (
              <button
                key={size}
                onClick={() => setSelectedSize(size)}
                style={{
                  margin: '4px',
                  padding: '6px 12px',
                  border: '1px solid #ccc',
                  background: selectedSize === size ? '#6fcf97' : 'white',
                  color: selectedSize === size ? 'white' : 'black',
                  borderRadius: '4px',
                  cursor: 'pointer',
                }}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          <button
            onClick={() =>
              selectedSize
                ? onAddToCart(shoe, selectedSize)
                : alert('Select a size')
            }
            style={{ flex: 1 }}
          >
            Add to Cart
          </button>

          <button
            onClick={() => alert('Navigate to product page')}
            style={{ flex: 1 }}
          >
            View Product
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;
