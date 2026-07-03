import React, { useState, useEffect } from "react";
import "./Orders.css";

const defaultOffers = [
  {
    id: "o1",
    title_en: "🎉 Festival Season Special!",
    title_hi: "🎉 त्योहारी सीजन स्पेशल!",
    description_en: "Welcome to Royal Katra! Enjoy our delicious dishes and beautiful ambiance this festive season.",
    description_hi: "नमस्कार! 🙏 रॉयल कटरा में आपका स्वागत है! 🎉 इस त्योहारी सीजन में हमारे स्वादिष्ट व्यंजनों और आकर्षक माहौल का आनंद लें।",
    discount: "10% OFF",
    isActive: true,
    bgColor: "#8B0000",
  },
  {
    id: "o2",
    title_en: "🍗 Biryani Bonanza!",
    title_hi: "🍗 बिरयानी बोनांज़ा!",
    description_en: "Order any Biryani combo and get a Free Cold Drink!",
    description_hi: "कोई भी बिरयानी कॉम्बो ऑर्डर करें और मुफ्त कोल्ड ड्रिंक पाएं!",
    discount: "FREE DRINK",
    isActive: true,
    bgColor: "#1B5E20",
  },
  {
    id: "o3",
    title_en: "🏨 Book Our Banquet Hall",
    title_hi: "🏨 हमारा बैंक्वेट हॉल बुक करें",
    description_en: "Grand Vivah Bhawan for weddings & celebrations! Parking & Free Wi-Fi.",
    description_hi: "शादी और समारोहों के लिए भव्य विवाह भवन! पार्किंग और फ्री वाई-फाई उपलब्ध।",
    discount: "SPECIAL RATES",
    isActive: true,
    bgColor: "#1a237e",
  },
];

const Offers = () => {
  const [offers, setOffers] = useState([]);
  const [toast, setToast] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newOffer, setNewOffer] = useState({
    title_en: "",
    title_hi: "",
    description_en: "",
    description_hi: "",
    discount: "",
    isActive: true,
    bgColor: "#8B0000",
  });

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  useEffect(() => {
    const stored = localStorage.getItem("rk_offers");
    if (stored) {
      setOffers(JSON.parse(stored));
    } else {
      setOffers(defaultOffers);
    }
  }, []);

  const saveOffers = (updated) => {
    setOffers(updated);
    localStorage.setItem("rk_offers", JSON.stringify(updated));
  };

  const handleAddOffer = (e) => {
    e.preventDefault();
    if (!newOffer.title_en) {
      showToast("Please enter offer title!", "error");
      return;
    }

    const offer = { ...newOffer, id: "o_" + Date.now() };
    saveOffers([...offers, offer]);
    setNewOffer({
      title_en: "",
      title_hi: "",
      description_en: "",
      description_hi: "",
      discount: "",
      isActive: true,
      bgColor: "#8B0000",
    });
    setShowAddForm(false);
    showToast("✅ Offer added! / ऑफर जोड़ा गया!");
  };

  const toggleActive = (id) => {
    const updated = offers.map((o) =>
      o.id === id ? { ...o, isActive: !o.isActive } : o
    );
    saveOffers(updated);
    showToast("Updated! / अपडेट हुआ!");
  };

  const deleteOffer = (id) => {
    if (window.confirm("Delete this offer? / यह ऑफर हटाएं?")) {
      const updated = offers.filter((o) => o.id !== id);
      saveOffers(updated);
      showToast("🗑️ Offer deleted! / ऑफर हटाया गया!");
    }
  };

  return (
    <div className="offers-page">
      {toast && (
        <div className={`admin-toast toast-${toast.type}`}>{toast.message}</div>
      )}

      <div className="offers-header">
        <h1 className="page-title">🎉 <span>Offers & Banners</span> / ऑफर और बैनर</h1>
        <button
          className="admin-btn admin-btn-primary"
          onClick={() => setShowAddForm(!showAddForm)}
        >
          {showAddForm ? "❌ Cancel" : "➕ Add Offer"}
        </button>
      </div>

      {/* Add Form */}
      {showAddForm && (
        <form onSubmit={handleAddOffer} className="admin-card offer-form">
          <h3>New Offer / नया ऑफर</h3>
          <div className="offer-form-grid">
            <div className="form-group">
              <label>Title (English) *</label>
              <input
                type="text"
                className="admin-input"
                value={newOffer.title_en}
                onChange={(e) => setNewOffer({ ...newOffer, title_en: e.target.value })}
                placeholder="e.g. 🎉 Festival Special!"
              />
            </div>
            <div className="form-group">
              <label>Title (Hindi) / शीर्षक</label>
              <input
                type="text"
                className="admin-input"
                value={newOffer.title_hi}
                onChange={(e) => setNewOffer({ ...newOffer, title_hi: e.target.value })}
                placeholder="जैसे: 🎉 त्योहारी स्पेशल!"
              />
            </div>
            <div className="form-group">
              <label>Description (English)</label>
              <textarea
                className="admin-textarea"
                value={newOffer.description_en}
                onChange={(e) => setNewOffer({ ...newOffer, description_en: e.target.value })}
                placeholder="Offer details..."
              />
            </div>
            <div className="form-group">
              <label>Description (Hindi) / विवरण</label>
              <textarea
                className="admin-textarea"
                value={newOffer.description_hi}
                onChange={(e) => setNewOffer({ ...newOffer, description_hi: e.target.value })}
                placeholder="ऑफर विवरण..."
              />
            </div>
            <div className="form-group">
              <label>Discount Badge / छूट</label>
              <input
                type="text"
                className="admin-input"
                value={newOffer.discount}
                onChange={(e) => setNewOffer({ ...newOffer, discount: e.target.value })}
                placeholder="e.g. 20% OFF"
              />
            </div>
            <div className="form-group">
              <label>Badge Color / रंग</label>
              <input
                type="color"
                value={newOffer.bgColor}
                onChange={(e) => setNewOffer({ ...newOffer, bgColor: e.target.value })}
                className="color-picker"
              />
            </div>
          </div>
          <button type="submit" className="admin-btn admin-btn-primary">
            ➕ Add Offer / ऑफर जोड़ें
          </button>
        </form>
      )}

      {/* Offers List */}
      <div className="offers-list">
        {offers.map((offer) => (
          <div
            key={offer.id}
            className={`offer-card admin-card ${!offer.isActive ? "offer-inactive" : ""}`}
          >
            <div className="offer-card-header">
              <div className="offer-badge" style={{ background: offer.bgColor }}>
                {offer.discount}
              </div>
              <div className="offer-card-actions">
                <button
                  className={`toggle-btn ${offer.isActive ? "active" : ""}`}
                  onClick={() => toggleActive(offer.id)}
                  title={offer.isActive ? "Deactivate" : "Activate"}
                >
                  {offer.isActive ? "🟢 Active" : "🔴 Inactive"}
                </button>
                <button
                  className="action-btn delete-btn"
                  onClick={() => deleteOffer(offer.id)}
                >
                  🗑️
                </button>
              </div>
            </div>
            <h3>{offer.title_en}</h3>
            <p className="offer-title-hi">{offer.title_hi}</p>
            <p className="offer-desc">{offer.description_en}</p>
            <p className="offer-desc-hi">{offer.description_hi}</p>
          </div>
        ))}
      </div>

      {offers.length === 0 && (
        <div className="empty-state admin-card">
          <p>No offers yet. Add your first offer! / अभी कोई ऑफर नहीं है।</p>
        </div>
      )}
    </div>
  );
};

export default Offers;
