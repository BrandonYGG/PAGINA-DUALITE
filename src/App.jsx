import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Nosotros from "./components/Nosotros";
import Gallery from "./components/Gallery";
import Footer from "./components/Footer";
import Detalle from "./pages/Detalle"; // <-- Página de infografía

function App() {
  return (
    <Router>
      <Routes>
        {/* Página principal (Home) */}
        <Route
          path="/"
          element={
            <div id="home" className="App min-h-screen">
              <Navbar />
              <Hero />
              <Nosotros />
              <Gallery />
              <Footer />
            </div>
          }
        />

        {/* Página de detalle de la infografía */}
        <Route path="/detalle" element={<Detalle />} />
      </Routes>
    </Router>
  );
}

export default App;
