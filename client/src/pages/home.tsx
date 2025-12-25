import Navbar from "@/components/restaurant/Navbar";
import Hero from "@/components/restaurant/Hero";
import About from "@/components/restaurant/About";
import Menu from "@/components/restaurant/Menu";
import Gallery from "@/components/restaurant/Gallery";
import Reservation from "@/components/restaurant/Reservation";
import Reviews from "@/components/restaurant/Reviews";
import Contact from "@/components/restaurant/Contact";
import Footer from "@/components/restaurant/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col font-sans text-foreground bg-background">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Menu />
        <Gallery />
        <Reservation />
        <Reviews />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
