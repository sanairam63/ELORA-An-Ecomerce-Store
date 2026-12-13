import { useState } from 'react';
import Link from '../components/Link.jsx';
import { useStore } from '../StoreContext.jsx';
import { SHIPPING_METHODS, calculateTotals, money } from '../utils/pricing.js';

const PROVINCES = ['Punjab', 'Sindh', 'Khyber Pakhtunkhwa', 'Balochistan', 'Islamabad Capital Territory', 'Gilgit-Baltistan', 'Azad Kashmir'];
const COUNTRIES = ['Pakistan', 'United Arab Emirates', 'United Kingdom', 'United States'];
const PAYMENTS = [
  { id: 'card', title: 'Credit / Debit Card' },
  { id: 'cod', title: 'Cash on Delivery', icon: 'bi-cash-coin', hint: 'Pay in cash when your order arrives.' },
  { id: 'jazzcash', title: 'JazzCash / EasyPaisa', icon: 'bi-phone', hint: 'A payment request will be sent to your mobile.' },
  { id: 'paypal', title: 'PayPal', hint: "You'll be redirected to PayPal to complete payment." },
];

export default function CheckoutPage() {
  const { cartLines, subtotal, coupon, removeCoupon, placeOrder, user } = useStore();

  // ---------- STATE ----------
  const [form, setForm] = useState({
    email: user ? user.email : '', phone: '', updates: true,
    firstName: user ? user.fullName.split(' ')[0] : '', lastName: user ? user.fullName.split(' ').slice(1).join(' ') : '',
    address: '', address2: '', city: '', postal: '', province: '', country: 'Pakistan', saveAddress: false,
  });
  const [shippingMethod, setShippingMethod] = useState('standard');
  const [payment, setPayment] = useState('card');
  const [card, setCard] = useState({ number: '', expiry: '', cvc: '', name: '' });
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState({});

  const totals = calculateTotals(subtotal, coupon, shippingMethod);

  // update one field of the form object
  const set = (name) => (e) => setForm({ ...form, [name]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });
  const setCardField = (name) => (e) => setCard({ ...card, [name]: e.target.value });

  const validate = () => {
    const e = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email address.';
    if (form.phone.replace(/\D/g, '').length < 10) e.phone = 'Enter a valid phone number.';
    ['firstName', 'lastName', 'address', 'city', 'postal'].forEach((f) => { if (!form[f].trim()) e[f] = 'This field is required.'; });
    if (!form.province) e.province = 'Select a province.';
    if (payment === 'card') {
      if (card.number.replace(/\s/g, '').length < 12) e.cardNumber = 'Enter a valid card number.';
      if (!/^\d{2}\s?\/\s?\d{2}$/.test(card.expiry)) e.expiry = 'Use MM / YY.';
      if (!/^\d{3,4}$/.test(card.cvc)) e.cvc = 'Enter the 3 or 4 digit code.';
      if (!card.name.trim()) e.cardName = 'Enter the name on the card.';
    }
    return e;
  };

  const handlePlaceOrder = () => {
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length > 0) return window.scrollTo({ top: 0, behavior: 'smooth' });
    placeOrder({
      shippingMethod, payment, notes,
      customer: { email: form.email, phone: form.phone },
      address: { name: `${form.firstName} ${form.lastName}`, line1: form.address, line2: form.address2, city: form.city, postal: form.postal, province: form.province, country: form.country },
    });
  };

  // small helpers that return JSX (called as functions so inputs keep focus while typing)
  const text = (name, label, placeholder, type = 'text') => (
    <div className="form-group">
      <label htmlFor={name} className="form-label-elora">{label}</label>
      <input type={type} id={name} className={`input-elora ${errors[name] ? 'is-invalid' : ''}`} placeholder={placeholder} value={form[name]} onChange={set(name)} />
      {errors[name] && <p className="field-error">{errors[name]}</p>}
    </div>
  );

  if (cartLines.length === 0) {
    return (
      <>
        <nav className="checkout-nav">
          <div className="container d-flex justify-content-between align-items-center">
            <Link to="home" className="auth-brand">ELORA</Link>
          </div>
        </nav>
        <div className="empty-state">
          <i className="bi bi-bag"></i>
          <h3>Your bag is empty</h3>
          <p>Add something to your bag before checking out.</p>
          <Link to="products" className="btn-elora">Continue Shopping</Link>
        </div>
      </>
    );
  }

  return (
    <>
      <nav className="checkout-nav">
        <div className="container d-flex justify-content-between align-items-center">
          <Link to="home" className="auth-brand">ELORA</Link>
          <p className="checkout-nav-note"><i className="bi bi-lock-fill"></i> Secure Checkout</p>
        </div>
      </nav>

      <div className="checkout-progress">
        <div className="container">
          <div className="progress-steps">
            <div className="step done"><span className="step-num"><i className="bi bi-check-lg"></i></span><span className="step-label">Bag</span></div>
            <div className="step-line done"></div>
            <div className="step active"><span className="step-num">2</span><span className="step-label">Information</span></div>
            <div className="step-line"></div>
            <div className="step"><span className="step-num">3</span><span className="step-label">Payment</span></div>
            <div className="step-line"></div>
            <div className="step"><span className="step-num">4</span><span className="step-label">Confirm</span></div>
          </div>
        </div>
      </div>

      <section className="checkout-section">
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-7">
              {Object.keys(errors).length > 0 && <div className="form-alert error">Please fix the highlighted fields below.</div>}

              {!user && (
                <div className="checkout-banner">
                  <i className="bi bi-person-circle"></i>
                  <p>Already have an account? <Link to="login" className="auth-link">Sign in</Link> for faster checkout.</p>
                </div>
              )}

              <div className="checkout-block">
                <div className="checkout-block-head"><h3 className="checkout-block-title"><span className="step-badge">1</span> Contact Information</h3></div>
                <div className="checkout-form">
                  {text('email', 'Email Address', 'you@example.com', 'email')}
                  {text('phone', 'Phone Number', '+92 300 1234567', 'tel')}
                  <div className="form-check form-check-elora">
                    <input className="form-check-input" type="checkbox" id="updates" checked={form.updates} onChange={set('updates')} />
                    <label className="form-check-label" htmlFor="updates">Send me order updates and skincare rituals</label>
                  </div>
                </div>
              </div>

              <div className="checkout-block">
                <div className="checkout-block-head"><h3 className="checkout-block-title"><span className="step-badge">2</span> Shipping Address</h3></div>
                <div className="checkout-form">
                  <div className="form-row-2">{text('firstName', 'First Name', 'Sana')}{text('lastName', 'Last Name', 'Iram')}</div>
                  {text('address', 'Address', 'House 12, Street 4, F-7/2')}
                  {text('address2', 'Apartment, suite, etc. (optional)', 'Apt 3B')}
                  <div className="form-row-2">{text('city', 'City', 'Islamabad')}{text('postal', 'Postal Code', '44000')}</div>
                  <div className="form-row-2">
                    <div className="form-group">
                      <label htmlFor="province" className="form-label-elora">Province</label>
                      <select id="province" className={`input-elora select-elora ${errors.province ? 'is-invalid' : ''}`} value={form.province} onChange={set('province')}>
                        <option value="">Select Province</option>
                        {PROVINCES.map((p) => <option key={p}>{p}</option>)}
                      </select>
                      {errors.province && <p className="field-error">{errors.province}</p>}
                    </div>
                    <div className="form-group">
                      <label htmlFor="country" className="form-label-elora">Country</label>
                      <select id="country" className="input-elora select-elora" value={form.country} onChange={set('country')}>
                        {COUNTRIES.map((c) => <option key={c}>{c}</option>)}
                      </select>
                    </div>
                  </div>
                  <div className="form-check form-check-elora">
                    <input className="form-check-input" type="checkbox" id="saveAddress" checked={form.saveAddress} onChange={set('saveAddress')} />
                    <label className="form-check-label" htmlFor="saveAddress">Save this address for next time</label>
                  </div>
                </div>
              </div>

              <div className="checkout-block">
                <div className="checkout-block-head"><h3 className="checkout-block-title"><span className="step-badge">3</span> Shipping Method</h3></div>
                <div className="shipping-options">
                  {SHIPPING_METHODS.map((m) => {
                    const price = calculateTotals(subtotal, coupon, m.id).shipping;
                    return (
                      <label className="shipping-option" key={m.id}>
                        <input type="radio" name="shipping" value={m.id} checked={shippingMethod === m.id} onChange={() => setShippingMethod(m.id)} />
                        <div className="shipping-option-content">
                          <div className="shipping-option-info"><strong>{m.label}</strong><span>{m.eta}</span></div>
                          <span className="shipping-price">{price === 0 ? 'Free' : money(price)}</span>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>

              <div className="checkout-block">
                <div className="checkout-block-head">
                  <h3 className="checkout-block-title"><span className="step-badge">4</span> Payment Method</h3>
                  <div className="payment-secure"><i className="bi bi-lock-fill"></i> 100% Secure</div>
                </div>
                <div className="payment-options">
                  {PAYMENTS.map((p) => (
                    <label className="payment-option" key={p.id}>
                      <input type="radio" name="payment" value={p.id} checked={payment === p.id} onChange={() => setPayment(p.id)} />
                      <div className="payment-option-content">
                        <div className="payment-option-head">
                          <strong>{p.title}</strong>
                          {p.id === 'card' && <div className="payment-brands"><span>VISA</span><span>MC</span><span>AMEX</span></div>}
                          {p.id === 'paypal' && <span className="payment-brand-paypal">PayPal</span>}
                          {p.icon && <i className={`bi ${p.icon} payment-icon-sm`}></i>}
                        </div>
                        {p.hint && <p className="payment-hint">{p.hint}</p>}
                        {p.id === 'card' && payment === 'card' && (
                          <div className="card-fields" style={{ display: 'block' }}>
                            <div className="form-group">
                              <label className="form-label-elora">Card Number</label>
                              <input type="text" className={`input-elora ${errors.cardNumber ? 'is-invalid' : ''}`} placeholder="1234 5678 9012 3456" value={card.number} onChange={setCardField('number')} />
                              {errors.cardNumber && <p className="field-error">{errors.cardNumber}</p>}
                            </div>
                            <div className="form-row-2">
                              <div className="form-group">
                                <label className="form-label-elora">Expiry Date</label>
                                <input type="text" className={`input-elora ${errors.expiry ? 'is-invalid' : ''}`} placeholder="MM / YY" value={card.expiry} onChange={setCardField('expiry')} />
                                {errors.expiry && <p className="field-error">{errors.expiry}</p>}
                              </div>
                              <div className="form-group">
                                <label className="form-label-elora">CVC</label>
                                <input type="text" className={`input-elora ${errors.cvc ? 'is-invalid' : ''}`} placeholder="123" value={card.cvc} onChange={setCardField('cvc')} />
                                {errors.cvc && <p className="field-error">{errors.cvc}</p>}
                              </div>
                            </div>
                            <div className="form-group">
                              <label className="form-label-elora">Name on Card</label>
                              <input type="text" className={`input-elora ${errors.cardName ? 'is-invalid' : ''}`} placeholder="Sana Iram" value={card.name} onChange={setCardField('name')} />
                              {errors.cardName && <p className="field-error">{errors.cardName}</p>}
                            </div>
                          </div>
                        )}
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              <div className="checkout-block">
                <div className="checkout-block-head"><h3 className="checkout-block-title">Order Notes (optional)</h3></div>
                <textarea className="input-elora textarea-elora" rows="3" placeholder="Special instructions for your order..." value={notes} onChange={(e) => setNotes(e.target.value)}></textarea>
              </div>
            </div>

            {/* ===== SUMMARY ===== */}
            <div className="col-lg-5">
              <div className="checkout-summary">
                <h3 className="summary-title">Order Summary</h3>

                <div className="checkout-items">
                  {cartLines.map((l) => (
                    <div className="checkout-item" key={l.key}>
                      <div className="checkout-item-thumb" style={{ background: `url('${l.product.image.replace('w=800', 'w=200')}') center/cover` }}>
                        <span className="item-qty-badge">{l.qty}</span>
                      </div>
                      <div className="checkout-item-info">
                        <p className="checkout-item-name">{l.product.name}</p>
                        <p className="checkout-item-variant">{l.size}</p>
                      </div>
                      <span className="checkout-item-price">{money(l.product.price * l.qty)}</span>
                    </div>
                  ))}
                </div>

                {coupon && (
                  <div className="coupon-applied">
                    <div className="coupon-tag"><i className="bi bi-tag-fill"></i> {coupon}</div>
                    <button className="coupon-remove" onClick={removeCoupon}>×</button>
                  </div>
                )}

                <div className="summary-rows">
                  <div className="summary-row"><span>Subtotal</span><span>{money(totals.subtotal)}</span></div>
                  <div className="summary-row"><span>Shipping</span>{totals.shipping === 0 ? <span className="free-tag">Free</span> : <span>{money(totals.shipping)}</span>}</div>
                  <div className="summary-row"><span>Tax (estimated)</span><span>{money(totals.tax)}</span></div>
                  {coupon && <div className="summary-row discount-row"><span>Discount (10%)</span><span>−{money(totals.discount)}</span></div>}
                </div>

                <hr className="summary-divider" />
                <div className="summary-total"><span>Total</span><span className="total-amount">{money(totals.total)}</span></div>

                <button className="btn-elora btn-full btn-place-order" onClick={handlePlaceOrder}><i className="bi bi-lock-fill"></i> Place Order</button>
                <Link to="cart" className="back-to-cart"><i className="bi bi-arrow-left"></i> Return to Bag</Link>

                <div className="checkout-trust">
                  <div className="trust-item"><i className="bi bi-shield-check"></i><span>Secure SSL encryption</span></div>
                  <div className="trust-item"><i className="bi bi-arrow-repeat"></i><span>30-day easy returns</span></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
