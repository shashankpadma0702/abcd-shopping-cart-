export default function Navbar({ onCart, onOrders, onLogout }) {
  return (
    <div className="navbar">
      <div className="logo">🛒 ShopEase</div>

      <div className="nav-actions">
        <button onClick={onCart}>Cart</button>
        <button onClick={onOrders}>Orders</button>
        <button className="logout" onClick={onLogout}>
          Logout
        </button>
      </div>
    </div>
  );
}
