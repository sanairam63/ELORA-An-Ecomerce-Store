import { useState } from 'react';
import Link from './Link.jsx';
import { useStore } from '../StoreContext.jsx';

export default function Navbar() {
  const { cartCount, user, signOut, page } = useStore();
  const [menuOpen, setMenuOpen] = useState(false); // state: mobile menu open/closed

  return (
    <nav className="navbar navbar-expand-lg navbar-light sticky-top elora-nav">
      <div className="container">
        <Link to="home" className="navbar-brand">ELORA</Link>

        <button className="navbar-toggler border-0" type="button" aria-label="Toggle menu" onClick={() => setMenuOpen(!menuOpen)}>
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className={`collapse navbar-collapse ${menuOpen ? 'show' : ''}`}>
          <ul className="navbar-nav mx-auto">
            <li className="nav-item">
              <Link to="products" className={`nav-link ${page.name === 'products' ? 'active' : ''}`} onClick={() => setMenuOpen(false)}>Shop</Link>
            </li>
            <li className="nav-item"><a className="nav-link" href="#" onClick={(e) => e.preventDefault()}>Collections</a></li>
            <li className="nav-item"><a className="nav-link" href="#" onClick={(e) => e.preventDefault()}>About</a></li>
            <li className="nav-item"><a className="nav-link" href="#" onClick={(e) => e.preventDefault()}>Journal</a></li>
          </ul>

          <div className="nav-actions">
            {user && <span className="nav-user">Hi, {user.fullName.split(' ')[0]}</span>}
            {user ? (
              <a href="#" className="nav-icon" title="Sign out" onClick={(e) => { e.preventDefault(); signOut(); }}>
                <i className="bi bi-box-arrow-right"></i>
              </a>
            ) : (
              <Link to="login" className="nav-icon" title="Account"><i className="bi bi-person"></i></Link>
            )}
            <Link to="cart" className="nav-icon position-relative" title="Cart">
              <i className="bi bi-bag"></i>
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
