import "../styles/ProductCard.css";

function ProductCard({ name, category, interestRate, featured }) {
  return (
    <div className="product-card">
      {featured && <p className="featured-label">Featured Product</p>}
      <h3 className="product-name">{name}</h3>
      <p className="product-category">{category}</p>
      <p className="product-rate">{interestRate}%</p>
      <p className="rate-label">Interest Rate</p>
    </div>
  );
}

export default ProductCard;
