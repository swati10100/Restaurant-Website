import { useEffect, useState } from "react";
import { apiRequest } from "../../services/api";
import Loader from "../../components/Loader";
import Reveal from "../../components/Reveal";
import "./AdminOrders.css";

const STATUS_FLOW = ["Placed", "Shipped", "Out for Delivery", "Delivered"];
const FILTERS = ["All", ...STATUS_FLOW, "Cancelled"];

const rupees = (n) => `₹${Number(n || 0).toLocaleString("en-IN")}`;
const shortId = (id) => String(id).slice(-6).toUpperCase();

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionError, setActionError] = useState("");
  const [busy, setBusy] = useState({ id: null, type: "" });
  const [cancelTarget, setCancelTarget] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const [deliveryAgents, setDeliveryAgents] = useState([]);
  const [selectedAgents, setSelectedAgents] = useState({});

  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");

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

  const fetchDeliveryAgents = async () => {
    try {
      const response = await apiRequest("/api/admin/delivery/agents");
      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to fetch delivery agents.");
      }
      setDeliveryAgents(data.deliveryAgents || []);
    } catch (err) {
      setActionError(err.message || "Unable to fetch delivery agents.");
    }
  };

  useEffect(() => {
    fetchOrders();
    fetchDeliveryAgents();
  }, []);

  // Esc closes either confirmation modal
  useEffect(() => {
    if (!cancelTarget && !deleteTarget) return;
    const onKey = (e) => {
      if (e.key === "Escape" && !busy.id) {
        setCancelTarget(null);
        setDeleteTarget(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [cancelTarget, deleteTarget, busy.id]);

  const replaceOrder = (updated) =>
    setOrders((prev) => prev.map((item) => (item._id === updated._id ? updated : item)));

  const updateStatus = async (order, newStatus) => {
    try {
      setBusy({ id: order._id, type: "status" });
      setActionError("");

      const response = await apiRequest(`/api/admin/orders/${order._id}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderStatus: newStatus }),
      });
      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to update order.");
      }
      replaceOrder(data.order);
    } catch (err) {
      setActionError(err.message || "Unable to update order.");
    } finally {
      setBusy({ id: null, type: "" });
    }
  };

  const assignDeliveryAgent = async (order) => {
    const deliveryAgentId = selectedAgents[order._id];

    if (!deliveryAgentId) {
      setActionError("Please select a delivery agent.");
      return;
    }

    try {
      setBusy({ id: order._id, type: "assign" });
      setActionError("");

      const response = await apiRequest("/api/admin/delivery/assign", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderId: order._id, deliveryAgentId }),
      });
      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to assign delivery agent.");
      }
      replaceOrder(data.order);
    } catch (err) {
      setActionError(err.message || "Assignment failed.");
    } finally {
      setBusy({ id: null, type: "" });
    }
  };

  const handleCancelOrder = async () => {
    if (!cancelTarget) return;

    try {
      setBusy({ id: cancelTarget._id, type: "cancel" });
      setActionError("");

      const response = await apiRequest(`/api/admin/orders/${cancelTarget._id}/cancel`, {
        method: "PATCH",
      });
      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to cancel order.");
      }
      replaceOrder(data.order);
      setCancelTarget(null);
    } catch (err) {
      setActionError(err.message || "Unable to cancel order.");
    } finally {
      setBusy({ id: null, type: "" });
    }
  };

  const handleDeleteOrder = async () => {
    if (!deleteTarget) return;

    try {
      setBusy({ id: deleteTarget._id, type: "delete" });
      setActionError("");

      const response = await apiRequest(
        `/api/admin/orders/${deleteTarget._id}`,
        { method: "DELETE" }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to delete order.");
      }

      setOrders((prev) =>
        prev.filter((order) => order._id !== deleteTarget._id)
      );

      setDeleteTarget(null);
    } catch (err) {
      setActionError(err.message || "Unable to delete order.");
    } finally {
      setBusy({ id: null, type: "" });
    }
  };

  const getNextStatus = (currentStatus) => {
    const currentIndex = STATUS_FLOW.indexOf(currentStatus);
    if (currentIndex === -1 || currentIndex === STATUS_FLOW.length - 1) return null;
    return STATUS_FLOW[currentIndex + 1];
  };

  if (loading) return <Loader text="Loading orders..." />;

  if (error) {
    return (
      <main className="ao-page">
        <div className="ao-empty" role="alert">
          <h2>Couldn&apos;t load orders</h2>
          <p>{error}</p>
          <button type="button" className="ao-primary" onClick={fetchOrders}>Try again</button>
        </div>
      </main>
    );
  }

  const countFor = (status) =>
    status === "All" ? orders.length : orders.filter((o) => o.orderStatus === status).length;

  const q = query.trim().toLowerCase();
  const visible = orders.filter((o) => {
    if (filter !== "All" && o.orderStatus !== filter) return false;
    if (!q) return true;
    return [
      o._id,
      o.customer?.name,
      o.customer?.email,
      o.deliveryAddress?.fullName,
      o.deliveryAddress?.phone,
    ].some((v) => v && String(v).toLowerCase().includes(q));
  });

  return (
    <main className="ao-page">
      <Reveal as="header" className="ao-header">
        <div>
          <p className="ao-eyebrow">ROMANO &bull; ORDER MANAGEMENT</p>
          <h1>Customer Orders</h1>
          <p className="ao-sub">View, track, and dispatch Romano customer orders.</p>
        </div>
        <div className="ao-count">
          <strong>{orders.length}</strong>
          <span>Total Orders</span>
        </div>
      </Reveal>

      {actionError && (
        <div className="ao-alert" role="alert">
          <span>{actionError}</span>
          <button type="button" onClick={() => setActionError("")}>Dismiss</button>
        </div>
      )}

      <div className="ao-tools">
        <div className="ao-filters" role="tablist" aria-label="Filter by status">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              role="tab"
              aria-selected={filter === f}
              className={filter === f ? "on" : ""}
              onClick={() => setFilter(f)}
            >
              {f} <span>{countFor(f)}</span>
            </button>
          ))}
        </div>

        <input
          type="search"
          className="ao-search"
          placeholder="Search by ID, name, email or phone"
          aria-label="Search orders"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      {visible.length === 0 ? (
        <Reveal className="ao-empty">
          <h2>{orders.length === 0 ? "No orders yet" : "No orders match"}</h2>
          <p>{orders.length === 0 ? "Customer orders will appear here." : "Try a different filter or search."}</p>
        </Reveal>
      ) : (
        <div className="ao-list">
          {visible.map((order, i) => {
            const nextStatus = getNextStatus(order.orderStatus);
            const isFinal = ["Delivered", "Cancelled"].includes(order.orderStatus);
            const isBusy = busy.id === order._id;
            const assigned = order.deliveryAgent;
            const chosen = selectedAgents[order._id] || assigned?._id || "";

            return (
              <Reveal key={order._id} delay={(i % 3) * 70}>
                <article className="ao-card">
                  <header className="ao-head">
                    <div>
                      <span className="ao-label">Order</span>
                      <h2>#{shortId(order._id)}</h2>
                      <small>{new Date(order.createdAt).toLocaleString("en-IN")}</small>
                    </div>
                    <div className="ao-head-right">
                      <span className="ao-badge" data-status={order.orderStatus}>{order.orderStatus}</span>
                      <strong className="ao-total">{rupees(order.totalAmount)}</strong>
                    </div>
                  </header>

                  <div className="ao-info">
                    <section>
                      <h3>Customer</h3>
                      <p><strong>Name:</strong> {order.deliveryAddress?.fullName || order.customer?.name || "N/A"}</p>
                      <p><strong>Email:</strong> {order.customer?.email || "N/A"}</p>
                      <p>
                        <strong>Phone:</strong>{" "}
                        {order.deliveryAddress?.phone ? (
                          <a href={`tel:${order.deliveryAddress.phone}`}>{order.deliveryAddress.phone}</a>
                        ) : "N/A"}
                      </p>
                    </section>

                    <section>
                      <h3>Delivery address</h3>
                      <p>{order.deliveryAddress?.address || "N/A"}</p>
                      <p>
                        {order.deliveryAddress?.city || ""}
                        {order.deliveryAddress?.pincode ? ` - ${order.deliveryAddress.pincode}` : ""}
                      </p>
                    </section>

                    <section>
                      <h3>Payment</h3>
                      <p><strong>Method:</strong> {order.paymentMethod}</p>
                      <p><strong>Status:</strong> {order.paymentStatus}</p>
                    </section>
                  </div>

                  <section className="ao-items">
                    <h3>Ordered items</h3>
                    {order.items?.map((item, index) => (
                      <div className="ao-item" key={item.food || index}>
                        <div className="ao-item-info">
                          {item.image ? (
                            <img
                              src={item.image}
                              alt={item.name}
                              loading="lazy"
                              referrerPolicy="no-referrer"
                            />
                          ) : (
                            <div className="ao-noimg">No image</div>
                          )}
                          <div>
                            <strong>{item.name}</strong>
                            <small>{rupees(item.price)} × {item.quantity}</small>
                          </div>
                        </div>
                        <strong className="ao-item-total">{rupees(item.price * item.quantity)}</strong>
                      </div>
                    ))}
                  </section>

                  <div className="ao-summary">
                    <p>Subtotal <span>{rupees(order.subtotal)}</span></p>
                    <p>Delivery charge <span>{rupees(order.deliveryCharge)}</span></p>
                    <div className="ao-grand">Total amount <strong>{rupees(order.totalAmount)}</strong></div>
                  </div>

                  <div className="ao-actions">
                    <div className="ao-panel">
                      <label htmlFor={`agent-${order._id}`}>Delivery agent</label>

                      {isFinal ? (
                        <p className="ao-assigned">{assigned ? `${assigned.name}${assigned.phone ? ` (${assigned.phone})` : ""}` : "Not assigned"}</p>
                      ) : (
                        <>
                          <select
                            id={`agent-${order._id}`}
                            value={chosen}
                            disabled={isBusy}
                            onChange={(e) =>
                              setSelectedAgents((prev) => ({ ...prev, [order._id]: e.target.value }))
                            }
                          >
                            <option value="">Select delivery agent</option>
                            {deliveryAgents
                              .filter((agent) => agent.isActive)
                              .map((agent) => (
                                <option key={agent._id} value={agent._id}>
                                  {agent.name} ({agent.phone})
                                </option>
                              ))}
                          </select>
                          <button
                            type="button"
                            className="ao-primary"
                            disabled={isBusy || !selectedAgents[order._id]}
                            onClick={() => assignDeliveryAgent(order)}
                          >
                            {isBusy && busy.type === "assign" ? "Assigning..." : assigned ? "Reassign agent" : "Assign agent"}
                          </button>
                        </>
                      )}
                    </div>

                    <div className="ao-panel">
                      <span className="ao-panel-title">Order status</span>
                      {nextStatus ? (
                        <button
                          type="button"
                          className="ao-primary"
                          disabled={isBusy}
                          onClick={() => updateStatus(order, nextStatus)}
                        >
                          {isBusy && busy.type === "status" ? "Updating..." : `Move to ${nextStatus}`}
                        </button>
                      ) : (
                        <p className="ao-assigned">No further steps.</p>
                      )}

                      {!isFinal && (
                        <button type="button" className="ao-cancel" disabled={isBusy} onClick={() => setCancelTarget(order)}>
                          Cancel order
                        </button>
                      )}

                      {["Cancelled", "Delivered"].includes(order.orderStatus) && (
                        <button
                          type="button"
                          className="ao-danger"
                          disabled={isBusy}
                          onClick={() => setDeleteTarget(order)}
                        >
                          Delete Order
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      )}

      {cancelTarget && (
        <div className="ao-overlay" onClick={() => { if (!busy.id) setCancelTarget(null); }}>
          <div className="ao-modal" role="dialog" aria-modal="true" aria-labelledby="ao-modal-title" onClick={(e) => e.stopPropagation()}>
            <h2 id="ao-modal-title">Cancel this order?</h2>
            <p>
              Are you sure you want to cancel order #{shortId(cancelTarget._id)}? The entire customer order will be cancelled.
            </p>
            <div className="ao-modal-actions">
              <button type="button" className="ao-back" disabled={busy.type === "cancel"} onClick={() => setCancelTarget(null)}>
                Go back
              </button>
              <button type="button" className="ao-danger" disabled={busy.type === "cancel"} onClick={handleCancelOrder}>
                {busy.type === "cancel" ? "Cancelling..." : "Yes, cancel order"}
              </button>
            </div>
          </div>
        </div>
      )}

      {deleteTarget && (
        <div
          className="ao-overlay"
          onClick={() => {
            if (!busy.id) setDeleteTarget(null);
          }}
        >
          <div
            className="ao-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ao-delete-modal-title"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 id="ao-delete-modal-title">
              Delete this order?
            </h2>

            <p>
              Are you sure you want to permanently delete order
              #{shortId(deleteTarget._id)}?
              This action cannot be undone.
            </p>

            <div className="ao-modal-actions">
              <button
                type="button"
                className="ao-back"
                disabled={busy.type === "delete"}
                onClick={() => setDeleteTarget(null)}
              >
                Go back
              </button>

              <button
                type="button"
                className="ao-danger"
                disabled={busy.type === "delete"}
                onClick={handleDeleteOrder}
              >
                {busy.type === "delete"
                  ? "Deleting..."
                  : "Yes, delete order"}
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};

export default AdminOrders;