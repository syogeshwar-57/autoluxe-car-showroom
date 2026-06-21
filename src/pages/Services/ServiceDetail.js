import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { services } from "../../data/cars";
import "./ServiceDetail.css";

const formatPrice = (p) =>
  p === 0 ? "Free Consultation" :
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(p);

export default function ServiceDetail() {
  const { serviceId } = useParams(); // useParams nested routing
  const service = services.find((s) => s.id === serviceId);
  const [selectedSub, setSelectedSub] = useState(null);

  if (!service) {
    return (
      <div className="service-not-found">
        <h2>Service not found</h2>
        <Link to="/services" className="btn btn-primary">Back to Services</Link>
      </div>
    );
  }

  return (
    <div className="service-detail">
      <div className="service-detail-header">
        <div className="service-big-icon">{service.icon}</div>
        <div>
          <span className="badge">Service</span>
          <h2>{service.title}</h2>
          <p>{service.description}</p>
        </div>
      </div>

      <div className="sub-services">
        <h3>Available Options</h3>
        <div className="sub-service-list">
          {/* List Rendering with conditional rendering on selection */}
          {service.subServices.map((sub) => (
            <div
              key={sub.id}
              className={`sub-service-card card ${selectedSub === sub.id ? "selected" : ""}`}
              onClick={() => setSelectedSub(selectedSub === sub.id ? null : sub.id)}
            >
              <div className="sub-service-header">
                <div>
                  <h4>{sub.name}</h4>
                  <div className="sub-service-meta">
                    <span>⏱ {sub.duration}</span>
                  </div>
                </div>
                <div className="sub-service-price">{formatPrice(sub.price)}</div>
              </div>

              {/* Conditional Rendering */}
              {selectedSub === sub.id && (
                <div className="sub-service-body">
                  <p>{sub.description}</p>
                  <Link to="/contact" className="btn btn-primary sub-book-btn">
                    Book This Service
                  </Link>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
