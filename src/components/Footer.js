export default function Footer() {
  return (
    <footer className="footer-section py-5 mt-5 bg-light shadow-sm">
      <div className="container">
        <div className="row gy-4">
          <div className="footer-logo col-md-3 text-center text-md-start">
            <img
              src="/images/Logo.svg"
              alt="Little Lemon Logo"
              style={{ height: "50px" }}
            />
          </div>

          <div className="col-md-3">
            <h5 className="footer-title">Doormat Navigation</h5>
            <ul className="footer-list">
              <li>Home</li>
              <li>About</li>
              <li>Menu</li>
              <li>Reservations</li>
              <li>Order Online</li>
              <li>Login</li>
            </ul>
          </div>

          <div className="col-md-3">
            <h5 className="footer-title">Contact</h5>
            <ul className="footer-list">
              <li>Address</li>
              <li>Phone Number</li>
              <li>Email</li>
            </ul>
          </div>

          <div className="col-md-3">
            <h5 className="footer-title">Social Media Links</h5>
            <ul className="footer-list">
              <li>Facebook</li>
              <li>Instagram</li>
              <li>Twitter</li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
