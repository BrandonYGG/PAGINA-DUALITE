import React from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Detalle() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-grow flex flex-col items-center justify-center py-16 px-4 sm:px-6 lg:px-8">
        <h1 
          className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-8 cursor-pointer"
          onClick={() => navigate("/")}
        >
        </h1>

        <img
          src="/infografias/Info1.jpg" // <-- Tu imagen en public/infografias/
          alt="Infografía del Proyecto"
          className="max-w-full h-auto rounded-3xl shadow-xl"
        />

        <button
          className="mt-8 px-6 py-3 bg-gradient-to-r from-corp-blue-600 to-corp-blue-500 
                     hover:from-corp-blue-700 hover:to-corp-blue-600 text-white font-semibold 
                     rounded-full shadow-lg transition-all duration-300 hover:scale-105 focus:outline-none"
          onClick={() => navigate("/")}
        >
          Volver a la Galería
        </button>
      </main>

      <Footer />
    </div>
  );
}
