import { useState, useEffect } from "react";
import { useCart } from "../../context/CartContext";
import { CartCard } from "./CartCard";
import { Checkout } from "../Checkout";

export const Cart = () => {
  const { cart,total } = useCart();
  const [checkout, setCheckout] = useState(false);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    if (cart.length === 0) {
      setProducts([]);
      return;
    }

    const ids = cart.map(item => `id=${item.productId}`).join("&");

    const loadProducts = async () => {
      const res = await fetch(`http://localhost:8000/products?${ids}`);
      const data = await res.json();

      const merged = cart.map(item => ({
        ...data.find(p => p.id === item.productId),
        selectedOption: item.selectedOption,
      }));

      setProducts(merged);
    };

    loadProducts();
  }, [cart]);

  return (
    <>
      <section>
        <p className="text-2xl text-center font-semibold my-10 underline underline-offset-8">
          My Cart ({cart.length})
        </p>
      </section>

      <section>
        {products.map(product => (
          <CartCard
            key={`${product.id}-${product.selectedOption}`}
            product={product}
            selectedOption={product.selectedOption}
          />
        ))}
      </section>

      <section className="max-w-4xl m-auto text-right my-5">
        <div className="flex flex-col p-2 border-b text-lg"> 
          <p className="flex justify-between my-2"> 
          <span className="font-semibold">Total Amount:</span> 
          <span>₹{total}</span> </p> 
          </div>
        <button
          onClick={() => setCheckout(true)}
          type="button"
          className="text-white mt-4 bg-blue-700 hover:bg-blue-800 font-medium rounded-lg text-base px-7 py-2.5"
        >
          PLACE ORDER <i className="ml-2 bi bi-arrow-right"></i>
        </button>

        {checkout && <Checkout setCheckout={setCheckout} total={total}/>}
      </section>
    </>
  );
};
