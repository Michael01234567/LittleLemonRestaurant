import { useLocation, Link } from "react-router-dom";
import { isReservationSummary } from "../utils/reservations";

export default function ConfirmationPage() {
  const { state } = useLocation();
  const reservation = state?.reservation;

  if (!isReservationSummary(reservation)) {
    return (
      <section className="container py-5 confirmation-section">
        <h1 className="section-title mb-4">No Reservation Found</h1>
        <p>Please make a reservation first.</p>
        <Link to="/reserve" className="btn btn-warning mt-3">
          Go to Reservation
        </Link>
      </section>
    );
  }

  const { name, email, date, time, guests, occasion, seating } = reservation;

  return (
    <section className="container py-5 confirmation-section">
      <h1 className="section-title mb-4">Reservation Confirmed</h1>
      <p className="alert alert-info" role="status">
        Your reservation details have been recorded. Thank you.
      </p>
      <div className="confirmation-card p-4 mb-3">
        <p>
          <strong>Name:</strong> {name}
        </p>
        <p>
          <strong>Email:</strong> {email}
        </p>
        <p>
          <strong>Date:</strong> {date}
        </p>
        <p>
          <strong>Time:</strong> {time} (Chicago time)
        </p>
        <p>
          <strong>Guests:</strong> {guests}
        </p>
        <p>
          <strong>Occasion:</strong> {occasion || "—"}
        </p>
        <p className="mb-0">
          <strong>Seating:</strong>{" "}
          <span className="text-capitalize">{seating}</span>
        </p>
      </div>
      <Link to="/" className="btn btn-success mt-3">
        Back Home
      </Link>
    </section>
  );
}
