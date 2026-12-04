import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { productApi } from '../../api/api';
import { Shoe } from '../../type';
import './Product.css';

interface Props {
  product?: Shoe;
}

export default function ProductDetail({ product: directProduct }: Props = {}) {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Shoe | null>(directProduct || null);
  const [selectedImage, setSelectedImage] = useState<string>(
    directProduct?.media?.[0]?.src || ''
  );
  const [loading, setLoading] = useState(!directProduct);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    // Only fetch if we don't have direct product
    if (directProduct || !id) return;

    const fetchProduct = async () => {
      setLoading(true);
      setError('');
      try {
        const res: Shoe = await productApi.getProductById(id);

        if (!res || Object.keys(res).length === 0) {
          throw new Error('Product not found');
        }

        // Normalize media
        const normalized: Shoe = {
          ...res,
          media: res.media?.length
            ? res.media.map((m) => ({ type: m.type === 'video' ? 'video' : 'image', src: m.src }))
            : [],
        };

        setProduct(normalized);
        setSelectedImage(normalized.media?.[0]?.src || '');
      } catch (err: any) {
        console.error('Failed to fetch product:', err);
        setError(err.response?.status === 404 ? 'Product not found' : 'Failed to load product');
        setProduct(null);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id, directProduct]);

  if (loading) return <div className="product-detail"><p>Loading product...</p></div>;
  if (error || !product) return <div className="product-detail"><p>{error || 'Product not found'}</p></div>;

  // Use lowestPrice first, fallback to priceRange.min
  const price = product.lowestPrice ?? product.priceRange?.min ?? 0;

  return (
    <div className="product-detail">
      <div className="product-detail__media">
        <img
          src={selectedImage || 'https://via.placeholder.com/600x600?text=No+Image'}
          alt={product.name}
          className="product-detail__image"
        />
        {product.media && product.media.length > 1 && (
          <div className="product-detail__gallery">
            {product.media.map((media, index) => (
              <div key={index} className="product-detail__gallery-item">
                <img
                  src={media.src}
                  alt={`${product.name} ${index + 1}`}
                  onClick={() => setSelectedImage(media.src)}
                  style={{ cursor: 'pointer' }}
                />
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="product-detail__content">
        <h1>{product.name}</h1>
        <p className="product-detail__price">${price}</p>

        {product.description && <p className="product-detail__description">{product.description}</p>}

        {product.sizes && product.sizes.length > 0 && (
          <div className="product-detail__sizes">
            <h2>Sizes</h2>
            <div className="size-buttons">
              {product.sizes.map((size) => (
                <button key={size} className="size-btn">{size}</button>
              ))}
            </div>
          </div>
        )}

        {product.brand && <p>Brand: {product.brand.name}</p>}
        {product.category && <p>Category: {product.category.name}</p>}
        {product.rating && <p>Rating: {product.rating}</p>}
      </div>
    </div>
  );
}
