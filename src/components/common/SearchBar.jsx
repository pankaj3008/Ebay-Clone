import React, { useState, useRef, useContext } from 'react';
import { BsChevronDown, BsSearch } from 'react-icons/bs';
import { Form } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import CategoryLayout from './CategoryLayout';
import { ProductContext } from '../../context/ProductContext';

const categories = [
  "All Categories", "Antiques", "Art", "Baby", "Books", 
  "Business & Industrial", "Cameras & Photo", "Cell Phones & Accessories", 
  "Clothing, Shoes & Accessories", "Coins & Paper Money", "Collectibles", 
  "Computers/Tablets & Networking", "Consumer Electronics", "Crafts", 
  "Dolls & Bears", "Movies & TV", "eBay Motors", "Entertainment Memorabilia", 
  "Gift Cards & Coupons", "Health & Beauty", "Home & Garden", 
  "Jewelry & Watches", "Music", "Musical Instruments & Gear", 
  "Pet Supplies", "Pottery & Glass", "Real Estate", "Specialty Services", 
  "Sporting Goods", "Sports Mem, Cards & Fan Shop", "Stamps", 
  "Tickets & Experiences", "Toys & Hobbies", "Travel", 
  "Video Games & Consoles", "Everything Else",
];

const EBaySearchBar = () => {
  const [showCategories, setShowCategories] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(categories[0]);
  const [searchQuery, setSearchQuery] = useState('');
  const hideTimeoutRef = useRef(null);
  const navigate = useNavigate();
  const { products } = useContext(ProductContext);

  const [isHoverd,setIsHoverd] = useState(false);

  const toggleCategories = () => {
    setShowCategories(!showCategories);
  };

  const handleButtonMouseLeave = () => {
    hideTimeoutRef.current = setTimeout(() => setShowCategories(false), 200); // Small delay to allow moving to dropdown
  };

  const handleDropdownMouseEnter = () => {
    if (hideTimeoutRef.current) {
      clearTimeout(hideTimeoutRef.current);
      hideTimeoutRef.current = null;
    }
  };

  const handleDropdownMouseLeave = () => {
    setShowCategories(false);
  };

  const handleCategoryChange = (event) => {
    setSelectedCategory(event.target.value);
    // You could call an external function here, similar to the original onchange
    // console.log(`Selected value (name): ${event.target.value}`);
  };

  const handleSearch = () => {
    if (searchQuery.trim()) {
      const params = new URLSearchParams();
      params.set('search', searchQuery.trim());
      if (selectedCategory !== 'All Categories') {
        params.set('category', selectedCategory);
      }
      navigate(`/products?${params.toString()}`);
    }
  };

  return (
    <div  className="container-fluid border-bottom py-3 px-5 bg-white mb-0">
      <div className="d-flex align-items-end">
        {/* Logo and Category Dropdown */}
        <div className="d-flex align-items-center me-4">
          <div className="me-4" style={{ lineHeight: '1' }}>
            <img
              style={{ height: '45px' }}
              src="https://upload.wikimedia.org/wikipedia/commons/1/1b/EBay_logo.svg"
              alt="eBay Logo"
            />
          </div>

          <div
            className="text-center text-secondary border-end border-2 pe-3 me-3 d-flex flex-column justify-content-center align-items-center small"
            style={{ height: '45px' }}
            onMouseLeave={handleButtonMouseLeave} // Added mouse leave handler for button
          >
            <button
              onClick={toggleCategories}
              className="lh-sm btn bg-transparent border-0"
              style={{ fontSize: '12px',  textAlign: 'start' , color:"grey" }}
            >
              Shop by <br /> category{' '}
              <BsChevronDown className="text-dark" size={10} style={{ strokeWidth: 1.5 }} />
            </button>
          </div>
        </div>

        {/* Main Search Input */}
        <div
          className="flex-grow-1 d-flex align-items-center bg-white"
          style={{
            maxWidth: '900px',
            border: '3px solid black',
            borderRadius: '9999px',
            overflow: 'hidden',
          }}
        >
          <div className="d-flex align-items-center flex-grow-1 px-3">
            <BsSearch
              size={13}
              className="text-secondary me-2"
              style={{ strokeWidth: 1.5, overflow: 'visible' }}
            />
            <input
              type="text"
              className="form-control border-0 shadow-none py-2"
              placeholder="Search for anything"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              style={{
                borderRadius: '9999px',
                fontSize: '15px',
              }}
            />
          </div>

          {/* Category Select */}
          <Form.Select
            aria-label="Select a category for search"
            className="gh-search-categories bg-white text-secondary"
            size="1"
            id="gh-cat-name"
            name="_sacat"
            tabIndex="5"
            value={selectedCategory}
            onChange={handleCategoryChange}
            style={{
              fontSize: '12px',
              border: 'none',
              borderLeft: '1.5px solid #575a5eff',
              borderRadius: '0',
              width: '150px',
              padding:"10px"
            }}
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </Form.Select>
          
        </div>

        {/* Search Button + Advanced Link */}
        <button
          onClick={handleSearch}
          className="btn btn-primary fw-bold ms-3"
          style={{
            height: '45px',
            width: '170px',
            fontSize: '14px',
            borderRadius: '1000px',
            paddingLeft: '30px',
            paddingRight: '30px',
          }}
        >
          Search
        </button>

        <a
          href="#"
          className=" small ms-3 mb-2 text-decoration-none"
          style={{ fontSize: '12px' , color:isHoverd?"#3537dcff":"grey" , fontWeight:"500"}}
          onMouseEnter={()=>setIsHoverd(true)}
          onMouseLeave={()=>setIsHoverd(false)}
          
        >
          Advanced
        </a>
      </div>

      {/* Conditionally render CategoryLayout */}
      {showCategories && (
        <div style={{position:"absolute" , zIndex:"10000" , marginLeft:"9%"}}
          className="mt-1"
          onMouseEnter={handleDropdownMouseEnter} // Added mouse enter handler for dropdown
          onMouseLeave={handleDropdownMouseLeave} // Added mouse leave handler for dropdown
        >
          <CategoryLayout />
        </div>
      )}
    </div>
  );
};

export default EBaySearchBar;
