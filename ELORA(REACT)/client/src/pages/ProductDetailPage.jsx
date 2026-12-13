import { useState } from 'react';
import Link from '../components/Link.jsx';
import Stars from '../components/Stars.jsx';
import ProductCard from '../components/ProductCard.jsx';
import { useStore } from '../StoreContext.jsx';
import { HOW_TO_USE, SIZES } from '../data/products.js';
import { money } from '../utils/pricing.js';

export default function ProductDetailPage({ productId }) {
  const { products, addToCart, navigate, reviews, addReview, user } = useStore();
  const product = products.find((p) => p.id === productId);

  // ---------- STATE ----------
  const [qty, setQty] = useState(1);
  const [size, setSize] = useState('50 ml');
  const [activeImg, setActiveImg] = useState(0);
  const [visibleReviews, setVisibleReviews] = useState(3);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: user ? user.fullName : '', rating: 0, title: '', text: '' });
  const [formError, setFormError] = useState('');

  if (!product) return <div className="empty-state"><h3>Product not found</h3><Link to="products" className="btn-elora">Back to Shop</Link></div>;

  // gallery: this product's image + three others (like the original page)
  const gallery = [product, ...products.filter((p) => p.id !== product.id).slice(0, 3)].map((p) => p.image);
  const big = (url, w) => url.replace('w=800', `w=${w}`);

  const productReviews = reviews[product.id] || [];
  const avg = productReviews.length ? productReviews.reduce((s, r) => s + r.rating, 0) / productReviews.length : 0;
  const countStars = (n) => productReviews.filter((r) => r.rating === n).length;

  const related = [
    ...products.filter((p) => p.category === product.category && p.id !== product.id),
    ...products.filter((p) => p.category !== product.category && p.id !== product.id),
  ].slice(0, 4);

  const submitReview = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return setFormError('Please enter your name.');
    if (form.rating < 1) return setFormError('Please choose a star rating.');
    if (form.text.trim().length < 10) return setFormError('Your review should be at least 10 characters.');
    addReview(product.id, { name: form.name.trim(), rating: form.rating, title: form.title.trim() || 'My review', text: form.text.trim() });
    setForm({ name: user ? user.fullName : '', rating: 0, title: '', text: '' });
    setFormError('');
    setShowForm(false);
  };

  return (
    <>
      <div className="breadcrumb-wrap">
        <div className="container">
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb-elora">
              <li><Link to="home">Home</Link></li>
              <li><i className="bi bi-chevron-right"></i></li>
              <li><Link to="products">Shop</Link></li>
              <li><i className="bi bi-chevron-right"></i></li>
              <li><Link to="products" params={{ category: product.category }}>{product.category}</Link></li>
              <li><i className="bi bi-chevron-right"></i></li>
              <li className="current">{product.name}</li>
            </ol>
          </nav>
        </div>
      </div>

      <section className="product-detail">
        <div className="container">
          <div className="row g-5">
            {/* ===== GALLERY ===== */}
            <div className="col-lg-7">
              <div className="product-gallery">
                <div className="gallery-main" style={{ background: `url('${big(gallery[activeImg], 1000)}') center/cover` }}>
                  {product.tag && <span className="product-tag">{product.tag}</span>}
                </div>
                <div className="gallery-thumbs">
                  {gallery.map((url, i) => (
                    <button key={i} className={`thumb ${i === activeImg ? 'active' : ''}`} style={{ background: `url('${big(url, 300)}') center/cover` }} onClick={() => setActiveImg(i)} aria-label={`Image ${i + 1}`}></button>
                  ))}
                </div>
              </div>
            </div>

            {/* ===== INFO ===== */}
            <div className="col-lg-5">
              <div className="product-info-detail">
                <p className="eyebrow">{product.category}</p>
                <h1 className="product-title-detail">{product.name}</h1>

                <div className="rating-summary">
                  {productReviews.length > 0 ? (
                    <>
                      <Stars value={avg} />
                      <a href="#reviews" className="rating-link">{avg.toFixed(1)} · {productReviews.length} {productReviews.length === 1 ? 'review' : 'reviews'}</a>
                    </>
                  ) : (
                    <a href="#reviews" className="rating-link">No reviews yet — be the first</a>
                  )}
                </div>

                <div className="price-row">
                  <span className="price-current">{money(product.price)}</span>
                  {product.oldPrice && (
                    <>
                      <span className="price-old">{money(product.oldPrice)}</span>
                      <span className="price-badge">Save {Math.round((1 - product.price / product.oldPrice) * 100)}%</span>
                    </>
                  )}
                </div>

                <p className="product-desc">{product.description}</p>

                <div className="option-group">
                  <label className="option-label">Size</label>
                  <div className="size-options">
                    {SIZES.map((s) => (
                      <button key={s} className={`size-btn ${s === size ? 'active' : ''}`} onClick={() => setSize(s)}>{s}</button>
                    ))}
                  </div>
                </div>

                <div className="qty-add-wrap">
                  <div className="qty-selector">
                    <button className="qty-btn" aria-label="Decrease" onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
                    <input type="text" value={qty} className="qty-input" readOnly />
                    <button className="qty-btn" aria-label="Increase" onClick={() => setQty(Math.min(20, qty + 1))}>+</button>
                  </div>
                  <button className="btn-elora btn-add-detail" onClick={() => addToCart(product, qty, size)}>
                    <i className="bi bi-bag-plus"></i> Add to Bag
                  </button>
                </div>

                <button className="btn-buy-now" onClick={() => { addToCart(product, qty, size, true); navigate('checkout'); }}>Buy It Now</button>

                <div className="detail-features">
                  <div className="detail-feature"><i className="bi bi-truck"></i><span>Free shipping over $75</span></div>
                  <div className="detail-feature"><i className="bi bi-arrow-repeat"></i><span>30-day returns</span></div>
                  <div className="detail-feature"><i className="bi bi-patch-check"></i><span>Dermatologist tested</span></div>
                </div>

                <div className="accordion-elora">
                  <details open>
                    <summary><span>Description</span><i className="bi bi-chevron-down"></i></summary>
                    <div className="accordion-content"><p>{product.description}</p></div>
                  </details>
                  {product.ingredients && (
                    <details>
                      <summary><span>Key Ingredients</span><i className="bi bi-chevron-down"></i></summary>
                      <div className="accordion-content"><ul>{product.ingredients.map((i) => <li key={i}>{i}</li>)}</ul></div>
                    </details>
                  )}
                  <details>
                    <summary><span>How to Use</span><i className="bi bi-chevron-down"></i></summary>
                    <div className="accordion-content"><p>{HOW_TO_USE[product.category]}</p></div>
                  </details>
                  <details>
                    <summary><span>Shipping &amp; Returns</span><i className="bi bi-chevron-down"></i></summary>
                    <div className="accordion-content"><p>Free shipping on orders over $75. Standard delivery 3–5 business days. Easy 30-day returns on unopened products.</p></div>
                  </details>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== REVIEWS ===== */}
      <section className="reviews-section" id="reviews">
        <div className="container">
          <div className="reviews-head text-center">
            <p className="eyebrow">Customer Reviews</p>
            <h2>What Our Community Says</h2>
          </div>

          <div className="row g-5">
            <div className="col-lg-4">
              <div className="review-summary-box">
                <div className="review-score">
                  <span className="score-number">{productReviews.length ? avg.toFixed(1) : '–'}</span>
                  <div className="score-details">
                    <Stars value={avg} />
                    <p>Based on {productReviews.length} {productReviews.length === 1 ? 'review' : 'reviews'}</p>
                  </div>
                </div>
                <div className="rating-bars">
                  {[5, 4, 3, 2, 1].map((n) => (
                    <div className="rating-bar-row" key={n}>
                      <span className="bar-label">{n} ★</span>
                      <div className="bar-track"><div className="bar-fill" style={{ width: `${productReviews.length ? (countStars(n) / productReviews.length) * 100 : 0}%` }}></div></div>
                      <span className="bar-count">{countStars(n)}</span>
                    </div>
                  ))}
                </div>
                <button className="btn-elora-outline btn-write-review" onClick={() => setShowForm(!showForm)}>
                  {showForm ? 'Cancel' : 'Write a Review'}
                </button>
              </div>
            </div>

            <div className="col-lg-8">
              {showForm && (
                <form className="review-form" onSubmit={submitReview} noValidate>
                  <h4>Write a review</h4>
                  {formError && <div className="form-alert error">{formError}</div>}
                  <div className="star-input" aria-label="Your rating">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <button type="button" key={n} onClick={() => setForm({ ...form, rating: n })} aria-label={`${n} stars`}>
                        <i className={`bi ${n <= form.rating ? 'bi-star-fill' : 'bi-star'}`}></i>
                      </button>
                    ))}
                  </div>
                  <div className="form-group">
                    <label className="form-label-elora">Your name</label>
                    <input className="input-elora" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your name" />
                  </div>
                  <div className="form-group">
                    <label className="form-label-elora">Review title</label>
                    <input className="input-elora" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Sum it up in a few words" />
                  </div>
                  <div className="form-group">
                    <label className="form-label-elora">Your review</label>
                    <textarea className="input-elora textarea-elora" rows="4" value={form.text} onChange={(e) => setForm({ ...form, text: e.target.value })} placeholder="What did you think of this product?" />
                  </div>
                  <div className="review-form-actions"><button type="submit" className="btn-elora">Submit Review</button></div>
                </form>
              )}

              {productReviews.length === 0 && !showForm && (
                <p className="review-text">There are no reviews for this product yet. Click “Write a Review” to share yours.</p>
              )}

              {productReviews.slice(0, visibleReviews).map((r) => (
                <article className="review-item" key={r.id}>
                  <div className="review-header">
                    <div className="reviewer-avatar">{r.name.charAt(0).toUpperCase()}</div>
                    <div className="reviewer-info">
                      <h4>{r.name}</h4>
                      <div className="reviewer-meta">
                        <Stars value={r.rating} small />
                        <span>· {r.date}</span>
                      </div>
                    </div>
                  </div>
                  <h5 className="review-title">{r.title}</h5>
                  <p className="review-text">{r.text}</p>
                </article>
              ))}

              {productReviews.length > visibleReviews && (
                <button className="btn-load-more" onClick={() => setVisibleReviews(visibleReviews + 3)}>Load More Reviews</button>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="related-products">
        <div className="container">
          <div className="section-head text-center">
            <p className="eyebrow">You May Also Like</p>
            <h2>Complete Your Ritual</h2>
          </div>
          <div className="row g-4">
            {related.map((p) => <div className="col-6 col-lg-3" key={p.id}><ProductCard product={p} /></div>)}
          </div>
        </div>
      </section>
    </>
  );
}
