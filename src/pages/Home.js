import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { cars } from "../data/cars";
import CarCard from "../components/CarCard";
import { useScrollToTop } from "../hooks/useCustomHooks";
import "./Home.css";

// API Integration: Fetch a random automotive quote
const QUOTE_API = "https://api.adviceslip.com/advice";

const stats = [
  { value: "200+", label: "Exotic Cars" },
  { value: "15+", label: "Years of Trust" },
  { value: "₹500Cr+", label: "Cars Delivered" },
  { value: "98%", label: "Client Satisfaction" },
];

const brands = [
  { name: "Ferrari", logo: "🐎" },
  { name: "Lamborghini", logo: "🐂" },
  { name: "Porsche", logo: "🐴" },
  { name: "BMW", logo: "◉" },
  { name: "Mercedes", logo: "✦" },
  { name: "Tesla", logo: "⚡" },
];

export default function Home() {
  useScrollToTop();
  const [quote, setQuote] = useState("");
  const [heroVisible, setHeroVisible] = useState(false);
  const heroRef = useRef(null);
  const featuredCars = cars.slice(0, 4);

  // useEffect: Fetch quote from API
  useEffect(() => {
    fetch(QUOTE_API)
      .then((r) => r.json())
      .then((d) => setQuote(d.slip?.advice || "Drive your dreams."))
      .catch(() => setQuote("The best car safety device is a rear-view mirror with a cop in it."));
  }, []);

  // useEffect: Hero entrance animation
  useEffect(() => {
    const timer = setTimeout(() => setHeroVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="home">
      {/* ── Hero ── */}
      <section className={`hero ${heroVisible ? "visible" : ""}`} ref={heroRef}>
        <div className="hero-bg">
          <div className="hero-gradient" />
          <img
            src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1600&q=80"
            alt="Luxury car hero"
            className="hero-img"
          />
        </div>
        <div className="container hero-content">
          <span className="badge hero-badge">Est. 2009 · Puducherry, India</span>
          <h1 className="hero-title">
            Where Legends <br />
            <em>Find Their Drivers</em>
          </h1>
          <p className="hero-subtitle">
            India's most exclusive automobile showroom. Curated selection of the world's
            finest cars — from Maranello to Zuffenhausen.
          </p>
          <div className="hero-actions">
            <Link to="/showroom" className="btn btn-primary hero-btn">
              Explore Showroom →
            </Link>
            <Link to="/contact" className="btn btn-outline">
              Book Test Drive
            </Link>
          </div>
          {/* Conditional rendering: show quote only when loaded */}
          {quote && (
            <div className="hero-quote">
              <span className="quote-icon">"</span>
              <span>{quote}</span>
            </div>
          )}
        </div>
        <div className="hero-scroll-cue">
          <div className="scroll-line" />
          <span>Scroll</span>
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="stats-bar">
        <div className="container stats-grid">
          {stats.map((s) => (
            <div key={s.label} className="stat-item">
              <div className="stat-value">{s.value}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Featured Cars ── */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="badge">Featured</span>
            <h2>Handpicked for You</h2>
            <p>Our curators select only the most exceptional machines each season.</p>
          </div>
          <div className="grid-4">
            {/* List Rendering */}
            {featuredCars.map((car) => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>
          <div className="section-cta">
            <Link to="/showroom" className="btn btn-outline">View All Cars</Link>
          </div>
        </div>
      </section>

      {/* ── Brands ── */}
      <section className="section brands-section">
        <div className="container">
          <div className="section-header">
            <span className="badge">Partners</span>
            <h2>Legendary Brands</h2>
          </div>
          <div className="brands-row">
            {brands.map((b) => (
              <div key={b.name} className="brand-chip">
                <span className="brand-chip-logo">{b.logo}</span>
                <span>{b.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Experience Banner ── */}
      <section className="experience-banner">
        <div className="container experience-inner">
          <div className="experience-text">
            <span className="badge">Exclusive</span>
            <h2>The AutoLuxe Experience</h2>
            <p>
              From private viewings in our climate-controlled showroom to track days on our circuit —
              every touchpoint is crafted for connoisseurs. We don't just sell cars; we create relationships.
            </p>
            <Link to="/about" className="btn btn-primary">Discover Our Story →</Link>
          </div>
          <div className="experience-img">
            <img
              src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=700&q=80"
              alt="Showroom experience"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
