import Link from './Link.jsx';
import { useStore } from '../StoreContext.jsx';
import { money } from '../utils/pricing.js';

// Reusable card: receives one product as a prop
export default function ProductCard({ product }) {
  const { addToCart } = useStore();

  return (
    <div className="product-card">
      <Link to="product" id={product.id} className="product-image-link">
        <div className="product-image" style={{ background: `url('${product.image}') center/cover` }}></div>
        {product.tag && <span className="product-tag">{product.tag}</span>}
      </Link>
      <div className="product-info">
        <p className="product-cat">{product.category}</p>
        <h3 className="product-name"><Link to="product" id={product.id}>{product.name}</Link></h3>
        <p className="product-price">{money(product.price)}</p>
      </div>
      <button className="btn-add-cart" onClick={() => addToCart(product, 1)}>
        <i className="bi bi-bag-plus"></i> Add to Bag
      </button>
    </div>
  );
}
