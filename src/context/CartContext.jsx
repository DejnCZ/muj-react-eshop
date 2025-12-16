import { createContext, useState, useContext } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  // Přidání (to už máš)
  const addToCart = (product) => {
    setCartItems((prevItems) => [...prevItems, product]);
  };

  // NOVÉ: Odebrání podle indexu (pořadí v košíku)
  const removeFromCart = (indexToRemove) => {
    setCartItems((prevItems) => 
      // Filter vytvoří nové pole jen z těch položek, které NEJSOU ta, kterou chceme smazat
      prevItems.filter((_, index) => index !== indexToRemove)
    );
  };

  const value = {
    cartItems,
    addToCart,
    removeFromCart, // <-- Nezapomeň ji poslat dál!
    cartCount: cartItems.length
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => useContext(CartContext);