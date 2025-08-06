import React, { createContext, useContext, useState } from 'react';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (producto) => {
    setCartItems((prev) => {
      // Verificar si el producto ya existe en el carrito
      const existingItem = prev.find(item => item.id === producto.id);
      
      if (existingItem) {
        // Si ya existe, aumentar la cantidad
        return prev.map(item => 
          item.id === producto.id 
            ? { ...item, cantidad: (item.cantidad || 1) + 1 }
            : item
        );
      } else {
        // Si no existe, agregarlo con cantidad 1
        return [...prev, { ...producto, cantidad: 1 }];
      }
    });
  };

  const removeFromCart = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const updateQuantity = (id, cantidad) => {
    if (cantidad <= 0) {
      removeFromCart(id);
      return;
    }
    
    setCartItems((prev) => 
      prev.map(item => 
        item.id === id 
          ? { ...item, cantidad }
          : item
      )
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const getTotalItems = () => {
    return cartItems.reduce((total, item) => total + (item.cantidad || 1), 0);
  };

  const getTotalPrice = () => {
    return cartItems.reduce((total, item) => {
      const precio = parseFloat(item.precioNuevo?.replace('$', '') || item.precio || 0);
      return total + (precio * (item.cantidad || 1));
    }, 0);
  };

  return (
    <CartContext.Provider value={{ 
      cartItems, 
      addToCart, 
      removeFromCart, 
      updateQuantity,
      clearCart,
      getTotalItems,
      getTotalPrice
    }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}