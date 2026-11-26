import ProductCard from "./ProductCard";

export default function FeaturedProducts({ featuredProducts }) {
  return (
    <section className="shell featured-section" aria-labelledby="featured-title">
      <div className="section-heading">
        <h2 id="featured-title">Featured products</h2>
      </div>
      <div className="product-grid">
        {featuredProducts.map((product) => <ProductCard key={product._id} product={product} />)}
      </div>
    </section>
  );
}
