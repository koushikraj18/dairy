import { useLocation } from "react-router-dom"
import { OrderFail } from "./OrderFail"
import { OrderSuccess } from "./OrderSuccess"
import { useTitle } from "../../hooks/useTitle"

export const OrderPage = () => {
  useTitle("Order Page");
  const {state} = useLocation();
  return (
    <main>
       { state.status ? <OrderSuccess data={state.data} /> : <OrderFail />}
    </main>
  )
}