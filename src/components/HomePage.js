import { Link } from "react-router-dom";

export default function HomePage() {
  return (
    <>
      <section className="hero-section mt-4" id="home">
        <div className="container py-5">
          <div className="row align-items-center g-4">
            <div className="col-md-6">
              <h1 className="hero-title">Little Lemon</h1>
              <h2 className="hero-subtitle">Chicago</h2>
              <p className="hero-text">
                We are a family owned Mediterranean restaurant focused on
                traditional recipes served with a modern twist.
              </p>
              <Link to="/reserve" className="btn btn-warning hero-cta">
                Reserve a Table
              </Link>
            </div>
            <div className="col-md-6 text-center text-md-end">
              <img
                src="/images/restauranfood.jpg"
                alt="Featured Little Lemon dish"
                className="hero-img img-fluid"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="specials" className="py-5">
        <div className="container">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h2 className="section-title mb-0">This Week&apos;s Specials</h2>
            <button className="btn btn-success">Order Online</button>
          </div>
          <div className="row g-4">
            {[
              {
                title: "Greek Salad",
                price: "$12.99",
                img: "/images/greek salad.jpg",
              },
              {
                title: "Bruschetta",
                price: "$5.99",
                img: "/images/bruchetta.svg",
              },
              {
                title: "Lemon Dessert",
                price: "$4.99",
                img: "/images/lemon dessert.jpg",
              },
            ].map((item, index) => (
              <div className="col-md-4" key={index}>
                <article className="card special-card h-100">
                  <img
                    src={item.img}
                    className="card-img-top"
                    alt={item.title}
                  />
                  <div className="card-body d-flex flex-column">
                    <div className="d-flex justify-content-between mb-2">
                      <h3 className="card-title mb-0">{item.title}</h3>
                      <span className="price">{item.price}</span>
                    </div>
                    <p className="card-text flex-grow-1">
                      Delicious and fresh meal prepared daily using the best
                      ingredients.
                    </p>
                    <button className="btn btn-link p-0 mt-2">
                      Order Delivery
                    </button>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-5" id="about">
        <div className="container">
          <div className="row align-items-center g-4">
            <div className="col-md-6">
              <h2 className="section-title">About</h2>
              <p>
                Little Lemon is run by brothers Mario and Adrian who bring
                authentic Mediterranean flavors to Chicago. Our recipes are
                inspired by family traditions and modern culinary techniques.
              </p>
              <p>
                Choose from cozy indoor seating or our relaxed outdoor patio,
                perfect for evenings with friends and family.
              </p>
              <button className="btn btn-outline-success">Learn More</button>
            </div>
            <div className="col-md-6 text-center text-md-end">
              <img
                src="/images/Mario and Adrian A.jpg"
                className="img-fluid rounded-4"
                alt="Little Lemon owners"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-5" id="testimonials">
        <div className="container">
          <h2 className="section-title mb-4">Testimonials</h2>
          <div className="row g-4">
            {[
              {
                img: "/images/Customer 1.jpg",
                text: "Great food and wonderful atmosphere!",
                name: "Sarah",
              },
              {
                img: "/images/Customer 2.jpg",
                text: "Indoor and outdoor seating options are perfect for our family.",
                name: "Daniel",
              },
              {
                img: "/images/Customer 3.jpg",
                text: "Easy online reservation and very friendly staff.",
                name: "Rachel",
              },
            ].map((c, index) => (
              <div className="col-md-4" key={index}>
                <article className="testimonial-card h-100 text-center p-3">
                  <img
                    src={c.img}
                    alt={c.name}
                    className="rounded-circle mb-3 testimonial-avatar"
                  />
                  <p className="mb-2">"{c.text}"</p>
                  <strong>- {c.name} -</strong>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
