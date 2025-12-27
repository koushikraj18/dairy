export const Dashboard = ({ order, products }) => {
  return (
    <div className="max-w-4xl m-auto p-2 mb-5 border">

      <div className="flex justify-between text-sm m-2 font-bold">
        <span>Order Id: {order.id}</span>
        <span>Total: ₹{order.amount_paid}</span>
      </div>

      <div className="space-y-4">
        {order.cartList.map((item, index) => {
          const product = products[item.productId];
          if (!product) return null;

          return (
            <div key={index} className="flex justify-between items-center border-t pt-3">
              <div className="flex gap-4">
                <img className="w-24 h-24 object-cover rounded" src={product.image} alt={product.name}/>
                <div>
                  <p className="text-lg font-semibold">
                    {product.name}
                  </p>
                  <p className="text-sm text-gray-600">
                    {item.selectedOption.units}
                  </p>
                </div>
              </div>

              <div className="text-lg font-semibold">
                ₹{item.selectedOption.price}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
