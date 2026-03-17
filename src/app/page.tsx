import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import About from "@/components/About";
import Programs from "@/components/Programs";
import ParallaxText from "@/components/ParallaxText";
import Gallery from "@/components/Gallery";
import Schedule from "@/components/Schedule";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Marquee text="MIDTOWN BOXING FITNESS" />
      <About />
      <Programs />
      <ParallaxText />
      <Gallery />
      <Schedule />
      <Contact />
      <Marquee text="FORGE YOUR STRENGTH" reverse />
      <Footer />
    </>
  );
}
