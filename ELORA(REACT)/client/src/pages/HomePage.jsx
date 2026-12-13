import Link from '../components/Link.jsx';
import ProductCard from '../components/ProductCard.jsx';
import Newsletter from '../components/Newsletter.jsx';
import { useStore } from '../StoreContext.jsx';

const TRUST = [
  { icon: 'bi-truck', title: 'Free Shipping', sub: 'On orders over $75' },
  { icon: 'bi-arrow-repeat', title: 'Easy Returns', sub: '30-day policy' },
  { icon: 'bi-patch-check', title: 'Clean Formulas', sub: 'Dermatologist tested' },
  { icon: 'bi-heart', title: 'Cruelty Free', sub: 'Never tested on animals' },
];

export default function HomePage() {
  const { products } = useStore();
  const featured = products.slice(0, 4);

  return (
    <>
      <section className="hero">
        <div className="container">
          <div className="row align-items-center min-vh-hero">
            <div className="col-lg-6 hero-text">
              <p className="eyebrow">New Collection · 2025</p>
              <h1>Skincare,<br /><em>refined.</em></h1>
              <p className="hero-sub">
                Thoughtfully formulated. Meticulously crafted. A ritual for skin that
                deserves nothing less than the extraordinary.
              </p>
              <div className="hero-buttons">
                <Link to="products" className="btn-elora">Shop Collection</Link>
                <a href="#" className="btn-link" onClick={(e) => e.preventDefault()}>Our Story <i className="bi bi-arrow-right"></i></a>
              </div>
            </div>
            <div className="col-lg-6">
              <div
                className="hero-image"
                style={{ background: "linear-gradient(135deg, rgba(176, 141, 87, 0.15), rgba(176, 141, 87, 0.25)), url('https://images.unsplash.com/photo-1556228720-195a672e8a03?w=900') center/cover" }}
              ></div>
            </div>
          </div>
        </div>
      </section>

      <section className="trust-bar">
        <div className="container">
          <div className="row text-center g-4">
            {TRUST.map((t) => (
              <div className="col-6 col-md-3" key={t.title}>
                <i className={`bi ${t.icon} trust-icon`}></i>
                <p className="trust-text">{t.title}<br /><span>{t.sub}</span></p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="featured py-5">
        <div className="container">
          <div className="section-head text-center">
            <p className="eyebrow">Bestsellers</p>
            <h2>Featured Rituals</h2>
            <p className="section-sub">The essentials our community reaches for, again and again.</p>
          </div>
          <div className="row g-4">
            {featured.map((p) => (
              <div className="col-6 col-lg-3" key={p.id}><ProductCard product={p} /></div>
            ))}
          </div>
          <div className="text-center mt-5">
            <Link to="products" className="btn-elora-outline">View All Products</Link>
          </div>
        </div>
      </section>

      <section className="story">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <div className="story-image" style={{ background: "url('https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=900') center/cover" }}></div>
            </div>
            <div className="col-lg-6">
              <p className="eyebrow">Our Philosophy</p>
              <h2 className="story-title">Beauty, without compromise.</h2>
              <p className="story-text">
                Every ELORA formula begins with a single question: what does skin truly need?
                No fillers. No noise. Just potent, proven ingredients — beautifully presented
                and thoughtfully made.
              </p>
              <p className="story-text">
                We believe skincare is a ritual, not a routine. A quiet moment of care.
                A return to yourself.
              </p>
              <a href="#" className="btn-link" onClick={(e) => e.preventDefault()}>Read Our Story <i className="bi bi-arrow-right"></i></a>
            </div>
          </div>
        </div>
      </section>

      <section className="quote-section">
        <div className="container text-center">
          <p className="quote-mark">"</p>
          <p className="quote-text">The most beautiful skin is skin that feels at home.</p>
          <p className="quote-author">— ELORA Philosophy</p>
        </div>
      </section>

      <Newsletter />
    </>
  );
}
