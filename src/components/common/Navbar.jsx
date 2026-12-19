import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import "./Navbar.css";

// Change these to your real kitchen name and emoji
const KITCHEN_NAME = "Home Kitchen";
const KITCHEN_EMOJI = "🍛";

// Temporary number. Later this will come from the cart context
const itemCount = 0;

const navLinks = [
  { to: "/", label: "Home", end: true },
  { to: "/menu", label: "Menu" },
  { to: "/deals", label: "Deals" },
  { to: "/about", label: "About" },
  { to: "/reviews", label: "Reviews" },
  { to: "/contact", label: "Contact" },
];

function Navbar() {
  // true = mobile menu is open
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);
  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <header className="navbar">
      <div className="navbar-inner">
        {/* Logo / kitchen name */}
        <Link to="/" className="navbar-logo" onClick={closeMenu}>
          <span>{KITCHEN_EMOJI}</span> {KITCHEN_NAME}
        </Link>

        {/* Links (hidden on mobile until the hamburger is pressed) */}
        <nav className={menuOpen ? "navbar-links open" : "navbar-links"}>
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              onClick={closeMenu}
              className={({ isActive }) =>
                isActive ? "navbar-link active" : "navbar-link"
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Cart + hamburger */}
        <div className="navbar-actions">
          <Link
            to="/cart"
            className="navbar-cart"
            onClick={closeMenu}
            aria-label="Cart"
          >
            🛒
            <span className="navbar-badge">{itemCount}</span>
          </Link>

          <button
            className="navbar-hamburger"
            onClick={toggleMenu}
            aria-label="Open menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
