import { useNavigate } from "react-router-dom";
import { Formik, Form, Field, ErrorMessage } from "formik";
import {
  createReservationSchema,
  getAvailableTimes,
  getRestaurantClock,
  occasions,
} from "../utils/reservations";

const initialValues = {
  date: "",
  seating: "",
  time: "",
  guests: 2,
  occasion: "",
  name: "",
  email: "",
};

function ValidationError({ name }) {
  return (
    <ErrorMessage name={name}>
      {(message) => (
        <div
          id={`${name}-error`}
          className="invalid-feedback d-block"
          role="alert"
        >
          {message}
        </div>
      )}
    </ErrorMessage>
  );
}

export default function ReservationPage() {
  const navigate = useNavigate();

  return (
    <section className="py-5 container reservation-section">
      <h1 className="section-title mb-4">Reserve a Table</h1>
      <p className="text-secondary">
        All reservation times are local to Chicago.
      </p>

      <Formik
        initialValues={initialValues}
        validationSchema={createReservationSchema()}
        onSubmit={(values, { setSubmitting }) => {
          const reservation = {
            ...values,
            name: values.name.trim(),
            email: values.email.trim(),
            guests: Number(values.guests),
          };
          setSubmitting(false);
          navigate("/confirmation", { state: { reservation } });
        }}
      >
        {({ values, errors, touched, setValues, isSubmitting }) => {
          const times = getAvailableTimes(values.date, values.seating);
          const inputProps = (name) => ({
            id: name,
            name,
            "aria-required": name !== "occasion",
            "aria-invalid": Boolean(touched[name] && errors[name]),
            "aria-describedby":
              touched[name] && errors[name] ? `${name}-error` : undefined,
          });
          const controlClass = (name, base = "form-control") =>
            `${base}${touched[name] && errors[name] ? " is-invalid" : ""}`;

          const changeAvailability = (name, value) => {
            const next = { ...values, [name]: value };
            if (
              !getAvailableTimes(next.date, next.seating).includes(next.time)
            ) {
              next.time = "";
            }
            setValues(next);
          };

          return (
            <Form className="row g-3" noValidate>
              <div className="col-12">
                <label htmlFor="date" className="form-label">
                  Date *
                </label>
                <Field
                  {...inputProps("date")}
                  type="date"
                  min={getRestaurantClock().date}
                  required
                  className={controlClass("date")}
                  onChange={(event) =>
                    changeAvailability("date", event.target.value)
                  }
                />
                <ValidationError name="date" />
              </div>

              <fieldset className="col-12">
                <legend className="form-label fs-6">Seating *</legend>
                <div className="d-flex flex-wrap gap-3">
                  {["indoor", "outdoor"].map((seating) => (
                    <label className="form-check" key={seating}>
                      <Field
                        {...inputProps("seating")}
                        id={`seating-${seating}`}
                        type="radio"
                        value={seating}
                        required
                        className="form-check-input"
                        onChange={(event) =>
                          changeAvailability("seating", event.target.value)
                        }
                      />
                      <span className="form-check-label text-capitalize">
                        {seating}
                      </span>
                    </label>
                  ))}
                </div>
                <ValidationError name="seating" />
              </fieldset>

              <div className="col-12">
                <label htmlFor="time" className="form-label">
                  Time *
                </label>
                <Field
                  {...inputProps("time")}
                  as="select"
                  className={controlClass("time", "form-select")}
                  disabled={!times.length}
                  required
                  aria-describedby={
                    touched.time && errors.time
                      ? "time-help time-error"
                      : "time-help"
                  }
                >
                  <option value="">Select time</option>
                  {times.map((time) => (
                    <option key={time} value={time}>
                      {time}
                    </option>
                  ))}
                </Field>
                <div id="time-help" className="form-text" aria-live="polite">
                  {!values.date || !values.seating
                    ? "Select a date and seating to see available times."
                    : times.length
                      ? "Choose an available time."
                      : "No times are available. Choose another date or seating option."}
                </div>
                <ValidationError name="time" />
              </div>

              <div className="col-12">
                <label htmlFor="guests" className="form-label">
                  Guests *
                </label>
                <Field
                  {...inputProps("guests")}
                  type="number"
                  className={controlClass("guests")}
                  min={1}
                  max={10}
                  step={1}
                  required
                />
                <ValidationError name="guests" />
              </div>

              <div className="col-12">
                <label htmlFor="occasion" className="form-label">
                  Occasion
                </label>
                <Field
                  {...inputProps("occasion")}
                  as="select"
                  className="form-select"
                >
                  <option value="">Select (optional)</option>
                  {occasions.map((occasion) => (
                    <option key={occasion}>{occasion}</option>
                  ))}
                </Field>
                <ValidationError name="occasion" />
              </div>

              <div className="col-12">
                <label htmlFor="name" className="form-label">
                  Name *
                </label>
                <Field
                  {...inputProps("name")}
                  autoComplete="name"
                  className={controlClass("name")}
                  required
                />
                <ValidationError name="name" />
              </div>

              <div className="col-12">
                <label htmlFor="email" className="form-label">
                  Email *
                </label>
                <Field
                  {...inputProps("email")}
                  type="email"
                  autoComplete="email"
                  className={controlClass("email")}
                  required
                />
                <ValidationError name="email" />
              </div>

              <div className="col-12 mt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn btn-warning fw-bold w-100"
                >
                  Confirm Reservation
                </button>
              </div>
            </Form>
          );
        }}
      </Formik>
    </section>
  );
}
