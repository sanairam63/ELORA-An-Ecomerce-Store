import { useEffect, useState } from 'react';
import { StoreContext } from './StoreContext.jsx';
import { products, initialReviews } from './data/products.js';
import { COUPONS, calculateTotals } from './utils/pricing.js';

import AnnounceBar from './components/AnnounceBar.jsx';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import Toast from './components/Toast.jsx';

import HomePage from './pages/HomePage.jsx';
import ProductsPage from './pages/ProductsPage.jsx';
import ProductDetailPage from './pages/ProductDetailPage.jsx';
import CartPage from './pages/CartPage.jsx';
import CheckoutPage from './pages/CheckoutPage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import SignupPage from './pages/SignupPage.jsx';
import OrderSuccessPage from './pages/OrderSuccessPage.jsx';

// pages that use their own minimal header instead of the store navbar/footer
const BARE_PAGES = ['login', 'signup', 'checkout'];

export default function App() {
  // ---------- STATE ----------
  const [page, setPage] = useState({ name: 'home', id: null, params: null }); // which "page" is showing
  const [cart, setCart] = useState([]);          // [{ key, productId, size, qty }]
  const [coupon, setCoupon] = useState('');      // applied promo code ('' = none)
  const [users, setUsers] = useState([]);        // registered accounts (in memory for now)
  const [user, setUser] = useState(null);        // logged-in user
  const [reviews, setReviews] = useState(initialReviews); // { productId: [review, ...] }
  const [lastOrder, setLastOrder] = useState(null);
  const [toast, setToast] = useState('');

  // hide the toast after 2.2 seconds
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(''), 2200);
    return () => clearTimeout(t);
  }, [toast]);

  // the old CSS styles <body> differently for auth and checkout pages
  useEffect(() => {
    document.body.className = page.name === 'checkout' ? 'checkout-page' : page.name === 'login' || page.name === 'signup' ? 'auth-page' : '';
    window.scrollTo(0, 0);
  }, [page]);

  // ---------- DERIVED VALUES ----------
  const cartLines = cart.map((l) => ({ ...l, product: products.find((p) => p.id === l.productId) }));
  const cartCount = cart.reduce((n, l) => n + l.qty, 0);
  const subtotal = cartLines.reduce((sum, l) => sum + l.product.price * l.qty, 0);

  // ---------- ACTIONS ----------
  const navigate = (name, id = null, params = null) => setPage({ name, id, params });

  const addToCart = (product, qty = 1, size = '50 ml', silent = false) => {
    const key = `${product.id}|${size}`;
    setCart((prev) => {
      const exists = prev.find((l) => l.key === key);
      if (exists) return prev.map((l) => (l.key === key ? { ...l, qty: l.qty + qty } : l));
      return [...prev, { key, productId: product.id, size, qty }];
    });
    if (!silent) setToast(`${product.name} added to your bag`);
  };

  const updateQty = (key, qty) => {
    if (qty < 1) return;
    setCart((prev) => prev.map((l) => (l.key === key ? { ...l, qty: Math.min(qty, 20) } : l)));
  };
  const removeFromCart = (key) => setCart((prev) => prev.filter((l) => l.key !== key));
  const clearCart = () => { setCart([]); setCoupon(''); };

  const applyCoupon = (code) => {
    const c = code.trim().toUpperCase();
    if (!c) return { ok: false, message: 'Please enter a promo code.' };
    if (!COUPONS[c]) return { ok: false, message: 'Invalid promo code.' };
    setCoupon(c);
    return { ok: true, message: `Code ${c} applied — 10% off!` };
  };
  const removeCoupon = () => setCoupon('');

  const addReview = (productId, review) => {
    setReviews((prev) => ({
      ...prev,
      [productId]: [{ id: `r${Date.now()}`, date: 'Just now', ...review }, ...(prev[productId] || [])],
    }));
  };

  const signUp = ({ fullName, email, password }) => {
    if (users.some((u) => u.email === email.toLowerCase())) return 'An account with this email already exists.';
    const newUser = { fullName, email: email.toLowerCase(), password };
    setUsers([...users, newUser]);
    setUser(newUser);
    return null;
  };

  const signIn = (email, password) => {
    const found = users.find((u) => u.email === email.toLowerCase());
    if (!found) return 'No account found with this email. Please sign up first.';
    if (found.password !== password) return 'Incorrect password.';
    setUser(found);
    return null;
  };

  const signOut = () => { setUser(null); setToast('You have been signed out'); };

  const placeOrder = (details) => {
    const totals = calculateTotals(subtotal, coupon, details.shippingMethod);
    setLastOrder({
      number: `ELR-${Date.now().toString().slice(-8)}`,
      items: cartLines.map((l) => ({ name: l.product.name, qty: l.qty, size: l.size, price: l.product.price })),
      totals,
      ...details,
    });
    clearCart();
    navigate('success');
  };

  const store = {
    page, navigate,
    products, cartLines, cartCount, subtotal, coupon,
    addToCart, updateQty, removeFromCart, clearCart, applyCoupon, removeCoupon,
    user, signUp, signIn, signOut,
    reviews, addReview,
    lastOrder, placeOrder,
  };

  // ---------- WHICH PAGE TO SHOW ----------
  let content;
  switch (page.name) {
    case 'products': content = <ProductsPage key={JSON.stringify(page.params)} />; break;
    case 'product': content = <ProductDetailPage key={page.id} productId={page.id} />; break;
    case 'cart': content = <CartPage />; break;
    case 'checkout': content = <CheckoutPage />; break;
    case 'login': content = <LoginPage />; break;
    case 'signup': content = <SignupPage />; break;
    case 'success': content = <OrderSuccessPage />; break;
    default: content = <HomePage />;
  }

  const bare = BARE_PAGES.includes(page.name);

  return (
    <StoreContext.Provider value={store}>
      {!bare && <AnnounceBar />}
      {!bare && <Navbar />}
      {content}
      {!bare && <Footer />}
      <Toast message={toast} />
    </StoreContext.Provider>
  );
}
