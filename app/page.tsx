import About from "@/components/section/about";
import Footer from "@/components/section/footer";
import TestimonialsSection from "@/components/section/testimonials";
import Hero from "@/components/section/hero";
import HoursLocationSection from "@/components/section/hours-location";
import MenuSection from "@/components/section/menu";
import ReservationSection from "@/components/section/reservation";
import Navbar from "@/components/shared/navbar";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <MenuSection />
      <ReservationSection />
      <TestimonialsSection />
      <HoursLocationSection />
      <Footer />
    </>
  );
}
