import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { apiRequest } from "../../services/api";
import AdminSidebar from "../../components/admin/AdminSidebar";
import AdminNavbar from "../../components/admin/AdminNavbar";
import Reveal from "../../components/Reveal";
import "./AdminDashboard.css";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const icons = {
  foods: <path d="M4 11h16a8 8 0 0 1-16 0ZM8 7c0-1.5 1-2 1-3.5M12 7c0-1.5 1-2 1-3.5M16 7c0-1.5 1-2 1-3.5" />,
  orders: <path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3ZM9 8h6M9 12h6" />,
  users: <path d="M16 20v-1.5a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4V20M10 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM20 20v-1.5a4 4 0 0 0-3-3.9M15.5 4.2a3.5 3.5 0 0 1 0 6.6" />,
  revenue: <path d="M7 5h10M7 9h10M7 5c5 0 5 8 0 8h-.5L16 20" />,
  add: <path d="M12 5v14M5 12h14" />,
  list: <path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01" />,
};

function Icon({ name }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {icons[name]}
    </svg>
  );
}

// Counts up from 0 to the real value
function useCountUp(target, ready) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!ready) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setValue(target);
      return;
    }
    let frame;
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min((now - start) / 1000, 1);
      setValue(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, ready]);

  return value;
}

function StatCard({ label, value, prefix = "", note, icon, tone, loading }) {
  const shown = useCountUp(value, !loading);

  return (
    <div className={`dashboard-card ${loading ? "is-loading" : ""}`} data-tone={tone}>
      <span className="stat-icon"><Icon name={icon} /></span>
      <h3>{label}</h3>
      <h2>{prefix}{shown.toLocaleString("en-IN")}</h2>
      {note && <small className="stat-note">{note}</small>}
    </div>
  );
}

function AdminDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(() => window.innerWidth > 960);
  const [stats, setStats] = useState({ foods: 0, orders: 0, users: 0, revenue: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    const loadStats = async () => {
      const [foodsRes, ordersRes] = await Promise.allSettled([
        fetch(`${API_URL}/api/foods`).then((r) => r.json()),
        apiRequest("/api/admin/orders").then((r) => r.json()),
      ]);

      if (!active) return;

      const next = {};

      if (foodsRes.status === "fulfilled" && foodsRes.value?.success) {
        next.foods = (foodsRes.value.foods || []).length;
      }

      if (ordersRes.status === "fulfilled" && ordersRes.value?.success) {
        const orders = ordersRes.value.orders || [];
        next.orders = orders.length;
        next.revenue = orders
          .filter((o) => o.orderStatus !== "Cancelled")
          .reduce((sum, o) => sum + (Number(o.totalAmount) || 0), 0);
        next.users = new Set(
          orders
            .map((o) => o.customer?._id || o.customer?.email || (typeof o.customer === "string" ? o.customer : null))
            .filter(Boolean)
        ).size;
      }

      setStats((prev) => ({ ...prev, ...next }));
      setLoading(false);
    };

    loadStats();
    return () => {
      active = false;
    };
  }, []);

  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
  const today = new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" });

  const cards = [
    { label: "Total Foods", value: stats.foods, icon: "foods", tone: "green" },
    { label: "Total Orders", value: stats.orders, note: "All time", icon: "orders", tone: "saffron" },
    { label: "Total Customers", value: stats.users, note: "Who have ordered", icon: "users", tone: "blue" },
    { label: "Total Revenue", value: stats.revenue, prefix: "₹", note: "Excluding cancelled orders", icon: "revenue", tone: "red" },
  ];

  return (
    <div className={`admin-layout${sidebarOpen ? "" : " sidebar-hidden"}`}>
      <AdminSidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <main className="admin-main">
        <AdminNavbar
          sidebarOpen={sidebarOpen}
          onToggleSidebar={() => setSidebarOpen((prev) => !prev)}
        />

        <div className="dashboard-content">
          <Reveal as="header" className="dash-head">
            <span className="dash-eyebrow">ROMANO &bull; ATELIER &amp; TABLE</span>
            <p className="dash-date">{greeting} · {today}</p>
            <h1>Dashboard Overview</h1>
            <p>Here&apos;s what&apos;s happening with Romano today.</p>
          </Reveal>

          <div className="dashboard-cards">
            {cards.map((card, i) => (
              <Reveal key={card.label} delay={i * 90}>
                <StatCard {...card} loading={loading} />
              </Reveal>
            ))}
          </div>

          <Reveal as="section" className="dash-quick" delay={200}>
            <h2>Quick actions</h2>
            <div className="dash-actions">
              <Link to="/admin/add-food"><Icon name="add" /> Add new food</Link>
              <Link to="/admin/foods"><Icon name="list" /> Manage foods</Link>
              <Link to="/admin/orders"><Icon name="orders" /> View orders</Link>
            </div>
          </Reveal>
        </div>
      </main>
    </div>
  );
}

export default AdminDashboard;