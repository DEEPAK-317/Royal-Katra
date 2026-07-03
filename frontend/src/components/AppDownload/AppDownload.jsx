import React, { useContext } from "react";
import "./AppDownload.css";
import { StoreContext } from "../../context/StoreContext";

const Services = () => {
  const { t, language, restaurantInfo } = useContext(StoreContext);

  const services = [
    {
      icon: "🍽️",
      title_en: "Restaurant",
      title_hi: "रेस्टोरेंट",
      desc_en: "Enjoy authentic North Indian cuisine in a premium dining atmosphere. Our expert chefs prepare dishes with fresh ingredients and traditional recipes.",
      desc_hi: "प्रीमियम डाइनिंग माहौल में प्रामाणिक उत्तर भारतीय व्यंजनों का आनंद लें। हमारे विशेषज्ञ रसोइये ताजी सामग्री और पारंपरिक व्यंजनों से व्यंजन तैयार करते हैं।",
      features_en: ["Multi-cuisine Menu", "AC Dining Hall", "Family-friendly", "Home Delivery"],
      features_hi: ["मल्टी-कुज़ीन मेन्यू", "AC डाइनिंग हॉल", "परिवार के अनुकूल", "होम डिलीवरी"],
      image: "/restaurant_dining.png",
    },
    {
      icon: "🏰",
      title_en: "Banquet Hall",
      title_hi: "विवाह भवन (बैंक्वेट हॉल)",
      desc_en: "Grand Vivah Bhawan for weddings, receptions, and celebrations. Spacious hall with elegant décor, perfect for your special occasions.",
      desc_hi: "शादी, रिसेप्शन और समारोहों के लिए भव्य विवाह भवन। शानदार सजावट के साथ विशाल हॉल, आपके विशेष अवसरों के लिए उपयुक्त।",
      features_en: ["Wedding Ceremonies", "Reception Parties", "Birthday Celebrations", "Corporate Events"],
      features_hi: ["शादी समारोह", "रिसेप्शन पार्टी", "जन्मदिन समारोह", "कॉर्पोरेट इवेंट"],
      image: "/banquet_hall.png",
    },
    {
      icon: "🏨",
      title_en: "AC Rooms",
      title_hi: "वातानुकूलित कमरा",
      desc_en: "Comfortable air-conditioned rooms for a relaxing stay. Modern amenities with warm hospitality. Perfect for travelers and guests.",
      desc_hi: "आरामदायक वातानुकूलित कमरे। आधुनिक सुविधाओं के साथ गर्मजोशी भरा आतिथ्य। यात्रियों और मेहमानों के लिए उपयुक्त।",
      features_en: ["Air Conditioned", "Free Wi-Fi", "Room Service", "24/7 Available"],
      features_hi: ["वातानुकूलित", "मुफ्त वाई-फाई", "रूम सर्विस", "24/7 उपलब्ध"],
      image: "/ac_room.png",
    },
  ];

  return (
    <section className="services-section" id="services">
      <div className="section-title">
        <h2>{t("Our Services", "हमारी सेवाएं")}</h2>
        <p className="title-hindi">{t("हमारी सेवाएं", "Our Services")}</p>
        <div className="title-divider"></div>
        <p>
          {t(
            "From fine dining to grand celebrations, we offer complete hospitality services.",
            "बढ़िया भोजन से लेकर भव्य समारोहों तक, हम संपूर्ण आतिथ्य सेवाएं प्रदान करते हैं।"
          )}
        </p>
      </div>

      <div className="services-grid">
        {services.map((service, index) => (
          <div key={index} className="service-card glass-card">
            <div className="service-image">
              <img src={service.image} alt={language === "en" ? service.title_en : service.title_hi} loading="lazy" />
              <div className="service-image-overlay"></div>
              <span className="service-icon">{service.icon}</span>
            </div>
            <div className="service-content">
              <h3>{language === "en" ? service.title_en : service.title_hi}</h3>
              <p className="service-desc">{language === "en" ? service.desc_en : service.desc_hi}</p>
              <div className="service-features">
                {(language === "en" ? service.features_en : service.features_hi).map((feature, i) => (
                  <span key={i} className="service-feature-tag">
                    ✓ {feature}
                  </span>
                ))}
              </div>
              <a
                href={`tel:+91${restaurantInfo.phone1}`}
                className="btn-secondary service-cta"
              >
                📞 {t("Book Now", "अभी बुक करें")}
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Features Strip */}
      <div className="features-strip">
        {[
          { icon: "🅿️", text_en: "Free Parking", text_hi: "मुफ्त पार्किंग" },
          { icon: "📶", text_en: "Free Wi-Fi", text_hi: "मुफ्त वाई-फाई" },
          { icon: "❄️", text_en: "AC Available", text_hi: "AC उपलब्ध" },
          { icon: "🚚", text_en: "Home Delivery", text_hi: "होम डिलीवरी" },
        ].map((f, i) => (
          <div key={i} className="feature-item">
            <span className="feature-icon">{f.icon}</span>
            <span className="feature-text">{language === "en" ? f.text_en : f.text_hi}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
