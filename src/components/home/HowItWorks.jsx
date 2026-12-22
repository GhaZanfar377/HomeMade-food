import { FaUtensils, FaShoppingCart, FaWhatsapp } from "react-icons/fa";
import "./HowItWorks.css";

const steps = [
  { icon: <FaUtensils />, title: "Choose your food" },
  { icon: <FaShoppingCart />, title: "Add to cart" },
  { icon: <FaWhatsapp />, title: "Send order on WhatsApp" },
];

function HowItWorks() {
  return (
    <section className="how-it-works">
      <h2 className="how-title">How it works</h2>
      <ol className="how-list">
        {steps.map((step) => (
          <li className="how-step" key={step.title}>
            <span className="how-icon" aria-hidden="true">
              {step.icon}
            </span>
            <h3>{step.title}</h3>
          </li>
        ))}
      </ol>
    </section>
  );
}

export default HowItWorks;
