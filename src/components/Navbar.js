import { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";

const links = [
  { to: "/", text: "Home" },
  { to: "/#specials", text: "Menu" },
  { to: "/#about", text: "About" },
  { to: "/reserve", text: "Reservations" },
];

export default function Navbar() {
  const location = useLocation();
  // Keying the menu by location closes it on navigation, including Back.
  return <Navigation key={location.key} />;
}

function Navigation() {
  const [expanded, setExpanded] = useState(false);
  return (
    <nav className="navbar navbar-expand-lg bg-light shadow-sm" aria-label="Main navigation">
      <div className="container">
        <Link to="/" className="navbar-brand d-flex align-items-center" onClick={() => setExpanded(false)}>
          <img src="/images/Logo.svg" alt="Little Lemon home" height="40" />
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          aria-controls="mainNav"
          aria-expanded={expanded}
          aria-label="Toggle navigation"
          onClick={() => setExpanded((open) => !open)}
        >
          <span className="navbar-toggler-icon" />
        </button>
        <div className={`collapse navbar-collapse${expanded ? " show" : ""}`} id="mainNav">
          <ul className="navbar-nav ms-auto gap-lg-3">
            {links.map(({ to, text }) => (
              <li className="nav-item" key={text}>
                {to.includes("#") ? (
                  <Link to={to} className="nav-link" onClick={() => setExpanded(false)}>{text}</Link>
                ) : (
                  <NavLink end={to === "/"} to={to} className="nav-link" onClick={() => setExpanded(false)}>{text}</NavLink>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}
