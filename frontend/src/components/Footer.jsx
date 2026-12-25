import { Link, useLocation } from "react-router-dom";
import Reveal from "./Reveal";
import "./Footer.css";

// Apni asli details yahan badal do
const restaurant = {
  name: "Romano",
  tagline: "Timeless Italian flavours, crafted with care.",
  address: "123 Main Road, Lucknow, Uttar Pradesh",
  phone: "+91 98765 43210",
  phoneLink: "+919876543210",
  email: "hello@romano.com",
};

function Footer() {
  const { pathname } = useLocation();

  // Admin aur delivery pages par footer nahi dikhana
  if (pathname.startsWith("/admin") || pathname.startsWith("/delivery")) return null;

  return (
    <footer className="footer">
      <Reveal className="footer-inner">
        <div className="footer-brand">
          <Link to="/" className="footer-logo" aria-label="Romano Home">
            <span className="footer-logo-crest" aria-hidden="true">R</span>
            <span className="footer-logo-text">
              <span className="footer-logo-name">Romano</span>
              <span className="footer-logo-sub">ATELIER &amp; TABLE</span>
            </span>
          </Link>
          <p>{restaurant.tagline}</p>
        </div>

        <nav aria-label="Explore">
          <h4>Explore</h4>
          <Link to="/">Home</Link>
          <Link to="/menu">Menu</Link>
          <Link to="/gallery">Gallery</Link>
          <Link to="/about">About Us</Link>
          <Link to="/contact">Contact</Link>
        </nav>

        <nav aria-label="Your account">
          <h4>Your account</h4>
          <Link to="/cart">Cart</Link>
          <Link to="/account/orders">My Orders</Link>
          <Link to="/account/profile">My Profile</Link>
        </nav>

        <div className="footer-contact">
          <h4>Visit &amp; call</h4>
          <p>{restaurant.address}</p>
          <a href={`tel:${restaurant.phoneLink}`}>{restaurant.phone}</a>
          <a href={`mailto:${restaurant.email}`}>{restaurant.email}</a>
        </div>
      </Reveal>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} {restaurant.name}. All rights reserved.</span>
        <div className="footer-bottom-links">
          <Link to="/admin/login" className="admin-link">Admin Login</Link>
          <Link to="/delivery/login" className="admin-link">Delivery Login</Link>
        </div>
      </div>
    </footer>
  );
}

export default Footer;