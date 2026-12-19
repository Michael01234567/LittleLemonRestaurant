import { useNavigate } from "react-router-dom";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

export default function ReservationPage() {
  const navigate = useNavigate();

  const times = {
    indoor: ["17:00", "18:00", "19:00", "20:00"],
    outdoor: ["18:00", "19:00", "21:00", "22:00"],
  };

  const schema = Yup.object({
    date: Yup.string().required("Required"),
    seating: Yup.string().required("Required"),
    time: Yup.string().required("Required"),
    guests: Yup.number()
      .min(1, "Minimum 1 guest")
      .max(10, "Maximum 10 guests")
      .required("Required"),
    name: Yup.string().required("Required"),
    email: Yup.string().email("Invalid email").required("Required"),
    occasion: Yup.string(),
  });

  return (
    <section className="py-5 container reservation-section">
      <h1 className="section-title mb-4">Reserve a Table</h1>

      <Formik
        initialValues={{
          date: "",
          seating: "",
          time: "",
          guests: 2,
          occasion: "",
          name: "",
          email: "",
        }}
        validationSchema={schema}
        onSubmit={(values) =>
          navigate("/confirmation", { state: { reservation: values } })
        }
      >
        {({ values }) => (
          <Form className="row g-3">
            <div className="col-12">
              <label className="form-label">Date *</label>
              <Field type="date" name="date" className="form-control" />
              <ErrorMessage
                name="date"
                component="div"
                className="text-danger small"
              />
            </div>

            <div className="col-12">
              <label className="form-label d-block">Seating *</label>
              <div className="d-flex gap-3">
                <label>
                  <Field type="radio" name="seating" value="indoor" /> Indoor
                </label>
                <label>
                  <Field type="radio" name="seating" value="outdoor" /> Outdoor
                </label>
              </div>
              <ErrorMessage
                name="seating"
                component="div"
                className="text-danger small"
              />
            </div>

            <div className="col-12">
              <label className="form-label">Time *</label>
              <Field as="select" name="time" className="form-select">
                <option value="">Select time</option>
                {values.seating &&
                  times[values.seating].map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
              </Field>
              <ErrorMessage
                name="time"
                component="div"
                className="text-danger small"
              />
            </div>

            <div className="col-12">
              <label className="form-label">Guests *</label>
              <Field
                type="number"
                name="guests"
                className="form-control"
                min="1"
                max="10"
              />
              <ErrorMessage
                name="guests"
                component="div"
                className="text-danger small"
              />
            </div>

            <div className="col-12">
              <label className="form-label">Occasion</label>
              <Field as="select" name="occasion" className="form-select">
                <option value="">Select</option>
                <option value="Birthday">Birthday</option>
                <option value="Anniversary">Anniversary</option>
                <option value="Casual Dinner">Casual Dinner</option>
              </Field>
            </div>

            <div className="col-12">
              <label className="form-label">Name *</label>
              <Field name="name" className="form-control" />
              <ErrorMessage
                name="name"
                component="div"
                className="text-danger small"
              />
            </div>

            <div className="col-12">
              <label className="form-label">Email *</label>
              <Field name="email" className="form-control" />
              <ErrorMessage
                name="email"
                component="div"
                className="text-danger small"
              />
            </div>

            <div className="col-12 mt-2">
              <button type="submit" className="btn btn-warning fw-bold w-100">
                Confirm Reservation
              </button>
            </div>

            <p className="small mt-2">
              You will receive a confirmation email shortly.
            </p>
          </Form>
        )}
      </Formik>
    </section>
  );
}
