import { Link } from "react-router-dom";
import usePageTitle from "../hooks/usePageTitle";
import "./NotFoundPage.css";

function NotFoundPage() {
  usePageTitle("Page Not Found");

  return (
    <div className="container not-found">
      <div className="not-found-emoji">🍳</div>
      <h1>Oops! This page got burnt.</h1>
      <p>
        We looked everywhere in the kitchen, but we could not find this page.
        The good news: the food is still delicious!
      </p>
      <Link to="/menu" className="btn btn-primary">
        Go to Menu
      </Link>
    </div>
  );
}

export default NotFoundPage;
