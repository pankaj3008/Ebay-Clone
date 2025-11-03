import React, { useState } from "react";
import { Link } from 'react-router-dom';
import { BsBroadcast, BsList } from "react-icons/bs";


// Component to display the category menu on hover
const CategoryHoverMenu = ({ categoryData, categoryName, onMouseLeave }) => {
    const isFashion = categoryName === "Fashion";
    // Recommended change: Use categoryData.image to check if an image exists,
    // otherwise, only the Fashion banner image will show.
    const showImage = categoryData.image && categoryName !== "Fashion"; // Example for other banners

    // Original logic:
    // const showImage = isFashion;

    return (

        <div
            style={{
                backgroundColor: "#fff",
                border: "1px solid #ccc",
                borderRadius: "20px",
                display: "flex",
                overflow: "hidden",
                width: "93%",
                height: "295px",
                position: "absolute",
                top: "100%",
                left: "50%",
                transform: "translateX(-50%)",
                zIndex: 1000,
                boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                padding:"14px"
            }}
            onMouseLeave={onMouseLeave}
        >
            {/* Left List */}
            <div style={{ width: "40%", display: "flex", flexDirection: "column", gap: "10px" }}>
                <div style={{ height: "100%", width: "100%", display: "flex", gap: "10px" }}>
                    <div style={{ width: "50%" }}>
                        <h5 style={{ fontSize: "14px", fontWeight: 700,  marginBottom: "8px", color: "#333" }}>Most popular categories</h5>
                        <hr style={{width:"93%"}} />
                        <ul style={{ listStyleType: "none", padding: 0, margin: 0, fontSize: "12.5px" }}>
                            {categoryData.mostPopular.slice(0, 7).map((item, idx) => (
                                <li key={idx} style={{ marginBottom: "5px" }}>
                                    <a href="#" className="text-dark" style={{ textDecoration: "none" }}>{item}</a>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div style={{ width: "50%" }}>
                        <h5 style={{ fontSize: "14px", fontWeight: 700, marginBottom: "8px", color: "#333" }}>More categories</h5>
                        <hr style={{width:"93%" }}/>
                        <ul style={{ listStyleType: "none", padding: 0, margin: 0, fontSize: "12.5px" }}>
                            {categoryData.moreCategories.slice(0, 8).map((item, idx) => (
                                <li key={idx} style={{ marginBottom: "5px" }}>
                                    <a href="#" className="text-dark" style={{ textDecoration:"none"}}>{item}</a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
            {/* Right Image/Banner */}
            <div
                style={{
                    width: "60%",
                    height: "100%",
                    borderRadius: "20px",
                    padding: "20px",
                    boxSizing: "border-box",
                    position: "relative",
                    // Use a specific color for Fashion, and a different color for others if no image is shown
                    backgroundColor: isFashion ? "#FC5A5A" : (showImage ? "transparent" : "#D2D2D2"),
                    color: "#fff",
                    // Ensure text is visible if image is present
                    zIndex: 1,
                }}
            >

                {(isFashion || showImage) && (
                    <a href="">

                    <img
                        src={categoryData.image}
                        alt={categoryName}
                        style={{
                            position: "absolute",
                            top: 0,
                            right: 0,
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                            borderRadius: "20px",
                            // Image is behind the text/button
                            zIndex: 0,
                            // margin:"20px"
                        }}
                        />
                    </a>
                )}
            </div>
        </div>
    );
};

// ---

const EBayNavbar1 = () => {
    // State to track the hovered category
    const [hoveredCategory, setHoveredCategory] = useState(null);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const categories = {
        // The keys here (e.g., "Electronics", "Motors") must match the text in the <a> tags for correct mapping
        Electronics: {
            mostPopular: [
                "Smartphones and accessories",
                "Video games and consoles",
                "Computers and tablets",
                "Cameras and photos",
                "Camera drones",
                "Refurbished",
                "Smart home"
            ],
            moreCategories: [
                "Apple",
                "Samsung",
                "Portable audio and headphones",
                "Smart watches"
            ],
            image: "https://ir.ebaystatic.com/cr/v/c01/ROW-19392_Fallback_Electronics_770x270.png"
        },
        Motors: {
            mostPopular: [
                "Car",
                "Auto and truck parts",
                "Tools and supplies",
                "Turbo chargers",
                "Clothing and merchandise",
                "Shock absorbers",
                "Electronic and GPS",
                "Air intake"
            ],
            moreCategories: [
                "Motorcycle and more",
                "Motorcycle parts",
                "Body and frame",
                "Engines and parts"
            ],
            image: "https://ir.ebaystatic.com/cr/v/c01/ROW-19399_Fallback_PandA_770x270.png"
        },
        Fashion: {
            mostPopular: [
                "Footwear",
                "Women's clothing",
                "Footwear for women",
                "Men's clothing",
                "Men's footwear",
                "Watches",
                "Jewelry"
            ],
            moreCategories: [
                "Accessories for men",
                "Accessories for women",
                "Bags and wallets for women",
                "Mens sunglasses",
                "Womens sunglasses",
                "Sneakers",
                "Deals",
                "Sell on eBay"
            ],
            image: "https://ir.ebaystatic.com/cr/v/c01/ROW-19393_Fallback_Moda_770x270.png" // Use your uploaded image path
        },
        'Collectibles & Art': { // Key must match the anchor text
            mostPopular: [
                "Collectibles",
                "Art",
                "Action figures",
                "Cartoon characters",
                "Movie and TV characters",
                "Diecast",
                "Musical memorabilia"
            ],
            moreCategories: [
                "Sports memorabilia",
                "Trading card games",
                "Antiques",
                "Comics",
                "Funko pop",
                "Star Wars"
            ],
            image: "https://ir.ebaystatic.com/cr/v/c01/ROW-19397_Fallback_Collectibles_770x270.png"
        },
        Sports: {
            mostPopular: [
                "Cycling",
                "Fitness, running and yoga",
                "Fitness Tech",
                "Fishing",
                "Camping",
                "Scooters",
                "Team sports"
            ],
            moreCategories: [
                "Watersports",
                "Winter sports",
                "Box and MMA",
                "Swimming",
                "GPS & Running Watches",
                "Garmin"
            ],
            image: "https://ir.ebaystatic.com/cr/v/c01/ROW-19396_Fallback_Sports_and_Leisure_770x270.png"
        },
        'Health & Beauty': { // Key must match the anchor text
            mostPopular: [
                "Beauty",
                "Makeup",
                "Health",
                "K-Beauty",
                "Manicure and pedicure",
                "Hair products",
                "Skin products",
                "Orthopedic products"
            ],
            moreCategories: [
                "Vitamins and food supplements",
                "Shaving and waxing",
                "Bath and personal hygiene",
                "Oral hygiene",
                "Massagers"
            ],
            image: "https://ir.ebaystatic.com/cr/v/c01/ROW-19394_Fallback_Health_Beauty_770x270.png"
        },
        'Industrial Equipment': { // Key must match the anchor text
            mostPopular: [
                "Dental healthcare",
                "Electronic equipment and supplies",
                "Metallurgy and manufacturing",
                "Motors and industrial automation",
                "Heavy equipment parts",
                "Light industrial tools",
                "Inspection, measurement and testing equipment"
            ],
            moreCategories: [
                "Packing and shipping",
                "Office supplies and equipment",
                "Printing and graphic arts",
                "Restaurants and food service",
                "Maintenance and safety",
                "Retail and services"
            ],
            image: "https://ir.ebaystatic.com/cr/v/c01/ROW-19398_Fallback_IndustrialEquipment_770x270.png"
        },
        'Home & Garden': { // Key must match the anchor text
            mostPopular: [
                "Workshop Tools and Equipment",
                "Patio, garden and outdoors",
                "Home improvement",
                "Kitchen, dining and bar",
                "Lamps, lights and fans",
                "Interior decoration",
                "Home organization",
                "Home appliances"
            ],
            moreCategories: [
                "Toys",
                "Pets",
                "Crafts",
                "Art supplies",
                "Musical instruments",
                "Jewelry and beads"
            ],
            image: "https://ir.ebaystatic.com/cr/v/c01/ROW-19395_Fallback_Home_Garden_770x270.png"
        },
        Sell: {
            mostPopular: [
                "How to create a listing",
                "Join our growth program",
                "Seller center",
                "Seller updates",
                "Seller customer service"
            ],
            moreCategories: [
                "eBay managed payments",
                "Learn to sell",
                "eBay stores",
                "eBay fees",
                "Selling limits"
            ],
            image: "https://ir.ebaystatic.com/cr/v/c1/ROW-19400_Fallback_Sell_770x270_ROW.png"
        },
        // Note: 'Deals' and 'eBay Live' data can be added here if needed
        'eBay Live': null, // No data/menu needed
        'Deals': null, // No data/menu needed
    };

    // Handler to clear the hovered category
    const handleMouseLeave = () => {
        setHoveredCategory(null);
    };

    // List of all navigation items to iterate over, including those without a menu
    const allNavItems = ["eBay Live", "Saved" , "Electronics", "Motors", "Fashion", "Collectibles & Art", "Sports", "Health & Beauty", "Industrial Equipment", "Home & Garden", "Deals", "Sell"];

    return (
        <nav className="navbar navbar-expand-lg navbar-light bg-white">
            <div className="container-fluid" style={{ position: "relative" }}>
                {/* Hamburger Menu for Mobile */}
                <button
                    className="navbar-toggler d-lg-none"
                    type="button"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    style={{ border: "none", background: "transparent" }}
                >
                    <BsList size={24} />
                </button>

                {/* Desktop Navigation */}
                <ul className="navbar-nav mx-auto align-items-center d-none d-lg-flex">
                    {allNavItems.map((item) => (
                        <li
                            key={item}
                            className="nav-item"
                            onMouseEnter={() => setHoveredCategory(item)}
                            onMouseLeave={handleMouseLeave}
                        >
                            <Link
                                to={
                                    item === "Saved"
                                        ? "/products"
                                        : item === "Electronics"
                                        ? "/electronics"
                                        : "#"
                                }
                                className="nav-link text-grey mx-1"
                                style={{
                                    fontSize: "12px",
                                    color:
                                        item === "eBay Live"
                                            ? "#fff"
                                            : hoveredCategory === item
                                            ? "#3537dcff"
                                            : "grey",
                                    textDecoration:
                                        hoveredCategory === item ? "underline" : "none",
                                    backgroundColor:
                                        item === "eBay Live" ? "rgba(207, 10, 10, 1)" : "transparent",
                                    padding: "2px 8px",
                                    borderRadius: "20px",
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "5px",
                                }}
                            >
                                {item === "eBay Live" && (
                                    <BsBroadcast size={16} color="white" strokeWidth={0.5} />
                                )}
                                {item}
                            </Link>

                            {/* Only show the menu if the category is hovered AND data exists for it */}
                            {hoveredCategory === item && categories[item] && (
                                <CategoryHoverMenu categoryData={categories[item]} categoryName={item} onMouseLeave={handleMouseLeave} />
                            )}
                        </li>
                    ))}
                </ul>

                {/* Mobile Navigation Menu */}
                {isMobileMenuOpen && (
                    <div
                        className="d-lg-none"
                        style={{
                            position: "absolute",
                            top: "100%",
                            left: 0,
                            right: 0,
                            backgroundColor: "#fff",
                            border: "1px solid #ccc",
                            borderRadius: "10px",
                            zIndex: 1000,
                            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                            padding: "10px",
                        }}
                    >
                        <ul className="navbar-nav">
                            {allNavItems.map((item) => (
                                <li key={item} className="nav-item">
                                    <Link
                                        to={
                                            item === "Saved"
                                                ? "/products"
                                                : item === "Electronics"
                                                ? "/electronics"
                                                : "#"
                                        }
                                        className="nav-link"
                                        style={{
                                            color: "grey",
                                            padding: "10px 0",
                                            borderBottom: "1px solid #eee",
                                        }}
                                        onClick={() => setIsMobileMenuOpen(false)}
                                    >
                                        {item === "eBay Live" && (
                                            <BsBroadcast size={16} color="red" strokeWidth={0.5} style={{ marginRight: "5px" }} />
                                        )}
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
            </div>
        </nav>
    );
};

export default EBayNavbar1;
