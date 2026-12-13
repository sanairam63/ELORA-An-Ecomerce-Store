import Link from './Link.jsx';

const dead = (e) => e.preventDefault();

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="row g-5">
          <div className="col-lg-4">
            <h3 className="footer-brand">ELORA</h3>
            <p className="footer-desc">Skincare, refined. Thoughtfully formulated, meticulously crafted.</p>
            <div className="footer-socials">
              <a href="#" onClick={dead}><i className="bi bi-instagram"></i></a>
              <a href="#" onClick={dead}><i className="bi bi-facebook"></i></a>
              <a href="#" onClick={dead}><i className="bi bi-twitter-x"></i></a>
              <a href="#" onClick={dead}><i className="bi bi-pinterest"></i></a>
            </div>
          </div>

          <div className="col-6 col-lg-2">
            <h4 className="footer-heading">Shop</h4>
            <ul className="footer-links">
              <li><Link to="products">All Products</Link></li>
              <li><Link to="products" params={{ category: 'Serums' }}>Serums</Link></li>
              <li><Link to="products" params={{ category: 'Moisturizers' }}>Moisturizers</Link></li>
              <li><Link to="products" params={{ category: 'Cleansers' }}>Cleansers</Link></li>
              <li><Link to="products" params={{ category: 'Gift Sets' }}>Gift Sets</Link></li>
            </ul>
          </div>

          <div className="col-6 col-lg-2">
            <h4 className="footer-heading">About</h4>
            <ul className="footer-links">
              {['Our Story', 'Ingredients', 'Sustainability', 'Journal'].map((t) => (
                <li key={t}><a href="#" onClick={dead}>{t}</a></li>
              ))}
            </ul>
          </div>

          <div className="col-6 col-lg-2">
            <h4 className="footer-heading">Help</h4>
            <ul className="footer-links">
              {['Contact', 'Shipping', 'Returns', 'FAQ'].map((t) => (
                <li key={t}><a href="#" onClick={dead}>{t}</a></li>
              ))}
            </ul>
          </div>

          <div className="col-6 col-lg-2">
            <h4 className="footer-heading">Account</h4>
            <ul className="footer-links">
              <li><Link to="login">Sign In</Link></li>
              <li><Link to="signup">Register</Link></li>
              <li><Link to="cart">Cart</Link></li>
              <li><a href="#" onClick={dead}>Track Order</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2025 ELORA. All rights reserved.</p>
          <div className="footer-legal">
            <a href="#" onClick={dead}>Privacy</a>
            <a href="#" onClick={dead}>Terms</a>
            <a href="#" onClick={dead}>Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
