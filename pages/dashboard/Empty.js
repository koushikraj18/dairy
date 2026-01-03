import { Link } from "react-router-dom"

export const Empty = () => {
  return (
    <section className="max-w-4xl mx-auto my-16 px-6">
  <div className="flex flex-col items-center text-center border border-gray-200 rounded-2xl p-10 shadow-sm bg-white">
    
    <p className="bi bi-box-seam text-green-500 text-8xl mb-6"></p>

    <h2 className="text-2xl font-semibold text-gray-800 mb-2">
      Your order dashboard is empty
    </h2>

    <p className="text-gray-500 mb-8">
      Looks like you haven’t added anything yet. Start shopping to see your orders here.
    </p>

    <Link
      to="/"
      className="inline-flex items-center gap-2 text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800 transition-all duration-200 rounded-lg text-lg px-6 py-3 focus:outline-none focus:ring-4 focus:ring-blue-300"
    >
      Continue Shopping
      <i className="bi bi-cart text-xl"></i>
    </Link>

  </div>
</section>
  
  )
}