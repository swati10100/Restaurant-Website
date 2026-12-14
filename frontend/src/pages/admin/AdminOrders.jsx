
import { useEffect, useState } from "react";
import { apiRequest } from "../../services/api";
import "./AdminOrders.css";

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await apiRequest("/api/admin/orders");
        const data = await response.json();

        if (!response.ok || !data.success) {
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

  if (loading) {
    return <p className="orders-message">Loading orders...</p>;
  }

  if (error) {
    return <p className="orders-message orders-error">{error}</p>;
  }

  return (
    <main className="admin-orders-page">
      <div className="admin-orders-header">
        <div>
          <span>ORDER MANAGEMENT</span>
          <h1>Customer Orders</h1>
          <p>View complete customer order details.</p>
        </div>

        <div className="orders-count">
          <strong>{orders.length}</strong>
          <span>Total Orders</span>
        </div>
      </div>

      {orders.length === 0 ? (
        <div className="empty-orders">
          <h2>No orders yet</h2>
          <p>Customer orders will appear here.</p>
        </div>
      ) : (
        <div className="admin-order-list">
          {orders.map((order) => (
            <article className="admin-order-card" key={order._id}>
              <div className="order-card-header">
                <div>
                  <span>ORDER ID</span>
                  <h2>#{order._id.slice(-6).toUpperCase()}</h2>
                  <small>
                    {new Date(order.createdAt).toLocaleString("en-IN")}
                  </small>
                </div>

                <span className="order-status">
                  {order.orderStatus}
                </span>
              </div>

              <div className="order-card-body">
                <section className="order-section">
                  <h3>Customer Details</h3>
                  <p><strong>Name:</strong> {order.deliveryAddress?.fullName || order.customer?.name || "N/A"}</p>
                  <p><strong>Email:</strong> {order.customer?.email || "N/A"}</p>
                  <p><strong>Phone:</strong> {order.deliveryAddress?.phone || "N/A"}</p>
                </section>

                <section className="order-section">
                  <h3>Delivery Address</h3>
                  <p>{order.deliveryAddress?.address || "N/A"}</p>
                  <p>
                    {order.deliveryAddress?.city || ""}
                    {order.deliveryAddress?.pincode
                      ? ` - ${order.deliveryAddress.pincode}`
                      : ""}
                  </p>
                </section>
              </div>

              <section className="order-items-section">
                <h3>Ordered Items</h3>

                <div className="order-items-list">
                  {order.items?.map((item, index) => (
                    <div className="admin-order-item" key={item.food || index}>
                      <div className="admin-item-info">
                        {item.image ? (
                          <img
                            src={item.image}
                            alt={item.name}
                            className="admin-item-image"
                          />
                        ) : (
                          <div className="admin-item-image item-no-image">
                            No Image
                          </div>
                        )}

                        <div>
                          <strong>{item.name}</strong>
                          <small>₹{item.price} × {item.quantity}</small>
                        </div>
                      </div>

                      <strong className="admin-item-total">
                        ₹{item.price * item.quantity}
                      </strong>
                    </div>
                  ))}
                </div>
              </section>

              <div className="order-card-footer">
                <div className="order-payment-info">
                  <p>
                    <strong>Payment Method:</strong>{" "}
                    {order.paymentMethod}
                  </p>
                  <p>
                    <strong>Payment Status:</strong>{" "}
                    {order.paymentStatus}
                  </p>
                </div>

                <div className="order-price-summary">
                  <p>
                    Subtotal <span>₹{order.subtotal}</span>
                  </p>
                  <p>
                    Delivery Charge <span>₹{order.deliveryCharge}</span>
                  </p>
                  <div className="order-grand-total">
                    Total Amount
                    <strong>₹{order.totalAmount}</strong>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  );
};

export default AdminOrders;
