import { useEffect, useState } from "react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import CategoryItem from "../components/CategoryItem";
import FeaturedProducts from "../components/FeaturedProducts";
import { categories } from "../lib/categories";
import { useProductStore } from "../stores/useProductStore";

export default function HomePage() {
  const fetchFeaturedProducts = useProductStore((state) => state.fetchFeaturedProducts);
  const [featuredProducts, setFeaturedProducts] = useState([]);

  useEffect(() => {
    const request = new AbortController();
    fetchFeaturedProducts(request.signal).then((products) => {
      if (!request.signal.aborted) setFeaturedProducts(products ?? []);
    });
    return () => request.abort();
  }, [fetchFeaturedProducts]);

  return (
    <>
      <section className="shell home-hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <span className="eyebrow"><span className="accent-line" /> The everyday edit</span>
          <h1 id="hero-title">Dress for<br /> <em>every day.</em></h1>
          <p>Easy layers, good denim, and the finishing touches that make it yours.</p>
          <a className="button button-primary" href="#collections">Explore collections <ArrowDown size={17} /></a>
        </div>
        <div className="hero-photo">
          <img
            src="/optimized/baskit-editorial-720.jpg"
            srcSet="/optimized/baskit-editorial-720.jpg 720w, /optimized/baskit-editorial-1280.jpg 1280w"
            sizes="(max-width: 700px) calc(100vw - 36px), (max-width: 1376px) 55vw, 704px"
            alt="Two models wearing relaxed layers in warm afternoon light"
            width={720}
            height={480}
            fetchPriority="high"
          />
          <Link to="/category/jackets" className="hero-photo-link">Shop jackets <ArrowRight size={16} /></Link>
        </div>
      </section>

      <section className="shell collection-section" id="collections" aria-labelledby="collections-title">
        <div className="section-heading">
          <h2 id="collections-title">Shop by category</h2>
        </div>
        <div className="category-grid">
          {categories.map((category) => <CategoryItem key={category.slug} category={category} />)}
        </div>
      </section>

      {featuredProducts.length > 0 && (
        <FeaturedProducts featuredProducts={featuredProducts} />
      )}
    </>
  );
}
