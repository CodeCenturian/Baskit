import { ArrowLeft, ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";

export default function PurchaseCancelPage() {
  return (
    <div className="shell page-section">
      <section className="empty-state purchase-state" aria-labelledby="checkout-title">
        <ShoppingBag size={34} aria-hidden="true" />
        <h1 className="page-title" id="checkout-title">Checkout canceled.</h1>
        <p>You can return to your bag whenever you’re ready.</p>
        <Link className="button button-primary" to="/cart"><ArrowLeft size={17} /> Back to your bag</Link>
      </section>
    </div>
  );
}
