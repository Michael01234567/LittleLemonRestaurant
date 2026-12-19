import { useEffect, useRef } from "react";
import { Routes, Route, Link, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import HomePage from "./components/HomePage";
import ReservationPage from "./components/ReservationPage";
import ConfirmationPage from "./components/ConfirmationPage";
import Footer from "./components/Footer";

function NotFoundPage() {
  return (
    <section className="container py-5">
      <h1>Page Not Found</h1>
      <p>The page you requested does not exist.</p>
      <Link to="/" className="btn btn-success">Back Home</Link>
    </section>
  );
}

export default function App() {
  const { pathname, hash, key } = useLocation();
  const mainRef = useRef(null);

  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1));
    if (target) {
      target.scrollIntoView();
      target.focus({ preventScroll: true });
    } else {
      window.scrollTo(0, 0);
      mainRef.current?.focus({ preventScroll: true });
    }
  }, [pathname, hash, key]);

  return (
    <>
      <a href="#main-content" className="visually-hidden-focusable skip-link">Skip to main content</a>
      <Navbar />
      <main id="main-content" ref={mainRef} tabIndex={-1}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/reserve" element={<ReservationPage />} />
          <Route path="/confirmation" element={<ConfirmationPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
