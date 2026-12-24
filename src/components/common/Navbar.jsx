import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import "./Navbar.css";
import { FaUtensils } from "react-icons/fa";
import { FiShoppingCart } from "react-icons/fi";
// Change these to your real kitchen name and emoji
const KITCHEN_NAME = "Home Kitchen";

const navLinks = [
  { to: "/", label: "Home", end: true },
  { to: "/menu", label: "Menu" },
  { to: "/deals", label: "Deals" },
  { to: "/about", label: "About" },
  { to: "/reviews", label: "Reviews" },
  { to: "/contact", label: "Contact" },
];

// Put the line under one link
function moveLine(line, link) {
  line.style.width = link ? `${link.offsetWidth}px` : "0px";
  if (link) line.style.transform = `translateX(${link.offsetLeft}px)`;
}

function Navbar() {
  const { pathname } = useLocation();
  const navRef = useRef(null);
  const lineRef = useRef(null);

  const moveToActive = () =>
    moveLine(
      lineRef.current,
      navRef.current.querySelector(".navbar-link.active"),
    );

  useEffect(() => {
    const update = () =>
      moveLine(
        lineRef.current,
        navRef.current.querySelector(".navbar-link.active"),
      );
    update();
    document.fonts.ready.then(update); // fonts change link widths
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [pathname]);
  // Real number from the cart
  const { itemCount } = useCart();

  // true = mobile menu is open
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);
  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <header className="navbar">
      <div className="navbar-inner">
        {/* Logo / kitchen name */}
        <Link to="/" className="navbar-logo" onClick={closeMenu}>
          <FaUtensils aria-hidden="true" /> {KITCHEN_NAME}
        </Link>

        {/* Links (hidden on mobile until the hamburger is pressed) */}
        <nav
          ref={navRef}
          onMouseLeave={moveToActive}
          className={menuOpen ? "navbar-links open" : "navbar-links"}
        >
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              onClick={closeMenu}
              onMouseEnter={(e) => moveLine(lineRef.current, e.currentTarget)}
              className={({ isActive }) =>
                isActive ? "navbar-link active" : "navbar-link"
              }
            >
              {link.label}
            </NavLink>
          ))}
          <span ref={lineRef} className="navbar-indicator" aria-hidden="true" />
        </nav>

        {/* Cart + hamburger */}
        <div className="navbar-actions">
          <Link
            to="/cart"
            className="navbar-cart"
            onClick={closeMenu}
            aria-label="Cart"
          >
            <FiShoppingCart aria-hidden="true" />
            {itemCount > 0 && (
              <span key={itemCount} className="navbar-badge">
                {itemCount}
              </span>
            )}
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
