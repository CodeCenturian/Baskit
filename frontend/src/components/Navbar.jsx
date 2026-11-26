import { LayoutDashboard, LogOut, ShoppingBag, UserRound } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import { categories } from "../lib/categories";
import { useUserStore } from "../stores/useUserStore";
import { useCartStore } from "../stores/useCartStore";

export default function Navbar() {
  const { user, logout } = useUserStore();
  const count = useCartStore((state) => state.cart.reduce((total, item) => total + (item.quantity ?? 1), 0));

  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Link to="/" className="wordmark" aria-label="Baskit home">baskit<span>.</span></Link>
        <nav className="header-nav" aria-label="Shop categories">
          {categories.slice(0, 4).map(({ slug, name }) => (
            <NavLink key={slug} to={`/category/${slug}`}>{name}</NavLink>
          ))}
        </nav>
        <div className="header-actions">
          {user ? (
            <>
              {user.role === "admin" && (
                <Link className="icon-link" to="/secret-dashboard" aria-label="Admin dashboard" title="Admin dashboard">
                  <LayoutDashboard size={19} />
                </Link>
              )}
              <button className="icon-link" type="button" onClick={logout} aria-label="Sign out" title="Sign out">
                <LogOut size={19} />
              </button>
            </>
          ) : (
            <Link className="icon-link account-link" to="/login" aria-label="Sign in">
              <UserRound size={19} /><span>Sign in</span>
            </Link>
          )}
          <Link className="icon-link bag-link" to="/cart" aria-label={`Shopping bag, ${user ? count : 0} items`}>
            <ShoppingBag size={19} /><span className="bag-count">{user ? count : 0}</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
