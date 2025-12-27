import { createContext, useContext, useEffect, useState } from "react";
import { useAuth } from "./AuthContext";

const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
  const [wishlist, setWishlist] = useState([]);
  const { user } = useAuth();

  useEffect(() => {
    if (!user?.id) return;

    const fetchWishlist = async () => {
      try {
        const res = await fetch(`http://localhost:8000/users/${user.id}`);
        const data = await res.json();
        setWishlist(data.wishlist || []);
      } catch (err) {
        console.error("Failed to load wishlist", err);
      }
    };

    fetchWishlist();
  }, [user]);

  const addToWishlist = async (productId) => {
    if (!user?.id) return;

    const updatedWishlist = [...new Set([...wishlist, productId])];
    setWishlist(updatedWishlist);

    await fetch(`http://localhost:8000/users/${user.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ wishlist: updatedWishlist })
    });
  };

  const removeFromWishlist = async (productId) => {
    if (!user?.id) return;

    const updatedWishlist = wishlist.filter(id => id !== productId);
    setWishlist(updatedWishlist);

    await fetch(`http://localhost:8000/users/${user.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ wishlist: updatedWishlist })
    });
  };
  const value = { wishlist, setWishlist, addToWishlist, removeFromWishlist }
  return (
    <WishlistContext.Provider
      value={value}>
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => useContext(WishlistContext);
