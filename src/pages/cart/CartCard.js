import { useCart } from "../../context/CartContext";

export const CartCard = ({product,selectedOption}) => {
  const {removeFromCart} = useCart();
  const {name,image} =product;

  return (
    <div className="flex flex-wrap items-center justify-between border max-w-4xl m-auto p-2 mb-5 ">
        <img className="w-24 h-24 object-cover rounded" src={image} alt={name} />
        <p className="text-lg font-medium">{name}</p>
        <p className="text-lg">{selectedOption.units}</p>
        <p className="text-lg">₹{selectedOption.price}</p>
        <button className="px-3 py-2 text-sm font-medium text-center text-white bg-red-600 rounded-lg hover:bg-red-800" onClick={() => removeFromCart(product.id,selectedOption)}>Remove</button>
      </div>
  )
}