import { useState } from 'react';
import AuthShell from '../components/AuthShell.jsx';
import PasswordInput from '../components/PasswordInput.jsx';
import Link from '../components/Link.jsx';
import { useStore } from '../StoreContext.jsx';

export default function LoginPage() {
  const { signIn, navigate } = useStore();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim() || !password) return setError('Please enter your email and password.');
    const result = signIn(email.trim(), password); // returns an error message or null
    if (result) return setError(result);
    navigate('home');
  };

  return (
    <AuthShell
      variant="login"
      eyebrow="Welcome Back"
      title={<>Your ritual<br /><em>awaits.</em></>}
      text="Sign in to track orders, save your favourite formulas, and pick up right where you left off."
    >
      <p className="eyebrow">Welcome Back</p>
      <h1 className="auth-title">Sign in</h1>
      <p className="auth-sub">New to ELORA? <Link to="signup" className="auth-link">Create an account</Link></p>

      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        {error && <div className="form-alert error">{error}</div>}

        <div className="form-group">
          <label htmlFor="email" className="form-label-elora">Email Address</label>
          <input type="email" id="email" className="input-elora" placeholder="you@example.com" value={email} onChange={(e) => { setEmail(e.target.value); setError(''); }} />
        </div>

        <div className="form-group">
          <div className="d-flex justify-content-between align-items-center">
            <label htmlFor="password" className="form-label-elora">Password</label>
            <a href="#" className="auth-link-small" onClick={(e) => e.preventDefault()}>Forgot password?</a>
          </div>
          <PasswordInput id="password" placeholder="Your password" value={password} onChange={(e) => { setPassword(e.target.value); setError(''); }} />
        </div>

        <div className="form-check form-check-elora">
          <input className="form-check-input" type="checkbox" id="remember" checked={remember} onChange={(e) => setRemember(e.target.checked)} />
          <label className="form-check-label" htmlFor="remember">Keep me signed in</label>
        </div>

        <button type="submit" className="btn-elora btn-full">Sign In</button>

        <div className="auth-divider"><span>or continue with</span></div>
        <div className="social-login">
          <button type="button" className="btn-social"><i className="bi bi-google"></i> Google</button>
          <button type="button" className="btn-social"><i className="bi bi-facebook"></i> Facebook</button>
        </div>
      </form>
    </AuthShell>
  );
}
