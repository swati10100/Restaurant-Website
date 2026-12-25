import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { customerApiRequest } from "../../services/customerApi";
import "./CustomerOrders.css";

const STATUS_STEPS = [
  "Placed",
  "Shipped",
  "Out for Delivery",
  "Delivered",
];

const MyOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    const fetchOrders = async () => {
      try {
        const response = await customerApiRequest("/api/customer/orders");
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to fetch orders.");
        }

        if (active) {
          setOrders(data.orders || []);
        }
      } catch (err) {
        if (active) {
          setError(err.message || "Something went wrong.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchOrders();
    return () => {
      active = false;
    };
  }, []);

  const getStatusIndex = (status) => STATUS_STEPS.indexOf(status);

  if (loading) {
    return (
      <main className="my-orders-page">
        <div className="orders-status-box">Loading your orders...</div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="my-orders-page">
        <div className="orders-status-box orders-status-error" role="alert">
          <p>{error}</p>
          <Link to="/menu" className="orders-action-link">
            Back to Menu
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="my-orders-page">
      <div className="my-orders-container">
        <span className="orders-eyebrow">ROMANO &bull; ATELIER &amp; TABLE</span>
        <h1>My Orders</h1>

        <p className="orders-subtitle">
          Track and manage your Romano orders.
        </p>

        {orders.length === 0 ? (
          <div className="empty-orders">
            <h2>No Orders Yet</h2>
            <p>Your culinary journey starts with your first order.</p>
            <Link to="/menu" className="orders-action-link">
              Explore Menu
            </Link>
          </div>
        ) : (
          <div className="orders-list">
            {orders.map((order) => {
              const isCancelled = order.orderStatus === "Cancelled";
              const currentIndex = getStatusIndex(order.orderStatus);

              return (
                <article className="order-card" key={order._id}>
                  <div className="order-header">
                    <div>
                      <span>Order ID</span>
                      <strong>#{order._id.slice(-8).toUpperCase()}</strong>
                    </div>

                    <span
                      className={`order-status ${
                        isCancelled ? "cancelled" : ""
                      }`}
                    >
                      {order.orderStatus}
                    </span>
                  </div>

                  {isCancelled ? (
                    <div className="cancelled-tracking">
                      <span className="cancelled-icon" aria-hidden="true">×</span>
                      <div>
                        <strong>Order Cancelled</strong>
                        <p>
                          This order has been cancelled by the restaurant.
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="order-tracking">
                      <div className="tracking-line">
                        <div
                          className="tracking-progress"
                          style={{
                            width: `${
                              currentIndex < 0
                                ? 0
                                : (currentIndex / (STATUS_STEPS.length - 1)) * 100
                            }%`,
                          }}
                        />
                      </div>

                      {STATUS_STEPS.map((step, index) => {
                        const isCompleted =
                          currentIndex >= 0 && index <= currentIndex;
                        const isCurrent = index === currentIndex;

                        return (
                          <div
                            className={`tracking-step ${
                              isCompleted ? "completed" : ""
                            } ${isCurrent ? "current" : ""}`}
                            key={step}
                          >
                            <div className="tracking-dot">
                              {isCompleted ? "✓" : ""}
                            </div>

                            <span>{step}</span>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  <div className="order-items">
                    {order.items.map((item, index) => (
                      <div className="order-item" key={item._id || index}>
                        <div>
                          <strong>{item.name}</strong>
                          <p>Quantity: {item.quantity}</p>
                        </div>

                        <strong>₹{item.price * item.quantity}</strong>
                      </div>
                    ))}
                  </div>

                  <div className="order-footer">
                    <span>
                      {new Date(order.createdAt).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </span>

                    <strong>Total: ₹{order.totalAmount}</strong>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
};

export default MyOrders;