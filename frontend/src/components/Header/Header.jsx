import React, { useContext, useState, useEffect } from "react";
import "./Header.css";
import { StoreContext } from "../../context/StoreContext";

const Header = () => {
  const { t, language, restaurantInfo, offers } = useContext(StoreContext);
  const [currentOffer, setCurrentOffer] = useState(0);

  const activeOffers = offers.filter((o) => o.isActive);

  useEffect(() => {
    if (activeOffers.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentOffer((prev) => (prev + 1) % activeOffers.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [activeOffers.length]);

  return (
    <section className="header" id="home">
      {/* Hero Background */}
      <div className="header-bg">
        <img src="/hero_banner.png" alt="Royal Katra Restaurant" />
        <div className="header-overlay"></div>
      </div>

      {/* Hero Content */}
      <div className="header-contents animate-fadeInUp">
        <div className="header-badge">
          <span>👑</span>
          <span>{t("Since 2024", "2024 से")}</span>
        </div>

        <h1 className="header-title">
          <span className="title-welcome">{t("Welcome to", "आपका स्वागत है")}</span>
          <span className="title-name">
            <span className="title-name-en">Royal Katra</span>
            <span className="title-name-hi">रॉयल कटरा</span>
          </span>
        </h1>

        <p className="header-subtitle">
          {t(
            "Restaurant · Banquet Hall · Hotel",
            "रेस्टोरेंट · विवाह भवन (बैंक्वेट हॉल) · होटल"
          )}
        </p>

        <p className="header-desc">
          {t(
            "Experience the finest Indian cuisine with a royal touch. Enjoy our delicious dishes, beautiful ambiance, and warm hospitality. Home delivery available!",
            "शाही अंदाज़ में बेहतरीन भारतीय व्यंजनों का आनंद लें। हमारे स्वादिष्ट व्यंजनों, खूबसूरत माहौल और गर्मजोशी भरे आतिथ्य का मज़ा लें। होम डिलीवरी उपलब्ध!"
          )}
        </p>

        <div className="header-actions">
          <a href="#menu" className="btn-primary">
            🍽️ {t("View Menu", "मेन्यू देखें")}
          </a>
          <a
            href={`https://wa.me/91${restaurantInfo.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp"
          >
            💬 {t("Order via WhatsApp", "व्हाट्सएप पर ऑर्डर करें")}
          </a>
        </div>

        <div className="header-contact-strip">
          <a href={`tel:+91${restaurantInfo.phone1}`} className="contact-chip">
            📞 {restaurantInfo.phone1}
          </a>
          <a href={`tel:+91${restaurantInfo.phone2}`} className="contact-chip">
            📞 {restaurantInfo.phone2}
          </a>
        </div>
      </div>

      {/* Offer Ticker */}
      {activeOffers.length > 0 && (
        <div className="header-offer-ticker">
          <div className="offer-ticker-content">
            <span className="offer-badge">{activeOffers[currentOffer]?.discount}</span>
            <span className="offer-text">
              {language === "en"
                ? activeOffers[currentOffer]?.title_en
                : activeOffers[currentOffer]?.title_hi}
              {" — "}
              {language === "en"
                ? activeOffers[currentOffer]?.description_en
                : activeOffers[currentOffer]?.description_hi}
            </span>
          </div>
          {activeOffers.length > 1 && (
            <div className="offer-dots">
              {activeOffers.map((_, i) => (
                <span
                  key={i}
                  className={`offer-dot ${i === currentOffer ? "active" : ""}`}
                  onClick={() => setCurrentOffer(i)}
                ></span>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Scroll Indicator */}
      <div className="scroll-indicator">
        <div className="scroll-arrow">↓</div>
      </div>
    </section>
  );
};

export default Header;
