// src/components/Navbar.tsx
import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { productApi } from "../../api/api";
import { Brand } from "../../type";
import "./Navbar.css";

export default function Navbar() {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [isTop, setIsTop] = useState(true);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [cartCount] = useState(3); 
  const [brandsDropdown, setBrandsDropdown] = useState({
    mens: [] as string[],
    womens: [] as string[],
    kids: [] as string[],
  });

  const dropdownTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // ---------------- Scroll Effect ----------------
  useEffect(() => {
    const handleScroll = () => setIsTop(window.scrollY < 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // ---------------- Search Focus ----------------
  useEffect(() => {
    if (searchOpen && searchInputRef.current) searchInputRef.current.focus();
  }, [searchOpen]);

  // ---------------- Mobile Menu Overflow ----------------
  useEffect(() => {
    document.body.style.overflow = mobileMenu ? "hidden" : "unset";
    return () => { document.body.style.overflow = "unset"; };
  }, [mobileMenu]);

  // ---------------- Fetch Brands ----------------
  useEffect(() => {
    const fetchBrands = async () => {
      try {
        const filters = await productApi.getFilterOptions();
        const allBrandNames = (filters?.brands || []).map((b: Brand) => b.name);

        setBrandsDropdown({
          mens: [
            "Nike","Adidas","Puma","Reebok","New Balance",
            "ASICS","Fila","Skechers","Under Armour","Vans",
            "Converse","Jordan","Woodland","Bata","Clarks"
          ].filter(b => allBrandNames.includes(b)),
          womens: [
            "Nike","Adidas","Puma","Skechers","Reebok",
            "Fila","Catwalk","Metro","Aldo","H&M",
            "Zara","Steve Madden","Crocs","Bata"
          ].filter(b => allBrandNames.includes(b)),
          kids: [
            "Nike Kids","Adidas Kids","Puma Kids","Skechers Kids",
            "Disney","Marvel","Lego","Crocs Kids","Bata Kids",
            "FirstCry"
          ].filter(b => allBrandNames.includes(b)),
        });
      } catch (error) {
        console.warn("Failed to fetch brands:", error);
        setBrandsDropdown({ mens: [], womens: [], kids: [] });
      }
    };

    fetchBrands();
  }, []);

  // ---------------- Dropdown Handlers ----------------
  const handleDropdownEnter = (category: string) => {
    if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
    setActiveDropdown(category);
  };

  const handleDropdownLeave = () => {
    dropdownTimeoutRef.current = setTimeout(() => setActiveDropdown(null), 200);
  };

  // ---------------- Search Submit ----------------
  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/home?search=${encodeURIComponent(searchQuery.trim())}`;
    }
  };

  return (
    <>
      {mobileMenu && <div className="mobile-overlay" onClick={() => setMobileMenu(false)} />}

      <nav className={`nav ${isTop ? "nav--top" : ""}`}>
        {isTop && (
          <div className="nav-animation">
            <span></span><span></span><span></span><span></span><span></span>
          </div>
        )}

        <div className="nav-box">
          {/* Logo + Hamburger */}
          <div className="nav-left">
            <Link to="/home" className="logo" data-text="ShoezZ">ShoezZ</Link>
            <button 
              className={`hamburger ${mobileMenu ? "active" : ""}`}
              onClick={() => setMobileMenu(!mobileMenu)}
              aria-label="Toggle menu"
              aria-expanded={mobileMenu}
            >
              <span></span><span></span><span></span>
            </button>
          </div>

          {/* Links */}
          <ul className={`links ${mobileMenu ? "active" : ""}`}>
            <li><Link to="/home" onClick={() => setMobileMenu(false)}>Home</Link></li>

            {["mens","womens","kids"].map(cat => (
              <li 
                key={cat}
                className={`dropdown ${activeDropdown === cat ? "active" : ""}`}
                onMouseEnter={() => handleDropdownEnter(cat)}
                onMouseLeave={handleDropdownLeave}
              >
                <span className="dropdown-trigger">
                  {cat.charAt(0).toUpperCase() + cat.slice(1)}
                  <svg className="dropdown-icon" width="12" height="8" viewBox="0 0 12 8" fill="none">
                    <path d="M1 1L6 6L11 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                </span>

                <div className="dropdown-menu">
                  <div className="dropdown-header">
                    <h3>{cat.charAt(0).toUpperCase() + cat.slice(1)}'s Footwear</h3>
                    <p>Explore top brands</p>
                  </div>
                  <div className="dropdown-grid">
                    {(brandsDropdown[cat as keyof typeof brandsDropdown] || []).map((brand, idx) => (
                      <Link key={idx} to="/home" className="dropdown-item" onClick={() => setMobileMenu(false)}>
                        <span>{brand}</span>
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                          <path d="M6 3L11 8L6 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                        </svg>
                      </Link>
                    ))}
                  </div>
                </div>
              </li>
            ))}

            <li><Link to="/login" onClick={() => setMobileMenu(false)}>Login</Link></li>
          </ul>

          {/* Right Actions */}
          <div className="nav-actions">
            {/* Search */}
            <div className={`search-container ${searchOpen ? "active" : ""}`}>
              <button 
                className="search-toggle"
                onClick={() => setSearchOpen(!searchOpen)}
                aria-label="Toggle search"
              >
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="2"/>
                  <path d="M13 13L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </button>
              <form onSubmit={handleSearchSubmit} className="search-form">
                <input
                  ref={searchInputRef}
                  type="text"
                  placeholder="Search shoes..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="search-input"
                />
              </form>
            </div>

            {/* Cart */}
            <Link to="/cart" className="cart">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M1 1H3L3.4 3M5 11H15L19 3H3.4M5 11L3.4 3M5 11L3 15H17M8 18C8 18.5523 7.55228 19 7 19C6.44772 19 6 18.5523 6 18C6 17.4477 6.44772 17 7 17C7.55228 17 8 17.4477 8 18ZM16 18C16 18.5523 15.5523 19 15 19C14.4477 19 14 18.5523 14 18C14 17.4477 14.4477 17 15 17C15.5523 17 16 17.4477 16 18Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </Link>
          </div>
        </div>
      </nav>
    </>
  );
}
