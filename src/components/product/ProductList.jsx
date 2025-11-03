import React, { useEffect, useState } from "react";
import ProductCard from "./productCard"; // <- aapki file
import { Container, Row, Col, Spinner } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://products-2c548-default-rtdb.firebaseio.com/.json")
      .then((res) => res.json())
      .then((data) => {
        // Data me categories hain (Mobile, Laptop, Fashion)
        const allProducts = Object.values(data).flat(); // sabko ek array me le aaye

        // Random 8 products select karne ke liye:
        const shuffled = allProducts.sort(() => 0.5 - Math.random());
        const randomEight = shuffled.slice(0, 8);

        setProducts(randomEight);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
        setLoading(false);
      });
  }, []); // empty array → component mount par hi chale

  if (loading) {
    return (
      <div className="text-center mt-5">
        <Spinner animation="border" variant="dark" />
        <p className="mt-2">Loading products...</p>
      </div>
    );
  }

  return (
    <Container className="my-5">
      <h2 className="text-center mb-4 fw-bold">Featured Products</h2>
      <Row className="g-4">
        {products.map((product) => (
          <Col key={product.id} xs={12} sm={6} md={4} lg={3}>
            <ProductCard product={product} />
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default ProductList;
