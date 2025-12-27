import { Link, useNavigate } from "react-router-dom";
import Logo from "../../assets/logo.jpeg";
import { useRef, useState } from "react";
import { DropdownOut } from "../elements/DropdownOut";
import { DropdownIn } from "../elements/DropdownIn";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishContext";

export const Header = () => {
  const {cart} = useCart();
  const {wishlist} = useWishlist();
  const [drop,setDrop] = useState(false);
  const searchRef = useRef();
  const navigate = useNavigate();
  const token = JSON.parse(sessionStorage.getItem("token"));

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/products?name_like=${searchRef.current.value}`);
    searchRef.current.value = "";
  };

  return (
    <header>      
      <nav className="bg-white">
          <div className="border-b border-slate-200 flex flex-wrap justify-between items-center mx-auto max-w-screen-xl px-4 md:px-6 py-3">
              <Link to="/" className="flex items-center">
                  <img src={Logo} className="mr-3 h-10" alt="CodeBook Logo" />
                  <span className="self-center text-2xl font-semibold whitespace-nowrap">Vallabha</span>
              </Link>
              <div className="relative w-24 sm:w-44 md:w-64 lg:w-78">
                <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                  <svg className="w-5 h-5 text-gray-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd"/>
                  </svg>
                </div>
                <form onSubmit={handleSearch}>
                  <input ref={searchRef} type="text" className="block w-full p-2 pl-10 text-sm text-gray-900 bg-gray-50 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500" placeholder="Search..."/>
                </form>
              </div>

              <div className="flex items-center relative">
                  <Link to="/">
                    <span className="cursor-pointer text-2xl text-gray-700 mr-5 bi bi-house-door"></span>
                  </Link>
                  <Link to="/products">
                    <span className="cursor-pointer text-2xl text-gray-700 mr-5 bi bi-shop-window"></span>
                  </Link>
                  <Link to="/wishlist" className="text-gray-700">
                    <span className="cursor-pointer text-2xl text-gray-700 mr-5 bi bi-bag-heart relative">
                      <span className="text-white text-sm absolute -top-2 left-2.5 bg-rose-500 px-0.5 rounded-full ">{wishlist.length}</span>
                    </span>
                  </Link>
                  <Link to="/cart" className="text-gray-700 mr-5">
                    <span className="text-2xl bi bi-cart-fill relative">
                      <span className="text-white text-sm absolute -top-1 left-2.5 bg-rose-500 px-1 rounded-full ">{cart.length}</span>
                    </span>                    
                  </Link>
                  <span onClick={() => setDrop(!drop)} className="bi bi-person-circle cursor-pointer text-2xl text-gray-700"></span>
                  {drop && (token ? <DropdownIn setDrop={setDrop}/> : <DropdownOut setDrop={setDrop}/>)}
              </div>
          </div>
      </nav>
    </header>
  )
}
