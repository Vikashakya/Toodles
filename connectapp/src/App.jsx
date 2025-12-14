import React from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Home from "./pages/Home";
import TextChat from "./components/TextChat";
import VideoChat from "./components/VideoChat";
import Footer from "./components/Footer";
import About from "./components/About";
import Contact from "./components/Contact";
import Terms from "./components/terms";
import Policy from "./components/Policy";
import SafeChattingGuide from "./components/SafeChattingGuide";

function App() {
 return (
    <div className="app-wrapper">
      <Header />

      <div className="container page-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/textchat" element={<TextChat />} />
          <Route path="/videochat" element={<VideoChat />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/privacy" element={<Policy />} />
          <Route path="/safe-chatting-guide" element={<SafeChattingGuide/>} />
        </Routes>
        
      </div>
      <Footer />
      
    </div>
  );
}

export default App;
