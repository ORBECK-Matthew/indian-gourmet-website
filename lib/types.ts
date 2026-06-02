export type Badge =
  | "vegetarian"
  | "gluten-free"
  | "spicy"
  | "medium-spicy"
  | "very-spicy";

export interface Dish {
  name: string;
  nameBilingual?: string;
  description: string;
  price: number;
  badges?: Badge[];
  note?: string;
}

export interface MenuSection {
  title: string;
  subtitle?: string;
  dishes: Dish[];
}

export type DayHours = {
  periods: { open: string; close: string }[];
} | null;

export interface RestaurantMeta {
  name: string;
  tagline: string;
  description: string;
  locale: string;
  primaryColor: string;
  accentColor: string;
  image: string;
  imageAlt: string;
}

export interface RestaurantContact {
  phone: string;
  phoneBtn: string;
  address: string;
  city: string;
}

export interface RestaurantHours {
  monday: DayHours;
  tuesday: DayHours;
  wednesday: DayHours;
  thursday: DayHours;
  friday: DayHours;
  saturday: DayHours;
  sunday: DayHours;
}

export interface GalleryItem {
  src: string;
  alt: string;
}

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
