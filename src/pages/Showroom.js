import React, { useState } from "react";
import { useSearchParams } from "react-router-dom";
import CarCard from "../components/CarCard";
import { useCars } from "../hooks/useCustomHooks";
import { categories, brands } from "../data/cars";
import { useScrollToTop } from "../hooks/useCustomHooks";
import "./Showroom.css";

export default function Showroom() {
  useScrollToTop();
  const [searchParams, setSearchParams] = useSearchParams();

  // useSearchParams: persist filters in URL
  const [category, setCategory] = useState(searchParams.get("category") || "All");
  const [brand, setBrand] = useState(searchParams.get("brand") || "All");
  const [search, setSearch] = useState(searchParams.get("q") || "");
  const [maxPrice, setMaxPrice] = useState(Number(searchParams.get("maxPrice")) || 40000000);
  const [sortBy, setSortBy] = useState("default");

  const { cars, loading } = useCars({ category, brand, search, maxPrice });

  const updateFilter = (key, value, setter) => {
    setter(value);
    const newParams = new URLSearchParams(searchParams);
    if (value && value !== "All") newParams.set(key, value);
    else newParams.delete(key);
    setSearchParams(newParams);
  };

  const sortedCars = [...cars].sort((a, b) => {
    if (sortBy === "price-asc") return a.price - b.price;
    if (sortBy === "price-desc") return b.price - a.price;
    if (sortBy === "power") return b.horsepower - a.horsepower;
    if (sortBy === "speed") return b.topSpeed - a.topSpeed;
    return 0;
  });

  const resetFilters = () => {
    setCategory("All"); setBrand("All"); setSearch(""); setMaxPrice(40000000); setSortBy("default");
    setSearchParams({});
  };

  const formatPrice = (p) =>
    new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(p);

  return (
    <div className="showroom-page">
      <div className="page-header">
        <div className="container">
          <span className="badge">Our Collection</span>
          <h1>The Showroom</h1>
          <p>Every car here has been personally inspected and certified by our experts.</p>
        </div>
      </div>

      <div className="container showroom-layout">
        {/* ── Sidebar Filters ── */}
        <aside className="filters-sidebar">
          <div className="filter-header">
            <h3>Filters</h3>
            <button className="btn btn-ghost" onClick={resetFilters}>Reset</button>
          </div>

          <div className="filter-group">
            <label className="filter-label">Search</label>
            <input
              type="text"
              className="form-input"
              placeholder="Name or brand..."
              value={search}
              onChange={(e) => updateFilter("q", e.target.value, setSearch)}
            />
          </div>

          <div className="filter-group">
            <label className="filter-label">Category</label>
            <div className="filter-pills">
              {categories.map((c) => (
                <button
                  key={c}
                  className={`pill ${category === c ? "active" : ""}`}
                  onClick={() => updateFilter("category", c, setCategory)}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="filter-group">
            <label className="filter-label">Brand</label>
            <select
              className="form-select"
              value={brand}
              onChange={(e) => updateFilter("brand", e.target.value, setBrand)}
            >
              {brands.map((b) => <option key={b}>{b}</option>)}
            </select>
          </div>

          <div className="filter-group">
            <label className="filter-label">Max Price: {formatPrice(maxPrice)}</label>
            <input
              type="range"
              min={5000000}
              max={40000000}
              step={500000}
              value={maxPrice}
              onChange={(e) => updateFilter("maxPrice", Number(e.target.value), setMaxPrice)}
              className="price-range"
            />
            <div className="range-labels">
              <span>₹50L</span>
              <span>₹4Cr</span>
            </div>
          </div>

          <div className="filter-group">
            <label className="filter-label">Sort By</label>
            <select className="form-select" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="default">Default</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="power">Most Powerful</option>
              <option value="speed">Top Speed</option>
            </select>
          </div>
        </aside>

        {/* ── Car Grid ── */}
        <main className="showroom-main">
          <div className="results-bar">
            <p className="results-count">
              {loading ? "Loading..." : `${sortedCars.length} car${sortedCars.length !== 1 ? "s" : ""} found`}
            </p>
          </div>

          {loading ? (
            <div className="spinner" />
          ) : sortedCars.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">🚗</div>
              <h3>No cars found</h3>
              <p>Try adjusting your filters</p>
              <button className="btn btn-primary" onClick={resetFilters}>Clear Filters</button>
            </div>
          ) : (
            <div className="cars-grid">
              {/* List Rendering */}
              {sortedCars.map((car) => (
                <CarCard key={car.id} car={car} />
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
