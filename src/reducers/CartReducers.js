const calculateTotal = (cart) =>
  cart.reduce((sum, item) => sum + item.selectedOption.price, 0);


export const CartReducers = (state, action) => {
  switch (action.type) {
    case "LOAD_CART":
      return { 
        cart: action.payload,
        total: calculateTotal(action.payload),
      };

    case "ADD_TO_CART": {
      const { productId, selectedOption } = action.payload;

      const exists = state.cart.some(
        item =>
          item.productId === productId &&
          item.selectedOption === selectedOption
      );

      if (exists) return state;

      const updatedCart = [
        ...state.cart,
        { productId, selectedOption },
      ];

      return {
        cart: updatedCart,
        total: calculateTotal(updatedCart),
      };
    }

    case "REMOVE_FROM_CART":
      const { productId, selectedOption } = action.payload;

      const updatedCart = state.cart.filter(
        item =>
          !(
            item.productId === productId &&
            item.selectedOption.units === selectedOption.units
          )
      );

      return {
        cart: updatedCart,
        total: calculateTotal(updatedCart),
      };

    case "CLEAR_CART":
      return { cart: [], total:0 };

    default:
      return state;
  }
};
