import React from 'react';
import { UserPlus, CheckCircle, Database, TrendingUp } from 'lucide-react';

const steps = [
  {
    id: '01',
    icon: <UserPlus />,
    title: "Regístrate",
    description: "Completa el formulario de inscripción para empresas. Necesitarás tus credenciales comerciales."
  },
  {
    id: '02',
    icon: <CheckCircle />,
    title: "Verificación",
    description: "Nuestro equipo validará tu documentación en menos de 24 horas para activar tu cuenta PRO."
  },
  {
    id: '03',
    icon: <Database />,
    title: "Accede al Inventario",
    description: "Ingresa a nuestra plataforma de reservas con disponibilidad real y confirmación inmediata."
  },
  {
    id: '04',
    icon: <TrendingUp />,
    title: "Gestiona y Gana",
    description: "Administra tus reservas desde el panel de control y recibe comisiones competitivas."
  }
];

export const HowItWorks: React.FC = () => {
  return (
    <div className="flex-1 w-full h-full bg-white pt-24 px-6 lg:px-20 overflow-y-auto">
      <div className="max-w-6xl mx-auto pb-20">
        <div className="text-center mb-20 animate-fade-in-up">
          <span className="text-vc-red font-semibold tracking-widest uppercase text-sm block mb-4">
            Proceso Simplificado
          </span>
          <h1 className="text-4xl lg:text-6xl font-serif font-bold text-vc-dark mb-6">
            Cómo Funciona
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Una plataforma intuitiva diseñada para agilizar tu flujo de trabajo, desde el registro hasta la comisión final.
          </p>
        </div>

        <div className="relative animate-fade-in-up" style={{animationDelay: '0.2s'}}>
          {/* Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-gray-200 -translate-y-1/2 z-0" />

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
            {steps.map((step) => (
              <div key={step.id} className="bg-white md:bg-transparent p-6 border md:border-0 border-gray-100">
                <div className="flex flex-col items-center text-center">
                  <div className="w-16 h-16 rounded-full bg-white border border-vc-blue text-vc-blue flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(0,86,150,0.15)] z-10 relative">
                    {step.icon}
                  </div>
                  <span className="text-4xl font-serif font-bold text-gray-100 mb-2 absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 md:translate-y-0 md:relative md:left-auto md:top-auto md:text-5xl md:mb-4 md:block hidden -z-10">
                    {step.id}
                  </span>
                   {/* Mobile Number */}
                   <span className="text-4xl font-serif font-bold text-gray-100 mb-4 block md:hidden">
                    {step.id}
                  </span>
                  
                  <h3 className="text-xl font-bold text-vc-dark mb-3">{step.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="mt-24 grid grid-cols-1 lg:grid-cols-2 gap-0 border border-gray-200 animate-fade-in-up" style={{animationDelay: '0.4s'}}>
             <div className="p-12 flex flex-col justify-center bg-vc-light">
                <h3 className="text-3xl font-serif font-bold text-vc-dark mb-6">¿Listo para empezar?</h3>
                <p className="text-gray-600 mb-8">Únete a la red de profesionales que ya están transformando la manera de vender Cuba.</p>
                <button className="w-fit px-8 py-4 bg-vc-blue text-white font-bold hover:bg-vc-dark transition-colors shadow-lg shadow-blue-900/10 rounded-sm">
                    CREAR CUENTA PRO
                </button>
             </div>
             <div className="h-64 lg:h-auto bg-[url('https://picsum.photos/800/600?random=9')] bg-cover bg-center grayscale hover:grayscale-0 transition-all duration-700" />
        </div>
      </div>
    </div>
  );
};