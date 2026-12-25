import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "./Cart.css";

const Cart = () => {
  const navigate = useNavigate();

  const {
    cartItems,
    cartCount,
    cartTotal,
    updateQuantity,
    removeFromCart,
  } = useCart();

  if (cartItems.length === 0) {
    return (
      <main className="cart-page">
        <div className="cart-empty">
          <span className="cart-eyebrow">ROMANO &bull; ATELIER &amp; TABLE</span>
          <h1>Your Cart is Empty</h1>
          <p>Looks like you haven&apos;t added anything delicious yet.</p>

          <Link to="/menu" className="cart-shop-btn">
            Explore Menu
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="cart-page">
      <div className="cart-container">
        <header className="cart-header">
          <span className="cart-eyebrow">ROMANO &bull; ATELIER &amp; TABLE</span>
          <h1>Your Cart</h1>
          <p>
            {cartCount} {cartCount === 1 ? "item" : "items"} in your cart
          </p>
        </header>

        <div className="cart-layout">
          <section className="cart-items" aria-label="Cart items">
            {cartItems.map((item) => (
              <article className="cart-item" key={item._id}>
                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />

                <div className="cart-item-info">
                  <h2>{item.name}</h2>
                  <p>₹{item.price} per item</p>

                  <div className="cart-quantity">
                    <button
                      type="button"
                      onClick={() =>
                        updateQuantity(item._id, item.quantity - 1)
                      }
                      aria-label={`Decrease ${item.name} quantity`}
                    >
                      −
                    </button>

                    <strong aria-live="polite">{item.quantity}</strong>

                    <button
                      type="button"
                      onClick={() =>
                        updateQuantity(item._id, item.quantity + 1)
                      }
                      aria-label={`Increase ${item.name} quantity`}
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="cart-item-actions">
                  <strong>₹{item.price * item.quantity}</strong>

                  <button
                    type="button"
                    className="cart-remove-btn"
                    onClick={() => removeFromCart(item._id)}
                  >
                    Remove
                  </button>
                </div>
              </article>
            ))}
          </section>

          <aside className="cart-summary">
            <h2>Order Summary</h2>

            <div className="cart-summary-row">
              <span>Subtotal</span>
              <strong>₹{cartTotal}</strong>
            </div>

            <div className="cart-summary-row">
              <span>Delivery Charge</span>
              <strong>Calculated at checkout</strong>
            </div>

            <div className="cart-total">
              <span>Estimated Total</span>
              <strong>₹{cartTotal}</strong>
            </div>

            <button
              type="button"
              className="cart-checkout-btn"
              onClick={() => navigate("/checkout")}
            >
              Proceed to Checkout
            </button>

            <Link to="/menu" className="cart-continue-link">
              Continue Shopping
            </Link>
          </aside>
        </div>
      </div>
    </main>
  );
};

export default Cart;