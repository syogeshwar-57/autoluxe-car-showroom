import React, { useReducer, useRef } from "react";
import { cars } from "../data/cars";
import {
  enquiryReducer,
  enquiryInitialState,
  validateEnquiry,
} from "../reducers/enquiryReducer";
import { useScrollToTop } from "../hooks/useCustomHooks";
import "./Contact.css";

const contactInfo = [
  { icon: "📍", label: "Visit Us", value: "12 Auto Plaza, Chennai Road, Puducherry – 605 001" },
  { icon: "📞", label: "Call Us", value: "+91 9876 543 210" },
  { icon: "✉️", label: "Email Us", value: "hello@autoluxe.in" },
  { icon: "🕐", label: "Hours", value: "Mon–Sat: 9:00 AM – 7:00 PM" },
];

export default function Contact() {
  useScrollToTop();
  // useReducer: enquiry form
  const [state, dispatch] = useReducer(enquiryReducer, enquiryInitialState);
  // useRef: focus first error field
  const nameRef = useRef(null);

  const set = (field, value) => dispatch({ type: "SET_FIELD", field, value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errors = validateEnquiry(state);
    if (Object.keys(errors).length > 0) {
      dispatch({ type: "SET_ERRORS", errors });
      nameRef.current?.focus();
      return;
    }
    dispatch({ type: "SET_SUBMITTING", value: true });
    // Simulate API call
    await new Promise((r) => setTimeout(r, 1500));
    dispatch({ type: "SET_SUBMITTED" });
  };

  // Conditional rendering: success state
  if (state.submitted) {
    return (
      <div className="contact-page">
        <div className="page-header">
          <div className="container">
            <h1>Contact Us</h1>
          </div>
        </div>
        <div className="container success-state">
          <div className="success-icon">✅</div>
          <h2>Thank You, {state.name.split(" ")[0]}!</h2>
          <p>Your enquiry has been received. Our team will contact you within 24 hours.</p>
          <button className="btn btn-primary" onClick={() => dispatch({ type: "RESET" })}>
            Send Another Enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="contact-page">
      <div className="page-header">
        <div className="container">
          <span className="badge">Get In Touch</span>
          <h1>Contact Us</h1>
          <p>Our team is ready to help you find your dream car.</p>
        </div>
      </div>

      <div className="container contact-layout">
        {/* ── Info ── */}
        <aside className="contact-info">
          <h2>Let's Talk</h2>
          <p>Whether you have a question about a specific car, need service advice, or want to arrange a private viewing — we're here.</p>

          <div className="info-cards">
            {contactInfo.map((c) => (
              <div key={c.label} className="info-card">
                <span className="info-icon">{c.icon}</span>
                <div>
                  <div className="info-label">{c.label}</div>
                  <div className="info-value">{c.value}</div>
                </div>
              </div>
            ))}
          </div>
        </aside>

        {/* ── Form ── */}
        <main className="contact-form-wrap">
          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            <h2>Send an Enquiry</h2>

            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">Full Name *</label>
                <input
                  ref={nameRef}
                  type="text"
                  className={`form-input ${state.errors.name ? "error" : ""}`}
                  placeholder="Your full name"
                  value={state.name}
                  onChange={(e) => set("name", e.target.value)}
                />
                {state.errors.name && <p className="form-error">{state.errors.name}</p>}
              </div>

              <div className="form-group">
                <label className="form-label">Email Address *</label>
                <input
                  type="email"
                  className={`form-input ${state.errors.email ? "error" : ""}`}
                  placeholder="you@example.com"
                  value={state.email}
                  onChange={(e) => set("email", e.target.value)}
                />
                {state.errors.email && <p className="form-error">{state.errors.email}</p>}
              </div>
            </div>

            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">Phone Number *</label>
                <input
                  type="tel"
                  className={`form-input ${state.errors.phone ? "error" : ""}`}
                  placeholder="10-digit mobile"
                  value={state.phone}
                  onChange={(e) => set("phone", e.target.value)}
                />
                {state.errors.phone && <p className="form-error">{state.errors.phone}</p>}
              </div>

              <div className="form-group">
                <label className="form-label">Car of Interest</label>
                <select
                  className="form-select"
                  value={state.carInterest}
                  onChange={(e) => set("carInterest", e.target.value)}
                >
                  <option value="">Select a car (optional)</option>
                  {/* List Rendering */}
                  {cars.map((c) => (
                    <option key={c.id} value={c.name}>{c.name}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Message *</label>
              <textarea
                className={`form-textarea ${state.errors.message ? "error" : ""}`}
                placeholder="Tell us how we can help..."
                value={state.message}
                onChange={(e) => set("message", e.target.value)}
                rows={5}
              />
              {state.errors.message && <p className="form-error">{state.errors.message}</p>}
            </div>

            <button
              type="submit"
              className="btn btn-primary submit-btn"
              disabled={state.submitting}
            >
              {/* Conditional rendering */}
              {state.submitting ? (
                <><span className="btn-spinner" /> Sending...</>
              ) : (
                "Send Enquiry →"
              )}
            </button>
          </form>
        </main>
      </div>
    </div>
  );
}
