import React, { useState, useContext, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Menu, List } from 'lucide-react'; // Using lucide-react for icons
import { useParams, Link, useNavigate, useSearchParams } from 'react-router-dom';
import { ProductContext } from '../context/ProductContext';
import EBayNavbar from '../components/common/NavBar';
import EBaySearchBar from '../components/common/SearchBar';

// --- MOCK DATA ---
const categories = [
  'Cell Phones & Accessories', 'Cell Phones & Smartphones', 
  'Cell Phone & Smartphone Parts', 'Cell Phone Accessories', 
  'Display Phones', 'Mixed Lots', 'PDA Accessories', 'PDAs', 
  'Phone Cards & SIM Cards', 'Portable Audio & Headphones', 
  'Smart Watch Accessories', 'Smart Watches', 'Vintage Cell Phones'
];

const filters = [
  'Network', 'Storage Capacity', 'Model', 'Brand', 
  'Lock Status', 'Condition', 'Price'
];

const mockProducts = [
  {
    id: 1,
    title: 'Apple iPhone 13 Mini, 128/256/512GB - Unlocked - Refurbished Excellent',
    specs: 'Excellent - Refurbished - Apple',
    reviews: 21,
    priceMin: 269.99,
    priceMax: 324.99,
    shipping: 12.13,
    watching: 30,
    refurbished: true,
    isSponsored: false,
    imageUrls: [
      'https://placehold.co/120x160/ef4444/ffffff?text=Red',
      'https://placehold.co/120x160/3b82f6/ffffff?text=Blue',
      'https://placehold.co/120x160/a855f7/ffffff?text=Pink',
      'https://placehold.co/120x160/10b981/ffffff?text=Green',
    ]
  },
  {
    id: 2,
    title: 'Apple iPhone 12 Pro Max, 128/256/512GB - Unlocked - Refurbished Excellent',
    specs: 'Excellent - Refurbished - Apple',
    reviews: 45,
    priceMin: 344.99,
    priceMax: 414.99,
    shipping: 12.03,
    watching: 10,
    refurbished: true,
    isSponsored: true,
    imageUrls: [
      'https://placehold.co/120x160/374151/ffffff?text=Black',
      'https://placehold.co/120x160/9ca3af/ffffff?text=Silver',
      'https://placehold.co/120x160/1d4ed8/ffffff?text=Navy',
      'https://placehold.co/120x160/22c55e/ffffff?text=Mint',
    ]
  },
];


// --- COMPONENTS ---

/**
 * Sidebar component for category navigation.
 */
const Sidebar = () => (
  <div className="pe-4 pt-3 border-end">
    <p className="fw-semibold text-secondary mb-3">Shop by category</p>
    <ul className="list-unstyled">
      {categories.map((cat, index) => (
        <li key={index} className="mb-2">
          <a href="#" className={`text-decoration-none ${index === 1 ? 'fw-bold text-dark' : 'text-secondary'}`} style={{ fontSize: '0.95rem' }}>
            {cat}
          </a>
        </li>
      ))}
    </ul>
  </div>
);

/**
 * Renders the image carousel for a single product.
 */
const ProductImageCarousel = ({ imageUrls }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevImage = () => {
    setCurrentIndex((prev) => (prev - 1 + imageUrls.length) % imageUrls.length);
  };

  const nextImage = () => {
    setCurrentIndex((prev) => (prev + 1) % imageUrls.length);
  };

  return (
    <div className="position-relative d-flex align-items-center justify-content-center" style={{ width: '150px', height: '180px' }}>
      {/* Main Image */}
      <img
        src={imageUrls[currentIndex]}
        alt="Product"
        className="img-fluid rounded-2 shadow-sm"
        style={{ maxWidth: '120px', maxHeight: '160px', objectFit: 'cover' }}
        onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/120x160/ccc/fff?text=No+Image" }}
      />
      
      {/* Navigation Arrows */}
      <button
        onClick={prevImage}
        className="btn btn-sm btn-light border-0 p-0 position-absolute top-50 start-0 translate-middle-y rounded-circle d-flex align-items-center justify-content-center"
        style={{ width: '20px', height: '20px' }}
      >
        <ChevronLeft size={16} />
      </button>
      <button
        onClick={nextImage}
        className="btn btn-sm btn-light border-0 p-0 position-absolute top-50 end-0 translate-middle-y rounded-circle d-flex align-items-center justify-content-center"
        style={{ width: '20px', height: '20px' }}
      >
        <ChevronRight size={16} />
      </button>
      
      {/* Thumbnails (optional, but simulating the multi-color selector) */}
      <div className="position-absolute bottom-0 start-50 translate-middle-x d-flex gap-1 mb-1">
        {imageUrls.map((url, index) => (
          <span 
            key={index} 
            className={`d-block rounded-circle ${index === currentIndex ? 'border border-2 border-primary' : ''}`}
            style={{ width: '6px', height: '6px', backgroundColor: index % 2 === 0 ? '#333' : '#bbb' }} 
            onClick={() => setCurrentIndex(index)}
          />
        ))}
      </div>
    </div>
  );
};

/**
 * Renders a single product listing card.
 */
const ProductCard = ({ product }) => {
  // Handle image URLs - if it's a string, convert to array
  const imageUrls = Array.isArray(product.image) ? product.image : [product.image || 'https://placehold.co/120x160/ccc/fff?text=No+Image'];

  return (
    <Link to={`/product/${product.id}`} className="text-decoration-none">
      <div className="row g-0 py-3 border-top">
        {/* Image Column */}
        <div className="col-12 col-sm-auto me-4 mb-3 mb-sm-0">
          <ProductImageCarousel imageUrls={imageUrls} />
        </div>

        {/* Details Column */}
        <div className="col">
          {/* Title and Specs */}
          <p className="text-dark fw-normal fs-6 mb-1">
            {product.title || product.name}
          </p>
          <p className="text-secondary mb-1" style={{ fontSize: '0.85rem' }}>
            {product.category || 'Mobile Phone'}
          </p>

          {/* Reviews */}
          <div className="d-flex align-items-center mb-2">
            {/* Simple Star Rating */}
            <span className="text-warning me-2" style={{ letterSpacing: '2px' }}>
              {'★'.repeat(4)}
              <span className="text-muted" style={{ opacity: 0.5 }}>{'★'}</span>
            </span>
            <span className="text-muted" style={{ fontSize: '0.8rem' }}>
              (4.5)
            </span>
          </div>

          {/* Price */}
          <h4 className="fw-bold mb-1" style={{ fontSize: '1.5rem' }}>
            ${product.price ? product.price.toFixed(2) : '299.99'}
          </h4>

          {/* Shipping */}
          <p className="text-muted mb-1" style={{ fontSize: '0.9rem' }}>
            Free shipping
          </p>

          {/* Watching and Refurbished */}
          <p className="mb-0" style={{ fontSize: '0.9rem' }}>
            <span className="text-danger fw-semibold me-3">25 watching</span>
            <span className="fw-semibold text-success">
              New
            </span>
          </p>
        </div>
      </div>
    </Link>
  );
};

/**
 * The main application component.
 */
export default function ProductPage() {
  const { products = mockProducts, loading } = useContext(ProductContext);
  const { category } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [activeListingType, setActiveListingType] = useState('All Listings');
  const [listView, setListView] = useState('list'); // 'list' or 'grid'

  const searchQuery = searchParams.get('search') || '';
  const searchCategory = searchParams.get('category') || '';

  // Filter products based on category or search
  const filteredProducts = products.filter(product => {
    const title = (product.title || product.name || '').toLowerCase();
    const prodCategory = (product.category || '').toLowerCase();
    const query = searchQuery.toLowerCase();
    const cat = searchCategory.toLowerCase();

    // Exclude clothes and laptops from ProductPage (they have dedicated pages)
    const isClothes = prodCategory.includes('clothing') ||
                      prodCategory.includes('women') ||
                      title.includes('dress') ||
                      title.includes('shirt') ||
                      title.includes('pants') ||
                      title.includes('jeans');

    const isLaptop = prodCategory.includes('laptop') ||
                     prodCategory.includes('computer') ||
                     title.includes('laptop') ||
                     title.includes('macbook') ||
                     title.includes('dell') ||
                     title.includes('hp');

    if (isClothes || isLaptop) {
      return false;
    }

    // If there's a search query, filter by it
    if (query) {
      const matchesQuery = title.includes(query);
      const matchesCategory = !cat || cat === 'all categories' || prodCategory.includes(cat);
      return matchesQuery && matchesCategory;
    }

    // Otherwise, filter by URL category param
    if (category === 'mobiles') {
      return prodCategory.includes('mobile') ||
             prodCategory.includes('phone') ||
             prodCategory.includes('smartphone') ||
             title.includes('iphone') ||
             title.includes('samsung') ||
             title.includes('phone');
    }
    return false;
  });

  // Handle search redirects for category-specific pages
  useEffect(() => {
    if (searchQuery) {
      const query = searchQuery.toLowerCase();

      // Check if search is for laptops
      const isLaptopSearch = query.includes('laptop') ||
                             query.includes('computer') ||
                             query.includes('macbook') ||
                             query.includes('dell') ||
                             query.includes('hp') ||
                             query.includes('lenovo') ||
                             query.includes('asus');

      // Check if search is for clothes
      const isClothesSearch = query.includes('clothes') ||
                              query.includes('clothing') ||
                              query.includes('dress') ||
                              query.includes('shirt') ||
                              query.includes('pants') ||
                              query.includes('jeans') ||
                              query.includes('women') ||
                              query.includes('men');

      if (isLaptopSearch) {
        navigate(`/laptops?search=${encodeURIComponent(searchQuery)}`, { replace: true });
        return;
      }

      if (isClothesSearch) {
        navigate(`/clothes?search=${encodeURIComponent(searchQuery)}`, { replace: true });
        return;
      }
    }
  }, [searchQuery, navigate]);

  // If search yields one exact match, redirect to detail
  useEffect(() => {
    if (searchQuery && filteredProducts.length === 1) {
      const product = filteredProducts[0];
      const isExactMatch = (product.title || product.name || '').toLowerCase() === searchQuery.toLowerCase();
      if (product.id && isExactMatch) {
        navigate(`/product/${product.id}`, { replace: true });
      }
    }
  }, [searchQuery, filteredProducts, navigate]);

  // Listing Type Tabs
  const ListingTabs = () => (
    <ul className="nav nav-pills mb-3 p-1 rounded-pill bg-light d-inline-flex" style={{ '--bs-nav-link-padding-y': '.3rem', '--bs-nav-link-padding-x': '.7rem' }}>
      {['All Listings', 'Auction', 'Buy It Now', 'Best Offer'].map((item) => (
        <li className="nav-item" key={item}>
          <button
            className={`nav-link rounded-pill ${activeListingType === item ? 'active' : 'text-dark'}`}
            style={{ fontSize: '0.9rem', backgroundColor: activeListingType === item ? '#333' : 'transparent', color: activeListingType === item ? '#fff' : '#000' }}
            onClick={() => setActiveListingType(item)}
          >
            {item}
          </button>
        </li>
      ))}
    </ul>
  );
  
  // Custom Filter Dropdown component (simplified)
  const FilterDropdown = ({ title }) => (
    <div className="dropdown d-inline-block me-2">
      <button 
        className="btn btn-outline-secondary dropdown-toggle rounded-pill" 
        type="button" 
        data-bs-toggle="dropdown" 
        aria-expanded="false" 
        style={{ fontSize: '0.85rem' }}
      >
        {title}
      </button>
      <ul className="dropdown-menu">
        <li><a className="dropdown-item" href="#">Action</a></li>
        <li><a className="dropdown-item" href="#">Another action</a></li>
      </ul>
    </div>
  );

  return (
    <>
    <EBayNavbar/>
    <EBaySearchBar/>
    <div className="container-fluid py-4" style={{ fontFamily: 'Inter, sans-serif' }}>
      {/* Page Title */}
      <h1 className="fw-bold mb-4" style={{ fontSize: '2rem' }}>
        {searchQuery ? `Search results for "${searchQuery}"` : category === 'mobiles' ? 'Cell Phones & Smartphones' : 'Products'}
      </h1>
      
      <div className="row">
        
        {/* LEFT COLUMN: Sidebar (Hidden on small screens) */}
        <div className="col-lg-2 d-none d-lg-block">
          <Sidebar />
        </div>
        
        {/* RIGHT COLUMN: Main Content */}
        <div className="col-lg-10">
          
          {/* Top Control Bar */}
          <div className="d-flex justify-content-between align-items-center mb-3">
            <ListingTabs />
            
            <div className="d-flex align-items-center">
              {/* Sort Dropdown */}
              <div className="me-3">
                <span className="text-muted me-2" style={{ fontSize: '0.9rem' }}>Sort:</span>
                <div className="dropdown d-inline-block">
                  <button 
                    className="btn btn-sm dropdown-toggle border-0 fw-semibold" 
                    type="button" 
                    data-bs-toggle="dropdown" 
                    aria-expanded="false"
                  >
                    Best Match
                  </button>
                  <ul className="dropdown-menu">
                    <li><a className="dropdown-item" href="#">Price: Lowest first</a></li>
                    <li><a className="dropdown-item" href="#">Newest items</a></li>
                  </ul>
                </div>
              </div>

              {/* View Buttons */}
              <div className="btn-group btn-group-sm rounded-3 overflow-hidden" role="group">
                <button 
                  type="button" 
                  className={`btn btn-light border ${listView === 'list' ? 'bg-secondary text-white' : 'text-secondary'}`}
                  onClick={() => setListView('list')}
                >
                  <List size={18} />
                </button>
                <button 
                  type="button" 
                  className={`btn btn-light border ${listView === 'grid' ? 'bg-secondary text-white' : 'text-secondary'}`}
                  onClick={() => setListView('grid')}
                >
                  <Menu size={18} />
                </button>
              </div>
            </div>
          </div>
          
          {/* Results Count */}
          <p className="text-muted fw-semibold" style={{ fontSize: '0.95rem' }}>{filteredProducts.length} results</p>

          {/* Filter Dropdowns Bar */}
          <div className="d-flex flex-wrap align-items-center py-3 border-bottom mb-4">
            {filters.map(filter => (
              <FilterDropdown key={filter} title={filter} />
            ))}
            
            {/* Filter Button */}
            <button className="btn btn-dark rounded-pill d-flex align-items-center" style={{ fontSize: '0.85rem' }}>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-funnel-fill me-2" viewBox="0 0 16 16">
                <path d="M1.5 1.5A.5.5 0 0 1 2 1h12a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-.128.334L10 8.683V13.5a.5.5 0 0 1-.293.455l-2.5 1a.5.5 0 0 1-.414 0l-2.5-1A.5.5 0 0 1 6 13.5V8.683L1.628 3.834A.5.5 0 0 1 1.5 3.5z"/>
              </svg>
              Filter
            </button>
          </div>
          
          {/* Product Listings */}
          <div className="product-list">
            {loading ? (
              <div className="text-center py-5">
                <div className="spinner-border text-primary" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
                <p className="mt-2">Loading products...</p>
              </div>
            ) : filteredProducts.length > 0 ? (
              filteredProducts.map(product => (
                <ProductCard key={product.id || product.name} product={product} />
              ))
            ) : (
              <div className="text-center py-5">
                <p className="text-muted">No products found for this category.</p>
              </div>
            )}

            {/* Divider for more products */}
            <div className='py-4'>
                <p className='text-center text-muted border-top pt-4'>Showing {filteredProducts.length} of {filteredProducts.length} results. Load more...</p>
            </div>
          </div>
          
        </div>
      </div>
    </div>
                </>
  );
}

/*
  NOTE: This React component assumes that Bootstrap 5 CSS and JavaScript 
  (for the dropdowns) are included in your Vite project's index.html file.
  
  Example links to include in index.html:
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
*/
