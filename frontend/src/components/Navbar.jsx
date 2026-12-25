import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useCustomerAuth } from "../context/CustomerAuthContext";
import "./Navbar.css";

const links = [
  ["/", "Home"],
  ["/menu", "Menu"],
  ["/gallery", "Gallery"],
  ["/about", "About Us"],
  ["/contact", "Contact"],
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);

  const { pathname } = useLocation();
  const { customer, logout } = useCustomerAuth();

  const overHero = pathname === "/";
  const isDeliveryPage = pathname.startsWith("/delivery");

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      if (y > lastY.current + 6 && y > 240) setHidden(true);
      else if (y < lastY.current - 6) setHidden(false);
      lastY.current = y;
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  if (isDeliveryPage) return null;

  const closeMenu = () => {
    setMenuOpen(false);
    setAccountOpen(false);
  };

  const handleLogout = async () => {
    await logout();
    closeMenu();
  };

  const firstLetter = customer?.name?.trim()?.charAt(0)?.toUpperCase() || "U";
  const solid = scrolled || menuOpen || accountOpen;
  const hide = hidden && !menuOpen && !accountOpen;

  return (
    <nav
      className={`navbar ${overHero ? "navbar--hero" : ""} ${solid ? "is-solid" : ""} ${hide ? "is-hidden" : ""}`}
    >
      <div className="nav-container">
        <Link to="/" className="nav-logo" onClick={closeMenu} aria-label="Romano Home">
          <span className="nav-logo-crest" aria-hidden="true">R</span>
          <span className="nav-logo-text">
            <span className="nav-logo-name">Romano</span>
            <span className="nav-logo-sub">ATELIER &amp; TABLE</span>
          </span>
        </Link>

        <div className={`nav-links ${menuOpen ? "active" : ""}`}>
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} end={to === "/"} onClick={closeMenu}>
              {label}
            </NavLink>
          ))}
        </div>

        <div className="nav-actions">
          <Link to="/cart" className="cart-link" onClick={closeMenu} aria-label="Cart">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="1.8"
              strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 8h12l1 12H5L6 8Z" />
              <path d="M9 9V7a3 3 0 0 1 6 0v2" />
            </svg>
          </Link>

          {customer && (
            <Link
              to="/account/orders"
              className="orders-link"
              onClick={closeMenu}
              aria-label="My Orders"
              title="My Orders"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="1.8"
                strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 3h12v18H6z" />
                <path d="M9 8h6M9 12h6M9 16h4" />
              </svg>
            </Link>
          )}

          {customer ? (
            <div className="account-menu">
              <button
                className="account-avatar"
                onClick={() => setAccountOpen(!accountOpen)}
                aria-label="Open account menu"
                aria-expanded={accountOpen}
              >
                {firstLetter}
              </button>

              {accountOpen && (
                <div className="account-dropdown">
                  <div className="account-user-info">
                    <strong>{customer.name}</strong>
                    <span>{customer.email}</span>
                  </div>

                  <Link to="/account/profile" onClick={closeMenu}>
                    My Profile
                  </Link>

                  <Link to="/account/orders" onClick={closeMenu}>
                    My Orders
                  </Link>

                  <button onClick={handleLogout}>Logout</button>
                </div>
              )}
            </div>
          ) : (
            <Link to="/account/login" className="login-btn" onClick={closeMenu}>
              Account
            </Link>
          )}

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;