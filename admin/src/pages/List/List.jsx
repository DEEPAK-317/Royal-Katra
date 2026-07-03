import React, { useState, useEffect } from "react";
import "./List.css";

// Default food list (same as StoreContext)
const defaultFoodList = [
  { _id: "b1", name_en: "Puri (5pcs) Bhaji & Tea", name_hi: "पूरी (5 पीस) भाजी और चाय", price: 149, category: "breakfast", isVeg: true, image: "/breakfast_paratha.png", rating: 4.5, isBestseller: true, description_en: "Crispy golden puris with spiced potato bhaji and masala tea", description_hi: "कुरकुरी पूरी, मसालेदार आलू भाजी और मसाला चाय" },
  { _id: "b2", name_en: "Aaloo Paratha (2pcs), Curd, Pickle & Tea", name_hi: "आलू पराठा (2 पीस), दही, अचार और चाय", price: 185, category: "breakfast", isVeg: true, image: "/breakfast_paratha.png", rating: 4.6, isBestseller: true, description_en: "Stuffed potato parathas with curd, pickle and chai", description_hi: "भरवां आलू पराठा, दही, अचार और चाय" },
  { _id: "bi1", name_en: "Chicken Biryani with Cold Drink / Water", name_hi: "चिकन बिरयानी, कोल्ड ड्रिंक / पानी", price: 310, category: "biryani", isVeg: false, image: "/biryani_dish.png", rating: 4.8, isBestseller: true, description_en: "Aromatic basmati rice with tender chicken", description_hi: "सुगंधित बासमती चावल, मुलायम चिकन के साथ" },
  { _id: "s1", name_en: "Paneer Tikka", name_hi: "पनीर टिक्का", price: 220, category: "starters", isVeg: true, image: "/paneer_tikka.png", rating: 4.6, isBestseller: true, description_en: "Grilled cottage cheese with bell peppers", description_hi: "तंदूर में ग्रिल किया हुआ पनीर" },
  { _id: "m2", name_en: "Paneer Butter Masala", name_hi: "पनीर बटर मसाला", price: 230, category: "maincourse", isVeg: true, image: "/paneer_tikka.png", rating: 4.7, isBestseller: true, description_en: "Soft paneer in creamy tomato-butter gravy", description_hi: "मलाईदार ग्रेवी में मुलायम पनीर" },
];

const List = () => {
  const [foodList, setFoodList] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");
  const [editItem, setEditItem] = useState(null);
  const [toast, setToast] = useState(null);

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  useEffect(() => {
    loadFoodList();
  }, []);

  const loadFoodList = () => {
    const stored = localStorage.getItem("rk_food_list");
    if (stored) {
      setFoodList(JSON.parse(stored));
    } else {
      setFoodList(defaultFoodList);
    }
  };

  const handleDelete = (id) => {
    if (window.confirm("Delete this item? / क्या आप इस आइटम को हटाना चाहते हैं?")) {
      const updated = foodList.filter((item) => item._id !== id);
      setFoodList(updated);
      localStorage.setItem("rk_food_list", JSON.stringify(updated));
      showToast("🗑️ Item deleted! / आइटम हटाया गया!");
    }
  };

  const handleEdit = (item) => {
    setEditItem({ ...item });
  };

  const handleEditChange = (e) => {
    const { name, value, type, checked } = e.target;
    setEditItem((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : name === "price" ? Number(value) : value,
    }));
  };

  const handleEditSave = () => {
    const updated = foodList.map((item) =>
      item._id === editItem._id ? editItem : item
    );
    setFoodList(updated);
    localStorage.setItem("rk_food_list", JSON.stringify(updated));
    setEditItem(null);
    showToast("✅ Item updated! / आइटम अपडेट हुआ!");
  };

  const filteredList = foodList.filter((item) => {
    const matchesSearch =
      item.name_en?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.name_hi?.includes(searchTerm);
    const matchesCategory = filterCategory === "all" || item.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="list-page">
      {toast && (
        <div className={`admin-toast toast-${toast.type}`}>{toast.message}</div>
      )}

      <h1 className="page-title">📋 <span>Menu Items</span> / मेन्यू आइटम</h1>

      {/* Filters */}
      <div className="list-filters admin-card">
        <input
          type="text"
          placeholder="🔍 Search items... / खोजें..."
          className="admin-input search-input"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <select
          className="admin-select filter-select"
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
        >
          <option value="all">All Categories / सभी</option>
          <option value="breakfast">Breakfast / नाश्ता</option>
          <option value="biryani">Biryani / बिरयानी</option>
          <option value="combo">Combo / कॉम्बो</option>
          <option value="starters">Starters / स्टार्टर्स</option>
          <option value="maincourse">Main Course / मुख्य</option>
          <option value="beverages">Beverages / पेय</option>
        </select>
        <span className="item-count">{filteredList.length} items</span>
      </div>

      {/* Items Table */}
      <div className="list-table-wrapper admin-card">
        <table className="list-table">
          <thead>
            <tr>
              <th>Image</th>
              <th>Name / नाम</th>
              <th>Category</th>
              <th>Price / कीमत</th>
              <th>Type</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredList.map((item) => (
              <tr key={item._id}>
                <td>
                  <img src={item.image} alt="" className="table-img" />
                </td>
                <td>
                  <div className="table-name">{item.name_en}</div>
                  <div className="table-name-hi">{item.name_hi}</div>
                </td>
                <td>
                  <span className="category-badge">{item.category}</span>
                </td>
                <td className="table-price">₹{item.price}</td>
                <td>
                  <span className={item.isVeg ? "badge-veg" : "badge-nonveg"}>
                    {item.isVeg ? "🟢 Veg" : "🔴 Non-Veg"}
                  </span>
                </td>
                <td>
                  <div className="table-actions">
                    <button
                      className="action-btn edit-btn"
                      onClick={() => handleEdit(item)}
                      title="Edit"
                    >
                      ✏️
                    </button>
                    <button
                      className="action-btn delete-btn"
                      onClick={() => handleDelete(item._id)}
                      title="Delete"
                    >
                      🗑️
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredList.length === 0 && (
          <div className="empty-state">
            <p>No items found / कोई आइटम नहीं मिला</p>
          </div>
        )}
      </div>

      {/* Edit Modal */}
      {editItem && (
        <div className="edit-modal-overlay" onClick={() => setEditItem(null)}>
          <div className="edit-modal admin-card" onClick={(e) => e.stopPropagation()}>
            <h2>✏️ Edit Item / आइटम संपादित करें</h2>
            <div className="edit-form">
              <div className="form-group">
                <label>Name (English)</label>
                <input
                  type="text"
                  name="name_en"
                  value={editItem.name_en}
                  onChange={handleEditChange}
                  className="admin-input"
                />
              </div>
              <div className="form-group">
                <label>Name (Hindi) / नाम</label>
                <input
                  type="text"
                  name="name_hi"
                  value={editItem.name_hi || ""}
                  onChange={handleEditChange}
                  className="admin-input"
                />
              </div>
              <div className="form-group">
                <label>Price (₹) / कीमत</label>
                <input
                  type="number"
                  name="price"
                  value={editItem.price}
                  onChange={handleEditChange}
                  className="admin-input"
                />
              </div>
              <div className="form-group">
                <label>
                  <input
                    type="checkbox"
                    name="isVeg"
                    checked={editItem.isVeg}
                    onChange={handleEditChange}
                  />{" "}
                  Veg / शाकाहारी
                </label>
              </div>
              <div className="form-group">
                <label>
                  <input
                    type="checkbox"
                    name="isBestseller"
                    checked={editItem.isBestseller || false}
                    onChange={handleEditChange}
                  />{" "}
                  Bestseller / बेस्टसेलर
                </label>
              </div>
              <div className="edit-actions">
                <button className="admin-btn admin-btn-primary" onClick={handleEditSave}>
                  💾 Save / सेव करें
                </button>
                <button className="admin-btn admin-btn-secondary" onClick={() => setEditItem(null)}>
                  ❌ Cancel / रद्द करें
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default List;
