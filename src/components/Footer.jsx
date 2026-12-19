import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer-section py-5 mt-5 bg-light shadow-sm">
      <div className="container">
        <div className="row gy-4">
          <div className="footer-logo col-md-4 text-center text-md-start">
            <Link to="/">
              <img src="/images/Logo.svg" alt="Little Lemon home" height="50" />
            </Link>
          </div>
          <nav className="col-md-4" aria-label="Footer navigation">
            <h2 className="footer-title h5">Navigation</h2>
            <ul className="footer-list">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/#about">About</Link></li>
              <li><Link to="/#specials">Menu</Link></li>
              <li><Link to="/reserve">Reservations</Link></li>
            </ul>
          </nav>
          <div className="col-md-4">
            <h2 className="footer-title h5">Little Lemon</h2>
            <p className="mb-1">Chicago, Illinois</p>
            <p className="mb-0">Mediterranean restaurant</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
