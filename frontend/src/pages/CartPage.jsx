import { ArrowLeft, ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";
import { useCartStore } from "../stores/useCartStore";
import CartItem from "../components/CartItem";
import PeopleAlsoBought from "../components/PeopleAlsoBought";
import OrderSummary from "../components/OrderSummary";
import GiftCouponCard from "../components/GiftCouponCard";

export default function CartPage() {
  const cart = useCartStore((state) => state.cart);

  return (
    <div className="shell page-section cart-page">
      <Link to="/#collections" className="back-link"><ArrowLeft size={16} /> Continue shopping</Link>
      <h1 className="page-title">Your shopping bag</h1>
      {cart.length === 0 ? (
        <div className="empty-state">
          <ShoppingBag size={34} aria-hidden="true" />
          <p>Your bag is empty.</p>
          <Link className="button button-primary" to="/#collections">Explore collections</Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="space-y-5">
            {cart.map((item) => <CartItem key={item._id} item={item} />)}
            <PeopleAlsoBought />
          </div>
          <aside className="space-y-5" aria-label="Order summary and coupons">
            <OrderSummary />
            <GiftCouponCard />
          </aside>
        </div>
      )}
    </div>
  );
}
