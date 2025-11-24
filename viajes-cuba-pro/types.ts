
export type PageId = 'home' | 'services' | 'how-it-works' | 'rewards' | 'news';

export interface NavLink {
  id: PageId;
  label: string;
  href: string;
}

export interface DestinationHighlight {
  id: string;
  title: string;
  location: string;
  rating: number;
  image: string;
}

export interface Destination {
  id: string;
  name: string; // e.g. "LA HABANA"
  description: string;
  fullDescription: string;
  image: string; // Main hero background
  highlights: DestinationHighlight[]; // Cards on the right
}

// Legacy support if needed, though we are moving to Destination
export interface SideBlockItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  dateOrTag: string;
  image: string; 
  category: string;
}
