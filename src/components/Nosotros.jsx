import React from "react";

export default function Nosotros() {
  return (
    <section className="mt-8 pt-12 pb-12 lg:pb-16 text-center font-sans relative overflow-hidden section-bg-2">
      <div className="absolute inset-0 bg-gradient-to-br from-warm-gray-50 to-warm-gray-100"></div>
      
      <div className="absolute top-10 right-4 sm:right-10 w-24 h-24 sm:w-32 sm:h-32 
                    decoration-corporate-2 rounded-full blur-xl animate-pulse delay-500"></div>
      <div className="absolute bottom-10 left-4 sm:left-10 w-32 h-32 sm:w-40 sm:h-40 
                    decoration-corporate-3 rounded-full blur-2xl animate-float delay-1000"></div>

      <div className="group max-w-6xl mx-auto glass-effect 
                    text-warm-gray-800 
                    rounded-3xl p-6 sm:p-8 lg:p-10 modern-shadow 
                    border-warm-gray-200/60
                    relative z-10 mx-4 sm:mx-6 lg:mx-auto
                    transform transition-all duration-700 ease-out 
                    hover:scale-[1.02] hover:shadow-xl animate-fadeIn hover:-rotate-1
                    bg-white/85 overflow-hidden">

        <div className="relative mb-6 sm:mb-8">
          <h3 className="group-hover:-translate-y-3 transition-all duration-500 
                       text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-black mb-4 tracking-tight 
                       gradient-text-corporate
                       relative">
            Sobre Nosotros
          </h3>
          <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-24 sm:w-28 lg:w-32 h-1.5 
                        bg-gradient-to-r from-corp-blue-500 to-corp-gold-500 rounded-full"></div>
        </div>

        <div className="space-y-4 sm:space-y-6">
          <div className="relative p-4 sm:p-6 rounded-2xl 
                        bg-warm-gray-50/80 border border-warm-gray-200/60 
                        backdrop-blur-sm group-hover:-translate-y-2 transition-all duration-500 card-shadow">
            <p className="text-justify text-sm sm:text-base lg:text-lg xl:text-xl leading-relaxed 
                        text-warm-gray-600 hover:text-warm-gray-800 
                        transition-colors duration-300">
              Somos una empresa dedicada a la industria de la construcción, enfocada en
              brindar un servicio <span className="font-semibold text-corp-blue-700">eficiente, responsable</span> y con altos estándares de calidad.
              Nuestro trabajo está guiado por la <span className="font-semibold text-corp-blue-600">integridad</span> y la firme convicción de satisfacer
              las necesidades de nuestros clientes, siempre respetando el <span className="font-semibold text-corp-gold-700">medio ambiente</span>.
            </p>
          </div>

          <div className="relative p-4 sm:p-6 rounded-2xl 
                        bg-warm-gray-50/80 border border-warm-gray-200/60 
                        backdrop-blur-sm group-hover:-translate-y-2 transition-all duration-500 delay-100 card-shadow">
            <p className="text-justify text-sm sm:text-base lg:text-lg xl:text-xl leading-relaxed 
                        text-warm-gray-600 hover:text-warm-gray-800 
                        transition-colors duration-300">
              Nuestro objetivo es integrar estándares de <span className="font-semibold text-corp-gold-700">calidad en cada proceso</span>,
              asegurando resultados duraderos y funcionales que aporten valor a cada proyecto
              y <span className="font-semibold text-corp-blue-700">confianza</span> a quienes nos eligen.
            </p>
          </div>

          <div className="relative p-4 sm:p-6 rounded-2xl 
                        bg-warm-gray-50/80 border border-warm-gray-200/60 
                        backdrop-blur-sm group-hover:-translate-y-2 transition-all duration-500 delay-200 card-shadow">
            <div className="text-left text-sm sm:text-base lg:text-lg xl:text-xl leading-relaxed">
              <p className="mb-4 font-bold text-lg sm:text-xl lg:text-2xl xl:text-3xl text-center
                          gradient-text-corporate">
                Nuestros valores nos definen:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4 mt-4 sm:mt-6">
                {[
                  { text: "Compromiso", color: "corp-blue" },
                  { text: "Responsabilidad", color: "corp-gold" },
                  { text: "Profesionalismo", color: "warm-gray" }
                ].map((valor, index) => (
                  <div key={index} 
                       className={`flex items-center space-x-3 p-3 sm:p-4 rounded-xl 
                                bg-white border border-warm-gray-200
                                hover:scale-105 transition-all duration-300 card-shadow
                                hover:shadow-lg`}>
                    <div className={`w-4 h-4 bg-${valor.color}-500 rounded-full flex-shrink-0`}></div>
                    <span className="text-warm-gray-700 text-xs sm:text-sm lg:text-base font-medium">
                      {valor.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
