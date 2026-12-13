import { useState } from 'react';
import ProductCard from '../components/ProductCard.jsx';
import Newsletter from '../components/Newsletter.jsx';
import { useStore } from '../StoreContext.jsx';
import { CATEGORIES, CONCERNS, PRICE_RANGES } from '../data/products.js';

const PAGE_SIZE = 6;

// add the value to the list if missing, remove it if already there
const toggle = (list, value) => (list.includes(value) ? list.filter((v) => v !== value) : [...list, value]);

export default function ProductsPage() {
  const { products, page } = useStore();

  // ---------- STATE: every filter is its own piece of state ----------
  const [categories, setCategories] = useState(page.params?.category ? [page.params.category] : []);
  const [priceRanges, setPriceRanges] = useState([]);
  const [concerns, setConcerns] = useState([]);
  const [sort, setSort] = useState('featured');
  const [currentPage, setCurrentPage] = useState(1);

  // changing a filter always sends the user back to page 1
  const change = (setter) => (value) => { setter(value); setCurrentPage(1); };

  // ---------- DERIVED: filter -> sort -> paginate ----------
  let visible = products.filter((p) => {
    if (categories.length && !categories.includes(p.category)) return false;
    if (priceRanges.length && !PRICE_RANGES.filter((r) => priceRanges.includes(r.id)).some((r) => r.test(p.price))) return false;
    if (concerns.length && !p.skinConcerns.some((c) => concerns.includes(c))) return false;
    return true;
  });

  if (sort === 'price-asc') visible = [...visible].sort((a, b) => a.price - b.price);
  if (sort === 'price-desc') visible = [...visible].sort((a, b) => b.price - a.price);
  if (sort === 'newest') visible = [...visible].sort((a, b) => (b.tag === 'New') - (a.tag === 'New') || b.id - a.id);
  if (sort === 'best') visible = [...visible].sort((a, b) => (b.tag === 'Bestseller') - (a.tag === 'Bestseller'));

  const totalPages = Math.max(1, Math.ceil(visible.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const pageItems = visible.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const activeFilters = [
    ...categories.map((c) => ({ label: c, remove: () => change(setCategories)(categories.filter((x) => x !== c)) })),
    ...priceRanges.map((id) => ({ label: PRICE_RANGES.find((r) => r.id === id).label, remove: () => change(setPriceRanges)(priceRanges.filter((x) => x !== id)) })),
    ...concerns.map((c) => ({ label: c, remove: () => change(setConcerns)(concerns.filter((x) => x !== c)) })),
  ];

  const clearAll = () => { setCategories([]); setPriceRanges([]); setConcerns([]); setCurrentPage(1); };
  const countIn = (cat) => products.filter((p) => p.category === cat).length;

  return (
    <>
      <section className="page-header">
        <div className="container">
          <p className="eyebrow">Shop</p>
          <h1 className="page-title">{categories.length === 1 ? categories[0] : 'All Products'}</h1>
          <p className="page-sub">Discover our full collection of thoughtfully formulated skincare.</p>
        </div>
      </section>

      <section className="products-section">
        <div className="container">
          <div className="row g-5">
            {/* ===== FILTER SIDEBAR ===== */}
            <aside className="col-lg-3">
              <div className="filter-sidebar">
                <div className="filter-head">
                  <h3 className="filter-title">Filters</h3>
                  <button className="filter-clear" onClick={clearAll}>Clear All</button>
                </div>

                <div className="filter-block">
                  <h4 className="filter-heading">Category</h4>
                  <ul className="filter-list">
                    <li>
                      <label className="filter-check">
                        <input type="checkbox" checked={categories.length === 0} onChange={() => change(setCategories)([])} />
                        <span>All Products <small>({products.length})</small></span>
                      </label>
                    </li>
                    {CATEGORIES.map((c) => (
                      <li key={c}>
                        <label className="filter-check">
                          <input type="checkbox" checked={categories.includes(c)} onChange={() => change(setCategories)(toggle(categories, c))} />
                          <span>{c} <small>({countIn(c)})</small></span>
                        </label>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="filter-block">
                  <h4 className="filter-heading">Price Range</h4>
                  <ul className="filter-list">
                    {PRICE_RANGES.map((r) => (
                      <li key={r.id}>
                        <label className="filter-check">
                          <input type="checkbox" checked={priceRanges.includes(r.id)} onChange={() => change(setPriceRanges)(toggle(priceRanges, r.id))} />
                          <span>{r.label}</span>
                        </label>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="filter-block">
                  <h4 className="filter-heading">Skin Concern</h4>
                  <ul className="filter-list">
                    {CONCERNS.map((c) => (
                      <li key={c}>
                        <label className="filter-check">
                          <input type="checkbox" checked={concerns.includes(c)} onChange={() => change(setConcerns)(toggle(concerns, c))} />
                          <span>{c}</span>
                        </label>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </aside>

            {/* ===== PRODUCT GRID ===== */}
            <div className="col-lg-9">
              <div className="products-topbar">
                <p className="results-count">Showing <strong>{visible.length}</strong> {visible.length === 1 ? 'product' : 'products'}</p>
                <div className="sort-wrap">
                  <label htmlFor="sort" className="sort-label">Sort by:</label>
                  <select id="sort" className="sort-select" value={sort} onChange={(e) => change(setSort)(e.target.value)}>
                    <option value="featured">Featured</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="newest">Newest</option>
                    <option value="best">Best Selling</option>
                  </select>
                </div>
              </div>

              {activeFilters.length > 0 && (
                <div className="active-filters">
                  {activeFilters.map((f) => (
                    <span className="filter-pill" key={f.label}>{f.label} <button onClick={f.remove}>×</button></span>
                  ))}
                </div>
              )}

              {pageItems.length === 0 ? (
                <div className="empty-state">
                  <i className="bi bi-search"></i>
                  <h3>No products match your filters</h3>
                  <p>Try removing a filter to see more of the collection.</p>
                  <button className="btn-elora" onClick={clearAll}>Clear All Filters</button>
                </div>
              ) : (
                <div className="row g-4">
                  {pageItems.map((p) => (
                    <div className="col-6 col-md-4" key={p.id}><ProductCard product={p} /></div>
                  ))}
                </div>
              )}

              {totalPages > 1 && (
                <nav className="pagination-wrap">
                  <ul className="pagination-elora">
                    <li className={`page-item-elora ${safePage === 1 ? 'disabled' : ''}`}>
                      <a href="#" aria-label="Previous page" onClick={(e) => { e.preventDefault(); setCurrentPage(safePage - 1); }}><i className="bi bi-chevron-left"></i></a>
                    </li>
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                      <li key={n} className={`page-item-elora ${n === safePage ? 'active' : ''}`}>
                        <a href="#" aria-label={`Page ${n}`} onClick={(e) => { e.preventDefault(); setCurrentPage(n); }}>{n}</a>
                      </li>
                    ))}
                    <li className={`page-item-elora ${safePage === totalPages ? 'disabled' : ''}`}>
                      <a href="#" aria-label="Next page" onClick={(e) => { e.preventDefault(); setCurrentPage(safePage + 1); }}><i className="bi bi-chevron-right"></i></a>
                    </li>
                  </ul>
                </nav>
              )}
            </div>
          </div>
        </div>
      </section>

      <Newsletter />
    </>
  );
}
