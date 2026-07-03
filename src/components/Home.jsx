import { useState, useEffect, useRef } from "react";
import "../assets/style/style.css";
import i1 from "../assets/images/i1.jpg";
import i2 from "../assets/images/i2.jpg";
import i3 from "../assets/images/i3.jpg";
import i4 from "../assets/images/i4.jpg";


const foods = [
  { img: i1, title: "Peri Peri French Fries", emoji: "🍟" },
  { img: i2, title: "Cheesy Pizza", emoji: "🍕" },
  { img: i3, title: "Chicken Burger", emoji: "🍔" },
  { img: i4, title: "Chicken Manchurian", emoji: "🍗" }
];

export default function Home() {
  const [active, setActive] = useState(0);
  const [fading, setFading] = useState(false);
  const heroRef = useRef(null);

  // Sync active index with the CSS marquee rotation (4s per item = 16s total)
  useEffect(() => {
    const interval = setInterval(() => {
      setFading(true);
      setTimeout(() => {
        setActive((prev) => (prev + 1) % foods.length);
        setFading(false);
      }, 300);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="hero" ref={heroRef}>
      {/* Background Smoke Effect with SVG Texture */}
      <div className="smoke-bg">
        <svg width="0" height="0" style={{ position: "absolute", zIndex: -1 }}>
          <defs>
            <filter id="real-smoke" x="-50%" y="-50%" width="200%" height="200%">
              <feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves="4" result="noise" />
              <feColorMatrix type="matrix" values="1 0 0 0 1  0 1 0 0 1  0 0 1 0 1  0 0 0 3 -1" in="noise" result="coloredNoise" />
              <feComposite operator="in" in="coloredNoise" in2="SourceGraphic" result="smoke" />
              <feGaussianBlur stdDeviation="12" in="smoke" />
            </filter>
          </defs>
        </svg>
        <div className="smoke-cloud s1"></div>
        <div className="smoke-cloud s2"></div>
        <div className="smoke-cloud s3"></div>
        <div className="smoke-cloud s4"></div>
      </div>

      {/* Background Particles */}
      <div className="particles-bg">
        <div className="particle p1"></div>
        <div className="particle p2"></div>
        <div className="particle p3"></div>
        <div className="particle p4"></div>
        <div className="particle p5"></div>
      </div>

      {/* Left side text with h1, h5, h6, p tags */}
      <div className="hero-left">
        <h5 className="ad-badge">{foods[active].emoji} TODAY'S GO-TO</h5>
        
        <h1 className={`hero-title ${fading ? "fade-out" : "fade-in"}`}>
          {foods[active].title.split(" ")[0]} <br />
          <span className="highlight">{foods[active].title.split(" ").slice(1).join(" ")}</span>
        </h1>
        
        <h6 className="ad-sub-header">CRISPY • FRESH • DELICIOUS</h6>
        
        <p className={`hero-desc ${fading ? "fade-out" : "fade-in"}`}>
          Indulge in our signature, freshly prepared {foods[active].title.toLowerCase()} crafted to satisfy your evening snack cravings. Grab yours now!
        </p>
        
        <button className="cta-btn">
          Order Now <span className="arrow">→</span>
        </button>
      </div>

      {/* Main Curve Layout Container */}
      <div className="curve-container">
        {/* The white background curve shape (handles clipping) */}
        <div className="white-curve">
          {/* Continuous Rotating Marquee Arc INSIDE the white curve */}
          <div className="carousel-arc-marquee">
            {foods.map((food, index) => {
              const angles = ["180deg", "270deg", "0deg", "90deg"];
              const style = {
                "--angle": angles[index],
              };

              return (
                <div
                  key={index}
                  className={`food-slot-marquee ${index === active ? "active" : ""}`}
                  style={style}
                >
                  <div className="food-plate">
                    <img src={food.img} alt={food.title} />
                  </div>
                  <p className="food-label">{food.title}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* The inner red circle on the right edge */}
        <div className="red-circle-right"></div>
      </div>

      {/* Right side text */}
      <div className="right-text">
        <h2 className="secondary-heading">
          Evening<br/>Snack
        </h2>
      </div>
    </section>
  );
}