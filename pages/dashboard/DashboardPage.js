import { useState, useEffect } from "react";
import {useTitle} from "../../hooks/useTitle";
import {Empty} from "./Empty";
import { Dashboard } from "./Dashboard";
import { useAuth } from "../../context/AuthContext";

export const DashboardPage = () => {
    const { user } = useAuth();
    const [products, setProducts] = useState([]);
    const [orders, setOrders] = useState([]);
    const token = JSON.parse(sessionStorage.getItem("token"));
    useTitle("Dashboard");

    useEffect(() => {
    if (!user?.id || !token) return;

    const fetchOrders = async () => {
        try {
        const res = await fetch(
            `http://localhost:8000/660/orders?user.id=${user.id}`,
            {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            }
            }
        );

        const data = await res.json();
        setOrders(data);

        const productIds = [
            ...new Set(
            data.flatMap(order =>
                order.cartList.map(item => item.productId)
            )
            )
        ];

        if (!productIds.length) return;

        const query = productIds.map(id => `id=${id}`).join("&");

        const productRes = await fetch(
            `http://localhost:8000/660/products?${query}`,
            {
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            }
            }
        );

        const products = await productRes.json();

        const map = {};
        products.forEach(p => (map[p.id] = p));
        setProducts(map);

        } catch (err) {
        console.error("Failed to load orders", err);
        }
    };

    fetchOrders();
    }, [user?.id, token]);

  return (
    <main>
  <section>
    <p className="text-2xl text-center font-semibold my-10 underline underline-offset-8">
      My Dashboard
    </p>
  </section>

  <section>
    {orders.length > 0 &&
      orders.map(order => (
        <Dashboard key={order.id} order={order} products={products} />
      ))}
  </section>

  {!orders.length && <Empty />}
</main>

  )
}
