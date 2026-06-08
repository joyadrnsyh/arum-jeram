import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Statistik from "@/components/Statistik";
import About from "@/components/About";
import PaketUnggulan from "@/components/PaketUnggulan";
import Features from "@/components/Features";
import Gallery from "@/components/Gallery";
import Testimoni from "@/components/Testimoni";
import CallToAction from "@/components/CallToAction";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-text-body font-sans selection:bg-primary/20">
      <Navbar />
      <Hero />
      <Statistik />
      <About />
      <PaketUnggulan />
      <Features />
      <Gallery />
      <Testimoni />
      <CallToAction />
      <Footer />
    </div>
  );
}
