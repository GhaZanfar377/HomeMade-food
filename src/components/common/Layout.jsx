import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import ScrollToTop from "./ScrollToTop";
import "./Layout.css";
import PageIntro from "./PageIntro";

// Every page is shown inside <Outlet />
function Layout() {
  return (
    <div className="layout">
      <ScrollToTop />
      <Navbar />
      <main className="layout-main">
        <PageIntro>
          <Outlet />
        </PageIntro>
      </main>
      <Footer />
    </div>
  );
}

export default Layout;
