import { useState } from 'react';
import AuthShell from '../components/AuthShell.jsx';
import PasswordInput from '../components/PasswordInput.jsx';
import Link from '../components/Link.jsx';
import { useStore } from '../StoreContext.jsx';

export default function SignupPage() {
  const { signUp, navigate } = useStore();
  const [form, setForm] = useState({ fullName: '', email: '', password: '', confirm: '', terms: false, newsletter: true });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');

  const set = (name) => (e) => setForm({ ...form, [name]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const err = {};
    if (!form.fullName.trim()) err.fullName = 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) err.email = 'Enter a valid email address.';
    if (form.password.length < 8) err.password = 'Password must be at least 8 characters.';
    if (form.confirm !== form.password) err.confirm = 'Passwords do not match.';
    if (!form.terms) err.terms = 'You must accept the Terms and Privacy Policy.';
    setErrors(err);
    if (Object.keys(err).length) return;

    const result = signUp({ fullName: form.fullName.trim(), email: form.email.trim(), password: form.password });
    if (result) return setServerError(result);
    navigate('home');
  };

  return (
    <AuthShell
      variant="signup"
      eyebrow="Welcome to ELORA"
      title={<>Begin your<br /><em>ritual.</em></>}
      text="Join our circle and enjoy 10% off your first order, early access to new collections, and skincare wisdom worth keeping."
    >
      <p className="eyebrow">Create Account</p>
      <h1 className="auth-title">Sign up</h1>
      <p className="auth-sub">Already have an account? <Link to="login" className="auth-link">Sign in</Link></p>

      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        {serverError && <div className="form-alert error">{serverError}</div>}

        <div className="form-group">
          <label htmlFor="fullname" className="form-label-elora">Full Name</label>
          <input type="text" id="fullname" className={`input-elora ${errors.fullName ? 'is-invalid' : ''}`} placeholder="Your full name" value={form.fullName} onChange={set('fullName')} />
          {errors.fullName && <p className="field-error">{errors.fullName}</p>}
        </div>

        <div className="form-group">
          <label htmlFor="email" className="form-label-elora">Email Address</label>
          <input type="email" id="email" className={`input-elora ${errors.email ? 'is-invalid' : ''}`} placeholder="you@example.com" value={form.email} onChange={(e) => { set('email')(e); setServerError(''); }} />
          {errors.email && <p className="field-error">{errors.email}</p>}
        </div>

        <div className="form-group">
          <label htmlFor="password" className="form-label-elora">Password</label>
          <PasswordInput id="password" placeholder="Minimum 8 characters" value={form.password} onChange={set('password')} invalid={!!errors.password} />
          {errors.password && <p className="field-error">{errors.password}</p>}
        </div>

        <div className="form-group">
          <label htmlFor="confirm-password" className="form-label-elora">Confirm Password</label>
          <PasswordInput id="confirm-password" placeholder="Re-enter your password" value={form.confirm} onChange={set('confirm')} invalid={!!errors.confirm} />
          {errors.confirm && <p className="field-error">{errors.confirm}</p>}
        </div>

        <div className="form-check form-check-elora">
          <input className="form-check-input" type="checkbox" id="terms" checked={form.terms} onChange={set('terms')} />
          <label className="form-check-label" htmlFor="terms">
            I agree to the <a href="#" className="auth-link" onClick={(e) => e.preventDefault()}>Terms</a> and <a href="#" className="auth-link" onClick={(e) => e.preventDefault()}>Privacy Policy</a>
          </label>
        </div>
        {errors.terms && <p className="field-error" style={{ marginTop: -8, marginBottom: 12 }}>{errors.terms}</p>}

        <div className="form-check form-check-elora">
          <input className="form-check-input" type="checkbox" id="newsletter" checked={form.newsletter} onChange={set('newsletter')} />
          <label className="form-check-label" htmlFor="newsletter">Send me skincare rituals and offers</label>
        </div>

        <button type="submit" className="btn-elora btn-full">Create Account</button>

        <div className="auth-divider"><span>or continue with</span></div>
        <div className="social-login">
          <button type="button" className="btn-social"><i className="bi bi-google"></i> Google</button>
          <button type="button" className="btn-social"><i className="bi bi-facebook"></i> Facebook</button>
        </div>
      </form>
    </AuthShell>
  );
}
