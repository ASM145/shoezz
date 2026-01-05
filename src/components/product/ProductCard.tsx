import React, { useState } from 'react';
import { Shoe } from '../../type';
import { useNavigate } from 'react-router-dom';
import './Product.css';

interface Props {
  shoe: Shoe;
  onAddToCart: (shoe: Shoe, size: number) => void;
}

const ProductCard = ({ shoe, onAddToCart }: Props) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedSize, setSelectedSize] = useState<number | null>(null);
  const navigate = useNavigate();

  const image = shoe.media.find(m => m.type === 'image');
  const sizes = [7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 12];

  const handleAddToCart = () => {
    if (selectedSize) {
      onAddToCart(shoe, selectedSize);
      setIsModalOpen(false);
    } else {
      alert('Please select a size before adding to cart.');
    }
  };

  const handleViewProduct = () => {
    setIsModalOpen(false);
    navigate(`/product/${shoe.id}`);
  };

  return (
    <>
      {/* Product Card */}
      <div className="product-card" onClick={() => setIsModalOpen(true)}>
        <div className="product-image-wrapper">
          {image && <img src={image.src} alt={shoe.name} className="product-image" />}
        </div>
        <div className="product-info">
          <h3>{shoe.name}</h3>
          <p className="price">${shoe.price}</p>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setIsModalOpen(false)}>×</button>
            <div className="modal-body">
              {image && <img src={image.src} alt={shoe.name} className="modal-image" />}
              <h2>{shoe.name}</h2>
              <p className="price">${shoe.price}</p>
              <p className="description">{shoe.description}</p>

              <div className="sizes">
                <strong>Select Size:</strong>
                <div className="size-buttons">
                  {sizes.map(size => (
                    <button
                      key={size}
                      className={`size-btn ${selectedSize === size ? 'selected' : ''}`}
                      onClick={() => setSelectedSize(size)}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              <div className="modal-actions">
                <button className="add-to-cart-btn" onClick={handleAddToCart}>
                  Add to Cart
                </button>
                <button className="view-product-btn" onClick={handleViewProduct}>
                  View Product
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ProductCard;
