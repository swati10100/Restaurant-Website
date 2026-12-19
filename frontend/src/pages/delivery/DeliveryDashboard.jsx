import { useEffect, useState } from "react";
import { deliveryApiRequest } from "../../services/deliveryApi";
import { useDeliveryAuth } from "../../context/DeliveryAuthContext";
import Loader from "../../components/Loader";
import Reveal from "../../components/Reveal";
import "./DeliveryDashboard.css";

const shortId = (id) => `#${String(id).slice(-6).toUpperCase()}`;
const rupees = (n) => `₹${Number(n || 0).toLocaleString("en-IN")}`;
const formatAddress = (a) =>
  [a?.address, a?.city, a?.state, a?.pincode].filter(Boolean).join(", ");

const DeliveryDashboard = () => {
  const { deliveryAgent, logout } = useDeliveryAuth();

  const [deliveries, setDeliveries] = useState({ pending: [], delivered: [] });
  const [tab, setTab] = useState("pending");
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [confirmTarget, setConfirmTarget] = useState(null);
  const [busyId, setBusyId] = useState(null);
  const [actionError, setActionError] = useState("");

  const fetchDeliveries = async ({ silent = false } = {}) => {
    try {
      if (silent) setRefreshing(true);
      else setLoading(true);
      setError("");

      const response = await deliveryApiRequest("/api/delivery/orders");
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to load deliveries");
      }

      setDeliveries({
        pending: data.pendingDeliveries || [],
        delivered: data.deliveredOrders || [],
      });
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchDeliveries();
  }, []);

  // Esc closes the confirm box
  useEffect(() => {
    if (!confirmTarget) return;
    const onKey = (e) => {
      if (e.key === "Escape" && !busyId) setConfirmTarget(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [confirmTarget, busyId]);

  const confirmDelivered = async () => {
    if (!confirmTarget) return;

    try {
      setBusyId(confirmTarget._id);
      setActionError("");

      const response = await deliveryApiRequest(
        `/api/delivery/orders/${confirmTarget._id}/delivered`,
        { method: "PATCH" }
      );
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Could not update order");
      }

      setConfirmTarget(null);
      await fetchDeliveries({ silent: true });
    } catch (err) {
      setConfirmTarget(null);
      setActionError(err.message || "Something went wrong");
    } finally {
      setBusyId(null);
    }
  };

  if (loading) return <Loader text="Loading deliveries..." />;

  const { pending, delivered } = deliveries;
  const deliveredValue = delivered.reduce((sum, o) => sum + (Number(o.totalAmount) || 0), 0);
  const list = tab === "pending" ? pending : delivered;
  const hasNothing = pending.length === 0 && delivered.length === 0;

  return (
    <main className="dd-page">
      <header className="dd-top">
        <div>
          <p className="dd-eyebrow">Delivery dashboard</p>
          <h1>Hello, {deliveryAgent?.name || "there"}</h1>
        </div>

        <div className="dd-top-actions">
          <button type="button" className="dd-ghost" onClick={() => fetchDeliveries({ silent: true })} disabled={refreshing}>
            {refreshing ? <span className="spinner" aria-hidden="true" /> : null}
            {refreshing ? "Refreshing" : "Refresh"}
          </button>
          <button type="button" className="dd-ghost" onClick={logout}>Logout</button>
        </div>
      </header>

      <div className="dd-body">
        {error && (
          <div className="dd-alert" role="alert">
            <span>{error}</span>
            <button type="button" onClick={() => fetchDeliveries()}>Try again</button>
          </div>
        )}
        {actionError && (
          <div className="dd-alert" role="alert">
            <span>{actionError}</span>
            <button type="button" onClick={() => setActionError("")}>Dismiss</button>
          </div>
        )}

        {!(error && hasNothing) && (
          <>
            <Reveal className="dd-stats">
              <div className="dd-stat"><strong>{pending.length}</strong><span>Pending</span></div>
              <div className="dd-stat"><strong>{delivered.length}</strong><span>Delivered</span></div>
              <div className="dd-stat"><strong>{rupees(deliveredValue)}</strong><span>Delivered value</span></div>
            </Reveal>

            <div className="dd-tabs" role="tablist">
              <button type="button" role="tab" aria-selected={tab === "pending"} className={tab === "pending" ? "on" : ""} onClick={() => setTab("pending")}>
                Pending ({pending.length})
              </button>
              <button type="button" role="tab" aria-selected={tab === "delivered"} className={tab === "delivered" ? "on" : ""} onClick={() => setTab("delivered")}>
                Delivered ({delivered.length})
              </button>
            </div>

            {list.length === 0 ? (
              <Reveal className="dd-empty">
                <h2>{tab === "pending" ? "No pending deliveries" : "No delivered orders yet"}</h2>
                <p>{tab === "pending" ? "New orders assigned to you will show up here." : "Orders you deliver will be listed here."}</p>
              </Reveal>
            ) : (
              <div className="dd-list" key={tab}>
                {list.map((order, i) => {
                  const address = formatAddress(order.deliveryAddress);
                  const phone = order.deliveryAddress?.phone;
                  const isReady = order.orderStatus === "Out for Delivery";

                  return (
                    <Reveal key={order._id} delay={(i % 4) * 70}>
                      <article className="dd-card">
                        <div className="dd-card-head">
                          <h3>Order {shortId(order._id)}</h3>
                          <span className="dd-badge" data-status={order.orderStatus}>{order.orderStatus}</span>
                        </div>

                        <dl className="dd-rows">
                          <div><dt>Customer</dt><dd>{order.customer?.name || "N/A"}</dd></div>
                          <div><dt>Amount</dt><dd className="dd-amount">{rupees(order.totalAmount)}</dd></div>
                          {tab === "pending" && (
                            <>
                              <div><dt>Phone</dt><dd>{phone || "N/A"}</dd></div>
                              <div className="dd-wide"><dt>Address</dt><dd>{address || "N/A"}</dd></div>
                            </>
                          )}
                        </dl>

                        {tab === "pending" && (
                          <>
                            <div className="dd-links">
                              {phone && <a href={`tel:${phone}`}>Call customer</a>}
                              {address && (
                                <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`} target="_blank" rel="noreferrer">
                                  Open in Maps
                                </a>
                              )}
                            </div>

                            {isReady ? (
                              <button type="button" className="dd-deliver" onClick={() => setConfirmTarget(order)}>
                                Mark as Delivered
                              </button>
                            ) : (
                              <p className="dd-hint">This order is not out for delivery yet.</p>
                            )}
                          </>
                        )}
                      </article>
                    </Reveal>
                  );
                })}
              </div>
            )}
          </>
        )}
      </div>

      {confirmTarget && (
        <div className="dd-overlay" onClick={() => { if (!busyId) setConfirmTarget(null); }}>
          <div className="dd-modal" role="dialog" aria-modal="true" aria-labelledby="dd-modal-title" onClick={(e) => e.stopPropagation()}>
            <h2 id="dd-modal-title">Mark as delivered?</h2>
            <p>
              Order {shortId(confirmTarget._id)} for {confirmTarget.customer?.name || "the customer"} will be marked as delivered.
            </p>
            <div className="dd-modal-actions">
              <button type="button" className="dd-back" disabled={!!busyId} onClick={() => setConfirmTarget(null)}>Go back</button>
              <button type="button" className="dd-deliver" disabled={!!busyId} onClick={confirmDelivered}>
                {busyId ? "Saving..." : "Yes, delivered"}
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};

export default DeliveryDashboard;