import { useState } from 'react';
import Link from '../components/Link.jsx';
import { useStore } from '../StoreContext.jsx';
import { FREE_SHIPPING_THRESHOLD, calculateTotals, money } from '../utils/pricing.js';

export default function CartPage() {
  const { cartLines, subtotal, coupon, updateQty, removeFromCart, clearCart, applyCoupon, removeCoupon, navigate } = useStore();

  // local state: what the user typed in the coupon box + the result message
  const [code, setCode] = useState('');
  const [couponMsg, setCouponMsg] = useState(null); // { ok, message }

  const totals = calculateTotals(subtotal, coupon);
  const remaining = Math.max(FREE_SHIPPING_THRESHOLD - subtotal, 0);

  const handleApply = () => {
    setCouponMsg(applyCoupon(code));
    setCode('');
  };

  return (
    <>
      <section className="cart-header">
        <div className="container">
          <p className="eyebrow">Your Bag</p>
          <h1 className="page-title">Shopping Cart</h1>
          <p className="page-sub">Review your selected items before checkout.</p>
        </div>
      </section>

      <section className="cart-section">
        <div className="container">
          {cartLines.length === 0 ? (
            <div className="empty-state">
              <i className="bi bi-bag"></i>
              <h3>Your bag is empty</h3>
              <p>Looks like you haven't added anything yet.</p>
              <Link to="products" className="btn-elora">Start Shopping</Link>
            </div>
          ) : (
            <div className="row g-5">
              <div className="col-lg-8">
                <div className="cart-items-wrap">
                  <div className="cart-header-row">
                    <span className="col-product">Product</span>
                    <span className="col-price">Price</span>
                    <span className="col-qty">Quantity</span>
                    <span className="col-total">Total</span>
                    <span className="col-remove"></span>
                  </div>

                  {cartLines.map((line) => (
                    <div className="cart-item" key={line.key}>
                      <div className="cart-product">
                        <div className="cart-thumb" style={{ background: `url('${line.product.image.replace('w=800', 'w=300')}') center/cover` }}></div>
                        <div className="cart-product-info">
                          <p className="cart-cat">{line.product.category}</p>
                          <h3 className="cart-name"><Link to="product" id={line.product.id}>{line.product.name}</Link></h3>
                          <p className="cart-variant">Size: {line.size}</p>
                        </div>
                      </div>
                      <div className="cart-price">{money(line.product.price)}</div>
                      <div className="cart-qty">
                        <button className="qty-btn" aria-label="Decrease" onClick={() => updateQty(line.key, line.qty - 1)}>−</button>
                        <input type="text" value={line.qty} className="qty-input" readOnly />
                        <button className="qty-btn" aria-label="Increase" onClick={() => updateQty(line.key, line.qty + 1)}>+</button>
                      </div>
                      <div className="cart-subtotal">{money(line.product.price * line.qty)}</div>
                      <button className="cart-remove" aria-label="Remove item" onClick={() => removeFromCart(line.key)}><i className="bi bi-x-lg"></i></button>
                    </div>
                  ))}
                </div>

                <div className="cart-actions">
                  <Link to="products" className="btn-continue"><i className="bi bi-arrow-left"></i> Continue Shopping</Link>
                  <button className="btn-update-cart" onClick={clearCart}><i className="bi bi-trash"></i> Clear Bag</button>
                </div>

                <div className="coupon-box">
                  <h4 className="coupon-title">Have a promo code?</h4>
                  <div className="coupon-form">
                    <input type="text" placeholder="Enter coupon code" className="coupon-input" value={code} onChange={(e) => setCode(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handleApply()} />
                    <button className="btn-coupon" onClick={handleApply}>Apply</button>
                  </div>
                  {couponMsg && <div className={`form-alert ${couponMsg.ok ? 'success' : 'error'}`} style={{ marginTop: 12, marginBottom: 0 }}>{couponMsg.message}</div>}
                </div>
              </div>

              <div className="col-lg-4">
                <div className="order-summary">
                  <h3 className="summary-title">Order Summary</h3>

                  <div className="shipping-progress">
                    <p className="shipping-msg">
                      <i className="bi bi-truck"></i>{' '}
                      {remaining > 0 ? <>You're <strong>{money(remaining)}</strong> away from free shipping</> : <>You've unlocked <strong>free shipping</strong>!</>}
                    </p>
                    <div className="progress-bar-elora">
                      <div className="progress-fill" style={{ width: `${Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100)}%` }}></div>
                    </div>
                  </div>

                  <div className="summary-rows">
                    <div className="summary-row"><span>Subtotal</span><span>{money(totals.subtotal)}</span></div>
                    <div className="summary-row">
                      <span>Shipping</span>
                      {totals.shipping === 0 ? <span className="free-tag">Free</span> : <span>{money(totals.shipping)}</span>}
                    </div>
                    <div className="summary-row"><span>Tax (estimated)</span><span>{money(totals.tax)}</span></div>
                    {coupon && (
                      <div className="summary-row discount-row">
                        <span>Discount ({coupon}) <button className="btn-link-plain" onClick={removeCoupon} title="Remove code">×</button></span>
                        <span>−{money(totals.discount)}</span>
                      </div>
                    )}
                  </div>

                  <hr className="summary-divider" />
                  <div className="summary-total"><span>Total</span><span className="total-amount">{money(totals.total)}</span></div>

                  <button className="btn-elora btn-full btn-checkout" onClick={() => navigate('checkout')}>
                    Proceed to Checkout <i className="bi bi-arrow-right"></i>
                  </button>

                  <div className="summary-trust">
                    <div className="trust-item"><i className="bi bi-lock"></i><span>Secure checkout</span></div>
                    <div className="trust-item"><i className="bi bi-arrow-repeat"></i><span>30-day returns</span></div>
                  </div>

                  <div className="payment-methods">
                    <p className="payment-label">We Accept</p>
                    <div className="payment-icons">
                      {['VISA', 'MC', 'AMEX', 'PayPal'].map((p) => <span className="payment-icon" key={p}>{p}</span>)}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
