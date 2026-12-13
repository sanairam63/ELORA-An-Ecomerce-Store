import { useState } from 'react';

export default function Newsletter() {
  const [email, setEmail] = useState('');   // controlled input
  const [status, setStatus] = useState(''); // '' | 'ok' | 'error'

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setStatus('error');
    setStatus('ok');
    setEmail('');
  };

  return (
    <section className="newsletter">
      <div className="container text-center">
        <p className="eyebrow">Join the Circle</p>
        <h2>Enjoy 10% off your first order.</h2>
        <p className="newsletter-sub">Sign up for gentle reminders, rituals, and early access.</p>

        <form className="newsletter-form" onSubmit={handleSubmit} noValidate>
          <input type="email" placeholder="Your email address" value={email} onChange={(e) => { setEmail(e.target.value); setStatus(''); }} />
          <button type="submit" className="btn-elora">Subscribe</button>
        </form>
        {status === 'ok' && <p className="newsletter-msg">Thank you for subscribing to ELORA!</p>}
        {status === 'error' && <p className="newsletter-msg">Please enter a valid email address.</p>}
      </div>
    </section>
  );
}
