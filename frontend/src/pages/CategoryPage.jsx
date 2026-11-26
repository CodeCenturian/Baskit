import { useEffect, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { Link, NavLink, useParams } from "react-router-dom";
import { categories } from "../lib/categories";
import { useProductStore } from "../stores/useProductStore";
import ProductCard from "../components/ProductCard";

export default function CategoryPage() {
  const { category } = useParams();
  const fetchProductsByCategory = useProductStore((state) => state.fetchProductsByCategory);
  const [result, setResult] = useState(null);
  const [attempt, setAttempt] = useState(0);
  const collection = categories.find(({ slug }) => slug === category);
  const title = collection?.name ?? (category.charAt(0).toUpperCase() + category.slice(1));
  const currentResult = result?.category === category && result.attempt === attempt ? result : null;

  useEffect(() => {
    const request = new AbortController();
    fetchProductsByCategory(category, request.signal).then((products) => {
      if (!request.signal.aborted) setResult({ category, attempt, products });
    });
    return () => request.abort();
  }, [fetchProductsByCategory, category, attempt]);

  return (
    <div className="shell page-section">
      <Link to="/#collections" className="back-link"><ArrowLeft size={16} /> All collections</Link>
      <h1 className="page-title">{title}</h1>
      <nav className="collection-nav" aria-label="All collections">
        {categories.map(({ slug, name }) => (
          <NavLink key={slug} to={`/category/${slug}`}>{name}</NavLink>
        ))}
      </nav>
      {!currentResult && <p role="status" className="empty-state">Loading products…</p>}
      {currentResult?.products === null && (
        <div className="empty-state" role="status">
          <p>We couldn’t load this collection.</p>
          <button className="button button-outline" type="button" onClick={() => setAttempt(attempt + 1)}>Try again</button>
        </div>
      )}
      {currentResult?.products && (
        currentResult.products.length > 0 ? (
          <div className="product-grid">
            {currentResult.products.map((product) => <ProductCard key={product._id} product={product} />)}
          </div>
        ) : <p className="empty-state">There are no products in this collection yet.</p>
      )}
    </div>
  );
}
