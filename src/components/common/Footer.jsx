import { Link } from "react-router-dom";
import "./Footer.css";
import {
  FaFacebookF,
  FaInstagram,
  FaTiktok,
  FaWhatsapp,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";

// Put your client's real page links here
const SOCIALS = [
  { label: "Facebook", url: "https://facebook.com/", Icon: FaFacebookF },
  { label: "Instagram", url: "https://instagram.com/", Icon: FaInstagram },
  { label: "TikTok", url: "https://tiktok.com/", Icon: FaTiktok },
  { label: "WhatsApp", url: "https://wa.me/923001234567", Icon: FaWhatsapp },
];

// Change these to your real kitchen name and contact details
const KITCHEN_NAME = "Home Kitchen";
const CONTACT = {
  phone: "+92 300 1234567",
  email: "hello@homekitechen.com",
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
            Pick your dishes and order on WhatsApp.
          </p>

          <ul className="footer-social">
            {SOCIALS.map(({ label, url, Icon }) => (
              <li key={label}>
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                >
                  <Icon aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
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
          <p>
            <FaPhoneAlt aria-hidden="true" /> {CONTACT.phone}
          </p>
          <p>
            <FaEnvelope aria-hidden="true" /> {CONTACT.email}
          </p>
          <p>
            <FaMapMarkerAlt aria-hidden="true" /> {CONTACT.city}
          </p>
        </div>
      </div>

      <p className="footer-copy">
        © {year} {KITCHEN_NAME}. All rights reserved.
      </p>
    </footer>
  );
}

export default Footer;
