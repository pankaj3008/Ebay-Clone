import React, { useState, useEffect, useCallback, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ShoppingCart, Heart, Tag, Truck, ShieldCheck, MessageSquare, Info, ChevronLeft, ChevronRight, CheckCircle, Clock, Share2 } from 'lucide-react';
import { getProductById } from '../services/productService';
import { ProductContext } from '../context/ProductContext';
import './ProductDetail.css';
import EBayNavbar from '../components/common/NavBar';
import EBaySearchBar from '../components/common/SearchBar';
import EBayFooter from '../components/common/Footer';



const ImageGallery = ({ images, onImageSelect, selectedImage }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Filter out invalid images and use thumbnail as fallback
  const validImages = images.filter(img => img && typeof img === 'string' && img.trim() !== '');

  useEffect(() => {
    const initialIndex = validImages.findIndex(img => img === selectedImage);
    if (initialIndex !== -1 && initialIndex !== currentIndex) {
      setCurrentIndex(initialIndex);
    }
  }, [selectedImage, validImages]);

  const handleNext = () => setCurrentIndex(prev => (prev + 1) % validImages.length);
  const handlePrev = () => setCurrentIndex(prev => (prev - 1 + validImages.length) % validImages.length);
  const handleThumbnailClick = (img, index) => {
      onImageSelect(img);
      setCurrentIndex(index);
  };

  return (
    <div className="image-gallery-container">
      {/* Small Thumbnails (Vertical) - Left side */}
      <div className="thumbnail-list">
        {validImages.map((img, index) => (
          <img
            key={index}
            src={img}
            alt={`Thumbnail ${index + 1}`}
            className={`thumbnail-image ${index === currentIndex ? 'selected' : ''}`}
            onClick={() => handleThumbnailClick(img, index)}
            onError={(e) => e.target.src = 'https://placehold.co/64x64/f3f4f6/000000?text=i'}
          />
        ))}
      </div>

      {/* Main Image */}
      <div className="main-image-wrapper">
        {/* 'Viewed in the last 24 hours' Badge */}
        <div className="badge-viewed">
          <Clock className="icon-small" /> 1K+ VIEWED IN THE LAST 24 HOURS
        </div>

        {/* Wishlist/Share buttons */}
        <div className="image-action-buttons">
          <button className="image-action-button">
            <Share2 className="icon-medium" />
          </button>
          <button className="image-action-button">
            <Heart className="icon-medium" />
          </button>
        </div>

        {/* Main Image */}
        <img
          src={selectedImage}
          alt="Product Main View"
          className="main-image"
          onError={(e) => {
            console.log('Main image failed to load:', selectedImage);
            e.target.src = 'https://placehold.co/800x800/f3f4f6/000000?text=Product+Image';
          }}
        />

        {/* Navigation Arrows */}
        {validImages.length > 1 && (
            <>
              <button
                className="image-nav-button prev"
                onClick={handlePrev}
              >
                <ChevronLeft className="icon-medium" />
              </button>
              <button
                className="image-nav-button next"
                onClick={handleNext}
              >
                <ChevronRight className="icon-medium" />
              </button>
            </>
        )}
      </div>
    </div>
  );
};

const ProductDetails = ({ product }) => {
  const { addToCart } = useContext(ProductContext);
  const navigate = useNavigate();

  const title = product.title || 'No title';
  const colors = product.colors || [];
  const storages = product.storages || [];
  const couponCode = product.couponCode || 'N/A';
  const couponDiscount = product.couponDiscount || 0;
  const price = product.price || 0;
  const condition = product.condition || 'New';
  const details = product.details || 'No description available';
  const quantityAvailable = product.quantityAvailable || 1;
  const seller = product.seller || 'Unknown Seller';
  const rating = product.rating || 'N/A';

  const [selectedColor, setSelectedColor] = useState(colors.find(c => c.available)?.name || '');
  const [selectedStorage, setSelectedStorage] = useState(storages.find(s => s.available)?.size || '');
  const [quantity, setQuantity] = useState(1);
  const [isCopied, setIsCopied] = useState(false);

  const handleAction = (action) => {
    if (action === 'Add to Cart') {
      addToCart(product, quantity, selectedColor, selectedStorage);
      // Do not navigate to cart, just add to cart
    } else {
      console.log(`${action} clicked with Qty: ${quantity}, Color: ${selectedColor}, Storage: ${selectedStorage}`);
    }
  };

  const copyCoupon = () => {
    // Mock clipboard action
    const couponText = couponCode;
    const el = document.createElement('textarea');
    el.value = couponText;
    document.body.appendChild(el);
    el.select();
    document.execCommand('copy');
    document.body.removeChild(el);

    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handleQuantityChange = (e) => {
    const value = Math.max(1, Math.min(quantityAvailable, parseInt(e.target.value) || 1));
    setQuantity(value);
  };

  return (
    <div className="product-details-section">
      <h1 className="product-title">{title}</h1>

      {/* Seller Info */}
      <div className="seller-info">
        <span className="seller-name">{seller.split(' ')[0]}</span>
        <span className="seller-rating">{rating} positive</span>
        <span className="separator">|</span>
        <a href="#">See other items</a>
        <span className="separator">|</span>
        <a href="#">Contact seller</a>
      </div>

      {/* Price & Coupon */}
      <div className="price-section">
        <h2>US ${price.toFixed(2)}</h2>
        <div className="coupon-box">
          <Tag className="icon-small" />
          <div className="coupon-message">
            <span className="coupon-discount">${couponDiscount.toFixed(2)} off</span> with coupon code <span className="coupon-code" onClick={copyCoupon}>{couponCode}</span>
            {isCopied && <span className="copied">Copied!</span>}
            <span>Ends 11 Nov</span>
            <a href="#">See details</a>
          </div>
        </div>
      </div>

      {/* Condition & Description */}
      <div className="condition-row">
        <span className="label">Condition:</span>
        <span className="value">{condition} <Info className="icon-small" /></span>
      </div>
      <div className="condition-detail-box">
        <span className="title">Excellent - Refurbished</span>
        <p>"{details.substring(0, 100)}..." <a href="#">Read more</a></p>
      </div>

      {/* Options Dropdowns */}
      <div className="option-row">
        <label htmlFor="color-select" className="label">Color:</label>
        <select
          id="color-select"
          value={selectedColor}
          onChange={(e) => setSelectedColor(e.target.value)}
          className="option-select"
        >
          {colors.map(color => (
            <option key={color.name} value={color.name} disabled={!color.available}>
              {color.name}
            </option>
          ))}
        </select>
      </div>

      <div className="option-row">
        <label htmlFor="storage-select" className="label">Storage Capacity:</label>
        <select
          id="storage-select"
          value={selectedStorage}
          onChange={(e) => setSelectedStorage(e.target.value)}
          className="option-select"
        >
          {storages.map(storage => (
            <option key={storage.size} value={storage.size} disabled={!storage.available}>
              {storage.size}
            </option>
          ))}
        </select>
      </div>

      <div className="option-row">
        <label htmlFor="quantity-input" className="label">Quantity:</label>
        <input
          id="quantity-input"
          type="number"
          min="1"
          max={quantityAvailable}
          value={quantity}
          onChange={handleQuantityChange}
          className="quantity-input"
        />
        <span className="available-text">{quantityAvailable} available</span>
      </div>

      {/* Action Buttons */}
      <div className="action-buttons-group">
        <button
          onClick={() => handleAction('Buy It Now')}
          className="buy-now-button"
        >
          Buy It Now
        </button>
        <div className="secondary-actions">
          <button
            onClick={() => handleAction('Add to Cart')}
            className="add-to-cart-button"
          >
            <ShoppingCart className="icon-medium" />
            <span>Add to cart</span>
          </button>
          <button
            onClick={() => handleAction('Add to Watchlist')}
            className="add-to-watchlist-button"
          >
            <Heart className="icon-medium" />
            <span>Add to Watchlist</span>
          </button>
        </div>
        <p className="people-watching-text">{quantityAvailable - quantity} people have bought this recently.</p>
      </div>

      {/* Shipping/Delivery/Payment Info */}
      <div className="info-section">
        <div className="info-item">
          <Truck className="icon-medium" />
          <div className="info-text">
            <span className="main">Shipping: <span>{product.shipping || 'Free shipping'}</span></span>
            <span className="sub">Located in: {product.location || 'Unknown'}</span>
          </div>
        </div>

        <div className="info-item">
          <Tag className="icon-medium" />
          <div className="info-text">
            <span className="main">Delivery: <span>{product.delivery || 'Standard delivery'}</span></span>
          </div>
        </div>

        <div className="info-item">
          <ShieldCheck className="icon-medium" />
          <div className="info-text">
            <span className="main">Returns: <span>{product.returns || 'No returns'}</span></span>
            <a href="#">See details</a>
          </div>
        </div>

        <div className="info-item">
          <MessageSquare className="icon-medium" />
          <div className="info-text">
            <span className="main">Payments:</span>
            <span className="sub">Visa, Mastercard, PayPal, Amex, Discover accepted.</span>
          </div>
        </div>
      </div>

      {/* Shop with confidence */}
      <div className="confidence-section">
        <h3>Shop with confidence</h3>
        <div className="confidence-item">
          <CheckCircle className="icon-large icon-green" />
          <div className="confidence-text">
            <span className="title">Top Rated Plus</span>
            <span className="details">Trusted seller, fast shipping, and free returns. <a href="#">Learn more</a></span>
          </div>
        </div>
        <div className="confidence-item">
          <ShieldCheck className="icon-large icon-blue" />
          <div className="confidence-text">
            <span className="title">eBay Money Back Guarantee</span>
            <span className="details">Get the item you ordered or your money back. <a href="#">Learn more</a></span>
          </div>
        </div>
      </div>
    </div>
  );
};



// Component to render a single row in the Item Specifics section
const SpecRow = ({ label, value }) => {
    // Separate handling for the Category field to mimic the visual break in the image
    const isCategory = label === 'Category';
    const isSellerNotes = label === 'Seller Notes';
    
    // For Category, split and render links
    const renderValue = () => {
        if (isCategory) {
            const parts = value.split('>');
            return (
                <p className="text-sm text-gray-600 break-words">
                    {parts.map((part, index) => (
                        <React.Fragment key={index}>
                            <a href="#!" className="text-blue-600 hover:underline">{part.trim()}</a>
                            {index < parts.length - 1 && <span className="mx-1 text-gray-500">{'>'}</span>}
                        </React.Fragment>
                    ))}
                </p>
            );
        }
        return <span className={`text-sm ${isSellerNotes ? 'text-blue-600 hover:underline cursor-pointer' : 'text-gray-600'}`}>{value}</span>;
    };

    return (
        // Using two columns for md and up, one column for mobile
        <div className="w-full md:w-1/2 p-2 flex items-start">
            <div className="w-1/3 min-w-[120px] pr-2 text-sm font-normal text-gray-500">
                {label}
            </div>
            <div className="w-2/3 text-sm font-semibold text-gray-800 break-words">
                {renderValue()}
            </div>
        </div>
    );
};

// Component to render the Item Specifics section
const ItemSpecifications = ({ specs }) => {
    // Filter Seller Notes out to place it next to Condition, as in the image
    const standardSpecs = specs.filter(s => s.label !== 'Seller Notes' && s.label !== 'Category');
    const sellerNotes = specs.find(s => s.label === 'Seller Notes');
    const condition = specs.find(s => s.label === 'Condition');
    const category = specs.find(s => s.label === 'Category');

    // Manually order the specs to match the image layout (approximate two-column flow)
    const sortedSpecs = [];
    const numSpecs = standardSpecs.length;
    const half = Math.ceil(numSpecs / 2);
    
    for (let i = 0; i < half; i++) {
        // Left Column (Index i)
        sortedSpecs.push(standardSpecs[i]);
        // Right Column (Index i + half)
        if (i + half < numSpecs) {
            sortedSpecs.push(standardSpecs[i + half]);
        }
    }

    return (
        <div className="item-specifics-section">
            {/* Top Seller Banner */}
            <div className="seller-banner">
                <p>Seller assumes all responsibility for this listing.</p>
                <p>
                    Last updated on Oct 21, 2025 05:01:28 PDT <a href="#!">View all revisions</a>
                </p>
            </div>

            <h3 className="section-title">Item specifics</h3>

            {/* Condition and Seller Notes Row */}
            <div className="condition-seller-notes-row">
                {/* Condition */}
                <div className="spec-item">
                    <div className="spec-label">Condition</div>
                    <div className="spec-value">
                        {condition?.value}
                        <Info className="icon-small" />
                    </div>
                </div>
                {/* Seller Notes */}
                <div className="spec-item">
                    <div className="spec-label">Seller Notes</div>
                    <div className="spec-value">
                        <a href="#!">
                            {sellerNotes?.value.substring(0, 50)}...
                        </a>
                    </div>
                </div>
            </div>

            {/* Main Specs Grid */}
            <div className="specs-grid">
                {/* Iterate through sorted specs to get a two-column appearance */}
                {sortedSpecs.map((spec, index) => (
                    <SpecRow key={index} label={spec.label} value={spec.value} />
                ))}
            </div>

            {/* Category Breadcrumbs */}
            <div className="category-breadcrumbs">
                <p>
                    Category: <a href="#!">Electronics</a> {'>'} <a href="#!">Cell Phones & Accessories</a> {'>'} <a href="#!">Cell Phones & Smartphones</a>
                </p>
            </div>
        </div>
    );
};

// Component to render the Item Description from the seller
const ItemDescription = ({ description }) => (
  <div className="pt-8 mt-8 border-t border-gray-200">
    <h3 className="text-xl mb-3 font-semibold text-gray-800">Item description from the seller</h3>
    <ul className="list-none space-y-2">
      {description.map((item, index) => (
        <li key={index} className="flex items-start text-sm text-gray-700">
          <span className="mr-2 font-bold text-gray-500">-</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  </div>
);



// Main Application Component
export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedImage, setSelectedImage] = useState('');

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const data = await getProductById(id);
        console.log('Product data:', data);
        console.log('Product image:', data?.image);
        setProduct(data);
        // Use the image field from the API
        const imageToUse = data?.image || 'https://placehold.co/800x800/f3f4f6/000000?text=No+Image';
        console.log('Selected image:', imageToUse);
        setSelectedImage(imageToUse);
      } catch (err) {
        setError('Failed to load product details');
        console.error('Error fetching product:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleImageSelect = useCallback((img) => {
    setSelectedImage(img);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 font-sans flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading product details...</p>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen bg-gray-100 font-sans flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 text-lg">{error || 'Product not found'}</p>
          <button
            onClick={() => window.history.back()}
            className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 font-sans">
      {/* Header Placeholder (Top Navbar) */}
      {/* <header className="bg-white shadow-sm border-b border-gray-200 p-4 sticky top-0 z-20"> */}
        
      {/* </header> */}
      <EBayNavbar/>
      <EBaySearchBar/>

      {/* Main Content Area - Container */}
      <div className="max-w-7xl mx-auto p-4 md:p-8">

        {/* --- Top Row: Image Gallery and Details --- */}
        <div className="product-grid">
          {/* Left Side: Image Gallery */}
          <div className="product-image-section">
            <ImageGallery
              images={product.images || []}
              onImageSelect={handleImageSelect}
              selectedImage={selectedImage}
            />
          </div>

          {/* Right Side: Product Details, Actions, Shipping */}
          <div className="product-details-section">
            <ProductDetails product={product} />
          </div>
        </div>

        {/* --- Bottom Row: Item Specs and Description --- */}
        <section className="bottom-section">
          <ItemSpecifications specs={product.itemSpecs || []} />
          <ItemDescription description={product.sellerDescription || []} />
        </section>
    <EBayFooter/>
      </div>
      {/* Tailwind Scrollbar Fix for Firefox */}
      <style>{`
        .scrollbar-thin {
          scrollbar-width: thin;
          scrollbar-color: #d1d5db #f3f4f6;
        }
        .scrollbar-thin::-webkit-scrollbar {
          height: 8px;
        }
        .scrollbar-thin::-webkit-scrollbar-thumb {
          background-color: #d1d5db;
          border-radius: 20px;
        }
        .scrollbar-thin::-webkit-scrollbar-track {
          background-color: #f3f4f6;
          border-radius: 20px;
        }
      `}</style>
    </div>
  );
}
