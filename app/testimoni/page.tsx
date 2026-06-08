import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import TestimoniComponent from "@/components/Testimoni";

export default function Testimoni() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-text-body">
      <Navbar />
      <main className="flex-grow pt-32 pb-24">
        <TestimoniComponent />
      </main>
      <Footer />
    </div>
  );
}
