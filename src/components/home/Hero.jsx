import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Hero.css";

const SLIDES = [
  { phone: "/images/hero/hero.jpg", desktop: "/images/hero/hero-desktop.jpeg" },
  {
    phone: "/images/hero/hero-2.jpg",
    desktop: "/images/hero/hero-desktop-2.jpg",
  },
  {
    phone: "/images/hero/hero-3.jpg",
    desktop: "/images/hero/hero-desktop-3.jpg",
  },
];
const SLIDE_TIME = 5000; // 5000 = 5 seconds

function Hero() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    // No auto change for people who want less motion
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = setInterval(
      () => setActive((old) => (old + 1) % SLIDES.length),
      SLIDE_TIME,
    );
    return () => clearInterval(timer);
  }, []);
  return (
    <section className="hero">
      {/* alt is empty because the photo is only decoration */}
      {SLIDES.map((slide, index) => (
        <picture key={slide.phone}>
          <source media="(min-width: 1024px)" srcSet={slide.desktop} />
          <img
            className={index === active ? "hero-image is-active" : "hero-image"}
            src={slide.phone}
            alt=""
          />
        </picture>
      ))}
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
