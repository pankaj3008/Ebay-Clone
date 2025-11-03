// src/context/ProductContext.jsx
import React, { createContext, useEffect, useState, useContext } from "react";
import { useAuth } from './AuthContext';

// Context बनाओ
export const ProductContext = createContext();

export const ProductProvider = ({ children }) => {
  const { user } = useAuth();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cart, setCart] = useState([]);

  // Load cart from localStorage on mount
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem('cart');
      console.log('Loading cart from localStorage:', savedCart);
      if (savedCart) {
        const parsedCart = JSON.parse(savedCart);
        console.log('Parsed cart:', parsedCart);
        if (Array.isArray(parsedCart) && parsedCart.length > 0) {
          setCart(parsedCart);
          console.log('Cart set from localStorage:', parsedCart);
        }
      }
    } catch (error) {
      console.error('Error loading cart from localStorage:', error);
      // Clear invalid data
      localStorage.removeItem('cart');
    }
  }, []);

  // Save cart to localStorage whenever cart changes
  useEffect(() => {
    try {
      console.log('Saving cart to localStorage:', cart);
      localStorage.setItem('cart', JSON.stringify(cart));
    } catch (error) {
      console.error('Error saving cart to localStorage:', error);
    }
  }, [cart]);

  // सिर्फ एक बार data fetch करो
  useEffect(() => {
    fetch("https://products-2c548-default-rtdb.firebaseio.com/.json")
      .then((res) => res.json())
      .then((data) => {
        const allProducts = Object.values(data).flat();
        setProducts(allProducts);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching products:", err);
        setLoading(false);
      });
  }, []);

  // Cart functions
  const addToCart = (product, quantity = 1, selectedColor = '', selectedStorage = '') => {
    if (!user) {
      alert('Please login first to add products to your cart.');
      return;
    }

    setCart(prevCart => {
      const existingItem = prevCart.find(item =>
        item.id === product.id &&
        item.selectedColor === selectedColor &&
        item.selectedStorage === selectedStorage
      );

      if (existingItem) {
        alert('Item quantity updated in cart!');
        return prevCart.map(item =>
          item.id === product.id &&
          item.selectedColor === selectedColor &&
          item.selectedStorage === selectedStorage
            ? { ...item, qty: item.qty + quantity }
            : item
        );
      } else {
        alert('Item added to cart!');
        return [...prevCart, {
          id: product.id,
          name: product.title || product.name,
          price: product.price || 0,
          shipping: product.shipping || 0,
          qty: quantity,
          imageUrl: product.image || product.imageUrl || 'https://placehold.co/80x80/e5e7eb/4b5563?text=Product',
          selectedColor,
          selectedStorage
        }];
      }
    });
  };

  const removeFromCart = (id, selectedColor, selectedStorage) => {
    setCart(prevCart => prevCart.filter(item =>
      !(item.id === id && item.selectedColor === selectedColor && item.selectedStorage === selectedStorage)
    ));
  };

  const updateQuantity = (id, selectedColor, selectedStorage, newQty) => {
    if (newQty <= 0) {
      removeFromCart(id, selectedColor, selectedStorage);
      return;
    }
    setCart(prevCart => prevCart.map(item =>
      item.id === id && item.selectedColor === selectedColor && item.selectedStorage === selectedStorage
        ? { ...item, qty: newQty }
        : item
    ));
  };

  const clearCart = () => {
    setCart([]);
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.qty) + item.shipping, 0);
  };

  const getCartItemCount = () => {
    return cart.reduce((count, item) => count + item.qty, 0);
  };

  return (
    <ProductContext.Provider value={{
      products,
      loading,
      cart,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      getCartTotal,
      getCartItemCount
    }}>
      {children}
    </ProductContext.Provider>
  );
};
