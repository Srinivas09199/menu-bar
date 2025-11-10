import React from 'react';
import './HeroSection.css';

const HeroSection = () => {
  return (
    <section className="hero">
      {/* Left Section - Providers */}
      <div className="hero-left">
        <div className="hero-content">
          <span className="badge badge-blue">PROVIDERS</span>
          <h1>Revolutionizing Medical Tourism with Mastercard and MTA</h1>
          <p>
            Mastercard and MTA announced the launch of an innovative platform integrated with
            Mastercard's payment capabilities, bringing unprecedented one-stop convenience,
            flexibility, and trust to the medical tourism sector.
          </p>
          <button className="cta-btn cta-btn-white">
            <span>LEARN MORE</span>
            <span>→</span>
          </button>

          <div className="partners">
            <span className="partner-logo">better</span>
            <div className="partner-badge">MTA</div>
            <span className="partner-text">Payments network partner</span>
            <div className="mastercard">
              <div className="mc-circle mc-red"></div>
              <div className="mc-circle mc-orange"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Section - Patients */}
      <div className="hero-right">
        <div className="hero-content">
          <span className="badge badge-yellow">PATIENTS</span>
          <h1>Healthcare for Everyone, Everywhere</h1>
          <ul className="feature-list">
            <li>
              <span className="check-icon">✓</span>
              <span>Healthcare for every budget</span>
            </li>
            <li>
              <span className="check-icon">✓</span>
              <span>Completely free consultations</span>
            </li>
            <li>
              <span className="check-icon">✓</span>
              <span>No commitment required</span>
            </li>
          </ul>
          <button className="cta-btn cta-btn-yellow">
            <span>GET A FREE QUOTE</span>
            <span>→</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;