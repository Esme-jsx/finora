import products from "./data/products";
import Header from "./components/Header";
import Hero from "./components/Hero";
import ProductDirectory from "./components/ProductDirectory";

function App() {
  return (
    <>
      <Header />
      <Hero
        eyebrow="Your future starts here"
        title="Banking built around you."
        description="Helping you build a brighter financial future, one step at a time"
        ctaText="Explore our products"
        ctaLink="#products"
      />
      <ProductDirectory products={products} />
    </>
  );
}

export default App;
