import React, { useEffect, useRef, useState } from "react";
import { useScrollToTop } from "../hooks/useCustomHooks";
import "./About.css";

const team = [
  { name: "Arjun Mehta", role: "Founder & CEO", exp: "25 years", emoji: "👨‍💼" },
  { name: "Priya Rajesh", role: "Head of Sales", exp: "18 years", emoji: "👩‍💼" },
  { name: "Vikram Singh", role: "Chief Mechanic", exp: "20 years", emoji: "🔧" },
  { name: "Ananya Nair", role: "Design Specialist", exp: "12 years", emoji: "🎨" },
];

const milestones = [
  { year: 2009, event: "AutoLuxe founded in Puducherry with 5 cars" },
  { year: 2012, event: "Became official Ferrari dealership partner" },
  { year: 2015, event: "Expanded to 3000 sq ft luxury showroom" },
  { year: 2018, event: "Launched in-house customization studio" },
  { year: 2021, event: "Added electric vehicle category — first in South India" },
  { year: 2024, event: "₹500 Crore in total car sales milestone reached" },
];

const values = [
  { icon: "🏆", title: "Excellence", desc: "Every car, every interaction — held to the highest standard." },
  { icon: "🤝", title: "Trust", desc: "Transparent pricing, honest advice, and lifelong relationships." },
  { icon: "💡", title: "Innovation", desc: "Staying ahead of automotive trends to serve you better." },
  { icon: "❤️", title: "Passion", desc: "We love cars as much as you do. It shows in everything we do." },
];

export default function About() {
  useScrollToTop();
  // useRef: intersection observer for animate-in
  const timelineRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (timelineRef.current) observer.observe(timelineRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="about-page">
      <div className="page-header">
        <div className="container">
          <span className="badge">Our Story</span>
          <h1>About AutoLuxe</h1>
          <p>Fifteen years of curating the world's finest automobiles for India's most discerning clients.</p>
        </div>
      </div>

      {/* ── Intro ── */}
      <section className="section">
        <div className="container about-intro">
          <div className="intro-text">
            <h2>Born From a Love of Machines</h2>
            <p>
              AutoLuxe was founded in 2009 in Puducherry by Arjun Mehta — a mechanical engineer turned
              entrepreneur who believed South India deserved access to the world's greatest cars without
              flying to Mumbai or Delhi.
            </p>
            <p>
              What started as a small 5-car operation has grown into India's most respected independent
              luxury dealership, with partnerships spanning Ferrari, Lamborghini, Porsche, Mercedes-Benz,
              and the world's finest electric marques.
            </p>
          </div>
          <div className="intro-image">
            <img src="https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=700&q=80" alt="About AutoLuxe" />
          </div>
        </div>
      </section>

      {/* ── Values ── */}
      <section className="section values-section">
        <div className="container">
          <div className="section-header">
            <span className="badge">What Drives Us</span>
            <h2>Our Values</h2>
          </div>
          <div className="grid-4">
            {values.map((v) => (
              <div key={v.title} className="value-card card">
                <div className="value-icon">{v.icon}</div>
                <h3>{v.title}</h3>
                <p>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Timeline ── */}
      <section className="section timeline-section" ref={timelineRef}>
        <div className="container">
          <div className="section-header">
            <span className="badge">Journey</span>
            <h2>Our Milestones</h2>
          </div>
          <div className={`timeline ${visible ? "visible" : ""}`}>
            {milestones.map((m, i) => (
              <div key={m.year} className={`timeline-item ${i % 2 === 0 ? "left" : "right"}`}>
                <div className="timeline-content card">
                  <div className="timeline-year">{m.year}</div>
                  <p>{m.event}</p>
                </div>
                <div className="timeline-dot" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Team ── */}
      <section className="section team-section">
        <div className="container">
          <div className="section-header">
            <span className="badge">The People</span>
            <h2>Meet the Team</h2>
          </div>
          <div className="grid-4">
            {team.map((member) => (
              <div key={member.name} className="team-card card">
                <div className="team-avatar">{member.emoji}</div>
                <h3>{member.name}</h3>
                <p className="team-role">{member.role}</p>
                <p className="team-exp">{member.exp} experience</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
