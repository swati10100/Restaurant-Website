import { Link } from "react-router-dom";
import { useCustomerAuth } from "../../context/CustomerAuthContext";
import "./CustomerProfile.css";

const CustomerProfile = () => {
  const { customer, logout } = useCustomerAuth();

  const firstLetter =
    customer?.name?.trim()?.charAt(0)?.toUpperCase() || "R";

  return (
    <main className="customer-profile-page">
      <div className="customer-profile-card">
        <span className="profile-eyebrow">ROMANO &bull; ATELIER &amp; TABLE</span>

        <div className="profile-avatar" aria-hidden="true">
          {firstLetter}
        </div>

        <h1>{customer?.name || "Valued Guest"}</h1>
        <p className="profile-subtitle">Your Romano Account</p>

        <div className="profile-details">
          <div className="profile-detail">
            <span>Full Name</span>
            <strong>{customer?.name || "Not available"}</strong>
          </div>

          <div className="profile-detail">
            <span>Email Address</span>
            <strong>{customer?.email || "Not available"}</strong>
          </div>

          <div className="profile-detail">
            <span>Phone Number</span>
            <strong>{customer?.phone || "Not added"}</strong>
          </div>
        </div>

        <div className="profile-actions">
          <Link to="/account/orders" className="profile-orders-btn">
            View My Orders
          </Link>

          <button
            type="button"
            onClick={logout}
            className="profile-logout-btn"
          >
            Logout
          </button>
        </div>

        <Link to="/menu" className="profile-menu-link">
          ← Explore Our Menu
        </Link>
      </div>
    </main>
  );
};

export default CustomerProfile;