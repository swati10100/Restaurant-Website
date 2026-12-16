
import { useEffect, useState } from "react";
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
    const fetchOrders = async () => {
      try {
        const response = await customerApiRequest(
          "/api/customer/orders"
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to fetch orders.");
        }

        setOrders(data.orders || []);
      } catch (err) {
        setError(err.message || "Something went wrong.");
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  const getStatusIndex = (status) => {
    return STATUS_STEPS.indexOf(status);
  };

  if (loading) {
    return <div className="my-orders-page">Loading your orders...</div>;
  }

  if (error) {
    return <div className="my-orders-page">{error}</div>;
  }

  return (
    <div className="my-orders-page">
      <div className="my-orders-container">
        <h1>My Orders</h1>

        <p className="orders-subtitle">
          Track and manage your Fire Kitchen orders.
        </p>

        {orders.length === 0 ? (
          <div className="empty-orders">
            <h2>No Orders Yet</h2>
            <p>Your delicious journey starts with your first order.</p>
          </div>
        ) : (
          <div className="orders-list">
            {orders.map((order) => {
              const isCancelled = order.orderStatus === "Cancelled";
              const currentIndex = getStatusIndex(order.orderStatus);

              return (
                <div className="order-card" key={order._id}>
                  <div className="order-header">
                    <div>
                      <span>Order ID</span>
                      <strong>
                        #{order._id.slice(-8).toUpperCase()}
                      </strong>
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
                      <span className="cancelled-icon">×</span>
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
                      <div className="order-item" key={index}>
                        <div>
                          <strong>{item.name}</strong>
                          <p>Quantity: {item.quantity}</p>
                        </div>

                        <strong>
                          ₹{item.price * item.quantity}
                        </strong>
                      </div>
                    ))}
                  </div>

                  <div className="order-footer">
                    <span>
                      {new Date(order.createdAt).toLocaleDateString("en-IN")}
                    </span>

                    <strong>Total: ₹{order.totalAmount}</strong>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyOrders;
