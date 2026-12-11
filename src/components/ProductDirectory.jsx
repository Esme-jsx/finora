import ProductCard from "./ProductCard";
import "../styles/ProductDirectory.css";

function ProductDirectory({ products }) {
  const activeProducts = products.filter((product) => product.active);
  const hasFeaturedProducts = activeProducts.some(
    (product) => product.featured
  );

  return (
    <section className="product-directory">
      {hasFeaturedProducts && (
        <p className="promo-banner">Explore Our Featured Products!</p>
      )}
      <h2 id="products" className="directory-title">
        Explore Our Products
      </h2>
      <p className="product-count">
        {activeProducts.length} products available
      </p>

      {activeProducts.length > 0 ? (
        <div className="product-grid">
          {activeProducts.map((product) => (
            <ProductCard
              key={product.id}
              name={product.name}
              category={product.category}
              interestRate={product.interestRate}
              active={product.active}
              featured={product.featured}
            />
          ))}
        </div>
      ) : (
        <p className="empty-state">No products available.</p>
      )}
    </section>
  );
}

export default ProductDirectory;
