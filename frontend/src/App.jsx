import React, { useContext } from "react";
import Navbar from "./components/Navbar/Navbar";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home/Home";
import Footer from "./components/Footer/Footer";
import { StoreContext } from "./context/StoreContext";

const App = () => {
  const { restaurantInfo } = useContext(StoreContext);

  return (
    <>
      <div className="app-wrapper">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </div>
      <Footer />
      {/* Floating WhatsApp Button */}
      <a
        href={`https://wa.me/91${restaurantInfo.whatsapp || "7091071194"}`}
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-float"
        id="whatsapp-float-btn"
        aria-label="Chat on WhatsApp"
      >
        💬
      </a>
    </>
  );
};

export default App;
