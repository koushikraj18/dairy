import { Link } from "react-router-dom";

export const Empty = () => {
  return (
    <section className="max-w-4xl mx-auto my-16 px-6">
  <div className="flex flex-col items-center text-center border border-gray-200 rounded-2xl p-12 bg-white shadow-sm">

    <p className="bi bi-clipboard2-heart text-red-500 text-8xl mb-6"></p>

    <h2 className="text-2xl font-semibold text-gray-800 mb-2">
      Your wishlist is empty
    </h2>

    <p className="text-gray-500 mb-8">
      Save your favorite products to see them here.
    </p>

    <Link
      to="/products"
      className="inline-flex items-center gap-2 text-white bg-blue-500 hover:bg-blue-600 active:bg-blue-700 transition-all duration-200 rounded-lg text-lg px-6 py-3 focus:outline-none focus:ring-4 focus:ring-blue-300"
    >
      View Products
      <i className="bi bi-heart-fill text-lg"></i>
    </Link>

  </div>
</section>

  )
}