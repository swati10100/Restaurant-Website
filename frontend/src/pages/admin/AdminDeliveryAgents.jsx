import { useEffect, useState } from "react";
import { apiRequest } from "../../services/api";
import "./AdminDeliveryAgents.css";

function AdminDeliveryAgents() {
  const [agents, setAgents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState("");
  const [feedback, setFeedback] = useState({ type: "", message: "" });

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });

  const fetchAgents = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await apiRequest("/api/admin/delivery/agents");
      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to fetch agents");
      }

      setAgents(data.deliveryAgents || []);
    } catch (err) {
      setError(err.message || "Unable to fetch agents");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAgents();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setCreating(true);
      setFeedback({ type: "", message: "" });

      const response = await apiRequest("/api/admin/delivery/agents", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to create agent");
      }

      setFeedback({
        type: "success",
        message: "Delivery agent created successfully.",
      });

      setFormData({
        name: "",
        email: "",
        phone: "",
        password: "",
      });

      fetchAgents();
    } catch (err) {
      setFeedback({
        type: "error",
        message: err.message || "Unable to create agent.",
      });
    } finally {
      setCreating(false);
    }
  };

  return (
    <section className="admin-delivery-agents" aria-label="Delivery Agents">
      <header className="delivery-agents-heading">
        <div>
          <span className="delivery-agents-eyebrow">
            ROMANO &bull; DISPATCH &amp; COURIERS
          </span>
          <h1>Delivery Agents</h1>
          <p>Create and manage Romano&apos;s private delivery team.</p>
        </div>

        <div className="delivery-agents-count">
          <strong>{agents.length}</strong>
          <span>Total Agents</span>
        </div>
      </header>

      {feedback.message && (
        <div
          className={`agent-feedback ${
            feedback.type === "error" ? "is-error" : "is-success"
          }`}
          role={feedback.type === "error" ? "alert" : "status"}
        >
          <span>{feedback.message}</span>
          <button
            type="button"
            onClick={() => setFeedback({ type: "", message: "" })}
          >
            Dismiss
          </button>
        </div>
      )}

      <div className="delivery-agent-create">
        <h2>Create New Agent</h2>

        <form onSubmit={handleSubmit}>
          <div className="agent-form-grid">
            <div className="agent-form-group">
              <label htmlFor="agent-name">Full Name</label>
              <input
                id="agent-name"
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter full name"
                required
              />
            </div>

            <div className="agent-form-group">
              <label htmlFor="agent-email">Email Address</label>
              <input
                id="agent-email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter email"
                required
              />
            </div>

            <div className="agent-form-group">
              <label htmlFor="agent-phone">Phone Number</label>
              <input
                id="agent-phone"
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Enter phone number"
                required
              />
            </div>

            <div className="agent-form-group">
              <label htmlFor="agent-password">Password</label>
              <input
                id="agent-password"
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Create login password"
                required
                minLength={8}
              />
            </div>
          </div>

          <div className="agent-form-actions">
            <button type="submit" className="agent-submit-btn" disabled={creating}>
              {creating ? "Creating..." : "Create Delivery Agent"}
            </button>
          </div>
        </form>
      </div>

      <div className="delivery-agent-list">
        <h2>All Delivery Agents</h2>

        {loading ? (
          <p className="agent-muted-state">Loading agents...</p>
        ) : error ? (
          <div className="agent-error-box" role="alert">
            <p className="agent-error">{error}</p>
            <button type="button" className="agent-retry-btn" onClick={fetchAgents}>
              Retry
            </button>
          </div>
        ) : agents.length === 0 ? (
          <p className="agent-muted-state">No delivery agents found.</p>
        ) : (
          <div className="agent-table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {agents.map((agent) => (
                  <tr key={agent._id}>
                    <td className="agent-name-cell">{agent.name}</td>
                    <td>{agent.email}</td>
                    <td>{agent.phone}</td>
                    <td>
                      <span
                        className={
                          agent.isActive ? "agent-active" : "agent-inactive"
                        }
                      >
                        {agent.isActive ? "Active" : "Inactive"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}

export default AdminDeliveryAgents;