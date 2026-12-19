import { Link } from "react-router-dom";
import "./Footer.css";

// Change these to your real kitchen name and contact details
const KITCHEN_NAME = "Home Kitchen";
const CONTACT = {
  phone: "+92 300 1234567",
  email: "hello@gharkakhana.pk",
  city: "Bahawalpur, Pakistan",
};

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-inner">
        {/* About */}
        <div className="footer-block">
          <h3 className="footer-title">{KITCHEN_NAME}</h3>
          <p>
            Fresh, homemade food cooked with love and delivered to your door.
            Pick your dishes and order on WhatsApp. 🍲
          </p>
        </div>

        {/* Quick links */}
        <div className="footer-block">
          <h3 className="footer-title">Quick Links</h3>
          <ul className="footer-links">
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/menu">Menu</Link>
            </li>
            <li>
              <Link to="/deals">Deals</Link>
            </li>
            <li>
              <Link to="/reviews">Reviews</Link>
            </li>
            <li>
              <Link to="/contact">Contact</Link>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div className="footer-block">
          <h3 className="footer-title">Contact</h3>
          <p>📞 {CONTACT.phone}</p>
          <p>✉️ {CONTACT.email}</p>
          <p>📍 {CONTACT.city}</p>
        </div>
      </div>

      <p className="footer-copy">
        © {year} {KITCHEN_NAME}. All rights reserved.
      </p>
    </footer>
  );
}

export default Footer;
