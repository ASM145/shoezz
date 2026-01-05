import React from 'react';
import { Shoe } from '../../type';

interface Props {
  product: Shoe;
  onAddToCart: (shoe: Shoe, size: number) => void;
}

const ProductDetail: React.FC<Props> = ({ product, onAddToCart }) => {
  const handleAddToCart = () => {
    const size = prompt('Enter size to add to cart:');
    if (size) onAddToCart(product, Number(size));
  };

  return (
    <div style={{ maxWidth: '800px', margin: '2rem auto', padding: '1rem' }}>
      <h1>{product.name}</h1>
      <p><strong>Product ID:</strong> {product.id}</p>
      <p className="price">${product.price}</p>
      <p>{product.description}</p>
      {product.media.map((m, i) => m.type === 'image' && (
        <img key={i} src={m.src} alt={product.name} style={{ maxWidth: '100%', margin: '1rem 0' }} />
      ))}
      <button
        style={{
          padding: '10px 20px',
          background: '#6fcf97',
          color: 'white',
          border: 'none',
          borderRadius: '6px',
          cursor: 'pointer',
        }}
        onClick={handleAddToCart}
      >
        Add to Cart
      </button>
    </div>
  );
};

export default ProductDetail;
