import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Toaster } from "react-hot-toast";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import LoadingSpinner from "./components/LoadingSpinner";
import HomePage from "./pages/HomePage";
import SignUpPage from "./pages/SignupPage";
import LoginPage from "./pages/LoginPage";
import AdminPage from "./pages/AdminPage";
import CategoryPage from "./pages/CategoryPage";
import CartPage from "./pages/CartPage";
import PurchaseSuccessPage from "./pages/PurchaseSuccessPage";
import PurchaseCancelPage from "./pages/PurchaseCancelPage";
import { useUserStore } from "./stores/useUserStore";
import { useCartStore } from "./stores/useCartStore";

export default function App() {
  const { user, checkAuth, checkingAuth } = useUserStore();
  const getCartItems = useCartStore((state) => state.getCartItems);
  const { pathname, hash } = useLocation();

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  useEffect(() => {
    if (user) getCartItems();
  }, [getCartItems, user]);

  useEffect(() => {
    if (checkingAuth) return;
    if (hash === "#collections") {
      document.getElementById("collections")?.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash, checkingAuth]);

  return (
    <div className="site">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        {checkingAuth ? <LoadingSpinner /> : (
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/signup" element={user ? <Navigate to="/" replace /> : <SignUpPage />} />
            <Route path="/login" element={user ? <Navigate to="/" replace /> : <LoginPage />} />
            <Route path="/secret-dashboard" element={user?.role === "admin" ? <AdminPage /> : <Navigate to="/login" replace />} />
            <Route path="/category/:category" element={<CategoryPage />} />
            <Route path="/cart" element={user ? <CartPage /> : <Navigate to="/login" replace />} />
            <Route path="/purchase-success" element={user ? <PurchaseSuccessPage /> : <Navigate to="/login" replace />} />
            <Route path="/purchase-cancel" element={user ? <PurchaseCancelPage /> : <Navigate to="/login" replace />} />
          </Routes>
        )}
      </main>
      <Footer />
      <Toaster toastOptions={{ style: { background: "var(--ink)", color: "var(--surface)" } }} />
    </div>
  );
}
