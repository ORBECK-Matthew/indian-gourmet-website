// lib/types.ts

export interface DayHours {
  open: string;
  close: string;
}

export interface RestaurantMeta {
  name: string;
  tagline: string;
  description: string;
  locale: string;
  primaryColor: string;
  accentColor: string;
}

export interface RestaurantContact {
  phone: string;
  address: string;
}

export interface RestaurantHours {
  monday: DayHours | null;
  tuesday: DayHours | null;
  wednesday: DayHours | null;
  thursday: DayHours | null;
  friday: DayHours | null;
  saturday: DayHours | null;
  sunday: DayHours | null;
}

export interface GalleryItem {
  src: string;
  alt: string;
}

// --- NEW ---

export interface AboutStat {
  value: string;
  label: string;
}

export interface About {
  story: string;
  mission: string;
  since: string;
  stats: AboutStat[];
  image: string;
  imageAlt: string;
}

export interface MenuItem {
  name: string;
  description: string;
  price: number;
  tag: string | null;
}

export interface MenuCategory {
  category: string;
  items: MenuItem[];
}

export interface ReservationConfig {
  heading: string;
  subheading: string;
  note: string;
  image: string;
}

export interface Testimonial {
  author: string;
  location: string;
  rating: number;
  text: string;
}

export interface Coordinates {
  lat: number;
  lng: number;
}

export interface Location {
  coordinates: Coordinates;
  mapsUrl: string;
  neighborhood: string;
  parkingNote: string;
}

export interface Restaurant {
  meta: RestaurantMeta;
  contact: RestaurantContact;
  hours: RestaurantHours;
  social: Record<string, string>;
  about: About;
  menu: MenuCategory[];
  gallery: GalleryItem[];
  features: unknown[];
  reservation: ReservationConfig;
  testimonials: Testimonial[];
  location: Location;
}
