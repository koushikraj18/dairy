import { useCart } from "../../context/CartContext";
import { useTitle } from "../../hooks/useTitle";
import { Cart } from "./Cart";
import { Empty } from "./Empty";

export const CartPage = () => {
  const {cart} = useCart();

  useTitle("Cart");
  
  return (
    <main>
      {cart.length ? <Cart /> : <Empty />}
    </main>
  )
}
