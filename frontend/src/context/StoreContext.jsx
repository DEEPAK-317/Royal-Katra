import { createContext, useEffect, useState } from "react";

export const StoreContext = createContext(null);

// ===== DEFAULT MENU DATA =====
const defaultMenuCategories = [
  { id: "breakfast", name_en: "Breakfast", name_hi: "नाश्ता", image: "/breakfast_paratha.png" },
  { id: "biryani", name_en: "Biryani", name_hi: "बिरयानी", image: "/biryani_dish.png" },
  { id: "combo", name_en: "Combo Meals", name_hi: "कॉम्बो", image: "/thali_platter.png" },
  { id: "starters", name_en: "Starters", name_hi: "स्टार्टर्स", image: "/paneer_tikka.png" },
  { id: "maincourse", name_en: "Main Course", name_hi: "मुख्य व्यंजन", image: "/tandoori_chicken.png" },
  { id: "beverages", name_en: "Beverages", name_hi: "पेय पदार्थ", image: "/breakfast_paratha.png" },
];

const defaultFoodList = [
  // ===== BREAKFAST =====
  {
    _id: "b1",
    name_en: "Puri (5pcs) Bhaji & Tea",
    name_hi: "पूरी (5 पीस) भाजी और चाय",
    description_en: "Crispy golden puris served with spiced potato bhaji and a hot cup of masala tea",
    description_hi: "कुरकुरी पूरी, मसालेदार आलू भाजी और गरमा गरम मसाला चाय के साथ",
    price: 149,
    category: "breakfast",
    isVeg: true,
    image: "/breakfast_paratha.png",
    rating: 4.5,
    isBestseller: true,
  },
  {
    _id: "b2",
    name_en: "Aaloo Paratha (2pcs), Curd, Pickle & Tea",
    name_hi: "आलू पराठा (2 पीस), दही, अचार और चाय",
    description_en: "Stuffed potato parathas with fresh curd, tangy pickle and masala chai",
    description_hi: "भरवां आलू पराठा, ताजी दही, चटपटा अचार और मसाला चाय",
    price: 185,
    category: "breakfast",
    isVeg: true,
    image: "/breakfast_paratha.png",
    rating: 4.6,
    isBestseller: true,
  },
  {
    _id: "b3",
    name_en: "Onion Paratha (2pcs), Curd, Pickle & Tea",
    name_hi: "प्याज पराठा (2 पीस), दही, अचार और चाय",
    description_en: "Crispy onion stuffed parathas with curd, pickle and refreshing tea",
    description_hi: "कुरकुरे प्याज पराठे, दही, अचार और ताज़ी चाय",
    price: 185,
    category: "breakfast",
    isVeg: true,
    image: "/breakfast_paratha.png",
    rating: 4.4,
  },
  {
    _id: "b4",
    name_en: "Paneer Paratha (2pcs), Curd, Pickle & Tea",
    name_hi: "पनीर पराठा (2 पीस), दही, अचार और चाय",
    description_en: "Rich paneer stuffed parathas with fresh curd, pickle and masala chai",
    description_hi: "मलाईदार पनीर पराठा, ताजी दही, अचार और मसाला चाय",
    price: 215,
    category: "breakfast",
    isVeg: true,
    image: "/breakfast_paratha.png",
    rating: 4.7,
    isBestseller: true,
  },
  {
    _id: "b5",
    name_en: "Continental Breakfast - Omelette, Bread, Butter, Jam & Tea",
    name_hi: "कॉन्टिनेंटल नाश्ता - ऑमलेट, ब्रेड, मक्खन, जैम और चाय",
    description_en: "2 egg omelette with 4 slices of bread, butter, jam and tea",
    description_hi: "2 अंडे का ऑमलेट, 4 स्लाइस ब्रेड, मक्खन, जैम और चाय",
    price: 210,
    category: "breakfast",
    isVeg: false,
    image: "/breakfast_paratha.png",
    rating: 4.3,
  },
  // ===== BIRYANI =====
  {
    _id: "bi1",
    name_en: "Chicken Biryani with Cold Drink / Water",
    name_hi: "चिकन बिरयानी, कोल्ड ड्रिंक / पानी",
    description_en: "Aromatic basmati rice cooked with tender chicken, spices and herbs. Served with cold drink or water bottle",
    description_hi: "सुगंधित बासमती चावल, मुलायम चिकन और मसालों के साथ। कोल्ड ड्रिंक या पानी की बोतल के साथ",
    price: 310,
    category: "biryani",
    isVeg: false,
    image: "/biryani_dish.png",
    rating: 4.8,
    isBestseller: true,
  },
  {
    _id: "bi2",
    name_en: "Mutton Biryani with Cold Drink / Water",
    name_hi: "मटन बिरयानी, कोल्ड ड्रिंक / पानी",
    description_en: "Rich and flavourful mutton biryani with slow-cooked tender meat. Served with cold drink or water",
    description_hi: "धीमी आंच पर पकाई गई मटन बिरयानी। कोल्ड ड्रिंक या पानी के साथ",
    price: 395,
    category: "biryani",
    isVeg: false,
    image: "/biryani_dish.png",
    rating: 4.9,
    isBestseller: true,
  },
  {
    _id: "bi3",
    name_en: "Egg Biryani with Cold Drink / Water",
    name_hi: "एग बिरयानी, कोल्ड ड्रिंक / पानी",
    description_en: "Delicious egg biryani with perfectly boiled eggs and fragrant rice. Served with cold drink or water",
    description_hi: "स्वादिष्ट एग बिरयानी, उबले अंडे और सुगंधित चावल। कोल्ड ड्रिंक या पानी के साथ",
    price: 275,
    category: "biryani",
    isVeg: false,
    image: "/biryani_dish.png",
    rating: 4.5,
  },
  {
    _id: "bi4",
    name_en: "Veg Biryani with Cold Drink / Water",
    name_hi: "वेज बिरयानी, कोल्ड ड्रिंक / पानी",
    description_en: "Flavourful vegetable biryani with fresh seasonal vegetables. Served with cold drink or water",
    description_hi: "ताजी सब्जियों से बनी स्वादिष्ट वेज बिरयानी। कोल्ड ड्रिंक या पानी के साथ",
    price: 275,
    category: "biryani",
    isVeg: true,
    image: "/biryani_dish.png",
    rating: 4.4,
  },
  // ===== COMBO MEALS =====
  {
    _id: "c1",
    name_en: "Butter Naan (2), Chicken Do Pyaza, Cold Drink / Water",
    name_hi: "बटर नान (2), चिकन दो प्याज़ा, कोल्ड ड्रिंक / पानी",
    description_en: "Soft butter naan with rich chicken do pyaza gravy. Choice: Chicken Curry, Karahi, Butter Masala, Manchurian, or Chilli",
    description_hi: "मुलायम बटर नान, चिकन दो प्याज़ा। विकल्प: चिकन करी, कड़ाही, बटर मसाला, मंचूरियन, या चिली",
    price: 445,
    category: "combo",
    isVeg: false,
    image: "/tandoori_chicken.png",
    rating: 4.7,
    isBestseller: true,
  },
  {
    _id: "c2",
    name_en: "Butter Naan (2), Mutton Curry (Full), Cold Drink / Water",
    name_hi: "बटर नान (2), मटन करी (फुल), कोल्ड ड्रिंक / पानी",
    description_en: "Soft butter naan with full plate of rich mutton curry. Served with cold drink or water",
    description_hi: "मुलायम बटर नान, फुल प्लेट मटन करी। कोल्ड ड्रिंक या पानी के साथ",
    price: 545,
    category: "combo",
    isVeg: false,
    image: "/tandoori_chicken.png",
    rating: 4.8,
    isBestseller: true,
  },
  // ===== STARTERS =====
  {
    _id: "s1",
    name_en: "Paneer Tikka",
    name_hi: "पनीर टिक्का",
    description_en: "Marinated cottage cheese cubes grilled in tandoor with bell peppers and onions",
    description_hi: "तंदूर में ग्रिल किया हुआ मैरिनेटेड पनीर, शिमला मिर्च और प्याज के साथ",
    price: 220,
    category: "starters",
    isVeg: true,
    image: "/paneer_tikka.png",
    rating: 4.6,
    isBestseller: true,
  },
  {
    _id: "s2",
    name_en: "Chicken Tikka",
    name_hi: "चिकन टिक्का",
    description_en: "Succulent chicken pieces marinated in yogurt and spices, grilled in tandoor",
    description_hi: "दही और मसालों में मैरिनेट किया हुआ रसीला चिकन, तंदूर में ग्रिल किया हुआ",
    price: 280,
    category: "starters",
    isVeg: false,
    image: "/tandoori_chicken.png",
    rating: 4.7,
  },
  {
    _id: "s3",
    name_en: "Tandoori Chicken (Half)",
    name_hi: "तंदूरी चिकन (हाफ)",
    description_en: "Classic tandoori chicken marinated overnight and cooked in clay oven",
    description_hi: "रात भर मैरिनेट किया हुआ क्लासिक तंदूरी चिकन, मिट्टी के तंदूर में पकाया हुआ",
    price: 350,
    category: "starters",
    isVeg: false,
    image: "/tandoori_chicken.png",
    rating: 4.9,
    isBestseller: true,
  },
  {
    _id: "s4",
    name_en: "Veg Manchurian",
    name_hi: "वेज मंचूरियन",
    description_en: "Crispy vegetable balls tossed in spicy Indo-Chinese sauce",
    description_hi: "कुरकुरे वेज बॉल्स, मसालेदार इंडो-चाइनीज सॉस में",
    price: 180,
    category: "starters",
    isVeg: true,
    image: "/paneer_tikka.png",
    rating: 4.3,
  },
  {
    _id: "s5",
    name_en: "Fish Fry",
    name_hi: "फिश फ्राई",
    description_en: "Crispy fried fish marinated with special spices and herbs",
    description_hi: "विशेष मसालों में मैरिनेट की हुई कुरकुरी फ्राइड फिश",
    price: 320,
    category: "starters",
    isVeg: false,
    image: "/tandoori_chicken.png",
    rating: 4.5,
  },
  // ===== MAIN COURSE =====
  {
    _id: "m1",
    name_en: "Dal Tadka",
    name_hi: "दाल तड़का",
    description_en: "Yellow lentils tempered with cumin, garlic and aromatic spices",
    description_hi: "जीरा, लहसुन और सुगंधित मसालों से तड़का लगी पीली दाल",
    price: 150,
    category: "maincourse",
    isVeg: true,
    image: "/thali_platter.png",
    rating: 4.4,
  },
  {
    _id: "m2",
    name_en: "Paneer Butter Masala",
    name_hi: "पनीर बटर मसाला",
    description_en: "Soft paneer cubes in rich, creamy tomato-butter gravy",
    description_hi: "मलाईदार टमाटर-मक्खन ग्रेवी में मुलायम पनीर के टुकड़े",
    price: 230,
    category: "maincourse",
    isVeg: true,
    image: "/paneer_tikka.png",
    rating: 4.7,
    isBestseller: true,
  },
  {
    _id: "m3",
    name_en: "Chicken Butter Masala",
    name_hi: "चिकन बटर मसाला",
    description_en: "Tender chicken in rich and creamy butter masala gravy",
    description_hi: "मलाईदार बटर मसाला ग्रेवी में मुलायम चिकन",
    price: 290,
    category: "maincourse",
    isVeg: false,
    image: "/tandoori_chicken.png",
    rating: 4.8,
    isBestseller: true,
  },
  {
    _id: "m4",
    name_en: "Mutton Rogan Josh",
    name_hi: "मटन रोगन जोश",
    description_en: "Slow-cooked aromatic mutton curry with Kashmiri spices",
    description_hi: "कश्मीरी मसालों के साथ धीमी आंच पर पकाई गई मटन करी",
    price: 380,
    category: "maincourse",
    isVeg: false,
    image: "/tandoori_chicken.png",
    rating: 4.9,
  },
  {
    _id: "m5",
    name_en: "Kadhai Paneer",
    name_hi: "कढ़ाई पनीर",
    description_en: "Fresh paneer cooked with capsicum in spicy kadhai masala",
    description_hi: "शिमला मिर्च के साथ मसालेदार कढ़ाई मसाले में पकाया हुआ ताजा पनीर",
    price: 220,
    category: "maincourse",
    isVeg: true,
    image: "/paneer_tikka.png",
    rating: 4.5,
  },
  // ===== BEVERAGES =====
  {
    _id: "bv1",
    name_en: "Masala Chai",
    name_hi: "मसाला चाय",
    description_en: "Traditional Indian spiced tea brewed with cardamom, ginger and cloves",
    description_hi: "इलायची, अदरक और लौंग के साथ बनी पारंपरिक मसाला चाय",
    price: 30,
    category: "beverages",
    isVeg: true,
    image: "/breakfast_paratha.png",
    rating: 4.6,
  },
  {
    _id: "bv2",
    name_en: "Cold Coffee",
    name_hi: "कोल्ड कॉफी",
    description_en: "Chilled creamy coffee blended with ice cream and milk",
    description_hi: "आइसक्रीम और दूध के साथ ठंडी मलाईदार कॉफी",
    price: 80,
    category: "beverages",
    isVeg: true,
    image: "/breakfast_paratha.png",
    rating: 4.4,
  },
  {
    _id: "bv3",
    name_en: "Lassi (Sweet / Salt)",
    name_hi: "लस्सी (मीठी / नमकीन)",
    description_en: "Traditional Punjabi yogurt drink - sweet or salted",
    description_hi: "पारंपरिक पंजाबी दही पेय - मीठी या नमकीन",
    price: 60,
    category: "beverages",
    isVeg: true,
    image: "/breakfast_paratha.png",
    rating: 4.5,
  },
  {
    _id: "bv4",
    name_en: "Fresh Lime Soda",
    name_hi: "फ्रेश लाइम सोडा",
    description_en: "Refreshing lime soda with a hint of salt and cumin",
    description_hi: "नमक और जीरे के साथ ताज़ा नींबू सोडा",
    price: 50,
    category: "beverages",
    isVeg: true,
    image: "/breakfast_paratha.png",
    rating: 4.3,
  },
];

const defaultOffers = [
  {
    id: "o1",
    title_en: "🎉 Festival Season Special!",
    title_hi: "🎉 त्योहारी सीजन स्पेशल!",
    description_en: "Welcome to Royal Katra! Enjoy our delicious dishes 🍴 and beautiful ambiance 🌟 this festive season. Get home delivery! 📦",
    description_hi: "नमस्कार! 🙏 रॉयल कटरा में आपका स्वागत है! 🎉 इस त्योहारी सीजन में हमारे स्वादिष्ट व्यंजनों 🍴 और आकर्षक माहौल का आनंद लें। 🌟 घर बैठे डिलीवरी का लाभ उठाएं! 📦",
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
    description_en: "Grand Vivah Bhawan for weddings & celebrations! Parking & Free Wi-Fi available.",
    description_hi: "शादी और समारोहों के लिए भव्य विवाह भवन! पार्किंग और फ्री वाई-फाई उपलब्ध।",
    discount: "SPECIAL RATES",
    isActive: true,
    bgColor: "#1a237e",
  },
];

const defaultRestaurantInfo = {
  name_en: "Royal Katra",
  name_hi: "रॉयल कटरा",
  tagline_en: "Restaurant · Banquet Hall · Hotel",
  tagline_hi: "रेस्टोरेंट · विवाह भवन · होटल",
  address_en: "Belsand Road, Madhopur, Chaudhary ke nikat, Runni Saidpur, Sitamarhi, Bihar, India",
  address_hi: "बेलसंड रोड, मधोपुर, चौधरी के निकट, रुन्नी सैदपुर, सीतामढ़ी, बिहार",
  phone1: "7091071194",
  phone2: "9263468907",
  whatsapp: "7091071194",
  email: "royalkatra@gmail.com",
  facebook: "https://www.facebook.com/p/Royal-Katra-61566899550493/",
  openingTime: "7:00 AM",
  closingTime: "11:00 PM",
  features_en: ["Free Parking", "Free Wi-Fi", "AC Rooms", "Banquet Hall", "Home Delivery"],
  features_hi: ["मुफ्त पार्किंग", "मुफ्त वाई-फाई", "वातानुकूलित कमरा", "बैंक्वेट हॉल", "होम डिलीवरी"],
};

// ===== CONTEXT PROVIDER =====
const StoreContextProvider = (props) => {
  const [language, setLanguage] = useState(localStorage.getItem("rk_language") || "hi");
  const [foodList, setFoodList] = useState([]);
  const [categories, setCategories] = useState([]);
  const [offers, setOffers] = useState([]);
  const [restaurantInfo, setRestaurantInfo] = useState(defaultRestaurantInfo);

  // Toggle language
  const toggleLanguage = () => {
    const newLang = language === "en" ? "hi" : "en";
    setLanguage(newLang);
    localStorage.setItem("rk_language", newLang);
  };

  // Helper to get text based on language
  const t = (en, hi) => (language === "en" ? en : hi);

  // Load data from localStorage with defaults
  const loadData = () => {
    try {
      const storedFood = localStorage.getItem("rk_food_list");
      setFoodList(storedFood ? JSON.parse(storedFood) : defaultFoodList);

      const storedCategories = localStorage.getItem("rk_categories");
      setCategories(storedCategories ? JSON.parse(storedCategories) : defaultMenuCategories);

      const storedOffers = localStorage.getItem("rk_offers");
      setOffers(storedOffers ? JSON.parse(storedOffers) : defaultOffers);

      const storedInfo = localStorage.getItem("rk_restaurant_info");
      setRestaurantInfo(storedInfo ? JSON.parse(storedInfo) : defaultRestaurantInfo);
    } catch (e) {
      console.error("Error loading data:", e);
      setFoodList(defaultFoodList);
      setCategories(defaultMenuCategories);
      setOffers(defaultOffers);
      setRestaurantInfo(defaultRestaurantInfo);
    }
  };

  // Save data to localStorage
  const saveData = (key, data) => {
    localStorage.setItem(key, JSON.stringify(data));
  };

  // Food CRUD operations
  const addFood = (food) => {
    const newFood = { ...food, _id: "f_" + Date.now() };
    const updated = [...foodList, newFood];
    setFoodList(updated);
    saveData("rk_food_list", updated);
    return newFood;
  };

  const updateFood = (id, updatedFood) => {
    const updated = foodList.map((item) => (item._id === id ? { ...item, ...updatedFood } : item));
    setFoodList(updated);
    saveData("rk_food_list", updated);
  };

  const deleteFood = (id) => {
    const updated = foodList.filter((item) => item._id !== id);
    setFoodList(updated);
    saveData("rk_food_list", updated);
  };

  // Offer CRUD operations
  const addOffer = (offer) => {
    const newOffer = { ...offer, id: "o_" + Date.now() };
    const updated = [...offers, newOffer];
    setOffers(updated);
    saveData("rk_offers", updated);
    return newOffer;
  };

  const updateOffer = (id, updatedOffer) => {
    const updated = offers.map((item) => (item.id === id ? { ...item, ...updatedOffer } : item));
    setOffers(updated);
    saveData("rk_offers", updated);
  };

  const deleteOffer = (id) => {
    const updated = offers.filter((item) => item.id !== id);
    setOffers(updated);
    saveData("rk_offers", updated);
  };

  // Update restaurant info
  const updateRestaurantInfo = (info) => {
    setRestaurantInfo(info);
    saveData("rk_restaurant_info", info);
  };

  // Generate WhatsApp order link
  const generateWhatsAppLink = (items = []) => {
    const phone = restaurantInfo.whatsapp || "7091071194";
    let message = "🙏 नमस्कार Royal Katra!\n\nमैं ऑर्डर करना चाहता/चाहती हूँ:\n\n";
    if (items.length > 0) {
      items.forEach((item) => {
        message += `• ${item.name} - ₹${item.price}\n`;
      });
      const total = items.reduce((sum, item) => sum + item.price, 0);
      message += `\n💰 Total: ₹${total}\n`;
    }
    message += "\nकृपया कन्फर्म करें। धन्यवाद! 🙏";
    return `https://wa.me/91${phone}?text=${encodeURIComponent(message)}`;
  };

  useEffect(() => {
    loadData();

    // Listen for storage changes (from admin panel)
    const handleStorageChange = (e) => {
      if (e.key && e.key.startsWith("rk_")) {
        loadData();
      }
    };
    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  const contextValue = {
    language,
    toggleLanguage,
    t,
    foodList,
    categories,
    offers,
    restaurantInfo,
    addFood,
    updateFood,
    deleteFood,
    addOffer,
    updateOffer,
    deleteOffer,
    updateRestaurantInfo,
    generateWhatsAppLink,
    defaultFoodList,
    defaultMenuCategories,
    defaultOffers,
    defaultRestaurantInfo,
  };

  return <StoreContext.Provider value={contextValue}>{props.children}</StoreContext.Provider>;
};

export default StoreContextProvider;
