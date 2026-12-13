import Link from '../components/Link.jsx';
import { useStore } from '../StoreContext.jsx';
import { money } from '../utils/pricing.js';

const PAY_LABEL = { card: 'Credit / Debit Card', cod: 'Cash on Delivery', jazzcash: 'JazzCash / EasyPaisa', paypal: 'PayPal' };

export default function OrderSuccessPage() {
  const { lastOrder } = useStore();

  if (!lastOrder) {
    return (
      <div className="empty-state">
        <h3>No recent order</h3>
        <Link to="products" className="btn-elora">Continue Shopping</Link>
      </div>
    );
  }

  const { number, items, totals, address, payment } = lastOrder;

  return (
    <div className="order-success">
      <i className="bi bi-check-circle-fill check"></i>
      <h1>Thank you for your order!</h1>
      <p>Your order <strong>{number}</strong> has been placed. We'll email you the details shortly.</p>

      <div className="order-box">
        {items.map((i) => (
          <div className="order-line" key={i.name + i.size}>
            <span>{i.name} × {i.qty}</span><span>{money(i.price * i.qty)}</span>
          </div>
        ))}
        <hr />
        <div className="order-line"><span>Shipping</span><span>{totals.shipping === 0 ? 'Free' : money(totals.shipping)}</span></div>
        <div className="order-line"><span>Tax</span><span>{money(totals.tax)}</span></div>
        {totals.discount > 0 && <div className="order-line"><span>Discount</span><span>−{money(totals.discount)}</span></div>}
        <div className="order-line"><strong>Total</strong><strong>{money(totals.total)}</strong></div>
        <hr />
        <div className="order-line"><span>Payment</span><span>{PAY_LABEL[payment]}</span></div>
        <div className="order-line"><span>Ship to</span><span>{address.name}, {address.city}</span></div>
      </div>

      <Link to="products" className="btn-elora">Continue Shopping</Link>
    </div>
  );
}
