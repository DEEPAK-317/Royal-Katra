import React, { useContext, useState } from "react";
import "./Gallery.css";
import { StoreContext } from "../../context/StoreContext";

const Gallery = () => {
  const { t } = useContext(StoreContext);
  const [selectedImage, setSelectedImage] = useState(null);

  const galleryImages = [
    { src: "/hero_banner.png", caption_en: "Royal Katra Restaurant", caption_hi: "रॉयल कटरा रेस्टोरेंट" },
    { src: "/restaurant_dining.png", caption_en: "Dining Area", caption_hi: "डाइनिंग एरिया" },
    { src: "/banquet_hall.png", caption_en: "Banquet Hall", caption_hi: "बैंक्वेट हॉल" },
    { src: "/ac_room.png", caption_en: "AC Rooms", caption_hi: "वातानुकूलित कमरा" },
    { src: "/biryani_dish.png", caption_en: "Signature Biryani", caption_hi: "सिग्नेचर बिरयानी" },
    { src: "/tandoori_chicken.png", caption_en: "Tandoori Specialties", caption_hi: "तंदूरी स्पेशल" },
    { src: "/paneer_tikka.png", caption_en: "Paneer Tikka", caption_hi: "पनीर टिक्का" },
    { src: "/thali_platter.png", caption_en: "Special Thali", caption_hi: "स्पेशल थाली" },
  ];

  return (
    <section className="gallery-section" id="gallery">
      <div className="section-title">
        <h2>{t("Gallery", "गैलरी")}</h2>
        <p className="title-hindi">{t("गैलरी", "Gallery")}</p>
        <div className="title-divider"></div>
        <p>
          {t(
            "A glimpse of our restaurant, banquet hall, and delicious food.",
            "हमारे रेस्टोरेंट, बैंक्वेट हॉल और स्वादिष्ट व्यंजनों की एक झलक।"
          )}
        </p>
      </div>

      <div className="gallery-grid">
        {galleryImages.map((img, index) => (
          <div
            key={index}
            className={`gallery-item ${index === 0 ? "gallery-item-large" : ""}`}
            onClick={() => setSelectedImage(img)}
          >
            <img src={img.src} alt={t(img.caption_en, img.caption_hi)} loading="lazy" />
            <div className="gallery-item-overlay">
              <span className="gallery-caption">{t(img.caption_en, img.caption_hi)}</span>
              <span className="gallery-zoom">🔍</span>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <div className="lightbox" onClick={() => setSelectedImage(null)}>
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button className="lightbox-close" onClick={() => setSelectedImage(null)}>✕</button>
            <img src={selectedImage.src} alt={t(selectedImage.caption_en, selectedImage.caption_hi)} />
            <p className="lightbox-caption">{t(selectedImage.caption_en, selectedImage.caption_hi)}</p>
          </div>
        </div>
      )}
    </section>
  );
};

export default Gallery;
