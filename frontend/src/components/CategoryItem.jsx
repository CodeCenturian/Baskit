import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function CategoryItem({ category }) {
  return (
    <Link to={`/category/${category.slug}`} className="category-card">
      <div className="category-image">
        <img src={category.image} alt="" loading="lazy" decoding="async" />
      </div>
      <div className="category-label">
        <h3>{category.name}</h3>
        <span className="category-arrow" aria-hidden="true"><ArrowUpRight size={17} /></span>
      </div>
    </Link>
  );
}
