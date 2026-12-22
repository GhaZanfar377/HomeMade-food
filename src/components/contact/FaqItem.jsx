import { useId } from "react";
import { FiChevronDown } from "react-icons/fi";
import "./FaqItem.css";

function FaqItem({ question, answer, isOpen, onToggle }) {
  const answerId = useId(); // links the button to its answer

  return (
    <div className={`faq-item ${isOpen ? "open" : ""}`}>
      <button
        type="button"
        className="faq-question"
        aria-expanded={isOpen}
        aria-controls={answerId}
        onClick={onToggle}
      >
        {question}
        <FiChevronDown className="faq-icon" aria-hidden="true" />
      </button>

      <p className="faq-answer" id={answerId} hidden={!isOpen}>
        {answer}
      </p>
    </div>
  );
}

export default FaqItem;
