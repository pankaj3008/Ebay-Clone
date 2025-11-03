import React from 'react';
import CartPage from '../components/cart/CartPage';
import EBayNavbar from '../components/common/NavBar';
import EBaySearchBar from '../components/common/SearchBar';
import EBayFooter from '../components/common/Footer';

const CartPageWrapper = () => {
  return ( 
  <>
  <EBayNavbar/>
  <EBaySearchBar/>
  <CartPage />
  <EBayFooter/>
  </>
  );
};

export default CartPageWrapper;
