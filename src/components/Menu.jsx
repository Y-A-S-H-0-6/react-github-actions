
import { useState } from "react";
import { menuData } from "../data/menuData";

export default function Menu() {
  const [category, setCategory] = useState("All");

  const categories = ["All", "Coffee", "Tea", "Bakery"];

  const filteredItems =
    category === "All"
      ? menuData
      : menuData.filter(item => item.category === category);

  return (
    <section className="menu-section" id="menu">
      <div className="section-heading">
        <p>OUR SPECIALITIES</p>
        <h2>Explore Our Menu</h2>
        <span>Something delicious for every coffee lover.</span>
      </div>

      <div className="menu-filters">
        {categories.map(item => (
          <button
            key={item}
            className={category === item ? "active" : ""}
            onClick={() => setCategory(item)}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="menu-grid">
        {filteredItems.map(item => (
          <article className="menu-card" key={item.id}>
            <img src={item.image} alt={item.name} />

            <div className="menu-info">
              <h3>{item.name}</h3>
              <p>{item.description}</p>

              <div className="menu-bottom">
                <strong>₹{item.price}</strong>
                <button type="button">Add to order</button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
