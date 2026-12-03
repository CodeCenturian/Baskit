import { Minus, Plus } from "lucide-react";
import { useCartStore } from "../stores/useCartStore";
import ProductImage from "./ProductImage";

export default function CartItem({ item }) {
  const { removeFromCart, updateQuantity } = useCartStore();

  return (
    <article className="cart-item">
      <ProductImage src={item.image} alt="" sizes="(max-width: 700px) 65px, 110px" widths={[120, 240]} />
      <div className="cart-item-info">
        <h2>{item.name}</h2>
        <p>{item.description}</p>
        <button className="back-link" type="button" onClick={() => removeFromCart(item._id)}>
          Remove<span className="sr-only"> {item.name}</span>
        </button>
      </div>
      <div className="cart-item-controls">
        <strong>${Number(item.price).toFixed(2)}</strong>
        <div className="quantity-control" role="group" aria-label={`Quantity for ${item.name}`}>
          <button type="button" onClick={() => updateQuantity(item._id, item.quantity - 1)} aria-label="Decrease quantity"><Minus size={15} /></button>
          <span>{item.quantity}</span>
          <button type="button" onClick={() => updateQuantity(item._id, item.quantity + 1)} aria-label="Increase quantity"><Plus size={15} /></button>
        </div>
      </div>
    </article>
  );
}
