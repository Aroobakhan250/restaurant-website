import { Link } from "react-router-dom";
import fastfood from "../../assets/categories/fastfood.jpg";
import maincourse from "../../assets/categories/maincourse.jpg";
import bbq from "../../assets/categories/bbq.jpg";
import desserts from "../../assets/categories/desserts.jpg";
import drinks from "../../assets/categories/drinks.jpg";
import salads from "../../assets/categories/salads.jpg";
import seafood from "../../assets/categories/seafood.jpg";
import breakfast from "../../assets/categories/breakfast.jpg";

export default function Categories() {
  const categories = [
    {
      id: "Fast Food",
      title: "Gourmet Fast Food",
      desc: "Smash burgers, artisan pizzas & loaded fries",
      count: "10 Dishes",
      badge: "Popular Choice",
      image: fastfood,
    },
    {
      id: "Main Course",
      title: "Royal Main Course",
      desc: "Aromatic biryanis, rich karahis & tender handi",
      count: "12 Dishes",
      badge: "Chef's Choice",
      image: maincourse,
    },
    {
      id: "BBQ",
      title: "Charcoal BBQ",
      desc: "Smoky tikkas, succulent malai boti & kababs",
      count: "8 Dishes",
      badge: "Smoky & Hot",
      image: bbq,
    },
    {
      id: "Desserts",
      title: "Artisan Desserts",
      desc: "Molten lava, Belgian brownies & royal kheer",
      count: "6 Delights",
      badge: "Sweet Treats",
      image: desserts,
    },
    {
      id: "Drinks",
      title: "Craft Beverages",
      desc: "Fresh mint margaritas, iced brews & chillers",
      count: "8 Drinks",
      badge: "Refreshing",
      image: drinks,
    },
    {
      id: "Salads",
      title: "Garden Fresh Salads",
      desc: "Crisp greens, Mediterranean feta & caesar bowls",
      count: "5 Bowls",
      badge: "Healthy & Clean",
      image: salads,
    },
    {
      id: "Starters",
      title: "Crispy Appetizers",
      desc: "Golden mozzarella sticks, crispy wings & nachos",
      count: "8 Starters",
      badge: "Quick Bites",
      image: seafood,
    },
    {
      id: "Breakfast",
      title: "Morning Artisan",
      desc: "Desi halwa puri, fluffy omelettes & fresh chai",
      count: "6 Specials",
      badge: "Daily 8-11 AM",
      image: breakfast,
    },
  ];

  return (
    <section className="section" style={styles.section}>
      <div className="container">
        {/* Header */}
        <div className="section-header">
          <span className="sub-title">Curated Gastronomy</span>
          <h2 className="main-title">Explore Our Categories</h2>
          <p className="desc">
            From sizzling charcoal grills to rich royal curries and decadent handcrafted sweets, 
            explore our masterfully prepared selections.
          </p>
        </div>

        {/* Grid */}
        <div className="z-cat-grid">
          {categories.map((cat) => (
            <Link key={cat.id} to={`/menu?cat=${encodeURIComponent(cat.id)}`} className="z-card z-cat">
              <img src={cat.image} alt="" loading="lazy" className="z-cat-img" />
              <div className="z-cat-shade" />
              <span className="z-cat-badge">{cat.badge}</span>
              <div className="z-cat-info">
                <span className="z-cat-count">{cat.count}</span>
                <h3 className="z-cat-title">{cat.title}</h3>
                <p className="z-cat-desc">{cat.desc}</p>
              </div>
              <span className="z-cat-arrow" aria-hidden="true">→</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

const styles = {
  section: {
    background: "#0c0e14",
    position: "relative",
  },
};
