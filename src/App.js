import React, { useState } from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";

import Header from "./components/Header";
import Footer from "./components/Footer";
import DemoPopup from "./components/DemoPopup";

import Home from "./containers/Home/home";
import Programs from "./containers/Programs/programs";
import Partners from "./containers/Home/ChannelPartner/partners";
import OnlinePrograms from "./containers/OnlinePrograms/onlineprograms";
import PrivacyPolicy from "./containers/Privacy/privacypolicy";
import Products from "./containers/Home/Products/products";
import Robotics from "./containers/Robotics/robotics"; 
import ProductDownload from "./containers/Home/Products/productdownload";
import CurriculumDownload from "./containers/Home/Products/curriculumdownload";

function App() {
  const [isDemoPopupOpen, setIsDemoPopupOpen] = useState(false);

  const openDemoPopup = () => {
    setIsDemoPopupOpen(true);
  };

  const closeDemoPopup = () => {
    setIsDemoPopupOpen(false);
  };

  return (
    <BrowserRouter>
      <div className="App">
        <ScrollToTop />
        <Header onRequestDemo={openDemoPopup} />

        <Routes>
          <Route path="/" element={<Home onRequestDemo={openDemoPopup} />} />
          <Route path="/products" element={<Products />} />
          <Route path="/programs" element={<Programs onRequestDemo={openDemoPopup} />} />
          <Route path="/school-programs" element={<Programs onRequestDemo={openDemoPopup} />} />
          <Route path="/robotics-ai" element={<Robotics onRequestDemo={openDemoPopup} />} /> 
          <Route path="/channel-partner" element={<Partners />} />
          <Route path="/online-programs" element={<OnlinePrograms />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/product-downloads" element={<ProductDownload />} />
          <Route path="/curriculum-downloads" element={<CurriculumDownload />} />
        </Routes>

        <Footer />

        <DemoPopup
          isOpen={isDemoPopupOpen}
          onClose={closeDemoPopup}
        />
      </div>
    </BrowserRouter>
  );
}

export default App;