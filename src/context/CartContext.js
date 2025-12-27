import { createContext, useContext, useEffect, useReducer, useState } from "react";
import { CartReducers } from "../reducers/CartReducers";
import { useAuth } from "./AuthContext";

const cartInitialState = {
  cart: [],
  total: 0,
};

const CartContext = createContext(cartInitialState);

export const CartContextProvider = ({ children }) => {
  
  const [state, dispatch] = useReducer(CartReducers, cartInitialState);
  const [cartLoaded, setCartLoaded] = useState(false);

  const { user } = useAuth();

  useEffect(() => {
    if (!user?.id) return;

    const loadCart = async () => {
      const res = await fetch(`http://localhost:8000/users/${user.id}`);
      const userData = await res.json();

      dispatch({
        type: "LOAD_CART",
        payload: userData.cart || [],
      });

      setCartLoaded(true);
    };

    loadCart();
  }, [user?.id]);

  useEffect(() => {
    if (!user?.id || !cartLoaded) return;

    fetch(`http://localhost:8000/users/${user.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        cart: state.cart,
        total: state.total,
      }),
    });
  }, [state.cart, state.total, cartLoaded, user?.id]);

  const addToCart = (product, selectedOption) => {
    dispatch({
      type: "ADD_TO_CART",
      payload: {
        productId: product.id,
        selectedOption
      },
    });
  };

  const removeFromCart = (productId, selectedOption) => {
    dispatch({
      type: "REMOVE_FROM_CART",
      payload: { productId, selectedOption },
    });
  };

  const clearCart = () => {
    dispatch({ type: "CLEAR_CART" });
  };

  const value = {
        cart: state.cart,
        total: state.total,
        addToCart,
        removeFromCart,
        clearCart,
      }
  return (
    <CartContext.Provider
      value={value}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
