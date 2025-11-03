import React, { useState, useEffect, useRef } from "react";
import { Card, Button, Row, Col } from "react-bootstrap";
import { ChevronLeft, ChevronRight, Heart } from "react-bootstrap-icons";
import { useNavigate } from "react-router-dom";

const ProductCarousel = () => {
  const [products, setProducts] = useState([]);
  const carouselRef = useRef(null); // ✅ ref for scroll control
  const navigate = useNavigate();
  const fallbackImage = "https://placehold.co/300x200?text=No+Image";

  // ✅ Fetch data from Firebase
  useEffect(() => {
    fetch("https://products-2c548-default-rtdb.firebaseio.com/.json")
      .then((res) => res.json())
      .then((data) => {
        const allProducts = Object.values(data).flat();
        const randomProducts = allProducts
          .sort(() => 0.5 - Math.random())
          .slice(0, 8);
        setProducts(randomProducts);
      })
      .catch((err) => console.error("Error fetching products:", err));
  }, []);

  // ✅ Scroll Handlers
  const scrollLeft = () => {
    carouselRef.current.scrollBy({
      left: -600,
      behavior: "smooth",
    });
  };

  const scrollRight = () => {
    carouselRef.current.scrollBy({
      left: 600,
      behavior: "smooth",
    });
  };

  // --- Styles ---
  const staticCardStyle = {
    backgroundColor: "black",
    color: "white",
    height: "250px",
    width: "250px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "start",
    padding: "20px",
    borderRadius: "1rem",
  };

  const imageStyle = {
    objectFit: "cover",
    height: "250px",
    width: "100%",
    borderRadius: "inherit",
  };

  const carouselContainerStyle = {
    display: "flex",
    overflowX: "auto",
    gap: "1rem",
    scrollSnapType: "x mandatory",
    alignItems: "stretch",
    paddingLeft: "0",
    paddingRight: "0",
    height: "376px",
  };

  const cardColStyle = {
    flex: "0 0 auto",
    width: "250px",
    height: "361px",
    scrollSnapAlign: "start",
  };

  const cardBodyStyle = {
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    paddingTop: "0.5rem",
  };

  // --- Single Product Card ---
  const DynamicProductCard = ({ product }) => {
    const handleCardClick = () => {
      navigate(`/product/${product.id}`);
    };

    return (
      <div style={cardColStyle}>
        <Card className="h-100 shadow-sm border-0 position-relative rounded-4 cursor-pointer" onClick={handleCardClick}>
          {/* Wishlist Heart */}
          <Button
            variant="light"
            className="position-absolute top-0 end-0 m-2 rounded-circle p-1"
            style={{ zIndex: 1, opacity: 0.8 }}
          >
            <Heart size={20} />
          </Button>

          {/* Product Image */}
          <div
            className="card-img-top"
            style={{
              height: "250px",
              backgroundColor: "#f0f0f0",
              borderRadius: "1rem",
            }}
          >
            <img
              src={product.image || fallbackImage}
              alt={product.title}
              onError={(e) => (e.target.src = fallbackImage)}
              style={imageStyle}
            />
          </div>

          {/* Product Details */}
          <Card.Body style={cardBodyStyle}>
            <Card.Text className="text-muted small mb-1">
              {product.brand || product.category || "Product"}
            </Card.Text>
            <Card.Title
              className="h6 mb-2 text-truncate"
              title={product.title || product.name}
            >
              {product.title || product.name}
            </Card.Title>
            <div>
              <span className="fw-bold fs-5 text-dark">
                ${product.price?.toFixed ? product.price.toFixed(2) : product.price}
              </span>
              {product.originalPrice && (
                <span className="text-muted small ps-2">
                  <del>{product.originalPrice}</del>
                </span>
              )}
            </div>
          </Card.Body>
        </Card>
      </div>
    );
  };

  return (
    <div className="container-fluid mt-4">
      <Row
        style={{ position: "relative" }}
        className="flex-nowrap align-items-flex-start"
      >
        {/* Left Arrow */}
        <Col xs="auto" className="d-none d-sm-block p-0">
          <Button
            onClick={scrollLeft}
            style={{
              position: "absolute",
              top: "27%",
              left: "-25px",
              backgroundColor: "#ffffff9e",
              color: "black",
              border: "0px",
            }}
            variant="light"
            className="rounded-circle shadow"
          >
            <ChevronLeft />
          </Button>
        </Col>

        {/* ✅ Carousel Container (ref added here) */}
        <Col className="p-0">
          <div ref={carouselRef} style={carouselContainerStyle}>
            {/* Static Card */}
            <div style={{ ...cardColStyle, width: "250px" }}>
              <div style={staticCardStyle}>
                <h2 className="fw-bolder display-6 mb-2 fs-4">Today's Deals</h2>
                <p className="text-light mb-4 small">All With Free Shipping</p>
                <Button
                  variant="light"
                  size="md"
                  className="fw-bold"
                  style={{
                    padding: "7.5px",
                    fontSize: "16px",
                    borderRadius: "50px",
                    width: "110px",
                  }}
                >
                  Shop Now
                </Button>
              </div>
            </div>

            {/* Dynamic Cards */}
            {products.map((product) => (
              <DynamicProductCard key={product.id} product={product} />
            ))}
          </div>
        </Col>

        {/* Right Arrow */}
        <Col
          style={{ position: "relative" }}
          xs="auto"
          className="d-none d-sm-block"
        >
          <Button
            onClick={scrollRight}
            style={{
              position: "absolute",
              top: "27%",
              right: "0px",
              backgroundColor: "#ffffff9e",
              color: "black",
              border: "0px",
            }}
            className="rounded-circle shadow"
          >
            <ChevronRight />
          </Button>
        </Col>
      </Row>
    </div>
  );
};

export default ProductCarousel;
