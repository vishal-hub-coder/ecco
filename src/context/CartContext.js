import { createContext, useState, useEffect } from "react";
import axios from "axios";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState([]);
  
  // Optional: Fetch cart from backend on mount
  useEffect(() => {
    const fetchCart = async () => {
      try {
        const { data } = await axios.get("http://localhost:5000/api/cart");
        setItems(data);
      } catch (error) {
        console.error("Failed to fetch cart", error);
      }
    };
    fetchCart();
  }, []);

  const addToCart = async (product) => {
    try {
      // Send request to backend
      await axios.post("http://localhost:5000/api/cart/add", { productId: product._id });

      // Update frontend state
      const existing = items.find((item) => item._id === product._id);
      if (existing) {
        setItems(items.map((item) =>
          item._id === product._id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        ));
      } else {
        setItems([...items, { ...product, quantity: 1 }]);
      }
    } catch (error) {
      console.error("Failed to add to cart", error);
    }
  };

  const cartCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <CartContext.Provider value={{ items, addToCart, cartCount, totalPrice }}>
      {children}
    </CartContext.Provider>
  );
};
