import ProductCard from "./ProductCard";
import "../styles/ProductDirectory.css";
import { useState } from "react";

function ProductDirectory({ products }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const activeProducts = products.filter((product) => product.active);

  const filteredProducts = activeProducts.filter(
    (product) =>
      product.name.toLowerCase().includes(searchQuery.toLowerCase().trim()) &&
      (selectedCategory === "all" || product.category === selectedCategory)
  );

  const hasFeaturedProducts = activeProducts.some(
    (product) => product.featured
  );

  return (
    <section className="product-directory">
      {hasFeaturedProducts && (
        <p className="promo-banner">Explore Our Featured Products!</p>
      )}

      <input
        type="text"
        placeholder="Search financial products..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />

      <div className="category-filters">
        <button
          className={selectedCategory === "all" ? "isSelected" : ""}
          onClick={() => setSelectedCategory("all")}
        >
          All
        </button>
        <button
          className={selectedCategory === "loan" ? "isSelected" : ""}
          onClick={() => setSelectedCategory("loan")}
        >
          Loans
        </button>
        <button
          className={selectedCategory === "deposit" ? "isSelected" : ""}
          onClick={() => setSelectedCategory("deposit")}
        >
          Deposits
        </button>
      </div>

      <p>Selected Category: {selectedCategory}</p>

      <button onClick={() => setSearchQuery("")}>Clear Search</button>

      <h2 id="products" className="directory-title">
        Explore Our Products
      </h2>
      <p className="product-count">
        {filteredProducts.length}{" "}
        {filteredProducts.length === 1
          ? "product available"
          : "products available"}
      </p>

      {filteredProducts.length > 0 ? (
        <div className="product-grid">
          {filteredProducts.map((product) => (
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
        <p className="empty-state">No products found.</p>
      )}
    </section>
  );
}

export default ProductDirectory;
