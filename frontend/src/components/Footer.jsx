import { Link, NavLink } from "react-router-dom";
import { categories } from "../lib/categories";
import { useUserStore } from "../stores/useUserStore";

export default function Footer() {
  const user = useUserStore((state) => state.user);

  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <Link to="/" className="wordmark" aria-label="Baskit home">baskit<span>.</span></Link>

        <nav className="footer-nav" aria-label="Shop by category">
          <h2>Shop</h2>
          <ul className="footer-categories">
            {categories.map(({ slug, name }) => (
              <li key={slug}><NavLink to={`/category/${slug}`}>{name}</NavLink></li>
            ))}
          </ul>
        </nav>

        <nav className="footer-nav" aria-label="Your account">
          <h2>Account</h2>
          <ul>
            {user ? (
              <li><Link to="/cart">Shopping bag</Link></li>
            ) : (
              <>
                <li><Link to="/login">Sign in</Link></li>
                <li><Link to="/signup">Create an account</Link></li>
              </>
            )}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
