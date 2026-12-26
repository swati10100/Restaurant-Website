import { NavLink, Link } from "react-router-dom";
import "./AdminSidebar.css";

const NAV_ITEMS = [
  { to: "/admin/dashboard", label: "Dashboard", icon: "▦" },
  { to: "/admin/foods", label: "Manage Foods", icon: "🍽" },
  { to: "/admin/add-food", label: "Add Food", icon: "＋" },
  { to: "/admin/orders", label: "Manage Orders", icon: "▤" },
  { to: "/admin/delivery-agents", label: "Delivery Agents", icon: "🚚" },
  { to: "/admin/users", label: "Manage Users", icon: "♙" },
];

function AdminSidebar({ isOpen = true, onClose, onLogout }) {
  const getLinkClass = ({ isActive }) =>
    `sidebar-link${isActive ? " is-active" : ""}`;

  return (
    <>
      {isOpen && onClose && (
        <button
          type="button"
          className="sidebar-backdrop"
          aria-label="Close navigation menu"
          onClick={onClose}
        />
      )}

      <aside
        className={`admin-sidebar${isOpen ? " is-open" : " is-collapsed"}`}
        aria-label="Admin Navigation"
      >
        <div className="admin-sidebar-inner">
          <div className="admin-sidebar-top">
            <div className="admin-sidebar-logo">
              <span className="logo-mark" aria-hidden="true">✦</span>
              <div>
                <h2>
                  romano <span>atelier</span>
                </h2>
                <small>ADMIN CONSOLE</small>
              </div>
            </div>

            {onClose && (
              <button
                type="button"
                className="sidebar-close-btn"
                onClick={onClose}
                aria-label="Hide sidebar"
                title="Hide sidebar"
              >
                ✕
              </button>
            )}
          </div>

          <p className="sidebar-label">MAIN MENU</p>

          <nav className="sidebar-nav">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={getLinkClass}
                onClick={onClose}
              >
                <span className="sidebar-icon" aria-hidden="true">
                  {item.icon}
                </span>
                <span className="sidebar-text">{item.label}</span>
              </NavLink>
            ))}
          </nav>

          <div className="sidebar-bottom">
            <Link to="/" className="sidebar-link" onClick={onClose}>
              <span className="sidebar-icon" aria-hidden="true">↩</span>
              <span className="sidebar-text">Back to Website</span>
            </Link>

            <button
              type="button"
              className="sidebar-link sidebar-logout"
              onClick={onLogout}
              disabled={!onLogout}
            >
              <span className="sidebar-icon" aria-hidden="true">⇥</span>
              <span className="sidebar-text">Logout</span>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}

export default AdminSidebar;