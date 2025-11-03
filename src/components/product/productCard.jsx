import React from "react";
import { Card, Button } from "react-bootstrap";
import { StarFill } from "react-bootstrap-icons";
import { useNavigate } from "react-router-dom";

const ProductCard = ({ product }) => {
  const navigate = useNavigate();
  const fallbackImage = "https://placehold.co/300x200?text=No+Image";
  const imageUrl = product.thumbnail || product.images?.[0] || fallbackImage;

  const handleCardClick = () => {
    navigate(`/product/${product.id}`);
  };

  return (
    <Card className="h-100 shadow-sm border-0 rounded-4 cursor-pointer" onClick={handleCardClick}>
      {/* Product Image */}
      <div
        style={{
          width: "100%",
          height: "220px",
          overflow: "hidden",
          borderTopLeftRadius: "12px",
          borderTopRightRadius: "12px",
        }}
      >
        <Card.Img
          variant="top"
          src={imageUrl}
          alt={product.title}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transition: "transform 0.3s ease",
          }}
          onError={(e) => (e.target.src = fallbackImage)}
          onMouseEnter={(e) => (e.target.style.transform = "scale(1.05)")}
          onMouseLeave={(e) => (e.target.style.transform = "scale(1.0)")}
        />
      </div>

      {/* Card Body */}
      <Card.Body className="d-flex flex-column justify-content-between">
        <div>
          <Card.Title className="fs-6 fw-semibold text-truncate mb-1">
            {product.title}
          </Card.Title>
          <Card.Text className="text-muted small mb-2">
            {product.brand || product.category}
          </Card.Text>
          <div className="d-flex align-items-center mb-2">
            <StarFill color="#f1c40f" className="me-1" />
            <span className="small text-muted">{product.rating ?? "N/A"}</span>
          </div>
        </div>

        {/* Price + Button */}
        <div className="mt-auto d-flex justify-content-between align-items-center">
          <span className="fw-bold text-dark fs-6">
            ${product.price?.toFixed(2)}
          </span>
          <Button
            variant="dark"
            className="btn-sm rounded-pill px-3 fw-semibold"
            onClick={(e) => {
              e.stopPropagation();
              // Add to cart functionality can be added here if needed
            }}
          >
            Buy Now
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
};

export default ProductCard;
