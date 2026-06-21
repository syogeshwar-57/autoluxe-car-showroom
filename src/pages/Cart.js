import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/AppContext";
import { useScrollToTop } from "../hooks/useCustomHooks";
import "./Cart.css";

export default function Cart() {
  useScrollToTop();
  const { cart, removeFromCart, clearCart } = useCart();

  const formatPrice = (price) =>
    new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(price);

  const total = cart.reduce((sum, c) => sum + c.price, 0);

  return (
    <div className="cart-page">
      <div className="page-header">
        <div className="container">
          <span className="badge">Saved List</span>
          <h1>My Saved Cars</h1>
          <p>Your curated shortlist of dream machines.</p>
        </div>
      </div>

      <div className="container cart-layout">
        {/* Conditional Rendering */}
        {cart.length === 0 ? (
          <div className="empty-cart">
            <div className="empty-cart-icon">🚗</div>
            <h2>Your list is empty</h2>
            <p>Save cars from our showroom to compare them here.</p>
            <Link to="/showroom" className="btn btn-primary">Browse Showroom</Link>
          </div>
        ) : (
          <>
            <div className="cart-list">
              <div className="cart-list-header">
                <span>{cart.length} car{cart.length !== 1 ? "s" : ""} saved</span>
                {/* CRUD - Delete All */}
                <button className="btn btn-ghost" onClick={clearCart}>Clear All</button>
              </div>

              {/* List Rendering */}
              {cart.map((car) => (
                <div key={car.id} className="cart-item card">
                  <div className="cart-item-image">
                    <img src={car.image} alt={car.name} />
                  </div>
                  <div className="cart-item-info">
                    <p className="cart-item-brand">{car.brand}</p>
                    <h3 className="cart-item-name">{car.name}</h3>
                    <div className="cart-item-specs">
                      <span>⚡ {car.horsepower}hp</span>
                      <span>🏁 {car.topSpeed} km/h</span>
                      <span>⛽ {car.fuel}</span>
                    </div>
                    <div className="cart-item-price">{formatPrice(car.price)}</div>
                  </div>
                  <div className="cart-item-actions">
                    <Link to={`/showroom/${car.id}`} className="btn btn-outline">View Details</Link>
                    {/* CRUD - Delete one */}
                    <button
                      className="btn btn-ghost remove-btn"
                      onClick={() => removeFromCart(car.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <aside className="cart-summary card">
              <h3>Summary</h3>
              <div className="summary-rows">
                {cart.map((c) => (
                  <div key={c.id} className="summary-row">
                    <span>{c.name}</span>
                    <span>{formatPrice(c.price)}</span>
                  </div>
                ))}
              </div>
              <div className="summary-total">
                <span>Total Value</span>
                <span>{formatPrice(total)}</span>
              </div>
              <Link to="/contact" className="btn btn-primary summary-cta">
                Enquire About All
              </Link>
              <Link to="/showroom" className="btn btn-ghost summary-back">
                ← Continue Browsing
              </Link>
            </aside>
          </>
        )}
      </div>
    </div>
  );
}
