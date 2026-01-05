import React, { useEffect, useState, useContext } from 'react';
import { useParams } from 'react-router-dom';
import ProductDetail from './ProductDetail';
import { productApi } from '../../api/api';
import { Shoe } from '../../type';
import { CartContext } from '../cart/CartContext';

const ProductDetailWrapper: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Shoe | null>(null);
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    if (id) {
      productApi.getShoeById(Number(id))
        .then(setProduct)
        .catch(() => setProduct(null));
    }
  }, [id]);

  if (!product) return <p style={{ padding: '2rem' }}>Product not found.</p>;

  return <ProductDetail product={product} onAddToCart={addToCart} />;
};

export default ProductDetailWrapper;
