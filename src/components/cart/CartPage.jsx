import React, { useState, useMemo, useContext } from 'react';
import { ProductContext } from '../../context/ProductContext';

// NOTE: This component is styled using Bootstrap 5 classes,
// assuming the required Bootstrap CSS is loaded in the environment.

const DISCOUNT_AMOUNT = 3.80; // Fixed discount amount from the screenshot

// --- Utility Components (Icons) ---

// Simple inline SVG for the trash icon
const TrashIcon = ({ size = 20, className = '' }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    style={{ verticalAlign: 'middle' }}
  >
    <path d="M3 6h18"></path>
    <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
    <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
  </svg>
);

// Simple inline SVG for the checkmark icon
const CheckCircleIcon = ({ size = 18, className = '' }) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
        style={{ verticalAlign: 'middle' }}
    >
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
        <polyline points="22 4 12 14 7 9"></polyline>
    </svg>
);

// Simple inline SVG for the arrow-right icon
const ChevronRightIcon = ({ size = 18, className = '' }) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
        style={{ verticalAlign: 'middle' }}
    >
        <polyline points="9 18 15 12 9 6"></polyline>
    </svg>
);

// --- Left Column Component: Detailed Item Card ---

const CartItemFull = ({ item, onRemove, onUpdateQuantity }) => {
    return (
        <div className="card shadow-sm rounded-3 mb-4">
            <div className="card-body p-4">

                {/* Main Item Row */}
                <div className="row g-0">
                    <div className="col-4 col-sm-3 col-md-3">
                        <img
                            src={item.imageUrl}
                            alt={item.name}
                            className="img-fluid rounded-3"
                            style={{ height: '150px', objectFit: 'cover' }}
                            onError={(e) => { e.target.onerror = null; e.target.src="https://placehold.co/150x150/cccccc/333333?text=Product"; }}
                        />
                    </div>

                    <div className="col-8 col-sm-9 col-md-9 ps-3">
                        <h5 className="mb-1" style={{ fontSize: '1rem' }}>
                            <a href="#" className="text-dark text-decoration-none">{item.name}</a>
                        </h5>
                        <small className="text-muted d-block">New with tags</small>

                        {/* Price */}
                        <p className="mt-2 mb-0 fw-bold" style={{ fontSize: '1.2rem' }}>
                            US ${item.price.toFixed(2)}
                        </p>
                        <p className="text-muted mb-1" style={{ fontSize: '0.85rem' }}>
                            + US ${(Number(item.shipping) || 0).toFixed(2)}
                        </p>
                        <p className="text-muted" style={{ fontSize: '0.85rem' }}>
                            eBay International Shipping
                        </p>

                        {/* Quantity and Actions */}
                        <div className="d-flex align-items-center justify-content-between mt-3 flex-wrap">
                            {/* Quantity Input Group */}
                            <div className="input-group input-group-sm me-3" style={{ width: '120px' }}>
                                <button className="btn btn-outline-secondary" type="button" onClick={() => onUpdateQuantity(item.id, item.selectedColor, item.selectedStorage, Math.max(1, item.qty - 1))}>-</button>
                                <input type="text" className="form-control text-center" value={item.qty} readOnly />
                                <button className="btn btn-outline-secondary" type="button" onClick={() => onUpdateQuantity(item.id, item.selectedColor, item.selectedStorage, item.qty + 1)}>+</button>
                            </div>

                            <div className="d-flex align-items-center mt-2 mt-sm-0">
                                <a href="#" className="btn btn-link text-decoration-none text-secondary p-0 me-3" onClick={(e) => { e.preventDefault(); }}>
                                    Save for later
                                </a>
                                <a href="#" className="btn btn-link text-decoration-none text-secondary p-0" onClick={() => onRemove(item.id, item.selectedColor, item.selectedStorage)}>
                                    <TrashIcon size={16} className="me-1" />
                                    Remove
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Offer Applied Banner */}
            <div className="d-flex align-items-center justify-content-between border-top p-3 bg-light rounded-bottom-3" style={{ borderTop: '2px solid #e0e0e0' }}>
                <span className="text-success fw-semibold">
                    <CheckCircleIcon className="me-1" />
                    Offer applied
                </span>
                <span className="text-dark fw-semibold" style={{ fontSize: '0.9rem' }}>
                    Extra 10% off with coupon
                    <ChevronRightIcon className="ms-1" />
                </span>
            </div>
        </div>
    );
};

// --- Right Column Component: Order Summary ---

const OrderSummary = ({ itemPrice, shipping, discount, subtotal, itemCount }) => (
    <div className="card shadow-sm rounded-3">
        <div className="card-body p-4">
            <h4 className="fw-bold mb-4">Order summary</h4>

            <div className="d-flex justify-content-between mb-2">
                <span className="text-muted" style={{ fontSize: '0.95rem' }}>Items ({itemCount})</span>
                <span className="fw-medium">US ${itemPrice.toFixed(2)}</span>
            </div>

            <div className="d-flex justify-content-between mb-2 align-items-center">
                <span className="text-muted" style={{ fontSize: '0.95rem' }}>Shipping to 392210</span>
                <div className="d-flex align-items-center">
                    <span className="fw-medium me-1">US ${shipping.toFixed(2)}</span>
                    <i className="bi bi-info-circle text-muted" style={{ fontSize: '0.8rem' }} title="Shipping Information">i</i> {/* Using 'i' as a placeholder for a Bootstrap icon */}
                </div>
            </div>

            <div className="d-flex justify-content-between pb-3 mb-3 border-bottom">
                <span className="text-muted" style={{ fontSize: '0.95rem' }}>Discounts</span>
                <span className="fw-medium text-danger">-US ${discount.toFixed(2)}</span>
            </div>

            {/* Subtotal */}
            <div className="d-flex justify-content-between mb-4">
                <h5 className="mb-0 fw-bold">Subtotal</h5>
                <h5 className="mb-0 fw-bold">US ${subtotal.toFixed(2)}</h5>
            </div>

            {/* Checkout Button */}
            <div className="d-grid gap-2 mb-3">
                <button className="btn btn-primary fw-bold py-2 rounded-3" type="button" style={{ backgroundColor: '#0064d2', borderColor: '#0064d2' }}>
                    Go to checkout
                </button>
            </div>

            {/* Money Back Guarantee */}
            <div className="text-center text-muted" style={{ fontSize: '0.8rem' }}>
                <img 
                    src="https://www.svgrepo.com/show/441334/shield-check.svg" 
                    alt="Shield Icon" 
                    style={{ width: '14px', height: '14px', verticalAlign: 'middle', marginRight: '4px' }}
                />
                Purchase protected by <a href="#" className="text-decoration-none" style={{ color: '#0064d2' }}>eBay Money Back Guarantee</a>
            </div>
        </div>
    </div>
);

// --- Main App Component ---

const CartPage = () => {
    const { cart, removeFromCart, updateQuantity } = useContext(ProductContext);

    // Calculate all totals
    const { finalSubtotal } = useMemo(() => {
        const totalBeforeDiscount = cart.reduce((acc, item) => acc + (item.price * item.qty) + (Number(item.shipping) || 0), 0);
        const calculatedSubtotal = totalBeforeDiscount - DISCOUNT_AMOUNT;

        return {
            finalSubtotal: calculatedSubtotal,
        };
    }, [cart]);

    if (cart.length === 0) {
        return (
            <div className="container py-4" style={{ fontFamily: 'Inter, sans-serif', maxWidth: '1200px' }}>
                <h1 className="fw-bold" style={{ fontSize: '2rem' }}>Cart</h1>
                <p>Your cart is empty.</p>
            </div>
        );
    }

    return (
        <div className="container py-4" style={{ fontFamily: 'Inter, sans-serif', maxWidth: '1200px' }}>
            {/* Header */}
            <header className="d-flex justify-content-between align-items-center mb-4">
                <h1 className="fw-bold" style={{ fontSize: '2rem' }}>Cart</h1>
                <a href="#" className="text-decoration-none text-secondary" style={{ fontSize: '0.9rem' }}>
                    Send Us Your Comments
                </a>
            </header>

            {/* Main Content Row */}
            <div className="row">
                {/* Left Column: Cart Items (Wide on desktop) */}
                <div className="col-lg-8">
                    {cart.map(item => (
                        <CartItemFull
                            key={`${item.id}-${item.selectedColor}-${item.selectedStorage}`}
                            item={item}
                            onRemove={removeFromCart}
                            onUpdateQuantity={updateQuantity}
                        />
                    ))}
                </div>

                {/* Right Column: Order Summary (Narrow on desktop) */}
                <div className="col-lg-4">
                    <OrderSummary
                        itemPrice={cart.reduce((acc, item) => acc + (item.price * item.qty), 0)}
                        shipping={cart.reduce((acc, item) => acc + (Number(item.shipping) || 0), 0)}
                        discount={DISCOUNT_AMOUNT}
                        subtotal={finalSubtotal}
                        itemCount={cart.length}
                    />
                </div>
            </div>
        </div>
    );
};

export default CartPage;
