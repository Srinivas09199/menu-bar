import React, { useState } from 'react';
import './Navigation.css';

const Navigation = () => {
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const menuItems = [
    {
      label: 'FOR PATIENTS',
      items: ['Find Treatments', 'Compare Prices', 'Patient Resources']
    },
    {
      label: 'FOR PROFESSIONALS',
      items: ['Join Network', 'Professional Tools', 'Certifications']
    },
    {
      label: 'CONFERENCE',
      items: ['Upcoming Events', 'Past Conferences', 'Register Now']
    },
    {
      label: 'RESEARCH',
      items: ['Latest Studies', 'Publications', 'Research Partners']
    },
    {
      label: 'MAGAZINE',
      items: ['Current Issue', 'Archives', 'Subscribe']
    },
    {
      label: 'ABOUT / CONTACT',
      items: ['About Us', 'Contact', 'Careers']
    }
  ];

  return (
    <>
      <nav className="navigation">
        <div className="nav-container">
          <ul className="nav-menu">
            {menuItems.map((item, index) => (
              <li
                key={index}
                className="nav-item"
                onMouseEnter={() => setActiveDropdown(index)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <a href={`#${item.label.toLowerCase().replace(/ /g, '-')}`} className="nav-link">
                  {item.label}
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M19 9l-7 7-7-7"
                    ></path>
                  </svg>
                </a>
                {activeDropdown === index && (
                  <div className="dropdown">
                    {item.items.map((subItem, subIndex) => (
                      <a key={subIndex} href={`#${subItem.toLowerCase().replace(/ /g, '-')}`}>
                        {subItem}
                      </a>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* Mobile Navigation */}
      <div className={`mobile-nav ${mobileNavOpen ? 'active' : ''}`}>
        {menuItems.map((item, index) => (
          <a key={index} href={`#${item.label.toLowerCase().replace(/ /g, '-')}`}>
            {item.label} <span>›</span>
          </a>
        ))}
      </div>
    </>
  );
};

export default Navigation;