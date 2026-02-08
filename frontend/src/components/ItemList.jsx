// import { useEffect, useState } from "react";
// import api from "../api/api";
// import "./ItemList.css";

// export default function ItemList() {
//   const [items, setItems] = useState([]);

//   useEffect(() => {
//     api.get("/items").then((res) => setItems(res.data));
//   }, []);

//   const addToCart = async (id) => {
//     await api.post("/carts", { itemId: id });
//     alert("Item added to cart");
//   };

//   const checkout = async () => {
//     await api.post("/orders");
//     alert("Order placed successfully");
//   };

//   const showCart = async () => {
//     const res = await api.get("/carts");
//     let cart = null;

//     // Case 1: backend returns array
//     if (Array.isArray(res.data)) {
//       if (res.data.length === 0) {
//         alert("Your cart is empty");
//         return;
//       }
//       cart = res.data[0];
//     }
//     // Case 2: backend returns object
//     else {
//       cart = res.data;
//     }

//     if (!cart.items || cart.items.length === 0) {
//       alert("Your cart is empty");
//       return;
//     }

//     const message =
//       `Your Cart\n` +
//       `Items count: ${cart.items.length}\n\n` +
//       cart.items
//         .map((itemId, index) => `Item ${index + 1}: ${itemId}`)
//         .join("\n");

//     alert(message);
//   };

//   const showOrders = async () => {
//     const res = await api.get("/orders");

//     if (res.data.length === 0) {
//       alert("No orders placed yet");
//       return;
//     }

//     const message = res.data
//       .map((order, index) => {
//         return (
//           `Order ${index + 1}\n` +
//           `Order ID: ${order._id}\n` +
//           `Items count: ${order.items.length}\n` +
//           `Date: ${new Date(order.createdAt).toLocaleString()}\n`
//         );
//       })
//       .join("\n-----------------\n");

//     alert(message);
//   };

//   return (
//     <div className="page">
//       <header className="header">
//         <h1>🛒 Shopping Cart</h1>
//         <div className="actions">
//           <button onClick={checkout}>Checkout</button>
//           <button onClick={showCart}>Cart</button>
//           <button onClick={showOrders}>Order History</button>
//         </div>
//       </header>

//       <main className="grid">
//         {items.map((item) => (
//           <div
//             key={item._id}
//             className="card"
//             onClick={() => addToCart(item._id)}
//           >
//             <h3>{item.name}</h3>
//             <p className="price">₹ {item.price}</p>
//             <span>Click to add to cart</span>
//           </div>
//         ))}
//       </main>
//     </div>
//   );
// }
