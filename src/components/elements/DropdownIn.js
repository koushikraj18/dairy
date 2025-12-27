import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishContext";

export const DropdownIn = ({setDrop}) => {
    const {clearCart} = useCart();
    const {setWishlist} = useWishlist();
    const { user,setUser } = useAuth();
    const navigate = useNavigate();
    function handleLogout(){
        sessionStorage.removeItem("token");
        sessionStorage.removeItem("uid");
        localStorage.removeItem("user");
        setDrop(false);
        clearCart();
        setWishlist([]);
        setUser(null);
        navigate("/");
    }
    return(
        <div id="dropdownAvatar" className="select-none	absolute top-10 right-0 z-10 w-44 bg-white rounded divide-y divide-gray-100 shadow dark:bg-gray-700 dark:divide-gray-600">
        <ul className="py-1 text-sm text-gray-700 dark:text-gray-200" aria-labelledby="dropdownUserAvatarButton">
            <li>
                <span className="block py-2 px-4 hover:bg-gray-100">{user.email}</span>
            </li>
            <li>
                <Link onClick={() => setDrop(false)} to="/admin" className="block py-2 px-4 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white">Admin</Link>
            </li>
            <li>
                <Link onClick={() => setDrop(false)} to="/dashboard" className="block py-2 px-4 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white">Dashboard</Link>
            </li>
            <li>
                <span onClick={handleLogout} className="block py-2 px-4 hover:bg-gray-100">SignOut</span>
            </li>
        </ul>
    </div>
    )
}
