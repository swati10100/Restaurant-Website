
import "./AdminNavbar.css";

function AdminNavbar() {
  return (
    <header className="admin-navbar">
      <div>
        <h2>Admin Dashboard</h2>
        <p>Welcome to Nourish & Nest Management</p>
      </div>

      <div className="admin-profile">
        <div className="admin-avatar">A</div>
        <div>
          <h4>Administrator</h4>
          <span>Admin</span>
        </div>
      </div>
    </header>
  );
}

export default AdminNavbar;
