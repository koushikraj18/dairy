import { useWishlist } from "../../context/WishContext";
import { useEffect,useState } from "react";
import { WishCard } from "./WishCard";

export const WishList = () => {
  const { wishlist } = useWishlist();
  const [products, setProducts] = useState([]);
  const user = JSON.parse(sessionStorage.getItem("uid"));

  useEffect(() => {
  if (!user) return;

  const loadWishlistProducts = async () => {

    const userRes = await fetch(`http://localhost:8000/users/${user}`);
    const userData = await userRes.json();

    const wishlistIds = userData.wishlist || [];

    if (wishlistIds.length === 0) {
      setProducts([]);
      return;
    }

    const query = wishlistIds.map(id => `id=${id}`).join("&");
    const productRes = await fetch(
      `http://localhost:8000/products?${query}`
    );
    const productsData = await productRes.json();

    setProducts(productsData);
  };

  loadWishlistProducts();
}, [user]);


  return (
    <div className="max-w-7xl mx-auto">
      <p className="text-2xl text-center font-semibold my-10 underline underline-offset-8">
          My Wishlist ({wishlist.length})
        </p>
     
        <div className="flex flex-wrap justify-center lg:flex-row">
          {products.map((product) => (
            <div key={product.id}>
              <WishCard product={product} />
            </div>
          ))}
        </div>
    </div>
  )
}
