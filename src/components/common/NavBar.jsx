import React, { useState, useContext } from 'react';
import { BsBell, BsCart, BsChevronDown } from 'react-icons/bs';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { signOut } from 'firebase/auth';
import { auth } from '../../firebaseConfig';
import { ProductContext } from '../../context/ProductContext';
import Cart from '../cart/Cart';

const EBayNavbar = () => {
  const { user, firstName } = useAuth();
  const { cart, removeFromCart, updateQuantity } = useContext(ProductContext);
  const [isMenuVisible, setIsMenuVisible] = useState(false);
  const [isUserCardVisible, setIsUserCardVisible] = useState(false);
  const [isCartVisible, setIsCartVisible] = useState(false);
  const [cartTimeout, setCartTimeout] = useState(null);

  const handleSignOut = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  function showMyEbay() {
    const menuItems = [
      'Summary',
      'Recently Viewed',
      'Bids/Offers',
      'Watchlist',
      'Purchase History',
      'Buy Again',
      'Selling',
      'Saved Feed',
      'Saved Searches',
      'Saved Sellers',
      'My Garage',
      'Sizes',
      'My Collection',
      'Messages',
      'PSA Vault',
    ];

    return (
      <div  className=" left-0 bg-white border rounded shadow-lg  mt-1">
        <div  style={{position:"absolute",width:"170px"  ,fontSize:"13px",  zIndex:"50" , backgroundColor:"white"}} className="space-y-2 p-3  shadow-lg border rounded-4">
          {menuItems.map((item) => (
            // Outer DIV element: Handles spacing, padding, and the hover background effect.
            <div style={{padding:"8px"}}
              key={item}
              className={`
                rounded-lg
                transition duration-150 ease-in-out

              `}
            >
              {/* Anchor tag: The actual clickable element, covers the full area of the DIV. */}
              <a
              style={{color:"black" , textDecoration:"none"}}
                href={`#${item.toLowerCase().replace(/\s|\//g, '-')}`}
                className="block w-full  py-2 rounded-lg"
                // aria-current={item === activeItem ? 'page' : undefined}
                // onClick={() => setActiveItem(item)} // Optional: Set active item on click
              >
                {item}
              </a>
            </div>
          ))}
        </div>
      </div>
    );
  }

  function showUserCard() {
    const userName = firstName;
    // const userHandle = user?.email || 'user@example.com'; // Use email as handle
    // const rating = '5.0'; // Static rating

    return (
      <div className="user-card-container">
        <div className="card shadow-sm">
          <div className="card-body p-3">
            {/* User Info Section */}
            <div className="d-flex align-items-center mb-3">
              <div className=" me-3">
                {/* This is the gray circle placeholder */}
                <img style={{height:"30px"}} src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQdVgSoJ_6jouY4v5cmPt2mlTY7nS7gjMzng&s" alt="" />
              </div>
              <div>
                <p className="fw-semibold mb-0">{userName}</p>
                <p className="text-secondary small mb-0">
                  {/* <a  href="#" className="text-decoration-none">{userHandle}</a> */}
                  {/* <span className="ms-1">{rating}</span> */}
                </p>
              </div>
            </div>

            {/* Menu Items */}
            <ul className="list-group list-group-flush">
              <li className="list-group-item px-0 py-0 border-0">
                <a href="#" className="text-dark text-decoration-none">
                  Account settings
                </a>
              </li>
              <li className="list-group-item px-0 py-2 border-0">
                <a href="#" className="text-dark text-decoration-none" onClick={handleSignOut}>
                  Sign out
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      style={{ fontFamily: "Market-sans, 'Helvetica', sans-serif" }}
      className="border-bottom bg-light d-none d-lg-block"
    >
      <div className="container-fluid px-5">
        <div className="d-flex justify-content-between align-items-center py-2 small">
          {/* Left Links */}
          <ul className="list-unstyled d-flex gap-4 m-0 p-0">

            <li className="position-relative" onMouseEnter={() => setIsUserCardVisible(true)} onMouseLeave={() => setIsUserCardVisible(false)}>
              {user ? (
                <span className="text-dark" style={{ fontSize: '12.5px', cursor: 'pointer' }}>
                  Hi! <strong>{firstName}</strong><BsChevronDown style={{ strokeWidth: 1.5 }} size={10} className="ms-1" />
                </span>
              ) : (
                <>
                  Hi! &nbsp;
                  <Link to="/login" className="" style={{ fontSize: '12.5px' }}>
                    Sign in
                  </Link>
                  &nbsp; or &nbsp;
                  <Link to="/register" className="" style={{ fontSize: '12.5px' }}>
                    register
                  </Link>
                </>
              )}
              {isUserCardVisible && user && showUserCard()}
            </li>


            <li><a href="#" className="text-dark text-decoration-none" style={{ fontSize: '12px' }}>Daily Deals</a></li>
            <li><Link to="/brand-outlet" className="text-dark text-decoration-none" style={{ fontSize: '12px' }}>Brand Outlet</Link></li>
            <li><a href="#" className="text-dark text-decoration-none" style={{ fontSize: '12px' }}>Gift Cards</a></li>
            <li><Link to="/help" className="text-dark text-decoration-none" style={{ fontSize: '12px' }}>Help & Contact</Link></li>
          </ul>

          {/* Right Links and Icons */}
          <div className="d-flex align-items-center gap-4">
            <ul className="list-unstyled d-flex gap-4 m-0 p-0">
              <li><a href="#" className="text-dark text-decoration-none" style={{ fontSize: '12.5px' }}>Ship to</a></li>
              <li><a href="#" className="text-dark text-decoration-none" style={{ fontSize: '12.5px' }}>Sell</a></li>
              <li><a href="#" className="text-dark text-decoration-none" style={{ fontSize: '12.5px' }}>Watchlist <BsChevronDown size={10} className="ms-1" style={{strokeWidth: 1.5}}/></a></li>
              <li className="position-relative" onMouseEnter={() => setIsMenuVisible(true)}
                  onMouseLeave={() => setIsMenuVisible(false)}>
                <a
                  href="#"
                  className="text-dark text-decoration-none"
                  style={{ fontSize: '12.5px' }}

                >
                  My eBay <BsChevronDown size={10} className="ms-1" style={{strokeWidth: 1.5}} />
                </a>
                {isMenuVisible && showMyEbay()}
              </li>
            </ul>
            <BsBell size={17} className="text-dark" style={{ strokeWidth: 0.7 , overflow:"visible"  }} />
            <div className="position-relative" onMouseEnter={() => {
              if (cartTimeout) clearTimeout(cartTimeout);
              setIsCartVisible(true);
            }} onMouseLeave={() => {
              const timeout = setTimeout(() => setIsCartVisible(false), 200);
              setCartTimeout(timeout);
            }}>
              <Link to="/cart" className="text-dark text-decoration-none">
                <BsCart size={17} style={{ strokeWidth: 0.7  , overflow:"visible" }} />
              </Link>
              {isCartVisible && (
                <div className="position-absolute top-100 end-0 mt-2" style={{ zIndex: 1000 }} onMouseEnter={() => {
                  if (cartTimeout) clearTimeout(cartTimeout);
                  setIsCartVisible(true);
                }} onMouseLeave={() => {
                  const timeout = setTimeout(() => setIsCartVisible(false), 200);
                  setCartTimeout(timeout);
                }}>
                  {cart.length > 0 ? (
                    <Cart
                      cartItems={cart}
                      onRemove={removeFromCart}
                      onUpdateQuantity={updateQuantity}
                      onCheckout={() => alert('Checkout functionality not implemented yet')}
                      onViewCart={() => setIsCartVisible(false)}
                    />
                  ) : (
                    <div className="bg-white shadow-lg rounded-3 p-4 text-center" style={{ maxWidth: '400px', width: '100%', minHeight: '200px' }}>
                      <h3 className="fw-bold mb-4">Shopping cart</h3>
                      <p className="text-muted">Your cart is empty.</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EBayNavbar;
