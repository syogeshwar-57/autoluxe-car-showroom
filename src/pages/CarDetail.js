import React, { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useCarById, useScrollToTop } from "../hooks/useCustomHooks";
import { useCart } from "../context/AppContext";
import "./CarDetail.css";

export default function CarDetail() {
  useScrollToTop();
  const { id } = useParams(); // useParams
  const navigate = useNavigate();
  const { car, loading } = useCarById(id);
  const { addToCart, removeFromCart, isInCart } = useCart();
  const [activeTab, setActiveTab] = useState("overview");
  const [toast, setToast] = useState(null);

  const formatPrice = (price) =>
    new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(price);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2500);
  };

  const handleCart = () => {
    if (isInCart(car.id)) {
      removeFromCart(car.id);
      showToast("Removed from saved list");
    } else {
      addToCart(car);
      showToast("Added to your saved list ✓");
    }
  };

  // Conditional rendering: loading state
  if (loading) return <div className="spinner" style={{ marginTop: "120px" }} />;
  if (!car)
    return (
      <div className="not-found">
        <h2>Car not found</h2>
        <button className="btn btn-primary" onClick={() => navigate("/showroom")}>Back to Showroom</button>
      </div>
    );

  const tabs = ["overview", "specs", "features"];

  return (
    <div className="car-detail">
      {/* Breadcrumb */}
      <div className="breadcrumb-bar">
        <div className="container breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <Link to="/showroom">Showroom</Link>
          <span>/</span>
          <span>{car.name}</span>
        </div>
      </div>

      <div className="container detail-layout">
        {/* Image */}
        <div className="detail-image-col">
          <div className="detail-image-wrap">
            <img src={car.image} alt={car.name} />
            <div className="detail-badges">
              <span className={`availability-badge ${car.available ? "available" : "sold"}`}>
                {car.available ? "Available Now" : "Sold Out"}
              </span>
              <span className="category-tag">{car.category}</span>
            </div>
          </div>
        </div>

        {/* Info */}
        <div className="detail-info-col">
          <p className="detail-brand">{car.brand}</p>
          <h1 className="detail-name">{car.name}</h1>
          <div className="detail-meta">
            <span>{car.year}</span>
            <span>·</span>
            <span>{car.color}</span>
            <span>·</span>
            <span>{car.fuel}</span>
          </div>

          <div className="detail-price">{formatPrice(car.price)}</div>

          {/* Key highlights */}
          <div className="highlight-grid">
            <div className="highlight-item">
              <div className="highlight-value">{car.horsepower}<span>hp</span></div>
              <div className="highlight-label">Power</div>
            </div>
            <div className="highlight-item">
              <div className="highlight-value">{car.topSpeed}<span>km/h</span></div>
              <div className="highlight-label">Top Speed</div>
            </div>
            <div className="highlight-item">
              <div className="highlight-value">{car.acceleration}<span>s</span></div>
              <div className="highlight-label">0–100 km/h</div>
            </div>
          </div>

          {/* Tabs */}
          <div className="detail-tabs">
            {tabs.map((t) => (
              <button
                key={t}
                className={`tab-btn ${activeTab === t ? "active" : ""}`}
                onClick={() => setActiveTab(t)}
              >
                {t.charAt(0).toUpperCase() + t.slice(1)}
              </button>
            ))}
          </div>

          <div className="tab-content">
            {/* Conditional Rendering by tab */}
            {activeTab === "overview" && (
              <p className="detail-description">{car.description}</p>
            )}
            {activeTab === "specs" && (
              <div className="specs-table">
                {[
                  ["Brand", car.brand],
                  ["Model", car.name],
                  ["Year", car.year],
                  ["Fuel Type", car.fuel],
                  ["Transmission", car.transmission],
                  ["Horsepower", `${car.horsepower} hp`],
                  ["Top Speed", `${car.topSpeed} km/h`],
                  ["0–100 km/h", `${car.acceleration} seconds`],
                  ["Colour", car.color],
                ].map(([k, v]) => (
                  <div key={k} className="spec-row">
                    <span className="spec-key">{k}</span>
                    <span className="spec-val">{v}</span>
                  </div>
                ))}
              </div>
            )}
            {activeTab === "features" && (
              <ul className="features-list">
                {car.features.map((f) => (
                  <li key={f}><span className="feature-dot">✦</span> {f}</li>
                ))}
              </ul>
            )}
          </div>

          <div className="detail-actions">
            <button
              className={`btn ${isInCart(car.id) ? "btn-outline" : "btn-primary"} detail-action-btn`}
              onClick={handleCart}
            >
              {isInCart(car.id) ? "✓ Saved" : "Save Car"}
            </button>
            <Link to="/contact" className="btn btn-outline detail-action-btn">
              Enquire Now
            </Link>
          </div>
        </div>
      </div>

      {/* Toast */}
      {toast && <div className="toast">✓ {toast}</div>}
    </div>
  );
}
