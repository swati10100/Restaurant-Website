
import { useEffect, useState } from "react";
import { apiRequest } from "../../services/api";
import "./AdminDeliveryAgents.css";

function AdminDeliveryAgents() {
  const [agents, setAgents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: ""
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
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAgents();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setCreating(true);

      const response = await apiRequest("/api/admin/delivery/agents", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to create agent");
      }

      alert("Delivery agent created successfully!");

      setFormData({
        name: "",
        email: "",
        phone: "",
        password: ""
      });

      fetchAgents();

    } catch (error) {
      alert(error.message);
    } finally {
      setCreating(false);
    }
  };

  return (
    <div className="admin-delivery-agents">
      <div className="delivery-agents-heading">
        <h1>Delivery Agents</h1>
        <p>Create and manage your restaurant delivery team.</p>
      </div>

      <div className="delivery-agent-create">
        <h2>Create New Agent</h2>

        <form onSubmit={handleSubmit}>
          <div className="agent-form-grid">
            <div className="agent-form-group">
              <label>Full Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter full name"
                required
              />
            </div>

            <div className="agent-form-group">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter email"
                required
              />
            </div>

            <div className="agent-form-group">
              <label>Phone Number</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Enter phone number"
                required
              />
            </div>

            <div className="agent-form-group">
              <label>Password</label>
              <input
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

          <button type="submit" disabled={creating}>
            {creating ? "Creating..." : "Create Delivery Agent"}
          </button>
        </form>
      </div>

      <div className="delivery-agent-list">
        <h2>All Delivery Agents</h2>

        {loading ? (
          <p>Loading agents...</p>
        ) : error ? (
          <p className="agent-error">{error}</p>
        ) : agents.length === 0 ? (
          <p>No delivery agents found.</p>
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
                    <td>{agent.name}</td>
                    <td>{agent.email}</td>
                    <td>{agent.phone}</td>
                    <td>
                      <span className={agent.isActive ? "agent-active" : "agent-inactive"}>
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
    </div>
  );
}

export default AdminDeliveryAgents;
