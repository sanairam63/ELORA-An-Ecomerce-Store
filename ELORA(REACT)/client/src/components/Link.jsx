import { useStore } from '../StoreContext.jsx';

// Client-side navigation: changes the "page" state instead of loading a new HTML file
export default function Link({ to, id = null, params = null, className, children, onClick, ...rest }) {
  const { navigate } = useStore();
  return (
    <a
      href="#"
      className={className}
      onClick={(e) => {
        e.preventDefault();
        if (onClick) onClick(e);
        navigate(to, id, params);
      }}
      {...rest}
    >
      {children}
    </a>
  );
}
