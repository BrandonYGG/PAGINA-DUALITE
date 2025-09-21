import React from "react";

const Hero = () => {
  return (
    <section id="home" className="pt-32 sm:pt-40 lg:pt-44 pb-16 lg:pb-20 text-center relative overflow-hidden section-bg-1">
      <div className="absolute inset-0 bg-gradient-to-br from-white to-warm-gray-50"></div>
      
      <div className="absolute top-20 left-4 sm:left-10 w-20 h-20 sm:w-28 sm:h-28 lg:w-36 lg:h-36 
                    decoration-corporate-1 rounded-full blur-xl animate-pulse"></div>
      <div className="absolute top-32 sm:top-40 right-4 sm:right-20 w-28 h-28 sm:w-36 sm:h-36 lg:w-44 lg:h-44
                    decoration-corporate-2 rounded-full blur-2xl animate-float"></div>
      <div className="absolute bottom-20 left-1/4 w-16 h-16 sm:w-20 sm:h-20 
                    decoration-corporate-3 rounded-full blur-lg animate-pulse delay-1000"></div>

      <div className="group max-w-5xl mx-auto glass-effect 
                    text-warm-gray-800 
                    p-6 sm:p-8 lg:p-10 rounded-3xl modern-shadow 
                    border-warm-gray-200/60
                    relative z-10 mx-4 sm:mx-6 lg:mx-auto
                    transform transition-all duration-700 ease-out 
                    hover:scale-[1.02] hover:shadow-xl animate-fadeIn hover:rotate-1
                    bg-white/80 overflow-hidden">

        <h3 className="group-hover:-translate-y-3 transition-all duration-500 
                     text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold mb-6 sm:mb-8 text-center 
                     gradient-text-corporate
                     border-b-2 border-warm-gray-200/60 pb-4 relative">
          ¿Qué ofrecemos?
          <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-20 sm:w-24 lg:w-28 h-1 
                        bg-gradient-to-r from-corp-blue-500 to-corp-blue-300 rounded-full"></div>
        </h3>

        <div className="relative p-4 sm:p-6 rounded-2xl 
                      bg-warm-gray-50/60 border border-warm-gray-200/40">
          <p className="group-hover:-translate-y-2 transition-all duration-500 
                       text-justify leading-relaxed 
                       px-2 sm:px-4 lg:px-8 text-sm sm:text-base lg:text-lg xl:text-xl 
                       text-warm-gray-600 hover:text-warm-gray-800 
                       transition-colors duration-300">
            En nuestra empresa ofrecemos <span className="font-semibold text-corp-blue-700">soluciones integrales</span> en el sector de la construcción, 
            garantizando proyectos que cumplen con altos estándares de <span className="font-semibold text-corp-blue-600">calidad, seguridad y eficiencia</span>. 
            Nos especializamos en la ejecución de obras residenciales e industriales, con un enfoque en 
            <span className="font-semibold text-corp-blue-500"> innovación y responsabilidad social</span>.
          </p>
          
          <div className="absolute -left-2 sm:-left-4 top-0 w-1 sm:w-1.5 h-full 
                        bg-gradient-to-b from-corp-blue-400 to-corp-blue-200 rounded-full"></div>
          <div className="absolute -right-2 sm:-right-4 top-0 w-1 sm:w-1.5 h-full 
                        bg-gradient-to-b from-corp-blue-200 to-warm-gray-200 rounded-full"></div>
        </div>

        <button className="mt-6 sm:mt-8 px-6 sm:px-8 py-3 sm:py-3.5 
                         bg-gradient-to-r from-corp-blue-600 to-corp-blue-500 
                         hover:from-corp-blue-700 hover:to-corp-blue-600
                         text-white font-semibold rounded-full shadow-lg
                         transform transition-all duration-300 hover:scale-105 hover:shadow-xl
                         active:scale-95 focus:outline-none focus:ring-4 focus:ring-corp-blue-300/50
                         text-sm sm:text-base lg:text-lg
                         relative overflow-hidden
                         border border-white/30"
              onClick={() => document.getElementById('gallery').scrollIntoView({ behavior: 'smooth' })}>
          <span className="relative z-10 mr-2">Ver Nuestros Proyectos</span>
          <span className="relative z-10 inline-block transform transition-transform group-hover:translate-x-1">→</span>
        </button>

        <div className="absolute top-4 right-4 w-6 h-6 bg-corp-gold-300/50 rounded-full animate-pulse"></div>
        <div className="absolute bottom-4 left-4 w-4 h-4 bg-corp-blue-300/50 rounded-full animate-pulse delay-700"></div>
      </div>
    </section>
  );
};

export default Hero;
