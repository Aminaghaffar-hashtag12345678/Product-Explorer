import { Link } from "react-router-dom";
import { useCart } from "../hooks/useCart";

function Cart() {
  const { cart, removeFromCart, updateQuantity, totalPrice } = useCart();

  if (cart.length === 0) {
    return (
      <div>
        <h4>Your cart is empty</h4>
        <Link to="/">Go shopping</Link>
      </div>
    );
  }

  return (
    <div>
      <h3 className="mb-3">Your Cart</h3>
      {cart.map((item) => (
        <div
          key={item.id}
          className="d-flex align-items-center border-bottom py-2 gap-3"
        >
          <img src={item.thumbnail} alt={item.title} width="70" />
          <div className="flex-grow-1">
            <strong>{item.title}</strong>
            <div>${item.price}</div>
          </div>
          <div className="d-flex align-items-center gap-2">
            <button
              className="btn btn-sm btn-outline-secondary"
              onClick={() => updateQuantity(item.id, item.quantity - 1)}
            >
              -
            </button>
            <span>{item.quantity}</span>
            <button
              className="btn btn-sm btn-outline-secondary"
              onClick={() => updateQuantity(item.id, item.quantity + 1)}
            >
              +
            </button>
          </div>
          <div style={{ width: 90 }}>
            ${(item.price * item.quantity).toFixed(2)}
          </div>
          <button
            className="btn btn-sm btn-danger"
            onClick={() => removeFromCart(item.id)}
          >
            Remove
          </button>
        </div>
      ))}
      <h4 className="mt-3">Total: ${totalPrice.toFixed(2)}</h4>
    </div>
  );
}

export default Cart;
