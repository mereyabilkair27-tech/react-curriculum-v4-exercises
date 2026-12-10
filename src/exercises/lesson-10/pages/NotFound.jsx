import { Link, useLocation } from 'react-router-dom';

export default function NotFound() {
  const location = useLocation();
  const pathname = '';

  return (
    <section>
      <h2>404: Not Found</h2>
      <p>
        The page at <code>{pathname}</code> does not exist.
      </p>
      <Link to="/">Go Home</Link>
    </section>
  );
}
