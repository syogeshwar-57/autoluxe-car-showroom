import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/AppContext";
import "./CarCard.css";

const CarCard = ({ car }) => {
  const { addToCart, removeFromCart, isInCart } = useCart();
  const inCart = isInCart(car.id);

  const formatPrice = (price) =>
    new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(price);

  const handleCartToggle = (e) => {
    e.preventDefault();
    if (inCart) removeFromCart(car.id);
    else addToCart(car);
  };

  return (
    <div className="car-card card">
      <div className="car-card-image">
        <img src={car.image} alt={car.name} loading="lazy" />
        <div className="car-card-overlay">
          <span className={`availability-badge ${car.available ? "available" : "sold"}`}>
            {car.available ? "Available" : "Sold Out"}
          </span>
          <span className="category-tag">{car.category}</span>
        </div>
      </div>

      <div className="car-card-body">
        <div className="car-card-header">
          <div>
            <p className="car-brand">{car.brand}</p>
            <h3 className="car-name">{car.name}</h3>
          </div>
          <div className="car-year">{car.year}</div>
        </div>

        <div className="car-specs">
          <div className="spec-item">
            <span className="spec-icon">⚡</span>
            <span>{car.horsepower} hp</span>
          </div>
          <div className="spec-item">
            <span className="spec-icon">🏁</span>
            <span>{car.topSpeed} km/h</span>
          </div>
          <div className="spec-item">
            <span className="spec-icon">⏱</span>
            <span>0–100 in {car.acceleration}s</span>
          </div>
          <div className="spec-item">
            <span className="spec-icon">⛽</span>
            <span>{car.fuel}</span>
          </div>
        </div>

        <div className="car-card-footer">
          <div className="car-price">{formatPrice(car.price)}</div>
          <div className="car-actions">
            <button
              className={`btn ${inCart ? "btn-outline" : "btn-ghost"} cart-toggle`}
              onClick={handleCartToggle}
            >
              {inCart ? "✓ Saved" : "＋ Save"}
            </button>
            <Link to={`/showroom/${car.id}`} className="btn btn-primary">
              View
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CarCard;
