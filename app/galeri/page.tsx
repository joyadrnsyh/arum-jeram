import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GalleryComponent from "@/components/Gallery";

export default function Galeri() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-text-body">
      <Navbar />
      <main className="flex-grow pt-32 pb-24">
        <GalleryComponent />
      </main>
      <Footer />
    </div>
  );
}
