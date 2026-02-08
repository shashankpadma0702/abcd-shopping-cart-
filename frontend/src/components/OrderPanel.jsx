export default function OrderPanel({ orders, onClose }) {
  return (
    <div className="panel">
      <h3>Order History</h3>

      {orders.length === 0 ? (
        <p className="muted">No orders placed yet</p>
      ) : (
        orders.map((o, i) => (
          <div key={o._id} className="panel-item">
            <strong>Order #{i + 1}</strong>
            <br />
            Items: {o.items.length}
            <br />
            <small>{new Date(o.createdAt).toLocaleString()}</small>
          </div>
        ))
      )}

      <button className="secondary" onClick={onClose}>
        Close
      </button>
    </div>
  );
}
