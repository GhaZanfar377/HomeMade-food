import { FaWhatsapp } from "react-icons/fa";
import cookProfile from "../../data/cookProfile.json";
import { buildWhatsAppLink } from "../../utils/buildWhatsAppMessage";
import "./WhatsAppButton.css";

function WhatsAppButton() {
  const link = buildWhatsAppLink(
    cookProfile.phone_whatsapp,
    "Hello, I want to order",
  );

  return (
    <a
      className="whatsapp-float"
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Order on WhatsApp"
      title="Order on WhatsApp"
    >
      <FaWhatsapp aria-hidden="true" />
    </a>
  );
}

export default WhatsAppButton;
