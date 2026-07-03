import React, { useContext } from "react";
import "./FoodItem.css";
import { StoreContext } from "../../context/StoreContext";

const FoodItem = ({ id, name_en, name_hi, price, description_en, description_hi, image, isVeg, rating, isBestseller, index }) => {
  const { t, language, restaurantInfo, generateWhatsAppLink } = useContext(StoreContext);

  const name = language === "en" ? name_en : name_hi;
  const description = language === "en" ? description_en : description_hi;

  const handleWhatsAppOrder = () => {
    const link = generateWhatsAppLink([{ name: name_en, price }]);
    window.open(link, "_blank");
  };

  return (
    <div
      className="food-item glass-card"
      style={{ animationDelay: `${(index % 8) * 0.1}s` }}
    >
      {/* Image */}
      <div className="food-item-img-container">
        <img src={image} alt={name} className="food-item-image" loading="lazy" />
        {isBestseller && (
          <span className="bestseller-tag">
            ⭐ {t("Bestseller", "बेस्टसेलर")}
          </span>
        )}
        <div className="food-item-overlay">
          <button className="order-btn" onClick={handleWhatsAppOrder}>
            💬 {t("Order Now", "ऑर्डर करें")}
          </button>
        </div>
      </div>

      {/* Info */}
      <div className="food-item-info">
        <div className="food-item-top-row">
          <div className={isVeg ? "veg-badge" : "nonveg-badge"}></div>
          <div className="food-item-rating">
            ⭐ {rating || "4.5"}
          </div>
        </div>

        <h3 className="food-item-name">{name}</h3>
        <p className="food-item-desc">{description}</p>

        <div className="food-item-bottom">
          <span className="food-item-price">₹{price}</span>
          <button className="add-to-order-btn" onClick={handleWhatsAppOrder}>
            {t("Order", "ऑर्डर")} →
          </button>
        </div>
      </div>
    </div>
  );
};

export default FoodItem;
