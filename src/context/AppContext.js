import React, { createContext, useContext, useState } from "react";

const ThemeContext = createContext();
const CartContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState("dark");
  const toggleTheme = () => setTheme((t) => (t === "dark" ? "light" : "dark"));
  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  const addToCart = (car) => {
    setCart((prev) => {
      if (prev.find((c) => c.id === car.id)) return prev;
      return [...prev, car];
    });
  };
  const removeFromCart = (id) => setCart((prev) => prev.filter((c) => c.id !== id));
  const clearCart = () => setCart([]);
  const isInCart = (id) => cart.some((c) => c.id === id);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart, isInCart }}>
      {children}
    </CartContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
export const useCart = () => useContext(CartContext);
