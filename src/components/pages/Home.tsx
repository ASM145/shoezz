import { useEffect, useState, useRef } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { productApi } from '../../api/api';
import { Shoe, FilterOptions, PaginatedProducts, ProductFilters } from '../../type';
import ProductGrid from '../product/ProductGrid';
import './Home.css';
import homeImg from '../../styles/home.png';

interface Filters {
  brands: string[];
  categories: string[];
}

const ITEMS_PER_PAGE = 20;

const Home = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  // ------------------- State -------------------
  const [products, setProducts] = useState<Shoe[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterOptions, setFilterOptions] = useState<FilterOptions>({
    brands: [],
    categories: [],
    sizes: [],
    colors: [],
  });
  const [filters, setFilters] = useState<Filters>({ brands: [], categories: [] });
  const [searchQuery, setSearchQuery] = useState('');
  const sortBy = 'createdAt';
  const sortOrder = 'DESC';
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [dropdownOpen, setDropdownOpen] = useState<{ brand: boolean; category: boolean }>({
    brand: false,
    category: false,
  });
  const [brandSearch, setBrandSearch] = useState('');
  const [categorySearch, setCategorySearch] = useState('');

  const brandDropdownRef = useRef<HTMLDivElement>(null);
  const categoryDropdownRef = useRef<HTMLDivElement>(null);

  // ------------------- Fetch filter options -------------------
  useEffect(() => {
    const fetchFilterOptions = async () => {
      try {
        const options = await productApi.getFilterOptions();
        setFilterOptions(options);
      } catch (err) {
        console.error('Failed to fetch filter options:', err);
      }
    };
    fetchFilterOptions();
  }, []);

  // ------------------- Sync filters/search/page from URL -------------------
  useEffect(() => {
    const brandParam = searchParams.get('brands');
    const categoryParam = searchParams.get('categories');
    const pageParam = searchParams.get('page');
    const search = searchParams.get('search');

    console.log('Syncing from URL:', { brandParam, categoryParam, pageParam, search });

    setFilters({
      brands: brandParam ? brandParam.split(',') : [],
      categories: categoryParam ? categoryParam.split(',') : [],
    });
    setSearchQuery(search || '');
    setCurrentPage(pageParam ? Number(pageParam) : 1);
  }, [searchParams]);

  // ------------------- Update URL when filters/search/page change -------------------
  useEffect(() => {
    const params: Record<string, string> = {};
    if (filters.brands.length) params.brands = filters.brands.join(',');
    if (filters.categories.length) params.categories = filters.categories.join(',');
    if (searchQuery) params.search = searchQuery;
    if (currentPage > 1) params.page = String(currentPage);

    console.log('Updating URL params:', params);
    setSearchParams(params, { replace: true });
  }, [filters, searchQuery, currentPage, setSearchParams]);

  // ------------------- Fetch products -------------------
  useEffect(() => {
    console.log('fetchProducts effect triggered!', { filters, searchQuery, currentPage, sortBy, sortOrder });

    const fetchProducts = async () => {
      setLoading(true);
      try {
        const productFilters: ProductFilters = {
          page: currentPage,
          limit: ITEMS_PER_PAGE,
          brands: filters.brands.length ? filters.brands : undefined,
          categories: filters.categories.length ? filters.categories : undefined,
          search: searchQuery || undefined,
          sortBy,
          sortOrder,
        };

        console.log('Calling API with filters:', productFilters);

        const result: PaginatedProducts = await productApi.getAllProducts(productFilters);

        console.log('API Result:', result);
        console.log('Products from API:', result.products);

        const normalized: Shoe[] = (result.products || []).map((p) => ({
          ...p,
          id: String(p.id),
          media: p.media?.length
            ? p.media.map((m) => ({ type: m.type === 'video' ? 'video' : 'image', src: m.src }))
            : [],
        }));

        console.log('Normalized products:', normalized);
        console.log('Normalized length:', normalized.length);

        setProducts(normalized);
        setTotalPages(result.totalPages || 1);
      } catch (err) {
        console.error('Error fetching products:', err);
        setProducts([]);
        setTotalPages(1);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [filters, searchQuery, currentPage, sortBy, sortOrder]);

  // ------------------- Handlers -------------------
  const toggleDropdown = (type: 'brand' | 'category') =>
    setDropdownOpen((prev) => ({ ...prev, [type]: !prev[type] }));

  const toggleFilter = (type: 'brands' | 'categories', value: string) => {
    console.log('toggleFilter called:', { type, value });
    
    setFilters((prev) => {
      const exists = prev[type].includes(value);
      const updated = exists ? prev[type].filter((v) => v !== value) : [...prev[type], value];
      
      const newFilters = { ...prev, [type]: updated };
      console.log('Filter updated:', { type, value, exists, updated, newFilters });
      
      setCurrentPage(1); // reset page on filter change
      return newFilters;
    });
  };

  const clearAllFilters = () => {
    console.log('Clearing all filters');
    setFilters({ brands: [], categories: [] });
    setSearchQuery('');
    setCurrentPage(1);
  };

  const filteredBrandOptions = filterOptions.brands.filter((b) =>
    b.name.toLowerCase().includes(brandSearch.toLowerCase())
  );
  const filteredCategoryOptions = filterOptions.categories.filter((c) =>
    c.name.toLowerCase().includes(categorySearch.toLowerCase())
  );

  const goToNextPage = () => currentPage < totalPages && setCurrentPage(currentPage + 1);
  const goToPrevPage = () => currentPage > 1 && setCurrentPage(currentPage - 1);

  const getBrandName = (id: string) => filterOptions.brands.find((b) => b.id === id)?.name || id;
  const getCategoryName = (id: string) =>
    filterOptions.categories.find((c) => c.id === id)?.name || id;

  // ------------------- Click outside to close dropdowns -------------------
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (brandDropdownRef.current && !brandDropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen((prev) => ({ ...prev, brand: false }));
      }
      if (categoryDropdownRef.current && !categoryDropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen((prev) => ({ ...prev, category: false }));
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // ------------------- Render -------------------
  return (
    <main className="home-main">
      {/* Intro */}
      <section className="intro-section">
        <div className="intro-text">
          <h2>Welcome to ShoezZ</h2>
          <p>Find your perfect footwear with our advanced filters.</p>
        </div>
        <div className="intro-image">
          <img src={homeImg} alt="Shoe illustration" />
        </div>
      </section>

      {/* Filter Bar */}
      <section className="filter-bar">
        <div className="filter-container">
          <div className="filter-buttons">
            <button
              className={`filter-button ${dropdownOpen.brand ? 'active' : ''}`}
              onClick={() => toggleDropdown('brand')}
            >
              Brands {filters.brands.length > 0 && <span>({filters.brands.length})</span>}
            </button>
            <button
              className={`filter-button ${dropdownOpen.category ? 'active' : ''}`}
              onClick={() => toggleDropdown('category')}
            >
              Categories {filters.categories.length > 0 && <span>({filters.categories.length})</span>}
            </button>
          </div>

          {(filters.brands.length > 0 || filters.categories.length > 0) && (
            <div className="selected-filters">
              {filters.brands.map((brand) => (
                <span key={brand} className="filter-chip">
                  {getBrandName(brand)}
                  <button onClick={() => toggleFilter('brands', brand)}>×</button>
                </span>
              ))}
              {filters.categories.map((category) => (
                <span key={category} className="filter-chip">
                  {getCategoryName(category)}
                  <button onClick={() => toggleFilter('categories', category)}>×</button>
                </span>
              ))}
              <button className="clear-all" onClick={clearAllFilters}>
                Clear All
              </button>
            </div>
          )}
        </div>

        {/* Brand Dropdown */}
        {dropdownOpen.brand && (
          <div className="filter-dropdown" ref={brandDropdownRef}>
            <input
              type="text"
              className="filter-search"
              placeholder="Search brands..."
              value={brandSearch}
              onChange={(e) => setBrandSearch(e.target.value)}
              autoFocus
            />
            <div className="filter-options">
              {filteredBrandOptions.map((brand) => (
                <label key={brand.id} className="filter-option">
                  <input
                    type="checkbox"
                    checked={filters.brands.includes(brand.id)}
                    onChange={() => toggleFilter('brands', brand.id)}
                  />
                  <span>{brand.name}</span>
                </label>
              ))}
            </div>
          </div>
        )}

        {/* Category Dropdown */}
        {dropdownOpen.category && (
          <div className="filter-dropdown" ref={categoryDropdownRef}>
            <input
              type="text"
              className="filter-search"
              placeholder="Search categories..."
              value={categorySearch}
              onChange={(e) => setCategorySearch(e.target.value)}
              autoFocus
            />
            <div className="filter-options">
              {filteredCategoryOptions.map((category) => (
                <label key={category.id} className="filter-option">
                  <input
                    type="checkbox"
                    checked={filters.categories.includes(category.id)}
                    onChange={() => toggleFilter('categories', category.id)}
                  />
                  <span>{category.name}</span>
                </label>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Product Grid */}
      <section className="latest-shoes">
        <h1>Products</h1>
        <div className="products-wrapper">
          {loading ? (
            <p>Loading products...</p>
          ) : (
            <ProductGrid
              products={products}
              onCardClick={(product) => navigate(`/product/${product.id}`)}
            />
          )}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="pagination-container">
            <button onClick={goToPrevPage} disabled={currentPage === 1}>
              ← Previous
            </button>
            <span>
              {currentPage} of {totalPages}
            </span>
            <button onClick={goToNextPage} disabled={currentPage === totalPages}>
              Next →
            </button>
          </div>
        )}
      </section>
    </main>
  );
};

export default Home;