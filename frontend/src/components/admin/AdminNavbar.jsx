import "./AdminNavbar.css";

function AdminNavbar({
  sidebarOpen = true,
  onToggleSidebar,
  title = "Admin Dashboard",
  subtitle = "Welcome to Romano Atelier & Table Management",
}) {
  return (
    <header className="admin-navbar">
      <div className="admin-navbar-left">
        {onToggleSidebar && (
          <button
            type="button"
            className="admin-menu-toggle"
            onClick={onToggleSidebar}
            aria-expanded={sidebarOpen}
            aria-label={sidebarOpen ? "Hide sidebar" : "Show sidebar"}
          >
            <span aria-hidden="true">{sidebarOpen ? "✕" : "☰"}</span>
          </button>
        )}

        <div className="admin-navbar-heading">
          <h2>{title}</h2>
          <p>{subtitle}</p>
        </div>
      </div>

      <div className="admin-profile">
        <div className="admin-avatar" aria-hidden="true">A</div>
        <div className="admin-profile-meta">
          <h4>Administrator</h4>
          <span>Romano Admin</span>
        </div>
      </div>
    </header>
  );
}

export default AdminNavbar;