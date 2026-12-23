import { useLocation } from "react-router-dom";
import "./PageIntro.css";

// A new key on every page makes the animation play again
function PageIntro({ children }) {
  const { pathname } = useLocation();

  return (
    <div className="page-intro" key={pathname}>
      {children}
    </div>
  );
}

export default PageIntro;
