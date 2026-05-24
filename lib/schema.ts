import { restaurant } from "./data";

export function restaurantSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: restaurant.meta.name,
    telephone: restaurant.contact.phone,
  };
}
