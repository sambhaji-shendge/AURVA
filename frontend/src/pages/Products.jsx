
import { useState } from "react";

const products = [
  { id: 1, name: "Golden Grace Necklace", category: "Gold", price: 24999, image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=700" },
  { id: 2, name: "Diamond Shine Ring", category: "Diamond", price: 18499, image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=700" },
  { id: 3, name: "Pearl Earrings", category: "Silver", price: 8999, image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=700" },
  { id: 4, name: "Royal Gold Bracelet", category: "Gold", price: 15999, image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=700" },
  { id: 5, name: "Diamond Pendant", category: "Diamond", price: 12999, image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=700" },
  { id: 6, name: "Classic Silver Ring", category: "Silver", price: 4999, image: "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=700" }
];

function Products() {
  const [category, setCategory] = useState("All");

  const filtered = category === "All"
    ? products
    : products.filter(p => p.category === category);

  return (
    <section className="page-section products">
      <div className="section-heading">
        <p>THE AURVA COLLECTION</p>
        <h2>Discover Our Jewellery</h2>
        <span>Timeless designs for every occasion.</span>
      </div>

      <div className="filter-buttons">
        {["All", "Gold", "Diamond", "Silver"].map(item => (
          <button
            key={item}
            className={category === item ? "filter active" : "filter"}
            onClick={() => setCategory(item)}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="product-grid">
        {filtered.map(product => (
          <div className="product-card" key={product.id}>
            <div className="product-image">
              <img src={product.image} alt={product.name} />
            </div>
            <p className="product-category">{product.category} COLLECTION</p>
            <h3>{product.name}</h3>
            <p className="price">
              ₹{product.price.toLocaleString("en-IN")}
            </p>
            <button
              className="view-button"
              onClick={() => alert(product.name + " selected")}
            >
              VIEW DETAILS
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Products;
