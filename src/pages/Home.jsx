import React from "react";
import Hero from "./components/Hero";
import ProductCard from "./components/ProductCard";
import products from "./assets/data/products";

function Home() {
  return (
    <div>
      <Hero />
      <section className="product-grid">
        {products.map((item) => (
          <ProductCard key={item.id} product={item} />
        ))}
      </section>
    </div>
  );
}

export default Home;
