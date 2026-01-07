import { useState } from "react";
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
  const [mobileMenu, setMobileMenu] = useState(false);

  return (
    <nav className="nav">
      <div className="nav-box">
        {/* Logo + Hamburger */}
        <div className="nav-left">
          <Link to="/home" className="logo" data-text="ShoezZ">ShoezZ</Link>

          {/* Hamburger for mobile */}
          <div 
            className={`hamburger ${mobileMenu ? "active" : ""}`} 
            onClick={() => setMobileMenu(!mobileMenu)}
          >
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>

        {/* Links */}
        <ul className={`links ${mobileMenu ? "active" : ""}`}>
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
        </ul>

        {/* Cart stays right */}
        <Link to="/cart" className="cart">Cart</Link>
      </div>
    </nav>
  );
}
