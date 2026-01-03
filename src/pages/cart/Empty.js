import { Link } from "react-router-dom";

export const Empty = () => {
  return (
    <section className="max-w-4xl mx-auto my-16 px-6">
  <div className="flex flex-col items-center text-center border border-gray-200 dark:border-slate-700 rounded-2xl p-10 bg-white dark:bg-slate-900 shadow-sm dark:shadow-slate-800">

    <p className="bi bi-cart text-green-500 text-8xl mb-6"></p>

    <h2 className="text-2xl font-semibold text-gray-800 dark:text-slate-100 mb-2">
      Your cart is empty
    </h2>

    <p className="text-gray-500 dark:text-slate-400 mb-8">
      Add products to your cart and start shopping.
    </p>

    <Link
      to="/products"
      className="inline-flex items-center gap-2 text-white bg-yellow-500 hover:bg-yellow-600 active:bg-yellow-700 transition-all duration-200 rounded-lg text-lg px-6 py-3 focus:outline-none focus:ring-4 focus:ring-yellow-300"
    >
      Continue Shopping
      <i className="bi bi-cart text-xl"></i>
    </Link>

  </div>
</section>

  )
}
