import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-logo">🏎 <span>AUTO<em>LUXE</em></span></div>
            <p>India's premier destination for the world's finest automobiles. Experience the pinnacle of automotive luxury.</p>
            <div className="footer-social">
              {["Instagram", "LinkedIn", "YouTube", "Twitter"].map((s) => (
                <a key={s} href="#!" className="social-link">{s[0]}</a>
              ))}
            </div>
          </div>

          <div className="footer-col">
            <h4>Explore</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/showroom">Showroom</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Services</h4>
            <ul>
              <li><Link to="/services/maintenance">Maintenance</Link></li>
              <li><Link to="/services/customization">Customization</Link></li>
              <li><Link to="/services/finance">Finance</Link></li>
              <li><Link to="/services/test-drive">Test Drive</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Contact</h4>
            <ul className="contact-list">
              <li>📍 12 Auto Plaza, Chennai Road<br />Puducherry – 605 001</li>
              <li>📞 +91 9876 543 210</li>
              <li>✉️ hello@autoluxe.in</li>
              <li>🕐 Mon–Sat: 9am – 7pm</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {year} AutoLuxe India Pvt. Ltd. All rights reserved.</p>
          <div className="footer-legal">
            <a href="#!">Privacy Policy</a>
            <a href="#!">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
