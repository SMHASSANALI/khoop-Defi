import { useState } from "react";
import "./App.css";
import Header from "./components/Header.jsx";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import { Routes, Route, Navigate } from "react-router-dom";
import Dashboard from "./pages/Dashboard.jsx";
import BuySlots from "./pages/BuySlots.jsx";
import Earnings from "./pages/Earnings.jsx";
import Referrals from "./pages/Referrals.jsx";
import History from "./pages/History.jsx";

function App() {
  const divStyle = {
    backgroundImage: "url('/src/assets/historyBackground.png')",
    backgroundSize: "cover",
    backgroundRepeat: "no-repeat",
    backgroundPosition: "start",
  };
  return (
    <div
      style={divStyle}
      className="min-h-screen bg-white text-gray-900 font-sans py-[10px]"
    >
      <Header />

      {/* Layout wrapper: sidebar (desktop) + main content */}
      <div className="mx-auto max-w-[1200px] pb-16 lg:pb-0">

        <main className="flex-1 py-6">
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/buy-slots" element={<BuySlots />} />
            <Route path="/earnings" element={<Earnings />} />
            <Route path="/referrals" element={<Referrals />} />
            <Route path="/history" element={<History />} />
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </main>
      </div>

      <Footer />

      {/* Spacer for mobile bottom navbar */}
      <div className="h-14 lg:hidden" />
    </div>
  );
}

export default App;
