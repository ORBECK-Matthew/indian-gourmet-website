// lib/data.ts
import type { Restaurant } from "./types";
import restaurantData from "@/config/restaurant.json";

export const restaurant = restaurantData as Restaurant;
