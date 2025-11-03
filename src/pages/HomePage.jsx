// src/components/EasyShoppingCard.jsx

import React from 'react';
import { Card, Button } from 'react-bootstrap';
import '../index.css';
import HomeFooter from '../components/common/HomeFootter';
import EBaySlider from '../components/ui/EBaySlider';

// ---- Import your product section dependencies ----
// import useProducts from '../hooks/useProducts';
// import ProductCard from '../components/product/productCard';
import ProductCarousel from '../components/ui/ProductCarousel';
import EBayNavbar from '../components/common/NavBar';
import EBayNavbar1 from '../components/common/Nav';
import Products from '../components/product/Products';
import ProductList from '../components/product/ProductList';
import EBaySearchBar from '../components/common/SearchBar';

// ---------------- Category Data ----------------
const categories = [
  { name: "Laptops", imageUrl: "https://i.ebayimg.com/00/s/Mjg4WDI4OA==/z/px0AAeSwb5Fo2ldK/$_57.JPG", altText: "Dell Laptop" },
  { name: "Computer parts", imageUrl: "https://i.ebayimg.com/00/s/Mjg4WDI4OA==/z/qsYAAeSwrodo2ldK/$_57.JPG", altText: "Black Keyboard" },
  { name: "Smartphones", imageUrl: "https://i.ebayimg.com/00/s/Mjg4WDI4OA==/z/imcAAeSwdTVo2ldK/$_57.JPG", altText: "Orange Smartphone" },
  { name: "Enterprise networking", imageUrl: "https://i.ebayimg.com/00/s/Mjg4WDI4OA==/z/KBcAAeSwCSlo2ldK/$_57.JPG", altText: "Custom Gaming PC" },
  { name: "Tablets and eBooks", imageUrl: "https://i.ebayimg.com/00/s/Mjg4WDI4OA==/z/BIsAAeSwln9o2ldK/$_57.JPG", altText: "Colorful Tablet" },
  { name: "Storage and blank media", imageUrl: "https://i.ebayimg.com/00/s/Mjg4WDI4OA==/z/AK4AAeSwpI9o2leE/$_57.JPG", altText: "Storage Devices" },
  { name: "Lenses and filters", imageUrl: "https://i.ebayimg.com/00/s/Mjg4WDI4OA==/z/rCkAAeSwtgxo2leE/$_57.JPG", altText: "Camera Lens" },
];

// ---------------- SECOND ROW CATEGORY DATA ----------------
const moreCategories = [
  { name: "Tech", imageUrl: "https://i.ebayimg.com/00/s/Mjg4WDI4OA==/z/~R4AAeSwPNZo2len/$_57.JPG", altText: "Tech" },
  { name: "Motors", imageUrl: "https://i.ebayimg.com/00/s/Mjg4WDI4OA==/z/hjsAAeSwgDlo2len/$_57.JPG", altText: "Motors" },
  { name: "Luxury", imageUrl: "https://i.ebayimg.com/00/s/Mjg4WDI4OA==/z/hpYAAeSwg5Vo2len/$_57.JPG", altText: "Luxury" },
  { name: "Collectible and art", imageUrl: "https://i.ebayimg.com/00/s/Mjg4WDI4OA==/z/oyoAAeSwYnFo2len/$_57.JPG", altText: "Collectible and art" },
  { name: "Home and Garden", imageUrl: "https://i.ebayimg.com/00/s/Mjg4WDI4OA==/z/L0YAAeSwHgZo2len/$_57.JPG", altText: "Home and Garden" },
  { name: "Tranding cards", imageUrl: "https://i.ebayimg.com/00/s/Mjg4WDI4OA==/z/MloAAeSwr4po2len/$_57.JPG", altText: "Tranding cards" },
  { name: "Health and Beauty", imageUrl: "https://i.ebayimg.com/00/s/Mjg4WDI4OA==/z/FQAAAeSwGrFo2lfS/$_57.JPG", altText: "Health and Beauty" },
];

// ---------------- Category Item Component ----------------
const CategoryItem = ({ name, imageUrl, altText }) => {
  const fallbackImageUrl = "https://placehold.co/400x300/cccccc/333333?text=Image+Error";

  return (
    <div className="text-center me-2">
      <a href="#" className="text-decoration-none text-dark">
        <div
          className="mx-auto shadow-sm rounded-circle d-flex justify-content-center align-items-center mb-2"
          style={{
            width: '190px',
            height: '190px',
            transition: 'transform 0.3s ease-in-out',
            overflow: 'hidden',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.05)')}
          onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1.0)')}
        >
          <div
            className="bg-secondary rounded-circle d-flex justify-content-center align-items-center"
            style={{ width: '100%', height: '100%', overflow: 'hidden' }}
          >
            <img
              src={imageUrl}
              alt={altText}
              className="img-fluid"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = fallbackImageUrl;
                e.target.style.opacity = '0.5';
              }}
            />
          </div>
        </div>
        <p className="fw-semibold mb-0 small">{name}</p>
      </a>
    </div>
  );
};

// ---------------- Combined Component ----------------
const EbayHome = () => {
  // const { products, loading, error } = useProducts();
  // const { products, loading, error } = useProducts();


  return (
    <>
        <EBayNavbar/>
        <EBaySearchBar/>
        <EBayNavbar1/>
      <div className="container-fluid px-3">
        <EBaySlider />

        {/* Shopping made easy section */}
        <Card className="easy-shopping-card my-4 border-0 shadow-sm rounded-4 p-3 mb-4">
          <Card.Body className="d-flex flex-row align-items-center justify-content-between p-4 gap-3">
            <div className="">
              <Card.Title className="fw-bold mb-2" style={{ fontSize: '1.5rem' }}>
                Shopping made easy
              </Card.Title>
              <Card.Text className="text-black mb-0" style={{ fontSize: '0.9rem' }}>
                Enjoy reliability, secure deliveries and hassle-free returns.
              </Card.Text>
            </div>
            <div className="text-center">
              <Button
                variant="dark"
                className="px-4 py-2 fw-semibold"
                style={{ borderRadius: '100px' }}
              >
                Start now
              </Button>
            </div>
          </Card.Body>
        </Card>

        {/* Categories */}
        <h2 className="fw-bold mb-3 fs-4">The future in your hands</h2>
        <div className="d-flex flex-nowrap overflow-auto pb-2">
          {categories.map((category, index) => (
            <CategoryItem key={index} {...category} />
          ))}
        </div>

        <h2 className="fw-bold mt-5 mb-3 fs-4">Trending on eBay</h2>
        <div className="d-flex flex-nowrap overflow-auto pb-2">
          {moreCategories.map((category, index) => (
            <CategoryItem key={index} {...category} />
          ))}
        </div>

        {/* Product Section */}
        {/* <div className="mt-5">
          <h2 className="fw-bold mb-4 text-center fs-4">Featured Products</h2>
          {loading && <p>Loading...</p>}
          {error && <p className="text-danger">{error}</p>}
          {!loading && !error && (
            <div className="row g-3">
              {products.map((p) => (
                <div className="col-12" key={p.id}>
                  <ProductCard product={p} />
                </div>
              ))}
            </div>
          )}
        </div> */}
        {/* <Products/> */}
        <ProductCarousel/>

        {/* Help Section */}
        <div
          style={{
            backgroundImage: `url("https://i.ebayimg.com/images/g/fPgAAOSwe6xnywMp/s-l1600.webp")`,
            boxShadow: "inset 700px 0px 350px rgba(0, 0, 0, 0.5)",
            backgroundPosition: "center left",
            width: "100%",
            height: "400px",
            borderRadius: "20px",
            display: "flex",
            justifyContent: "start",
            alignItems: "center",
            padding: "40px",
            flexWrap: "wrap",
            marginTop: "40px",
          }}
        >
          <div style={{
            width: "100%",
            // textAlign: "center"
          }}>
            <h1 style={{
              color: "#fff",
              fontWeight: "600",
              fontSize: "35px",
              marginBottom: "15px"
            }}>
              Get help exactly when you need it
            </h1>
            <p style={{
              color: "#fff",
              fontSize: "18px",
              marginBottom: "25px"
            }}>
              From shipping to returns, find answers to all of your questions.
            </p>
            <a href="#" style={{ textDecoration: "none" }}>
              <button
                style={{
                  backgroundColor: "#fff",
                  padding: "8px",
                  minWidth: "150px",
                  border: "0",
                  borderRadius: "25px",
                  color: "#000",
                  fontWeight: "700",
                  fontSize: "17px",
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                }}
              >
                Start here
              </button>
            </a>
          </div>
        </div>
        

        {/* Accessories Section */}
        <div
          style={{
            backgroundColor: "#000",
            width: "100%",
            height: "400px",
            borderRadius: "20px",
            display: "flex",
            justifyContent: "start",
            alignItems: "center",
            padding: "40px",
            flexWrap: "wrap",
            marginTop: "40px",
            position:"relative"
          }}
        >
          <div
            style={{
              width: "100%",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              // alignItems: "center"
            }}
          >
            <h1 style={{
              color: "#fff",
              fontWeight: "600",
              fontSize: "35px",
              marginBottom: "15px",
              // textAlign: "center"
            }}>
              Endless accessories. Epic prices.
            </h1>
            <p style={{
              color: "#fff",
              fontSize: "18px",
              marginBottom: "25px",
              // textAlign: "center"
            }}>
              Browse millions of upgrades for your ride.
            </p>
            <a href="#" style={{ textDecoration: "none" }}>
              <button
                style={{
                  backgroundColor: "#fff",
                  padding: "8px 20px",
                  minWidth: "150px",
                  border: "0",
                  borderRadius: "25px",
                  color: "#000",
                  fontWeight: "700",
                  fontSize: "17px",
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                }}
              >
                Shop now
              </button>
            </a>
          </div>
          <div
            style={{
              width: "100%",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              marginTop: "20px"
            }}
          >
            <a href="#">
              <img
                src="https://i.ebayimg.com/images/g/J6UAAeSwzfpouXBe/s-l960.webp"
                alt="Accessories"
                style={{
                  width: "50%",
                  // borderRadius: "15px",
                  // objectFit: "cover",
                  position:"absolute",
                  top:"-15%",
                }}
              />
            </a>
          </div>
        </div>
      </div>
        
      <HomeFooter />
    </>
  );
};

export default EbayHome;
