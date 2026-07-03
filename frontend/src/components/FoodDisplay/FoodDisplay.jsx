import React, { useContext } from "react";
import "./FoodDisplay.css";
import { StoreContext } from "../../context/StoreContext";
import FoodItem from "../FoodItem/FoodItem";

const FoodDisplay = ({ category }) => {
  const { foodList, t, language } = useContext(StoreContext);

  const filteredList = foodList.filter(
    (item) => category === "All" || category === item.category
  );

  return (
    <section className="food-display" id="food-display">
      <div className="food-display-header">
        <h2>
          {category === "All"
            ? t("All Dishes", "सभी व्यंजन")
            : t("Popular Dishes", "लोकप्रिय व्यंजन")}
        </h2>
        <span className="food-count">
          {filteredList.length} {t("items", "आइटम")}
        </span>
      </div>

      {filteredList.length > 0 ? (
        <div className="food-display-list">
          {filteredList.map((item, index) => (
            <FoodItem
              key={item._id}
              id={item._id}
              name_en={item.name_en}
              name_hi={item.name_hi}
              description_en={item.description_en}
              description_hi={item.description_hi}
              price={item.price}
              image={item.image}
              isVeg={item.isVeg}
              rating={item.rating}
              isBestseller={item.isBestseller}
              index={index}
            />
          ))}
        </div>
      ) : (
        <div className="food-display-empty">
          <span className="empty-icon">🍽️</span>
          <p>{t("No dishes found in this category", "इस श्रेणी में कोई व्यंजन नहीं मिला")}</p>
        </div>
      )}
    </section>
  );
};

export default FoodDisplay;
