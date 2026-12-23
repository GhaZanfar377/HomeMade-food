import { useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { FiClock, FiMapPin } from "react-icons/fi";
import FaqItem from "../components/contact/FaqItem";
import Loader from "../components/common/Loader";
import ErrorMessage from "../components/common/ErrorMessage";
import useFetch from "../hooks/useFetch";
import usePageTitle from "../hooks/usePageTitle";
import { getFaqs } from "../services/api";
import { buildWhatsAppLink } from "../utils/buildWhatsAppMessage";
import { contactInfo } from "../data/contactInfo";
import "./ContactPage.css";

function ContactPage() {
  usePageTitle("Contact");
  const [openId, setOpenId] = useState(null); // only one FAQ open
  const faqs = useFetch(getFaqs);

  const whatsappLink = buildWhatsAppLink(
    contactInfo.phone,
    "Hello, I have a question",
  );

  return (
    <div className="contact-page">
      <h1 className="contact-title">Contact us</h1>

      <div className="contact-layout">
        <div className="contact-info">
          <a
            className="contact-whatsapp"
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
          >
            <FaWhatsapp aria-hidden="true" /> Chat on WhatsApp
          </a>

          <section className="contact-section">
            <h2>
              <FiClock aria-hidden="true" /> Working hours
            </h2>
            <p>{contactInfo.workingHours}</p>
          </section>

          <section className="contact-section">
            <h2>
              <FiMapPin aria-hidden="true" /> Delivery areas
            </h2>
            <ul className="contact-tags">
              {contactInfo.deliveryAreas.map((area) => (
                <li className="contact-tag" key={area}>
                  {area}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section className="contact-section">
          <h2>Common questions</h2>
          {faqs.loading ? (
            <Loader text="Loading questions..." />
          ) : faqs.error ? (
            <ErrorMessage
              message={faqs.error}
              onRetry={() => window.location.reload()}
            />
          ) : (
            <div className="contact-faqs">
              {(faqs.data || []).map((faq) => (
                <FaqItem
                  key={faq.id}
                  question={faq.question}
                  answer={faq.answer}
                  isOpen={openId === faq.id}
                  onToggle={() => setOpenId(openId === faq.id ? null : faq.id)}
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default ContactPage;
