import Link from './Link.jsx';

// Shared layout of the Login / Signup pages (left image + right form)
export default function AuthShell({ variant, eyebrow, title, text, children }) {
  const image =
    variant === 'login'
      ? 'https://images.unsplash.com/photo-1612817288484-6f916006741a?w=900'
      : 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=900';

  return (
    <>
      <nav className="auth-nav">
        <div className="container d-flex justify-content-between align-items-center">
          <Link to="home" className="auth-brand">ELORA</Link>
          <Link to="home" className="auth-back"><i className="bi bi-arrow-left"></i> Back to Store</Link>
        </div>
      </nav>

      <div className="auth-wrapper">
        <div className="auth-container">
          <div
            className={`auth-image auth-image-${variant}`}
            style={{ background: `linear-gradient(180deg, rgba(44, 38, 32, 0.35) 0%, rgba(44, 38, 32, 0.75) 100%), url('${image}') center/cover` }}
          >
            <div className="auth-image-content">
              <p className="auth-eyebrow">{eyebrow}</p>
              <h2 className="auth-image-title">{title}</h2>
              <p className="auth-image-text">{text}</p>
            </div>
          </div>

          <div className="auth-form-wrap">
            <div className="auth-form-inner">{children}</div>
          </div>
        </div>
      </div>

      <footer className="auth-footer">
        <div className="container text-center"><p>© 2025 ELORA · Skincare, refined.</p></div>
      </footer>
    </>
  );
}
