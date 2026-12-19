import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg bg-light shadow-sm">
      <div className="container">
        <Link to="/" className="navbar-brand d-flex align-items-center">
          <img src="/images/Logo.svg" alt="Little Lemon" height="40" />
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNav"
          aria-controls="mainNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="mainNav">
          <ul className="navbar-nav ms-auto gap-3">
            <li className="nav-item">
              <Link to="/" className="nav-link">
                Home
              </Link>
            </li>
            <li className="nav-item">
              <a href="#specials" className="nav-link">
                Menu
              </a>
            </li>
            <li className="nav-item">
              <Link to="/reserve" className="nav-link">
                Reservations
              </Link>
            </li>
            <li className="nav-item">
              <button className="btn btn-outline-secondary btn-sm">
                Login
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
