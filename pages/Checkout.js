import { useCart } from "../context/CartContext";
import {useAuth} from "./../context/AuthContext";
import { useNavigate } from "react-router-dom";

export const Checkout = ({total,setCheckout}) => {
  const {user} = useAuth();      
  const {cart,clearCart} = useCart();
  const navigate = useNavigate();
  const token = JSON.parse(sessionStorage.getItem("token"));
  
  async function handleOrder(e){
    e.preventDefault();
    try{
        const order = {
        cartList: cart,
        amount_paid: total,
        quantity: cart.length,
        user: {
            name: user.name,
            email: user.email,
            id: user.id
           }
        }
        const response = await fetch("http://localhost:8000/660/orders",{
            method: "post",
            headers: {
                "Content-Type": "application/json", "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify(order)
        });
        const data = await response.json();
        clearCart();
        navigate("/order",{state: {data: data, status: true}});
    } catch (error) {
        navigate("/order",{state: {status: false}});
    }
  }

  return (
    <section>
    
   <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"></div>

    <div
      className="fixed inset-0 z-50 flex items-center justify-center px-4"
      role="dialog"
      aria-modal="true"
    >
      <div className="relative w-full max-w-md bg-white rounded-2xl shadow-xl">

        <button
          onClick={() => setCheckout(false)}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-full p-2 transition"
        >
          <i className="bi bi-x-lg"></i>
        </button>

        <div className="p-6">
  
          <h3 className="flex items-center justify-center gap-2 text-xl font-semibold text-gray-900 mb-6">
            <i className="bi bi-credit-card text-blue-600"></i>
            Card Payment
          </h3>

          <form onSubmit={handleOrder} className="space-y-5">
            <div>
              <label className="block mb-1 text-sm font-medium text-gray-700">
                Name
              </label>
              <input
                className="w-full rounded-lg border border-gray-300 bg-gray-50 p-2.5 text-sm"
                value={user?.name}
                disabled
              />
            </div>

            <div>
              <label className="block mb-1 text-sm font-medium text-gray-700">
                Email
              </label>
              <input
                className="w-full rounded-lg border border-gray-300 bg-gray-50 p-2.5 text-sm"
                value={user?.email}
                disabled
              />
            </div>

            <div>
              <label className="block mb-1 text-sm font-medium text-gray-700">
                Card Number
              </label>
              <input
                className="w-full rounded-lg border border-gray-300 bg-gray-50 p-2.5 text-sm tracking-widest"
                value="6245 6258 4951 3984"
                disabled
              />
            </div>

            <div className="flex gap-4">
              <div>
                <label className="block mb-1 text-sm font-medium text-gray-700">
                  Expiry
                </label>
                <div className="flex gap-2">
                  <input
                    className="w-16 rounded-lg border border-gray-300 bg-gray-50 p-2.5 text-sm text-center"
                    value="03"
                    disabled
                  />
                  <input
                    className="w-16 rounded-lg border border-gray-300 bg-gray-50 p-2.5 text-sm text-center"
                    value="27"
                    disabled
                  />
                </div>
              </div>

              <div className="flex-1">
                <label className="block mb-1 text-sm font-medium text-gray-700">
                  CVV
                </label>
                <input
                  className="w-full rounded-lg border border-gray-300 bg-gray-50 p-2.5 text-sm"
                  value="523"
                  disabled
                />
              </div>
            </div>

            <p className="text-center text-2xl font-bold text-green-600">
              ₹{total}
            </p>

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 rounded-lg bg-blue-600 py-3 text-white font-medium hover:bg-blue-700 active:bg-blue-800 transition focus:outline-none focus:ring-4 focus:ring-blue-300"
            >
              <i className="bi bi-lock-fill"></i>
              Pay Securely
            </button>
          </form>
        </div>
      </div>
    </div>
    
    </section>
  )
}
