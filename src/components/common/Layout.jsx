import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import ScrollToTop from "./ScrollToTop";
import "./Layout.css";
import PageIntro from "./PageIntro";
import WhatsAppButton from "./WhatsAppButton";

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
      <WhatsAppButton />
    </div>
  );
}

export default Layout;
