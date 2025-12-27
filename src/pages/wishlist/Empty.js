import { Link } from "react-router-dom";

export const Empty = () => {
  return (
    <section className="text-xl text-center max-w-4xl mx-auto my-10 py-7 border rounded">
        <div className="my-8">
            <p className="bi bi-clipboard2-heart text-red-600 text-7xl mb-5"></p>
            <p>Your wishlist looks empty!</p>
            <p>Add Products to your wishlist.</p>
        </div>
        <Link to="/products" type="button" className="text-white bg-blue-500 hover:bg-blue-600 rounded-lg text-lg px-5 py-2.5 mr-2 my-2 focus:outline-none">View Products <i className="ml-2 bi bi-heart-fill"></i></Link>
    </section>
  )
}