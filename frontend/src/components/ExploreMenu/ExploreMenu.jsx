import React, { useContext } from "react";
import "./ExploreMenu.css";
import { StoreContext } from "../../context/StoreContext";

const ExploreMenu = ({ category, setCategory }) => {
  const { categories, t, language } = useContext(StoreContext);

  return (
    <section className="explore-menu" id="menu">
      <div className="section-title">
        <h2>{t("Our Menu", "हमारा मेन्यू")}</h2>
        <p className="title-hindi">{t("हमारा मेन्यू", "Our Menu")}</p>
        <div className="title-divider"></div>
        <p>
          {t(
            "Explore our wide range of authentic Indian dishes, prepared with fresh ingredients and traditional recipes.",
            "ताजी सामग्री और पारंपरिक व्यंजनों के साथ बनाए गए हमारे प्रामाणिक भारतीय व्यंजनों की विस्तृत श्रृंखला का आनंद लें।"
          )}
        </p>
      </div>

      <div className="explore-menu-list">
        {/* All Category */}
        <div
          onClick={() => setCategory("All")}
          className={`explore-menu-list-item ${category === "All" ? "active-category" : ""}`}
        >
          <div className="category-icon-wrapper">
            <span className="category-emoji">🍽️</span>
          </div>
          <p>{t("All", "सभी")}</p>
        </div>

        {categories.map((item, index) => (
          <div
            onClick={() => setCategory((prev) => (prev === item.id ? "All" : item.id))}
            key={index}
            className={`explore-menu-list-item ${category === item.id ? "active-category" : ""}`}
          >
            <div className="category-img-wrapper">
              <img
                className={category === item.id ? "active" : ""}
                src={item.image}
                alt={language === "en" ? item.name_en : item.name_hi}
              />
            </div>
            <p>{language === "en" ? item.name_en : item.name_hi}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ExploreMenu;
