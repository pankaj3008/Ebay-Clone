// src/components/CategoryLayout.jsx
import React from 'react';
import CategoryGroup from './CategoryGroup';
// import { categoriesData } from '../data/categories'; // Import the structured data


 const categoriesData = [
  // --- COLUMN 1 ---
  {
    title: "Motors",
    items: [
      { name: "Parts & accessories", href: "#parts" },
      { name: "Cars & trucks", href: "#cars" },
      { name: "Motorcycles", href: "#motorcycles" },
      { name: "Other vehicles", href: "#vehicles" },
    ],
  },
  {
    title: "Clothing & Accessories",
    items: [
      { name: "Women", href: "#women" },
      { name: "Men", href: "#men" },
      { name: "Handbags", href: "#handbags" },
      { name: "Collectible Sneakers", href: "#sneakers" },
    ],
  },
  {
    title: "Sporting goods",
    items: [
      { name: "Hunting Equipment", href: "#hunting" },
      { name: "Golf Equipment", href: "#golf" },
      { name: "Outdoor sports", href: "#outdoor" },
      { name: "Cycling Equipment", href: "#cycling" },
    ],
  },

  // --- COLUMN 2 ---
  {
    title: "Electronics",
    items: [
      { name: "Computers, Tablets & Network Hardware", href: "#computers" },
      { name: "Cell Phones, Smart Watches & Accessories", href: "#phones" },
      { name: "Video Games & Consoles", href: "#gaming" },
      { name: "Cameras & Photo", href: "#cameras" },
    ],
  },
  {
    title: "Business & Industrial",
    items: [
      { name: "Modular & Pre-Fabricated Buildings", href: "#modular" },
      { name: "Test, Measurement & Inspection Equipment", href: "#test" },
      { name: "Heavy Equipment, Parts & Attachments", href: "#heavy" },
      { name: "Restaurant & Food Service", href: "#foodservice" },
    ],
  },
  {
    title: "Jewelry & Watches",
    items: [
      { name: "Luxury Watches", href: "#luxurywatches" },
      { name: "Wristwatches", href: "#wristwatches" },
      { name: "Fashion Jewelry", href: "#fashionjewelry" },
      { name: "Fine Jewelry", href: "#finejewelry" },
    ],
  },

  // --- COLUMN 3 ---
  {
    title: "Collectibles & Art",
    items: [
      { name: "Trading Cards", href: "#cards" },
      { name: "Collectibles", href: "#collectibles" },
      { name: "Coins & Paper Money", href: "#coins" },
      { name: "Sports Memorabilia", href: "#sportsmem" },
    ],
  },
  {
    title: "Home & garden",
    items: [
      { name: "Yard, Garden & Outdoor Living Items", href: "#yard" },
      { name: "Tools & Workshop Equipment", href: "#tools" },
      { name: "Home Improvement", href: "#homeimprovement" },
      { name: "Kitchen, Dining & Bar Supplies", href: "#kitchen" },
    ],
  },
  {
    title: "Other categories",
    items: [
      { name: "Books, Movies & Music", href: "#books" },
      { name: "Toys & Hobbies", href: "#toys" },
      { name: "Health & Beauty", href: "#health" },
      { name: "Baby Essentials", href: "#baby" },
    ],
  },
];

// Divide the data into three columns (9 items total)
const col1Data = categoriesData.slice(0, 3);
const col2Data = categoriesData.slice(3, 6);
const col3Data = categoriesData.slice(6, 9);

const CategoryLayout = () => {
  // NOTE: You must have Bootstrap 5 installed in your Vite/React project 
  // (e.g., `npm install bootstrap`) and imported in your main App.jsx or main.jsx.

  return (
    // The entire layout container. Use bg-white and shadow-sm for the look.
    <div style={{borderRadius:"25px" , width:"1000px" , display:"flex" , flexDirection:"column"}} className="container bg-white shadow-lg py-4 ">
      
      <div style={{display:"flex", justifyContent:"space-between" }} className="mb-4">
        
        {/* === COLUMN 1 === */}
        <div style={{width:"33%"}} >
          {col1Data.map((group) => (
            <CategoryGroup 
              key={group.title}
              title={group.title}
              items={group.items}
            />
          ))}
        </div>

        {/* === COLUMN 2 === */}
        <div style={{width:"33%"}}> 
          {col2Data.map((group) => (
            <CategoryGroup 
              key={group.title}
              title={group.title}
              items={group.items}
            />
          ))}
        </div>

        {/* === COLUMN 3 === */}
        <div style={{width:"33%"}}>
          {col3Data.map((group) => (
            <CategoryGroup 
              key={group.title}
              title={group.title}
              items={group.items}
            />
          ))}
        </div>
      </div>
      
      {/* Separator line */}
      <hr className="my-4" />
      
      {/* Bottom links section: All Brands, All Categories, Seasonal Sales */}
      <div className="d-flex justify-content-between small ">
        <div style={{width:"33%"}}>
        <a href="#all-brands" className="fw-bold text-dark text-decoration-none ">
          All Brands ›
        </a>
        </div>
        <div style={{width:"33%"}}>

        <a href="#all-categories" className="fw-bold text-dark text-decoration-none">
          All Categories ›
        </a>
        </div>
        <div style={{width:"33%"}}>

        <a href="#seasonal" className="fw-bold text-dark text-decoration-none">
          Seasonal Sales & Events ›
        </a>
        </div>
      </div>
    </div>
  );
};

export default CategoryLayout;