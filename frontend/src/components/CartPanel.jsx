export default function CartPanel({ cart, onClose, onCheckout }) {
  return (
    <div className="panel">
      <h3>Your Cart</h3>

      {cart.length === 0 ? (
        <p className="muted">Your cart is empty</p>
      ) : (
        cart.map((id, i) => (
          <div key={i} className="panel-item">
            Item ID: {id}
          </div>
        ))
      )}

      <div className="panel-actions">
        <button onClick={onCheckout}>Checkout</button>
        <button className="secondary" onClick={onClose}>Close</button>
      </div>
    </div>
  )
}
