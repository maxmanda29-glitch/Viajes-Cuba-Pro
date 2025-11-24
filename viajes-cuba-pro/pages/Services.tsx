import React from 'react';
import { Briefcase, Plane, Hotel, Headphones } from 'lucide-react';

const services = [
  {
    icon: <Hotel size={32} />,
    title: "Gestión Hotelera",
    description: "Acceso directo a inventario en tiempo real de las principales cadenas hoteleras en Cuba. Tarifas preferenciales B2B."
  },
  {
    icon: <Plane size={32} />,
    title: "Logística & Traslados",
    description: "Coordinación de vuelos chárter, traslados privados y alquiler de vehículos de lujo para ejecutivos."
  },
  {
    icon: <Briefcase size={32} />,
    title: "Eventos MICE",
    description: "Organización integral de congresos, viajes de incentivo y reuniones corporativas en locaciones exclusivas."
  },
  {
    icon: <Headphones size={32} />,
    title: "Asistencia 24/7",
    description: "Soporte dedicado en destino para resolver cualquier incidencia con tus clientes de manera inmediata."
  }
];

export const Services: React.FC = () => {
  return (
    <div className="flex-1 w-full h-full bg-vc-light pt-24 px-6 lg:px-20 overflow-y-auto">
      <div className="max-w-7xl mx-auto pb-20">
        <div className="animate-fade-in-up">
            <span className="text-vc-red font-semibold tracking-widest uppercase text-sm block mb-4">
                Soluciones Corporativas
            </span>
            <h1 className="text-4xl lg:text-6xl font-serif font-bold text-vc-dark mb-8">
                Servicios PRO
            </h1>
            <p className="text-xl text-vc-gray max-w-2xl mb-16">
                Diseñamos experiencias a medida para el sector profesional. Simplifica tu gestión y maximiza la satisfacción de tus clientes.
            </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-fade-in-up" style={{animationDelay: '0.2s'}}>
          {services.map((service, idx) => (
            <div key={idx} className="p-8 border border-gray-200 bg-white shadow-sm hover:shadow-md hover:border-vc-blue/30 transition-all duration-300 rounded-sm group">
              <div className="text-vc-blue mb-6 group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>
              <h3 className="text-2xl font-serif font-bold text-vc-dark mb-4">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-20 p-10 bg-gradient-to-r from-vc-blue/10 to-transparent border border-vc-blue/10 rounded-sm flex flex-col md:flex-row items-center justify-between gap-8 animate-fade-in-up" style={{animationDelay: '0.4s'}}>
            <div>
                <h3 className="text-2xl font-bold text-vc-blue mb-2">¿Necesitas una solución personalizada?</h3>
                <p className="text-gray-600">Nuestros especialistas están listos para diseñar el paquete perfecto para tu empresa.</p>
            </div>
            <button className="px-8 py-3 bg-vc-red text-white font-medium hover:bg-red-700 transition-colors whitespace-nowrap rounded-sm shadow-md shadow-red-900/10">
                Contactar Especialista
            </button>
        </div>
      </div>
    </div>
  );
};