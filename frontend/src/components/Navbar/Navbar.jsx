import React, { useContext, useState, useEffect } from "react";
import "./Navbar.css";
import { Link } from "react-router-dom";
import { StoreContext } from "../../context/StoreContext";

const Navbar = () => {
  const { language, toggleLanguage, t, restaurantInfo } = useContext(StoreContext);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { id: "home", label_en: "Home", label_hi: "होम", href: "#home" },
    { id: "menu", label_en: "Menu", label_hi: "मेन्यू", href: "#menu" },
    { id: "services", label_en: "Services", label_hi: "सेवाएं", href: "#services" },
    { id: "gallery", label_en: "Gallery", label_hi: "गैलरी", href: "#gallery" },
    { id: "contact", label_en: "Contact", label_hi: "संपर्क", href: "#contact" },
  ];

  const handleNavClick = (id) => {
    setActiveSection(id);
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className={`navbar ${isScrolled ? "navbar-scrolled" : ""}`} id="navbar">
      <div className="navbar-container">
        {/* Logo */}
        <Link to="/" className="navbar-logo" id="navbar-logo">
          <div className="logo-icon">👑</div>
          <div className="logo-text">
            <span className="logo-name-en">Royal Katra</span>
            <span className="logo-name-hi">रॉयल कटरा</span>
          </div>
        </Link>

        {/* Desktop Menu */}
        <ul className="navbar-menu">
          {navItems.map((item) => (
            <li key={item.id}>
              <a
                href={item.href}
                onClick={() => handleNavClick(item.id)}
                className={activeSection === item.id ? "active" : ""}
              >
                {t(item.label_en, item.label_hi)}
              </a>
            </li>
          ))}
        </ul>

        {/* Right Actions */}
        <div className="navbar-right">
          {/* Language Toggle */}
          <button
            className="lang-toggle"
            onClick={toggleLanguage}
            id="lang-toggle-btn"
            title={language === "en" ? "हिंदी में देखें" : "View in English"}
          >
            {language === "en" ? "हिं" : "EN"}
          </button>

          {/* Call Button */}
          <a
            href={`tel:+91${restaurantInfo.phone1}`}
            className="navbar-call-btn"
            id="navbar-call-btn"
          >
            📞 <span className="call-text">{t("Call Now", "कॉल करें")}</span>
          </a>

          {/* Mobile Menu Toggle */}
          <button
            className={`hamburger ${isMobileMenuOpen ? "open" : ""}`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            id="mobile-menu-toggle"
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${isMobileMenuOpen ? "mobile-menu-open" : ""}`}>
        <ul>
          {navItems.map((item) => (
            <li key={item.id}>
              <a
                href={item.href}
                onClick={() => handleNavClick(item.id)}
                className={activeSection === item.id ? "active" : ""}
              >
                {t(item.label_en, item.label_hi)}
              </a>
            </li>
          ))}
        </ul>
        <div className="mobile-menu-actions">
          <a
            href={`https://wa.me/91${restaurantInfo.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp mobile-whatsapp"
          >
            💬 WhatsApp {t("Order", "ऑर्डर")}
          </a>
          <a href={`tel:+91${restaurantInfo.phone1}`} className="btn-primary mobile-call">
            📞 {restaurantInfo.phone1}
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
