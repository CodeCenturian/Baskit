import { useState } from "react";
import { ArrowRight, Plus } from "lucide-react";
import { Link } from "react-router-dom";
import { useUserStore } from "../stores/useUserStore";
import { useCartStore } from "../stores/useCartStore";
import ProductImage from "./ProductImage";

const priceFormat = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

export default function ProductCard({ product }) {
  const user = useUserStore((state) => state.user);
  const addToCart = useCartStore((state) => state.addToCart);
  const quantity = useCartStore((state) => state.cart.find((item) => item._id === product._id)?.quantity ?? 0);
  const [adding, setAdding] = useState(false);

  async function handleAdd() {
    setAdding(true);
    try {
      await addToCart(product);
    } finally {
      setAdding(false);
    }
  }

  return (
    <article className="product-card">
      <div className="product-image">
        <ProductImage
          src={product.image}
          alt={product.name}
          sizes="auto, (max-width: 700px) calc(50vw - 26px), (max-width: 1376px) 25vw, 304px"
        />
      </div>
      <div className="product-details">
        <div className="product-info">
          <h3>{product.name}</h3>
          <p>{priceFormat.format(product.price)}</p>
        </div>
        {user ? (
          <button
            className="button product-action"
            type="button"
            onClick={handleAdd}
            disabled={adding}
            aria-label={quantity ? `${quantity} in bag. Add one more ${product.name}` : `Add to bag: ${product.name}`}
          >
            <span>{quantity ? `${quantity} in bag` : "Add to bag"}</span>
            <Plus size={16} aria-hidden="true" />
          </button>
        ) : (
          <Link className="button product-action" to="/login">
            <span>Sign in to shop</span><ArrowRight size={16} aria-hidden="true" />
          </Link>
        )}
      </div>
    </article>
  );
}
