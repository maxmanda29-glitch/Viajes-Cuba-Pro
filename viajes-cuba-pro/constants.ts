
import { NavLink, SideBlockItem, Destination } from './types';

export const NAV_LINKS: NavLink[] = [
  { id: 'home', label: 'INICIO', href: '#' },
  { id: 'services', label: 'SERVICIOS PRO', href: '#' },
  { id: 'how-it-works', label: 'CÓMO FUNCIONA', href: '#' },
  { id: 'rewards', label: 'RECOMPENSAS', href: '#' },
  { id: 'news', label: 'NOTICIAS', href: '#' },
];

export const DESTINATIONS: Destination[] = [
  {
    id: 'habana',
    name: 'LA HABANA',
    description: 'Capital de la historia y la cultura caribeña.',
    fullDescription: 'La Habana, una ciudad detenida en el tiempo, es el corazón de los negocios y eventos en Cuba. Ofrece una mezcla única de arquitectura colonial, vida nocturna vibrante y hoteles de negocios de primer nivel.',
    image: 'https://images.unsplash.com/photo-1503192851959-c6da8ac80cff?q=80&w=2070&auto=format&fit=crop', 
    highlights: [
      {
        id: 'h1',
        title: 'Gran Hotel Manzana',
        location: 'Habana Vieja',
        rating: 5,
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1000&auto=format&fit=crop'
      },
      {
        id: 'h2',
        title: 'El Capitolio',
        location: 'Centro Habana',
        rating: 5,
        image: 'https://images.unsplash.com/photo-1591289009723-aef0a1a8a211?q=80&w=1000&auto=format&fit=crop'
      },
      {
        id: 'h3',
        title: 'Malecón Habanero',
        location: 'Costa Norte',
        rating: 4,
        image: 'https://images.unsplash.com/photo-1584296403526-6e0800c3048c?q=80&w=1000&auto=format&fit=crop'
      }
    ]
  },
  {
    id: 'varadero',
    name: 'VARADERO',
    description: 'El balneario más famoso para incentivos y relax.',
    fullDescription: 'Con más de 20km de playas de arena blanca, Varadero es el destino por excelencia para viajes de incentivo y grandes convenciones en sus resorts todo incluido.',
    image: 'https://images.unsplash.com/photo-1534234828563-0ca3fc02d2e6?q=80&w=2070&auto=format&fit=crop',
    highlights: [
      {
        id: 'v1',
        title: 'Royalton Hicacos',
        location: 'Península',
        rating: 5,
        image: 'https://images.unsplash.com/photo-1613553507747-5f8d62ad5904?q=80&w=1000&auto=format&fit=crop'
      },
      {
        id: 'v2',
        title: 'Campo de Golf',
        location: 'Varadero',
        rating: 5,
        image: 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?q=80&w=1000&auto=format&fit=crop'
      },
      {
        id: 'v3',
        title: 'Marina Gaviota',
        location: 'Punta Hicacos',
        rating: 4,
        image: 'https://images.unsplash.com/photo-1569263979104-865ab7cd8d13?q=80&w=1000&auto=format&fit=crop'
      }
    ]
  },
  {
    id: 'vinales',
    name: 'VIÑALES',
    description: 'Naturaleza impresionante y tradición tabacalera.',
    fullDescription: 'Un paisaje cultural de la humanidad. Ideal para excursiones de un día o retiros ejecutivos en contacto directo con la naturaleza y la tradición rural cubana.',
    image: 'https://images.unsplash.com/photo-1598319859973-3e8c6e54c988?q=80&w=2070&auto=format&fit=crop',
    highlights: [
      {
        id: 'vn1',
        title: 'Valle del Silencio',
        location: 'Pinar del Río',
        rating: 5,
        image: 'https://images.unsplash.com/photo-1527838832700-5059252407fa?q=80&w=1000&auto=format&fit=crop'
      },
      {
        id: 'vn2',
        title: 'Mural de la Prehistoria',
        location: 'Valle Dos Hermanas',
        rating: 3,
        image: 'https://images.unsplash.com/photo-1632974066003-50b5f541d668?q=80&w=1000&auto=format&fit=crop'
      },
      {
        id: 'vn3',
        title: 'Cueva del Indio',
        location: 'San Vicente',
        rating: 4,
        image: 'https://images.unsplash.com/photo-1499856871940-a09627c6d7db?q=80&w=1000&auto=format&fit=crop'
      }
    ]
  },
  {
    id: 'cayo',
    name: 'CAYO SANTA MARÍA',
    description: 'Lujo exclusivo en la cayería norte.',
    fullDescription: 'Conocido como la Rosa Blanca de los Jardines del Rey. Un refugio de paz y exclusividad para los clientes VIP más exigentes.',
    image: 'https://images.unsplash.com/photo-1590523741831-ab7e8b8f9c7f?q=80&w=2064&auto=format&fit=crop',
    highlights: [
      {
        id: 'c1',
        title: 'Paradisus Los Cayos',
        location: 'Cayo Santa María',
        rating: 5,
        image: 'https://images.unsplash.com/photo-1540541338287-481bf13a79f4?q=80&w=1000&auto=format&fit=crop'
      },
      {
        id: 'c2',
        title: 'Playa Perla Blanca',
        location: 'Reserva Natural',
        rating: 5,
        image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1000&auto=format&fit=crop'
      },
      {
        id: 'c3',
        title: 'Delfinario',
        location: 'Cayo Ensenachos',
        rating: 4,
        image: 'https://images.unsplash.com/photo-1570300265999-5016c4a29c21?q=80&w=1000&auto=format&fit=crop'
      }
    ]
  }
];

// Keep SIDE_BLOCKS for backward compatibility if needed, or remove if fully refactored.
// We will reuse the types for safety but the new Home uses DESTINATIONS.
export const SIDE_BLOCKS: SideBlockItem[] = [];
