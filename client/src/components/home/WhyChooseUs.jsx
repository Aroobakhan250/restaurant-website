import { LeafIcon, UtensilsIcon, SparklesIcon, ClockIcon } from "../common/Icons";

export default function WhyChooseUs() {
  const pillars = [
    {
      icon: <LeafIcon size={24} color="#10b981" />,
      badge: "Pure & Organic",
      title: "Farm-to-Table Fresh",
      desc: "We source our vegetables, aromatic herbs, and meats daily from certified local organic farms. Zero preservatives, maximum natural flavor.",
    },
    {
      icon: <UtensilsIcon size={24} color="#f59e0b" />,
      badge: "Culinary Masters",
      title: "Award-Winning Chefs",
      desc: "Our kitchen is led by executive chefs with over 15 years of international fine-dining experience across London, Dubai, and Lahore.",
    },
    {
      icon: <SparklesIcon size={24} color="#fbbf24" />,
      badge: "Hospitality",
      title: "Five-Star Ambience",
      desc: "Designed with acoustic warmth, mood lighting, and private booths to make every family dinner, date, or business meeting memorable.",
    },
    {
      icon: <ClockIcon size={24} color="#f97316" />,
      badge: "Precision",
      title: "Lightning Express Delivery",
      desc: "Insulated thermal packaging guarantees that your pizza arrives bubbling hot and your artisan drinks remain chilled to perfection in under 35 mins.",
    },
  ];

  return (
    <section className="section" style={styles.section}>
      <div className="container">
        {/* Header */}
        <div className="section-header">
          <span className="sub-title">The Zaffron Standard</span>
          <h2 className="main-title">Why Connoisseurs Choose Us</h2>
          <p className="desc">
            We don’t merely serve meals — we curate sensory experiences where culinary art, 
            heartfelt hospitality, and pristine hygiene converge.
          </p>
        </div>

        {/* Pillars Grid */}
        <div className="z-why-grid">
          {pillars.map((item, idx) => (
            <div key={idx} className="glass-card z-card z-why">
              <div className="z-why-top">
                <div className="z-why-icon">{item.icon}</div>
                <span className="z-why-badge">{item.badge}</span>
              </div>
              <h3 className="z-why-title">{item.title}</h3>
              <p className="z-why-desc">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const styles = {
  section: {
    background: "#0c0e14",
  },
};
