import { createContext, useState, useEffect } from "react";
import axios from "axios";

export const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
  const [wishlist, setWishlist] = useState([]);

  // Optional: Fetch wishlist from backend on mount
  useEffect(() => {
    const fetchWishlist = async () => {
      try {
        const { data } = await axios.get("http://localhost:5000/api/wishlist");
        setWishlist(data);
      } catch (error) {
        console.error("Failed to fetch wishlist", error);
      }
    };
    fetchWishlist();
  }, []);

  const addToWishlist = async (product) => {
    try {
      await axios.post("http://localhost:5000/api/wishlist/add", { productId: product._id });

      if (!wishlist.find((item) => item._id === product._id)) {
        setWishlist([...wishlist, product]);
      }
    } catch (error) {
      console.error("Failed to add to wishlist", error);
    }
  };

  const removeFromWishlist = async (productId) => {
    try {
      await axios.delete(`http://localhost:5000/api/wishlist/remove/${productId}`);
      setWishlist(wishlist.filter((item) => item._id !== productId));
    } catch (error) {
      console.error("Failed to remove from wishlist", error);
    }
  };

  const wishlistCount = wishlist.length;

  return (
    <WishlistContext.Provider
      value={{ wishlist, wishlistCount, addToWishlist, removeFromWishlist }}
    >
      {children}
    </WishlistContext.Provider>
  );
};
