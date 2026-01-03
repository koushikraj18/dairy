import { Link } from "react-router-dom";

export const OrderSuccess = ({data}) => {
  return (
   <section className="max-w-4xl mx-auto my-16 px-6">
    <div className="flex flex-col items-center text-center border border-green-200 rounded-2xl p-12 bg-white shadow-sm">

      <p className="bi bi-check-circle text-green-500 text-8xl mb-6"></p>

      <h2 className="text-2xl font-semibold text-gray-800 mb-2">
        Thank you, {data?.user.name}!
      </h2>

      <p className="text-gray-500 mb-4">
        Your order has been placed successfully.
      </p>

      <div className="text-gray-700 space-y-1 mb-8">
        <p>
          <span className="font-medium">Order ID:</span> {data.id}
        </p>
        <p>
          <span className="font-medium">Payment ID:</span> xyz_123456789
        </p>
        <p>
          We’ve sent your eBook to
          <span className="font-medium text-blue-600 ml-1">
            {data.user.email}
          </span>
        </p>
      </div>

      <Link
        to="/products"
        className="inline-flex items-center gap-2 text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800 transition-all duration-200 rounded-lg text-lg px-6 py-3 focus:outline-none focus:ring-4 focus:ring-blue-300"
      >
        Continue Shopping
        <i className="bi bi-cart text-xl"></i>
      </Link>

    </div>
  </section>

  )
}
