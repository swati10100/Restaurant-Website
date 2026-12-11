import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import "./Navbar.css";

const links = [
  ["/", "Home"],
  ["/menu", "Menu"],
  ["/about", "About Us"],
  ["/contact", "Contact"],
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo" onClick={closeMenu}>
          fire <span>&amp;</span> Kitchen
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
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 8h12l1 12H5L6 8Z" />
              <path d="M9 9V7a3 3 0 0 1 6 0v2" />
            </svg>
          </Link>
          <Link to="/auth/login" className="login-btn" onClick={closeMenu}>
            Login
          </Link>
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