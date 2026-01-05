import { useEffect, useState, useContext } from 'react';
import { Shoe } from '../../type';
import ProductGrid from '../product/ProductGrid';
import { productApi } from '../../api/api';
import { CartContext } from '../cart/CartContext';
import './Home.css';
import homeImg from '../../styles/home.png';
const sampleShoe: Shoe = {
  id: 0,
  name: 'Sample Air Max',
  price: '$100',
  media: [
    {
      type: 'image',
      src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTeQPBD4Jpbr_3T933JqTLnanqxQSr1sBM1vQ&s',
    },
  ],
};

const Home = () => {
  const [products, setProducts] = useState<Shoe[]>([sampleShoe]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    productApi
      .getAllShoes()
      .then(shoes => setProducts(shoes.length ? shoes : [sampleShoe]))
      .catch(() => setProducts([sampleShoe]))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p style={{ padding: '2rem' }}>Loading products...</p>;

  return (
    <main className="home-main">
      {/* Intro Section */}
      <section className="intro-section">
        <div className="intro-text">
          <h2>Welcome to ShoezZ</h2>
          <p>
            At Shoezz, we bring you the latest and greatest in footwear fashion. From classic designs
            to the newest trends, our curated collection ensures quality, style, and comfort for every step you take.
          </p>
        </div>
        <div className="intro-image">
          <img
            src={homeImg} 
            alt="Shoe illustration"
          />
        </div>
      </section>

      {/* Latest Shoes Section */}
      <section className="latest-shoes">
        <h1>Latest Shoes</h1>
        <div className="products-wrapper">
          <ProductGrid products={products} onAddToCart={addToCart} />
        </div>
      </section>
    </main>
  );
};

export default Home;
