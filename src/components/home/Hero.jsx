import { Link } from "react-router-dom";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero">
      {/* alt is empty because the photo is only decoration */}
      <img className="hero-image" src="/images/hero/hero.jpg" alt="" />
      <div className="hero-overlay"></div>

      <div className="hero-content">
        <h1 className="hero-title">Fresh from our kitchen to your table</h1>
        <p className="hero-text">
          Pick your favourite desi dishes and order on WhatsApp.
        </p>
        <div className="hero-actions">
          <Link to="/menu" className="hero-button hero-button-primary">
            Order now
          </Link>
          <Link to="/deals" className="hero-button hero-button-secondary">
            View deals
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Hero;
