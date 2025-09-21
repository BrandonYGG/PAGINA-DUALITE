import React from "react";
import { useInView } from "react-intersection-observer";
import { useNavigate } from "react-router-dom";
import "./animations.css";
import renderProyecto1 from "../assets/proyecto1.jpg";
import renderProyecto2 from "../assets/proyecto2.jpg";
import renderProyecto3 from "../assets/proyecto3.jpg";
import renderProyecto4 from "../assets/proyecto4.jpg";
import renderProyecto5 from "../assets/proyecto5.jpg";
import renderProyecto6 from "../assets/proyecto6.jpg";
import renderProyecto7 from "../assets/proyecto7.jpg";
import renderProyecto8 from "../assets/proyecto8.jpg";
import renderProyecto9 from "../assets/proyecto9.jpg";

const ProyectoCard = ({ titulo, descripcion, delay = 0, imagen, navigate }) => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <div
      ref={ref}
      className={`group flex-shrink-0 w-72 sm:w-80 lg:w-96 rounded-3xl 
                  bg-white border border-warm-gray-200/60 
                  modern-shadow backdrop-blur-sm relative overflow-hidden
                  transform transition-all duration-700 ease-out
                  hover:scale-105 hover:shadow-xl hover:-rotate-1 m-3
                  ${inView ? 'animate-bounceIn' : 'opacity-0 translate-y-6'}`}
      style={{ animationDelay: `${delay}ms` }}
    >
      {imagen && (
        <div className="relative overflow-hidden rounded-t-3xl">
          <img
            src={imagen}
            alt={titulo}
            className="w-full h-40 sm:h-48 lg:h-56 object-cover transform transition-transform duration-700 
                     group-hover:scale-110 group-hover:rotate-1"
          />
        </div>
      )}

      <div className="flex flex-col items-center justify-between w-full p-4 sm:p-6 relative z-10">
        <h3 className="font-bold text-lg sm:text-xl lg:text-2xl mt-2 text-center mb-3
                     transition-all duration-500 group-hover:-translate-y-1
                     text-corp-blue-800">
          {titulo}
        </h3>
        
        <p className="text-center text-xs sm:text-sm lg:text-base 
                    text-warm-gray-600 
                    px-2 mb-4 line-clamp-3 leading-relaxed">
          {descripcion}
        </p>
        
        <button
          className="px-4 sm:px-6 py-2.5 sm:py-3 
                   bg-gradient-to-r from-corp-blue-600 to-corp-blue-500 
                   hover:from-corp-blue-700 hover:to-corp-blue-600
                   text-white rounded-full font-semibold shadow-lg
                   transform transition-all duration-300 hover:scale-110 hover:shadow-xl
                   active:scale-95 focus:outline-none focus:ring-4 focus:ring-corp-blue-300/50
                   text-xs sm:text-sm lg:text-base"
          onClick={() => navigate("/detalle")}
        >
          Ver Detalles →
        </button>
      </div>
    </div>
  );
};

const Gallery = () => {
  const navigate = useNavigate();

  const proyectos = [
    { titulo: "Plaza Atlautla Tepecoculco", descripcion: "Transformación de un espacio público en un centro de vida comunitario.", imagen: renderProyecto1, delay: 200 },
    { titulo: "Parque Lineal Urbano en Ayapango", descripcion: "Integración cultural del centro del municipio mediante arcos de piedra.", imagen: renderProyecto2, delay: 300 },
    { titulo: "Almacén Industrial (Tienda 3B)", descripcion: "Construcción en una zona en proceso de urbanización en Santiago Zula.", imagen: renderProyecto3, delay: 400 },
    { titulo: "Unidad Deportiva", descripcion: "Espacio multifuncional para deporte y recreación comunitaria.", imagen: renderProyecto4, delay: 500 },
    { titulo: "Plaza Cívica de Santiago Tepopula", descripcion: "Espacio público para convivencia social y actividades culturales.", imagen: renderProyecto5, delay: 600 },
    { titulo: "Plaza San Juan Tehuixtitlan", descripcion: "Área de 2152 ㎡ para recreación y comercio familiar.", imagen: renderProyecto6, delay: 700 },
    { titulo: "Pavimentación Calle Matamoros", descripcion: "Mejora de la movilidad y seguridad vial en la localidad de Poxtla.", imagen: renderProyecto7, delay: 800 },
    { titulo: "Pavimentación Calle 20 de Noviembre", descripcion: "Mejora de infraestructura urbana para circulación peatonal y vehicular.", imagen: renderProyecto8, delay: 900 },
    { titulo: 'Cancha de fútbol "La Playa"', descripcion: "Espacio deportivo para fomentar el fútbol y la recreación familiar.", imagen: renderProyecto9, delay: 1000 }
  ];

  return (
    <section id="gallery" className="py-16 sm:py-20 lg:py-24 px-4 relative overflow-hidden section-bg-2">
      <div className="relative z-10 text-center mb-8 sm:mb-12">
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black mb-4 animate-fadeIn cursor-pointer 
                     transition-all duration-500 hover:scale-105 gradient-text-corporate">
          Nuestros Proyectos
        </h2>
      </div>

      <div className="relative flex overflow-x-auto snap-x snap-mandatory scrollbar-hide py-6 sm:py-8 space-x-4 sm:space-x-6 px-4 sm:px-6">
        {proyectos.map((proyecto, index) => (
          <ProyectoCard
            key={index}
            titulo={proyecto.titulo}
            descripcion={proyecto.descripcion}
            imagen={proyecto.imagen}
            delay={proyecto.delay}
            navigate={navigate}
          />
        ))}
      </div>
    </section>
  );
};

export default Gallery;
