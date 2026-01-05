import { Link } from "react-router-dom";
import "./Navbar.css";

const brands = {
  mens: [
    "Nike", "Adidas", "Puma", "Reebok", "New Balance",
    "ASICS", "Fila", "Skechers", "Under Armour", "Vans",
    "Converse", "Jordan", "Woodland", "Bata", "Clarks"
  ],
  womens: [
    "Nike", "Adidas", "Puma", "Skechers", "Reebok",
    "Fila", "Catwalk", "Metro", "Aldo", "H&M",
    "Zara", "Steve Madden", "Crocs", "Bata"
  ],
  kids: [
    "Nike Kids", "Adidas Kids", "Puma Kids", "Skechers Kids",
    "Disney", "Marvel", "Lego", "Crocs Kids", "Bata Kids",
    "FirstCry"
  ]
};

export default function Navbar() {
  return (
    <nav className="nav">
      <div className="nav-box">
        <Link to="/home" className="logo">ShoezZ</Link>

        <ul className="links">
          <li><Link to="/home">Home</Link></li>

          {/* Mens Dropdown */}
          <li className="dropdown">
            <span>Mens</span>
            <div className="dropdown-menu">
              {brands.mens.map((brand, index) => (
                <Link key={index} to="/home">{brand}</Link>
              ))}
            </div>
          </li>

          {/* Womens Dropdown */}
          <li className="dropdown">
            <span>Womens</span>
            <div className="dropdown-menu">
              {brands.womens.map((brand, index) => (
                <Link key={index} to="/home">{brand}</Link>
              ))}
            </div>
          </li>

          {/* Kids Dropdown */}
          <li className="dropdown">
            <span>Kids</span>
            <div className="dropdown-menu">
              {brands.kids.map((brand, index) => (
                <Link key={index} to="/home">{brand}</Link>
              ))}
            </div>
          </li>

          <li><Link to="/login">Login</Link></li>
          <li><Link to="/cart" className="cart">Cart</Link></li>
        </ul>
      </div>
    </nav>
  );
}
