
import { NavLink, Link } from "react-router-dom";
import "./AdminSidebar.css";

function AdminSidebar() {
  return (
    <aside className="admin-sidebar">
      <div className="admin-sidebar-logo">
        <span>✦</span>
        <h2> fire <span>& Kitchen</span></h2>
      </div>

      <p className="sidebar-label">MAIN MENU</p>

      <nav className="sidebar-nav">
        <NavLink to="/admin/dashboard" className="sidebar-link">
          <span>▦</span> Dashboard
        </NavLink>

        <NavLink to="/admin/foods" className="sidebar-link">
          <span>🍽</span> Manage Foods
        </NavLink>

        <NavLink to="/admin/add-food" className="sidebar-link">
          <span>＋</span> Add Food
        </NavLink>

        <NavLink to="/admin/orders" className="sidebar-link">
          <span>▤</span> Manage Orders
        </NavLink>
        <NavLink to="/admin/delivery-agents" className="sidebar-link">
          <span>🚚</span> Delivery Agents
        </NavLink>

        <NavLink to="/admin/users" className="sidebar-link">
          <span>♙</span> Manage Users
        </NavLink>
      </nav>

      <div className="sidebar-bottom">
        <Link to="/" className="sidebar-link">
          <span>↩</span> Back to Website
        </Link>

        <button className="sidebar-link sidebar-logout" disabled>
          <span>⇥</span> Logout
        </button>
      </div>
    </aside>
  );
}

export default AdminSidebar;
