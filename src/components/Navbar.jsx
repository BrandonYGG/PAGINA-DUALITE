import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import logocruzruiz from "../assets/logocruzruiz.jpg";

const sections = ["home", "gallery"];

const Navbar = () => {
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setScrolled(scrollTop > 50);
      
      let current = "home";
      sections.forEach((id) => {
        const section = document.getElementById(id);
        if (section) {
          const rect = section.getBoundingClientRect();
          if (rect.top <= 80) current = id;
        }
      });
      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`
      ${scrolled 
        ? 'glass-effect modern-shadow border-warm-gray-200/40' 
        : 'bg-white/80'
      } 
      px-4 sm:px-6 lg:px-12 text-warm-gray-800 
      flex flex-col lg:flex-row items-center justify-between
      fixed w-full z-50 py-3 transition-all duration-500 ease-out
      backdrop-blur-lg animate-fadeIn
    `}>
      <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-4 mb-3 lg:mb-0 animate-slideDown delay-200">
        <div className="relative group">
          <Link to="/">
            <img
              src={logocruzruiz}
              alt="Logo Cruz Ruiz"
              className="h-10 sm:h-12 lg:h-14 w-auto max-w-[80px] sm:max-w-[100px] lg:max-w-[120px]
                       transition-all duration-500 transform hover:scale-110 hover:rotate-3
                       rounded-full border-2 border-corp-blue-200/60 
                       shadow-lg group-hover:shadow-xl group-hover:border-corp-blue-400"
            />
          </Link>
        </div>

        <Link
          to="/"
          className="text-sm sm:text-lg lg:text-xl xl:text-2xl font-bold tracking-tight text-center sm:text-left
                       max-w-[280px] lg:max-w-none transition-all duration-500 transform hover:scale-105
                       gradient-text-corporate"
        >
          Edificaciones y Construcciones Cruz Ruiz
        </Link>
      </div>

      <div className="flex justify-center space-x-3 sm:space-x-4 lg:space-x-6 animate-slideDown delay-100">
        {sections.map((section) => (
          <a
            key={section}
            href={`#${section}`}
            className={`
              relative px-4 py-2.5 lg:px-6 lg:py-3 rounded-full transition-all duration-300 
              font-semibold text-xs sm:text-sm lg:text-base
              hover:scale-105 hover:shadow-lg 
              border border-transparent focus:outline-none focus:ring-2 focus:ring-corp-blue-500/50
              ${activeSection === section
                ? `bg-corp-blue-600 text-white shadow-lg
                   after:block after:absolute after:-bottom-1 after:left-1/2 after:transform after:-translate-x-1/2 
                   after:w-2 after:h-2 after:bg-white after:rounded-full after:animate-pulse`
                : `text-warm-gray-600 hover:text-warm-gray-900 
                   bg-warm-gray-100/60 hover:bg-warm-gray-200/80
                   hover:border-corp-blue-200 shadow-sm hover:shadow-md`
              }
            `}
          >
            {section === "home" ? "Inicio" : "Trabajos y Contacto"}
          </a>
        ))}
      </div>

      <div className="hidden lg:flex items-center space-x-2 animate-slideDown delay-300">
        <div className="flex items-center space-x-2 px-3 py-2 rounded-full 
                      bg-corp-blue-50 
                      border border-corp-blue-200/60 shadow-sm">
          <div className="w-2 h-2 rounded-full bg-corp-blue-500 animate-pulse"></div>
          <span className="text-xs font-medium text-corp-blue-800">
            En línea
          </span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
