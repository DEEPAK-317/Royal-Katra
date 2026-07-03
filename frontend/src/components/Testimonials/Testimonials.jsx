import React, { useContext, useState, useEffect } from "react";
import "./Testimonials.css";
import { StoreContext } from "../../context/StoreContext";

const Testimonials = () => {
  const { t, language } = useContext(StoreContext);
  const [currentIndex, setCurrentIndex] = useState(0);

  const reviews = [
    {
      name: "Rajesh Kumar",
      name_hi: "राजेश कुमार",
      rating: 5,
      text_en: "Best restaurant in Sitamarhi! The biryani is absolutely delicious and the service is excellent. Highly recommended for family dining.",
      text_hi: "सीतामढ़ी का सबसे अच्छा रेस्टोरेंट! बिरयानी बिल्कुल स्वादिष्ट है और सेवा उत्कृष्ट है। परिवार के साथ खाने के लिए अत्यधिक अनुशंसित।",
      location_en: "Sitamarhi",
      location_hi: "सीतामढ़ी",
    },
    {
      name: "Priya Singh",
      name_hi: "प्रिया सिंह",
      rating: 5,
      text_en: "We hosted our wedding reception at Royal Katra's banquet hall. The arrangements were perfect and the food was outstanding!",
      text_hi: "हमने रॉयल कटरा के बैंक्वेट हॉल में अपना वेडिंग रिसेप्शन आयोजित किया। व्यवस्था बिल्कुल सही थी और खाना शानदार था!",
      location_en: "Runni Saidpur",
      location_hi: "रुन्नी सैदपुर",
    },
    {
      name: "Amit Sharma",
      name_hi: "अमित शर्मा",
      rating: 4,
      text_en: "Great food, clean rooms, and very polite staff. The paneer tikka and butter naan combo is a must-try!",
      text_hi: "शानदार खाना, साफ कमरे और बहुत विनम्र स्टाफ। पनीर टिक्का और बटर नान कॉम्बो ज़रूर आज़माएं!",
      location_en: "Muzaffarpur",
      location_hi: "मुज़फ़्फ़रपुर",
    },
    {
      name: "Sunita Devi",
      name_hi: "सुनीता देवी",
      rating: 5,
      text_en: "The best paratha I've ever had! Fresh, hot, and served with love. Royal Katra never disappoints.",
      text_hi: "आज तक का सबसे अच्छा पराठा! ताजा, गरम और प्यार से परोसा गया। रॉयल कटरा कभी निराश नहीं करता।",
      location_en: "Belsand",
      location_hi: "बेलसंड",
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % reviews.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [reviews.length]);

  return (
    <section className="testimonials-section">
      <div className="section-title">
        <h2>{t("Customer Reviews", "ग्राहकों की समीक्षा")}</h2>
        <p className="title-hindi">{t("ग्राहकों की समीक्षा", "Customer Reviews")}</p>
        <div className="title-divider"></div>
      </div>

      <div className="testimonials-carousel">
        <div className="testimonials-track" style={{ transform: `translateX(-${currentIndex * 100}%)` }}>
          {reviews.map((review, index) => (
            <div key={index} className="testimonial-card">
              <div className="testimonial-stars">
                {"⭐".repeat(review.rating)}
              </div>
              <p className="testimonial-text">
                "{language === "en" ? review.text_en : review.text_hi}"
              </p>
              <div className="testimonial-author">
                <div className="author-avatar">
                  {review.name[0]}
                </div>
                <div className="author-info">
                  <h4>{language === "en" ? review.name : review.name_hi}</h4>
                  <span>📍 {language === "en" ? review.location_en : review.location_hi}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="testimonial-dots">
        {reviews.map((_, i) => (
          <span
            key={i}
            className={`testimonial-dot ${i === currentIndex ? "active" : ""}`}
            onClick={() => setCurrentIndex(i)}
          ></span>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
