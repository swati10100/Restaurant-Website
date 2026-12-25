import { useState } from "react";
import { Link } from "react-router-dom";
import { Lottie } from "lottie-react";
import { useCart } from "../context/CartContext";
import { useCustomerAuth } from "../context/CustomerAuthContext";
import { customerApiRequest } from "../services/customerApi";
import orderSuccessAnimation from "../assets/animations/order-success.json";
import "./Checkout.css";

const Checkout = () => {
  const { cartItems, cartTotal, clearCart } = useCart();
  const { customer } = useCustomerAuth();

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    address: "",
    city: "",
    pincode: "",
  });

  const [orderSuccess, setOrderSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading || cartItems.length === 0) return;

    try {
      setLoading(true);
      setError("");

      const response = await customerApiRequest("/api/customer/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          items: cartItems.map((item) => ({
            foodId: item._id,
            quantity: item.quantity,
          })),
          deliveryAddress: formData,
          paymentMethod: "COD",
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to place your order.");
      }

      clearCart();
      setOrderSuccess(true);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  if (orderSuccess) {
    return (
      <main className="checkout-status">
        <Lottie
          animationData={orderSuccessAnimation}
          autoplay
          loop={false}
          style={{ height: 220 }}
        />

        <h2>Order Placed Successfully!</h2>
        <p>Thank you for choosing Romano Atelier &amp; Table.</p>

        <Link to="/account/orders">View My Orders</Link>
      </main>
    );
  }

  if (!customer) {
    return (
      <main className="checkout-status">
        <h2>Please login to continue</h2>
        <Link to="/account/login">Login to your account</Link>
      </main>
    );
  }

  if (cartItems.length === 0) {
    return (
      <main className="checkout-status">
        <h2>Your cart is empty</h2>
        <Link to="/menu">Explore Menu</Link>
      </main>
    );
  }

  return (
    <main className="checkout-page">
      <div className="checkout-container">
        <header className="checkout-header">
          <p>ROMANO &bull; ATELIER &amp; TABLE</p>
          <h1>Checkout</h1>
          <span>Almost there! Complete your delivery details.</span>
        </header>

        <div className="checkout-layout">
          <form className="checkout-form" onSubmit={handleSubmit}>
            <h2>Delivery Details</h2>

            <label htmlFor="fullName">Full Name</label>
            <input
              id="fullName"
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              required
              placeholder="Enter your full name"
            />

            <label htmlFor="phone">Phone Number</label>
            <input
              id="phone"
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
              pattern="[0-9]{10}"
              placeholder="10-digit mobile number"
            />

            <label htmlFor="address">Delivery Address</label>
            <textarea
              id="address"
              name="address"
              value={formData.address}
              onChange={handleChange}
              required
              rows="4"
              placeholder="House number, street, area..."
            />

            <div className="checkout-fields-row">
              <div>
                <label htmlFor="city">City</label>
                <input
                  id="city"
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  required
                  placeholder="City"
                />
              </div>

              <div>
                <label htmlFor="pincode">PIN Code</label>
                <input
                  id="pincode"
                  type="text"
                  name="pincode"
                  value={formData.pincode}
                  onChange={handleChange}
                  required
                  pattern="[0-9]{6}"
                  placeholder="6-digit PIN"
                />
              </div>
            </div>

            <h2 className="checkout-payment-title">Payment Method</h2>

            <div className="checkout-payment-option">
              <input type="radio" checked readOnly />
              <div>
                <strong>Cash on Delivery</strong>
                <p>Pay when your order arrives.</p>
              </div>
            </div>

            {error && <p className="checkout-error">{error}</p>}

            <button
              type="submit"
              className="checkout-place-order-btn"
              disabled={loading}
            >
              {loading ? "Placing Order..." : "Place Order"}
            </button>
          </form>

          <aside className="checkout-summary">
            <h2>Your Order</h2>

            {cartItems.map((item) => (
              <div className="checkout-item" key={item._id}>
                <div>
                  <strong>{item.name}</strong>
                  <p>Qty: {item.quantity}</p>
                </div>
                <strong>₹{item.price * item.quantity}</strong>
              </div>
            ))}

            <div className="checkout-total-row">
              <span>Subtotal</span>
              <strong>₹{cartTotal}</strong>
            </div>

            <div className="checkout-total-row">
              <span>Delivery Charge</span>
              <strong>To be confirmed</strong>
            </div>

            <div className="checkout-grand-total">
              <span>Estimated Total</span>
              <strong>₹{cartTotal}</strong>
            </div>

            <Link to="/cart" className="checkout-edit-cart">
              Edit Cart
            </Link>
          </aside>
        </div>
      </div>
    </main>
  );
};

export default Checkout;