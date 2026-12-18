import ProductCard from "./ProductCard";
import "../styles/ProductDirectory.css";
import { useState } from "react";

function ProductDirectory({ products }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortOption, setSortOption] = useState("default");

  const activeProducts = products.filter((product) => product.active);

  const filteredProducts = activeProducts.filter(
    (product) =>
      product.name.toLowerCase().includes(searchQuery.toLowerCase().trim()) &&
      (selectedCategory === "all" || product.category === selectedCategory)
  );

  const hasFeaturedProducts = activeProducts.some(
    (product) => product.featured
  );

  const sortedProducts = [...filteredProducts];

  if (sortOption === "name-asc") {
    sortedProducts.sort((a, b) => a.name.localeCompare(b.name));
  } else if (sortOption === "name-desc") {
    sortedProducts.sort((a, b) => b.name.localeCompare(a.name));
  } else if (sortOption === "rate-asc") {
    sortedProducts.sort((a, b) => a.interestRate - b.interestRate);
  } else if (sortOption === "rate-desc") {
    sortedProducts.sort((a, b) => b.interestRate - a.interestRate);
  }

  return (
    <section className="product-directory">
      <label htmlFor="product-sort">Sort by: </label>
      <select
        id="product-sort"
        value={sortOption}
        onChange={(e) => setSortOption(e.target.value)}
      >
        <option value="default">Default order</option>
        <option value="name-asc">Name: A-Z</option>
        <option value="name-desc">Name: Z-A</option>
        <option value="rate-asc">Interest rate: Low to High</option>
        <option value="rate-desc">Interest rate: High to Low</option>
      </select>

      <p>Selected sorting: {sortOption}</p>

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
        {sortedProducts.length}{" "}
        {sortedProducts.length === 1
          ? "product available"
          : "products available"}
      </p>

      {sortedProducts.length > 0 ? (
        <div className="product-grid">
          {sortedProducts.map((product) => (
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
