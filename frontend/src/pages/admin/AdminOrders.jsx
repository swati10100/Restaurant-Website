
import { useEffect, useState } from "react";
import { apiRequest } from "../../services/api";
import "./AdminOrders.css";

const STATUS_FLOW = [
  "Placed",
  "Shipped",
  "Out for Delivery",
  "Delivered",
];

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionError, setActionError] = useState("");
  const [busyOrderId, setBusyOrderId] = useState(null);
  const [cancelTarget, setCancelTarget] = useState(null);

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

  useEffect(() => {
    fetchOrders();
  }, []);

  const updateStatus = async (order, newStatus) => {
    try {
      setBusyOrderId(order._id);
      setActionError("");

      const response = await apiRequest(
        `/api/admin/orders/${order._id}/status`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            orderStatus: newStatus,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to update order.");
      }

      setOrders((previousOrders) =>
        previousOrders.map((item) =>
          item._id === order._id ? data.order : item
        )
      );
    } catch (err) {
      setActionError(err.message || "Unable to update order.");
    } finally {
      setBusyOrderId(null);
    }
  };

  const handleCancelOrder = async () => {
    if (!cancelTarget) return;

    try {
      setBusyOrderId(cancelTarget._id);
      setActionError("");

      const response = await apiRequest(
        `/api/admin/orders/${cancelTarget._id}/cancel`,
        {
          method: "PATCH",
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to cancel order.");
      }

      setOrders((previousOrders) =>
        previousOrders.map((item) =>
          item._id === cancelTarget._id ? data.order : item
        )
      );

      setCancelTarget(null);
    } catch (err) {
      setActionError(err.message || "Unable to cancel order.");
    } finally {
      setBusyOrderId(null);
    }
  };

  const getNextStatus = (currentStatus) => {
    const currentIndex = STATUS_FLOW.indexOf(currentStatus);

    if (currentIndex === -1 || currentIndex === STATUS_FLOW.length - 1) {
      return null;
    }

    return STATUS_FLOW[currentIndex + 1];
  };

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
          <p>View and manage customer orders.</p>
        </div>

        <div className="orders-count">
          <strong>{orders.length}</strong>
          <span>Total Orders</span>
        </div>
      </div>

      {actionError && (
        <p className="orders-action-error">{actionError}</p>
      )}

      {orders.length === 0 ? (
        <div className="empty-orders">
          <h2>No orders yet</h2>
          <p>Customer orders will appear here.</p>
        </div>
      ) : (
        <div className="admin-order-list">
          {orders.map((order) => {
            const nextStatus = getNextStatus(order.orderStatus);
            const isFinal =
              ["Delivered", "Cancelled"].includes(order.orderStatus);
            const isBusy = busyOrderId === order._id;

            return (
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
                    <p>
                      <strong>Name:</strong>{" "}
                      {order.deliveryAddress?.fullName ||
                        order.customer?.name || "N/A"}
                    </p>
                    <p>
                      <strong>Email:</strong>{" "}
                      {order.customer?.email || "N/A"}
                    </p>
                    <p>
                      <strong>Phone:</strong>{" "}
                      {order.deliveryAddress?.phone || "N/A"}
                    </p>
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
                      <div
                        className="admin-order-item"
                        key={item.food || index}
                      >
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
                            <small>
                              ₹{item.price} × {item.quantity}
                            </small>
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

                <div className="order-admin-actions">
                  <div className="order-status-control">
                    <label htmlFor={`status-${order._id}`}>
                      Update Order Status
                    </label>

                    <select
                      id={`status-${order._id}`}
                      value={order.orderStatus}
                      disabled={!nextStatus || isBusy}
                      onChange={(event) =>
                        updateStatus(order, event.target.value)
                      }
                    >
                      <option value={order.orderStatus}>
                        {order.orderStatus}
                      </option>

                      {nextStatus && (
                        <option value={nextStatus}>
                          Move to {nextStatus}
                        </option>
                      )}
                    </select>
                  </div>

                  {!isFinal && (
                    <button
                      type="button"
                      className="cancel-order-btn"
                      disabled={isBusy}
                      onClick={() => setCancelTarget(order)}
                    >
                      Cancel Order
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}

      {cancelTarget && (
        <div
          className="cancel-modal-overlay"
          onClick={() => {
            if (!busyOrderId) setCancelTarget(null);
          }}
        >
          <div
            className="cancel-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cancel-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <h2 id="cancel-modal-title">Cancel this order?</h2>

            <p>
              Are you sure you want to cancel order #
              {cancelTarget._id.slice(-6).toUpperCase()}?
              The entire customer order will be cancelled.
            </p>

            <div className="cancel-modal-actions">
              <button
                type="button"
                className="cancel-modal-back"
                disabled={busyOrderId === cancelTarget._id}
                onClick={() => setCancelTarget(null)}
              >
                Go Back
              </button>

              <button
                type="button"
                className="cancel-modal-confirm"
                disabled={busyOrderId === cancelTarget._id}
                onClick={handleCancelOrder}
              >
                {busyOrderId === cancelTarget._id
                  ? "Cancelling..."
                  : "Yes, Cancel Order"}
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};

export default AdminOrders;
