import React, { useContext } from "react";
import "./Footer.css";
import { StoreContext } from "../../context/StoreContext";

const Footer = () => {
  const { t, language, restaurantInfo } = useContext(StoreContext);

  return (
    <footer className="footer" id="contact">
      <div className="footer-container">
        <div className="footer-content">
          {/* Brand Column */}
          <div className="footer-brand">
            <div className="footer-logo">
              <span className="footer-logo-icon">👑</span>
              <div>
                <h3 className="footer-logo-en">Royal Katra</h3>
                <p className="footer-logo-hi">रॉयल कटरा</p>
              </div>
            </div>
            <p className="footer-tagline">
              {t(
                "Restaurant · Banquet Hall · Hotel",
                "रेस्टोरेंट · विवाह भवन · होटल"
              )}
            </p>
            <p className="footer-desc">
              {t(
                "Experience the finest Indian cuisine with a royal touch. Premium dining, grand celebrations, and comfortable stays.",
                "शाही अंदाज़ में बेहतरीन भारतीय व्यंजनों का आनंद लें। प्रीमियम डाइनिंग, भव्य समारोह और आरामदायक ठहराव।"
              )}
            </p>
            <div className="footer-social">
              <a
                href={restaurantInfo.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                aria-label="Facebook"
              >
                📘 Facebook
              </a>
              <a
                href={`https://wa.me/91${restaurantInfo.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="social-link whatsapp-link"
                aria-label="WhatsApp"
              >
                💬 WhatsApp
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-links">
            <h4>{t("Quick Links", "त्वरित लिंक")}</h4>
            <ul>
              <li><a href="#home">{t("Home", "होम")}</a></li>
              <li><a href="#menu">{t("Menu", "मेन्यू")}</a></li>
              <li><a href="#services">{t("Services", "सेवाएं")}</a></li>
              <li><a href="#gallery">{t("Gallery", "गैलरी")}</a></li>
              <li><a href="#contact">{t("Contact", "संपर्क")}</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="footer-contact">
            <h4>{t("Contact Us", "संपर्क करें")}</h4>
            <div className="contact-items">
              <div className="contact-item">
                <span className="contact-icon">📍</span>
                <div>
                  <p>{language === "en" ? restaurantInfo.address_en : restaurantInfo.address_hi}</p>
                </div>
              </div>
              <div className="contact-item">
                <span className="contact-icon">📞</span>
                <div>
                  <a href={`tel:+91${restaurantInfo.phone1}`}>{restaurantInfo.phone1}</a>
                  <br />
                  <a href={`tel:+91${restaurantInfo.phone2}`}>{restaurantInfo.phone2}</a>
                </div>
              </div>
              <div className="contact-item">
                <span className="contact-icon">🕐</span>
                <p>
                  {t("Open Daily", "रोज़ाना खुला")}: {restaurantInfo.openingTime} - {restaurantInfo.closingTime}
                </p>
              </div>
              <div className="contact-item">
                <span className="contact-icon">💬</span>
                <div>
                  <p>{t("WhatsApp Order", "व्हाट्सएप ऑर्डर")}</p>
                  <a href={`https://wa.me/91${restaurantInfo.whatsapp}`} target="_blank" rel="noopener noreferrer">
                    {restaurantInfo.whatsapp}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Map */}
          <div className="footer-map">
            <h4>{t("Find Us", "हमें खोजें")}</h4>
            <div className="map-container">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3584.5!2d85.95!3d26.5!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjbCsDMwJzAwLjAiTiA4NcKwNTcnMDAuMCJF!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%"
                height="200"
                style={{ border: 0, borderRadius: '12px' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Royal Katra Location"
              ></iframe>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <div className="footer-divider"></div>
          <div className="footer-bottom-content">
            <p>© {new Date().getFullYear()} Royal Katra (रॉयल कटरा). {t("All Rights Reserved.", "सर्वाधिकार सुरक्षित।")}</p>
            <p className="footer-made">
              {t("Made with ❤️ in Sitamarhi", "सीतामढ़ी में ❤️ से बनाया गया")}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
