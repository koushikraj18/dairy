import { useState, useEffect} from "react";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishContext";

export const ProductCard = ({product}) => {
  const {addToCart,cart,removeFromCart} = useCart();   
  const {addToWishlist,wishlist,removeFromWishlist} = useWishlist();
  const [inCart,setInCart] = useState(false);
  const [inWishlist,setInWishlist] = useState(false);
  const {image,name,overview,best_seller,options} = product;
  const [selectedOption, setSelectedOption] = useState(
      options[0]
    );    
  const userId = JSON.parse(sessionStorage.getItem("uid"));

  useEffect(() => {
    const productInCart = cart.find(item => item.productId === product.id);
    
    if (productInCart) {
      setInCart(true);
    }else{
      setInCart(false);
    }
  },[cart,product.id]);    

  useEffect(() => {
    const productInWishlist = wishlist.find(item => item === product.id);

    if(productInWishlist){
      setInWishlist(true);
    }else{
      setInWishlist(false);
    }
  },[wishlist,product.id]);

  return (
    <div className="m-3 w-72 h-96 bg-white rounded-lg border border-gray-200 shadow-md dark:bg-gray-800 dark:border-gray-700 flex flex-col">
        <div className="relative block" >
            { best_seller && <span className="absolute top-4 left-2 px-2 bg-pink-600 bg-opacity-90 text-white rounded">Best Seller</span> }
            <img className="rounded-t-lg w-full h-40 object-cover" src={image} alt={name} />
        </div>
        <div className="p-5 flex flex-col flex-1">
                <h5 className="mb-2 text-xl font-bold tracking-tight text-gray-900 dark:text-white">{name}</h5>
            <p className="text-sm font-normal text-gray-700 dark:text-gray-400 flex-1 overflow-hidden">{overview}</p>

            <div className="flex items-center my-2 text-sm text-gray-600">
            <select
                className="w-25 border rounded p-1"
                value={selectedOption.units}
                onChange={(e) => {
                const option = options.find(
                    (v) => v.units === e.target.value
                );
                setSelectedOption(option);
                }}
            >
                {product.options.map((option) => (
                <option key={option.units} value={option.units}>
                    {option.units}
                </option>
                ))}
            </select>
            </div>

            <div className="flex justify-between items-center mt-2">
                <span className="text-lg dark:text-gray-200">₹{selectedOption.price}</span>
                {!inWishlist && <span onClick={() => addToWishlist(product.id, userId)} className="cursor-pointer text-3xl text-gray-700 ml-12 bi bi-bookmark-heart"></span>}
                { inWishlist && <span onClick={() => removeFromWishlist(product.id, userId)} className="cursor-pointer text-3xl text-red-700 ml-12 bi bi-bookmark-heart"></span>}
                { inCart && <button onClick={() => removeFromCart(product.id, selectedOption)} className="inline-flex items-center py-2 px-3 text-sm font-medium text-center text-white bg-red-600 rounded-lg hover:bg-red-800">Remove Item <i className="ml-1 bi bi-trash3"></i></button> } 
                {!inCart && <button onClick={() => addToCart(product,selectedOption)} className="inline-flex items-center py-2 px-3 text-sm font-medium text-center text-white bg-green-700 rounded-lg hover:bg-green-800">Add To Cart <i className="ml-1 bi bi-plus-lg"></i></button>}
            </div>
        </div>
    </div>
  )
}
