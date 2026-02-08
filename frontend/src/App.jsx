import { useEffect, useState } from "react";
import api from "./api/api";

import Navbar from "./components/Navbar";
import ItemGrid from "./components/ItemGrid";
import CartPanel from "./components/CartPanel";
import OrderPanel from "./components/OrderPanel";

export default function App() {
  const [toast, setToast] = useState("");
  const [items, setItems] = useState([]);
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);

  const [showCart, setShowCart] = useState(false);
  const [showOrders, setShowOrders] = useState(false);

  // load items
  useEffect(() => {
    api.get("/items").then((res) => setItems(res.data));
  }, []);

  // add to cart
  const addToCart = async (itemId) => {
    await api.post("/carts", { itemId });

    setToast("Item added to cart ✅");
    setTimeout(() => setToast(""), 2000);
  };

  // checkout
  const checkout = async () => {
    await api.post("/orders");
    setCart([]);
    setShowCart(false);
    alert("Order placed successfully");
  };

  // load orders
  const loadOrders = async () => {
    const res = await api.get("/orders");

    if (!res.data || res.data.length === 0) {
      setOrders([]);
    } else {
      setOrders(res.data);
    }

    setShowOrders(true);
  };

  // logout
  const logout = () => {
    localStorage.removeItem("token");
    window.location.reload();
  };

  return (
    <>
      <Navbar
        onCart={() => setShowCart(true)}
        onOrders={loadOrders}
        onLogout={logout}
      />

      <ItemGrid items={items} onAdd={addToCart} />

      {showCart && (
        <CartPanel
          cart={cart}
          onCheckout={checkout}
          onClose={() => setShowCart(false)}
        />
      )}

      {showOrders && (
        <OrderPanel orders={orders} onClose={() => setShowOrders(false)} />
      )}
    </>
  );
}
