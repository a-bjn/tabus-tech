import Perf from "@/components/Perf";
import Loader from "@/components/Loader";
import PromoBanner from "@/components/PromoBanner";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Lifecycle from "@/components/Lifecycle";
import Services from "@/components/Services";
import Sectors from "@/components/Sectors";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="site-with-promo">
      <Perf />
      <PromoBanner />
      <Loader />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Lifecycle />
        <Services />
        <Sectors />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
