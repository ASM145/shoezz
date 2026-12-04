import { useParams } from 'react-router-dom';
import ProductDetail from './ProductDetail';

const ProductDetailWrapper: React.FC = () => {
  const { id } = useParams<{ id: string }>();

  if (!id) {
    return (
      <main style={{ padding: '2rem' }}>
        <p>Invalid product ID.</p>
      </main>
    );
  }

  return (
    <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1rem' }}>
      <ProductDetail />
    </main>
  );
};

export default ProductDetailWrapper;
