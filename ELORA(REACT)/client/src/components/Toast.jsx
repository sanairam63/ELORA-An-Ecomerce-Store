export default function Toast({ message }) {
  if (!message) return null;
  return (
    <div className="toast-elora" role="status">
      <i className="bi bi-check-circle-fill"></i> {message}
    </div>
  );
}
