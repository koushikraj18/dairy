import { useWishlist } from "../../context/WishContext";
import { Empty } from "./Empty";
import { WishList } from "./WishList";
import { useTitle } from "../../hooks/useTitle";

export const WishListPage = () => {
  const {wishlist} = useWishlist();

  useTitle("Wishlist");

  return (
    <main>
      {wishlist.length ? <WishList /> : <Empty />}
    </main>
  )
}