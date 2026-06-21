import React from "react";
import { Outlet, NavLink, Link } from "react-router-dom";
import { services } from "../../data/cars";
import { useScrollToTop } from "../../hooks/useCustomHooks";
import "./Services.css";

export default function Services() {
  useScrollToTop();

  return (
    <div className="services-page">
      <div className="page-header">
        <div className="container">
          <span className="badge">What We Offer</span>
          <h1>Our Services</h1>
          <p>Beyond selling cars, we provide a complete ownership ecosystem for the discerning collector.</p>
        </div>
      </div>

      <div className="container services-layout">
        {/* ── Service Nav ── */}
        <aside className="services-sidebar">
          <h3>Choose Service</h3>
          <nav className="service-nav">
            {services.map((s) => (
              <NavLink
                key={s.id}
                to={`/services/${s.id}`}
                className={({ isActive }) => `service-nav-item ${isActive ? "active" : ""}`}
              >
                <span className="service-nav-icon">{s.icon}</span>
                <div>
                  <div className="service-nav-title">{s.title}</div>
                  <div className="service-nav-desc">{s.shortDesc}</div>
                </div>
              </NavLink>
            ))}
          </nav>
        </aside>

        {/* ── Nested Outlet ── */}
        <main className="services-main">
          <Outlet />

          {/* Default content when no sub-route is selected */}
          <div className="services-overview">
            <h2>World-Class Service, Every Time</h2>
            <p>Select a service category from the left to explore what we offer.</p>

            <div className="service-cards-preview grid-2">
              {/* List Rendering */}
              {services.map((s) => (
                <Link to={`/services/${s.id}`} key={s.id} className="service-preview-card card">
                  <div className="service-preview-icon">{s.icon}</div>
                  <h3>{s.title}</h3>
                  <p>{s.shortDesc}</p>
                  <span className="service-preview-count">{s.subServices.length} services →</span>
                </Link>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
