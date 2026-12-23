import usePageTitle from "../hooks/usePageTitle";
import { Link } from "react-router-dom";
import { FaLeaf, FaUtensils, FaWhatsapp } from "react-icons/fa";
import "./AboutPage.css";

const promises = [
  {
    Icon: FaLeaf,
    title: "Fresh ingredients",
    text: "We cook with fresh items, not yesterday's leftovers.",
  },
  {
    Icon: FaUtensils,
    title: "Homemade taste",
    text: "Recipes made the way families make them.",
  },
  {
    Icon: FaWhatsapp,
    title: "Easy ordering",
    text: "Fill your cart and send the order on WhatsApp.",
  },
];

function AboutPage() {
  usePageTitle("About");

  return (
    <div className="container about-page">
      <h1>Our kitchen</h1>
      <p className="about-page__intro">
        Home Kitchen brings you desi food that tastes like home. No big
        restaurant, no drama, just food cooked with care.
      </p>

      <ul className="about-page__grid">
        {promises.map(({ Icon, title, text }) => (
          <li key={title} className="about-page__card">
            <Icon aria-hidden="true" />
            <h2>{title}</h2>
            <p>{text}</p>
          </li>
        ))}
      </ul>

      <Link to="/menu" className="btn btn-primary">
        See our menu
      </Link>
    </div>
  );
}

export default AboutPage;
