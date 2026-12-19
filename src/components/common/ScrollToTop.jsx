import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// Scrolls to the top every time the page (route) changes
// It shows nothing on screen
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default ScrollToTop;
