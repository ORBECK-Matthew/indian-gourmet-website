import About from "@/components/section/about";
import TestimonialsSection from "@/components/section/testimonials";
import Hero from "@/components/section/hero";
import HoursLocationSection from "@/components/section/hours-location";
import MenuSection from "@/components/section/menu";
import ReservationSection from "@/components/section/reservation";

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <MenuSection />
      <ReservationSection />
      <TestimonialsSection />
      <HoursLocationSection />
    </>
  );
}
