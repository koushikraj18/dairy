import { Link } from "react-router-dom"

export const OrderFail = () => {
  return (
    <section className="max-w-4xl mx-auto my-16 px-6">
  <div className="flex flex-col items-center text-center border border-red-200 rounded-2xl p-12 bg-white shadow-sm">

    <p className="bi bi-exclamation-circle text-red-500 text-8xl mb-6"></p>

    <h2 className="text-2xl font-semibold text-gray-800 mb-2">
      Payment Failed
    </h2>

    <p className="text-gray-500 mb-6">
      Something went wrong while processing your payment.
    </p>

    <div className="text-gray-600 mb-8">
      <p>Your order was not confirmed.</p>
      <p>
        Need help? Contact
        <span className="font-medium text-blue-600 ml-1">
          vallabha@example.com
        </span>
      </p>
    </div>

    <Link
      to="/cart"
      className="inline-flex items-center gap-2 text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800 transition-all duration-200 rounded-lg text-lg px-6 py-3 focus:outline-none focus:ring-4 focus:ring-blue-300"
    >
      Check Cart Again
      <i className="bi bi-cart text-xl"></i>
    </Link>

  </div>
</section>

  )
}
