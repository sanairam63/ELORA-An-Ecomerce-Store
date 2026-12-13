// Shows a rating (0-5) as full / half / empty star icons
export default function Stars({ value, small = false }) {
  const icons = [1, 2, 3, 4, 5].map((n) => {
    if (value >= n) return 'bi-star-fill';
    if (value >= n - 0.5) return 'bi-star-half';
    return 'bi-star';
  });
  return (
    <div className={`stars ${small ? 'stars-sm' : ''}`}>
      {icons.map((icon, i) => <i key={i} className={`bi ${icon}`}></i>)}
    </div>
  );
}
