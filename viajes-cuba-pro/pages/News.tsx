import React from 'react';
import { ArrowRight, Calendar, Tag } from 'lucide-react';

const newsItems = [
    {
        id: 1,
        title: "Apertura del Gran Hotel Bristol en La Habana Vieja",
        excerpt: "Descubre la nueva joya de la hospitalidad en el corazón histórico de la ciudad, ideal para viajeros de lujo.",
        category: "Hoteles",
        date: "22 Ene 2024",
        image: "https://picsum.photos/800/600?random=12"
    },
    {
        id: 2,
        title: "Nuevas rutas aéreas directas desde Europa",
        excerpt: "Incremento de frecuencias para la temporada alta. Conoce las aerolíneas y horarios confirmados.",
        category: "Conectividad",
        date: "20 Ene 2024",
        image: "https://picsum.photos/800/600?random=13"
    },
    {
        id: 3,
        title: "Experiencias Culinarias: La ruta del sabor en Trinidad",
        excerpt: "Un recorrido gastronómico exclusivo para grupos pequeños, explorando la tradición local.",
        category: "Experiencias",
        date: "18 Ene 2024",
        image: "https://picsum.photos/800/600?random=14"
    },
    {
        id: 4,
        title: "Feria Internacional de Turismo FITCuba 2024",
        excerpt: "Todo lo que necesitas saber para participar en el evento más importante del sector en el Caribe.",
        category: "Eventos",
        date: "15 Ene 2024",
        image: "https://picsum.photos/800/600?random=15"
    }
];

export const News: React.FC = () => {
  return (
    <div className="flex-1 w-full h-full bg-vc-light pt-24 px-6 lg:px-20 overflow-y-auto">
      <div className="max-w-7xl mx-auto pb-20">
         <div className="mb-16 animate-fade-in-up">
            <span className="text-vc-red font-semibold tracking-widest uppercase text-sm block mb-4">
                Actualidad del Destino
            </span>
            <h1 className="text-4xl lg:text-6xl font-serif font-bold text-vc-dark">
                Noticias PRO
            </h1>
         </div>

         <div className="grid grid-cols-1 md:grid-cols-2 gap-12 animate-fade-in-up" style={{animationDelay: '0.2s'}}>
            {newsItems.map((item) => (
                <article key={item.id} className="group cursor-pointer flex flex-col">
                    <div className="overflow-hidden rounded-sm mb-6 relative shadow-md">
                         <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors z-10" />
                        <img 
                            src={item.image} 
                            alt={item.title} 
                            className="w-full h-64 lg:h-80 object-cover transform group-hover:scale-105 transition-transform duration-700"
                        />
                    </div>
                    <div className="flex items-center gap-4 text-xs text-vc-blue uppercase tracking-wider font-bold mb-3">
                        <span className="flex items-center gap-1"><Tag size={12}/> {item.category}</span>
                        <span className="flex items-center gap-1 text-gray-500"><Calendar size={12}/> {item.date}</span>
                    </div>
                    <h2 className="text-2xl font-serif font-bold text-vc-dark mb-3 group-hover:text-vc-blue transition-colors">
                        {item.title}
                    </h2>
                    <p className="text-gray-600 mb-4 line-clamp-2">
                        {item.excerpt}
                    </p>
                    <div className="flex items-center gap-2 text-vc-red text-sm font-medium group-hover:gap-4 transition-all">
                        Leer Artículo <ArrowRight size={16} />
                    </div>
                </article>
            ))}
         </div>
      </div>
    </div>
  );
};