
import AdminSidebar from "../../components/admin/AdminSidebar";
import AdminNavbar from "../../components/admin/AdminNavbar";
import "./AdminDashboard.css";

function AdminDashboard() {
  return (
    <div className="admin-layout">
      <AdminSidebar />

      <main className="admin-main">
        <AdminNavbar />

        <div className="dashboard-content">
          <h1>Dashboard Overview</h1>
          <p>Here's what's happening with your restaurant today.</p>

          <div className="dashboard-cards">
            <div className="dashboard-card">
              <h3>Total Foods</h3>
              <h2>0</h2>
            </div>

            <div className="dashboard-card">
              <h3>Total Orders</h3>
              <h2>0</h2>
            </div>

            <div className="dashboard-card">
              <h3>Total Users</h3>
              <h2>0</h2>
            </div>

            <div className="dashboard-card">
              <h3>Total Revenue</h3>
              <h2>₹0</h2>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default AdminDashboard;
