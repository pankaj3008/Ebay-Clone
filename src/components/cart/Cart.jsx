import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';

// --- Utility Components/Data (Inline SVG for Trash Icon) ---

// Simple inline SVG for the trash icon, simulating Lucide or Bootstrap Icons
const TrashIcon = ({ size = 16, color = "currentColor" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    style={{ cursor: 'pointer' }}
  >
    <path d="M3 6h18"></path>
    <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
    <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
  </svg>
);

// --- Cart Item Component ---

const CartItem = ({ item, onRemove }) => (
  <div className="py-3 border-bottom">
    {/* Product Image and Details */}
    <div className="d-flex align-items-start">
      <img
        src={item.imageUrl}
        alt={item.name}
        className="rounded me-3"
        style={{ width: '80px', height: '80px', objectFit: 'cover' }}
        // Fallback for image loading
        onError={(e) => { e.target.onerror = null; e.target.src="https://placehold.co/80x80/cccccc/333333?text=Product"; }}
      />

      {/* Product Details */}
      <div className="flex-grow-1">
        <h6 className="mb-1 fw-semibold" style={{ fontSize: '0.75rem' }}>
          {item.name}
        </h6>
        <p className="mb-0 fw-bold" style={{ fontSize: '0.69rem' }}>
          ${item.price.toFixed(2)}
        </p>
        <p className="text-muted mb-0" style={{ fontSize: '0.8rem' }}>
          + US ${(Number(item.shipping) || 0).toFixed(2)}
        </p>
        {item.selectedColor && (
          <p className="text-muted mb-0" style={{ fontSize: '0.8rem' }}>
            Color: {item.selectedColor}
          </p>
        )}
        {item.selectedStorage && (
          <p className="text-muted mb-0" style={{ fontSize: '0.8rem' }}>
            Storage: {item.selectedStorage}
          </p>
        )}
      </div>
    </div>

    {/* Quantity and Remove Button at Bottom */}
    <div className="d-flex justify-content-between align-items-center mt-2">
      <span className="fw-semibold">Qty: {item.qty}</span>
      <TrashIcon
        size={20}
        color="#6c757d"
        onClick={() => onRemove(item.id, item.selectedColor, item.selectedStorage)}
      />
    </div>
  </div>
);

// --- Cart Summary Component ---

const CartSummary = ({ subtotal, discount, total }) => (
  <div className="py-3 border-top">
    <div className="d-flex justify-content-between mb-2">
      <span className="text-dark">Discounts</span>
      <span className="fw-semibold text-danger">-${discount.toFixed(2)}</span>
    </div>
    <div className="d-flex justify-content-between">
      <h5 className="mb-0 fw-bold">Total</h5>
      <h5 className="mb-0 fw-bold">${total.toFixed(2)}</h5>
    </div>
  </div>
);

// --- Main Cart Component ---

const Cart = ({ cartItems, onRemove, onUpdateQuantity, onCheckout, onViewCart }) => {
  const navigate = useNavigate();
  const DISCOUNT_AMOUNT = 3.80;

  // Calculate Subtotal and Final Total using useMemo for efficiency
  const { subtotal, total } = useMemo(() => {
    const calculatedSubtotal = cartItems.reduce((acc, item) => acc + (item.price * item.qty) + (Number(item.shipping) || 0), 0);
    const calculatedTotal = calculatedSubtotal - DISCOUNT_AMOUNT;

    return {
      subtotal: calculatedSubtotal,
      total: calculatedTotal,
    };
  }, [cartItems]);

  if (cartItems.length === 0) {
    return (
      <div className="d-flex justify-content-center align-items-center min-vh-100 bg-light p-3" style={{ fontFamily: 'Inter, sans-serif' }}>
        <div className="bg-white shadow-lg rounded-3 p-4 text-center" style={{ maxWidth: '400px', width: '100%', minHeight: '200px' }}>
          <h3 className="fw-bold mb-4">Shopping cart</h3>
          <p className="text-muted">Your cart is empty.</p>
        </div>
      </div>
    );
  }

  return (
    // Set up a container to center the cart component, simulating a modal or overlay backdrop
    <div className="d-flex justify-content-center min-vh-50" style={{ fontFamily: 'Inter, sans-serif' }}>
      {/* The main shopping cart card/panel */}
      <div className="bg-white shadow-lg rounded-3 p-4" style={{  width: '300px', minHeight: '500px' }}>
        {/* Header */}
        <h3 className="fw-bold mb-4 border-bottom pb-3">Shopping cart</h3>

        {/* Cart Items List */}
        <div className="cart-items mb-3" style={{ maxHeight: '300px', overflowY: 'auto' }}>
          {cartItems.map(item => (
            <CartItem
              key={`${item.id}-${item.selectedColor}-${item.selectedStorage}`}
              item={item}
              onRemove={onRemove}
            />
          ))}
        </div>

        {/* Summary (Discounts and Total) */}
        <CartSummary subtotal={subtotal} discount={DISCOUNT_AMOUNT} total={total} />

        {/* Action Buttons */}
        <div className="d-grid gap-2 mt-4">
          <button className="btn btn-primary fw-bold py-2 rounded-3" type="button" onClick={onCheckout}>
            Checkout
          </button>
          <button style={{width:"100%"}} className="btn btn-outline-primary fw-bold py-2 rounded-3" type="button" onClick={() => navigate('/cart')}>
            View cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
