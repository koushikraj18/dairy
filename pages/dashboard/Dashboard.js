export const Dashboard = ({ order, products }) => {
  return (
   <div className="max-w-4xl mx-auto mb-6 rounded-lg border border-gray-200 bg-white shadow-sm">

    <div className="flex flex-col sm:flex-row sm:justify-between gap-2 px-4 py-3 border-b bg-gray-50 rounded-t-lg text-sm font-semibold">
      <span className="text-gray-700">
        Order ID: <span className="text-gray-900">{order.id}</span>
      </span>
      <span className="text-gray-900">
        Total: ₹{order.amount_paid}
      </span>
    </div>

    <div className="divide-y">
      {order.cartList.map((item, index) => {
        const product = products[item.productId];
        if (!product) return null;

        return (
          <div
            key={index}
            className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 px-4 py-4 hover:bg-gray-50 transition"
          >
  
            <div className="flex gap-4">
              <img
                className="w-20 h-20 sm:w-24 sm:h-24 object-cover rounded-md border"
                src={product.image}
                alt={product.name}
              />

              <div>
                <p className="text-base sm:text-lg font-semibold text-gray-900">
                  {product.name}
                </p>
                <p className="text-sm text-gray-500">
                  {item.selectedOption.units}
                </p>
              </div>
            </div>

            <div className="text-base sm:text-lg font-semibold text-gray-900 text-right">
              ₹{item.selectedOption.price}
            </div>
          </div>
        );
      })}
    </div>
  </div>

  );
};
