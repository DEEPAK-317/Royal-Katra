import React, { useState } from "react";
import "./Add.css";

const CATEGORIES = [
  { id: "breakfast", name: "Breakfast / नाश्ता" },
  { id: "biryani", name: "Biryani / बिरयानी" },
  { id: "combo", name: "Combo Meals / कॉम्बो" },
  { id: "starters", name: "Starters / स्टार्टर्स" },
  { id: "maincourse", name: "Main Course / मुख्य व्यंजन" },
  { id: "beverages", name: "Beverages / पेय पदार्थ" },
];

const Add = () => {
  const [toast, setToast] = useState(null);
  const [formData, setFormData] = useState({
    name_en: "",
    name_hi: "",
    description_en: "",
    description_hi: "",
    price: "",
    category: "breakfast",
    isVeg: true,
    rating: "4.5",
    isBestseller: false,
    image: "/biryani_dish.png",
  });

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData((prev) => ({ ...prev, image: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name_en || !formData.price) {
      showToast("Please fill in name and price!", "error");
      return;
    }

    const newItem = {
      ...formData,
      _id: "f_" + Date.now(),
      price: Number(formData.price),
      rating: Number(formData.rating),
    };

    // Save to localStorage
    const existing = JSON.parse(localStorage.getItem("rk_food_list") || "[]");
    existing.push(newItem);
    localStorage.setItem("rk_food_list", JSON.stringify(existing));

    showToast("✅ Item added successfully! / आइटम सफलतापूर्वक जोड़ा गया!");

    // Reset form
    setFormData({
      name_en: "",
      name_hi: "",
      description_en: "",
      description_hi: "",
      price: "",
      category: "breakfast",
      isVeg: true,
      rating: "4.5",
      isBestseller: false,
      image: "/biryani_dish.png",
    });
  };

  return (
    <div className="add-page">
      {toast && (
        <div className={`admin-toast toast-${toast.type}`}>{toast.message}</div>
      )}

      <h1 className="page-title">➕ Add <span>Menu Item</span> / मेन्यू आइटम जोड़ें</h1>

      <form onSubmit={handleSubmit} className="add-form admin-card">
        <div className="form-grid">
          {/* Image Upload */}
          <div className="form-group image-upload-group">
            <label>📷 Food Image / खाने की फोटो</label>
            <div className="image-upload-area">
              {formData.image && (
                <img src={formData.image} alt="Preview" className="image-preview" />
              )}
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="file-input"
                id="food-image-upload"
              />
              <label htmlFor="food-image-upload" className="upload-label">
                📷 Upload Image
              </label>
            </div>
          </div>

          {/* Names */}
          <div className="form-group">
            <label>🏷️ Name (English) *</label>
            <input
              type="text"
              name="name_en"
              value={formData.name_en}
              onChange={handleChange}
              className="admin-input"
              placeholder="e.g. Chicken Biryani"
              required
            />
          </div>

          <div className="form-group">
            <label>🏷️ Name (Hindi) / नाम (हिंदी)</label>
            <input
              type="text"
              name="name_hi"
              value={formData.name_hi}
              onChange={handleChange}
              className="admin-input"
              placeholder="जैसे: चिकन बिरयानी"
            />
          </div>

          {/* Descriptions */}
          <div className="form-group">
            <label>📝 Description (English)</label>
            <textarea
              name="description_en"
              value={formData.description_en}
              onChange={handleChange}
              className="admin-textarea"
              placeholder="Brief description..."
            />
          </div>

          <div className="form-group">
            <label>📝 Description (Hindi) / विवरण (हिंदी)</label>
            <textarea
              name="description_hi"
              value={formData.description_hi}
              onChange={handleChange}
              className="admin-textarea"
              placeholder="संक्षिप्त विवरण..."
            />
          </div>

          {/* Price & Category */}
          <div className="form-group">
            <label>💰 Price (₹) / कीमत *</label>
            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              className="admin-input"
              placeholder="e.g. 299"
              min="0"
              required
            />
          </div>

          <div className="form-group">
            <label>📂 Category / श्रेणी</label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="admin-select"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          {/* Options */}
          <div className="form-group">
            <label>⭐ Rating / रेटिंग</label>
            <input
              type="number"
              name="rating"
              value={formData.rating}
              onChange={handleChange}
              className="admin-input"
              min="1"
              max="5"
              step="0.1"
            />
          </div>

          <div className="form-row">
            <div className="checkbox-group">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  name="isVeg"
                  checked={formData.isVeg}
                  onChange={handleChange}
                />
                <span className="checkmark"></span>
                🟢 Veg / शाकाहारी
              </label>
            </div>

            <div className="checkbox-group">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  name="isBestseller"
                  checked={formData.isBestseller}
                  onChange={handleChange}
                />
                <span className="checkmark"></span>
                ⭐ Bestseller / बेस्टसेलर
              </label>
            </div>
          </div>
        </div>

        <button type="submit" className="admin-btn admin-btn-primary submit-btn">
          ➕ Add Item / आइटम जोड़ें
        </button>
      </form>
    </div>
  );
};

export default Add;
