import React, { useState } from "react";
import { FaFacebookF, FaInstagram, FaTiktok, FaYoutube, FaWhatsapp } from "react-icons/fa";
import { SiGmail } from "react-icons/si";

export default function Footer() {
  const [hoverIndex, setHoverIndex] = useState(null);

  const socialLinks = [
    { 
      icon: FaFacebookF, 
      href: "https://www.facebook.com/profile.php?id=61565370276770", 
      name: "Facebook", 
      color: "#1877F2", 
      style: { color: "#fff" } // icono blanco por defecto
    },
    { 
      icon: FaInstagram, 
      href: "https://www.instagram.com/edifyconstcruzruiz?igsh=b3plMmhkaTFkOXkz", 
      name: "Instagram", 
      color: "#E4405F", 
      style: { 
        background: "radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285AEB 90%)",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent"
      }
    },
    { 
      icon: FaTiktok, 
      href: "https://www.tiktok.com/@edif.y.const.cruz?_t=ZS-8zQSdVfQj2t&_r=1", 
      name: "TikTok", 
      color: "#000000", 
      style: { 
        color: "#fff",
        textShadow: "2px 2px 0 #25F4EE, -2px -2px 0 #FE2C55"
      }
    },
    { 
      icon: SiGmail, 
      href: "mailto:koh_construcciones@hotmail.com", 
      name: "Gmail", 
      color: "#D44638", 
      style: { color: "#fff" }
    },
    { 
      icon: FaYoutube, 
      href: "https://youtube.com/@edificacionesyconstruccionescr?si=FpgXwz1TC0lC6Uvw", 
      name: "YouTube", 
      color: "#FF0000", 
      style: { color: "#fff" }
    },
    { 
      icon: FaWhatsapp, 
      href: "https://wa.me/5215581536176", 
      name: "WhatsApp", 
      color: "#25D366", 
      style: { color: "#fff" }
    }
  ];

  return (
    <footer className="relative bg-warm-gray-800 text-warm-gray-300 py-12 lg:py-16 overflow-hidden">
      {/* Fondos decorativos */}
      <div className="absolute top-0 left-0 w-36 h-36 sm:w-44 sm:h-44 decoration-corporate-1 opacity-20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-28 h-28 sm:w-36 sm:h-36 decoration-corporate-2 opacity-20 rounded-full blur-2xl"></div>
      
      <div className="relative z-10 text-center max-w-6xl mx-auto px-4 sm:px-6">
        <h3 className="mb-6 sm:mb-8 text-xl sm:text-2xl lg:text-3xl xl:text-4xl font-bold animate-fadeIn text-white">
          ¡Síguenos en nuestras redes sociales!
        </h3>

        <div className="flex justify-center flex-wrap gap-4 sm:gap-6 mb-6 sm:mb-8 animate-slideUp">
          {socialLinks.map(({ icon: Icon, href, name, color, style }, index) => (
            <a
              key={index}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Seguir en ${name}`}
              className="relative p-3 sm:p-4 rounded-2xl border backdrop-blur-sm transform transition-all duration-300 hover:scale-125 hover:shadow-xl"
              style={{
                backgroundColor: hoverIndex === index ? color : "rgba(107,114,128,0.3)",
                borderColor: hoverIndex === index ? color : "rgba(107,114,128,0.5)"
              }}
              onMouseEnter={() => setHoverIndex(index)}
              onMouseLeave={() => setHoverIndex(null)}
            >
              <Icon
                size={window.innerWidth < 640 ? 24 : 28}
                className="relative z-10 transition-colors duration-300"
                style={hoverIndex === index ? style : { color: "#fff" }} 
              />
            </a>
          ))}
        </div>

        <div className="w-full h-px bg-warm-gray-700 mb-6"></div>

        <div className="bg-warm-gray-900/50 rounded-2xl p-4 sm:p-6 border border-warm-gray-700/60 backdrop-blur-sm animate-fadeIn card-shadow">
          <p className="text-white text-base sm:text-lg lg:text-xl mb-2 font-semibold">
            &copy; 2025 Edificaciones y Construcciones Cruz Ruiz
          </p>
          <p className="text-warm-gray-400 text-xs sm:text-sm lg:text-base">
            Construyendo el futuro con calidad y responsabilidad
          </p>
        </div>

        <div className="flex justify-center mt-6 space-x-3">
          {[{ color: "bg-corp-blue-500" }, { color: "bg-corp-gold-500" }, { color: "bg-warm-gray-500" }].map((item, i) => (
            <div
              key={i}
              className={`w-2.5 h-2.5 ${item.color} rounded-full animate-pulse`}
              style={{ animationDelay: `${i * 200}ms` }}
            ></div>
          ))}
        </div>
      </div>
    </footer>
  );
}
