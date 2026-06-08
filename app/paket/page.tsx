"use client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import Link from "next/link";
import { Clock, Users, ArrowRight } from "lucide-react";

export default function Paket() {
  const packages = [
    {
      title: "Family Adventure",
      image: "/images/rafting_action_four_1780579328699.png",
      price: "Rp 250.000",
      duration: "2 Jam",
      level: "Pemula (Grade II)",
      desc: "Cocok untuk keluarga dan anak-anak. Arus tenang dengan pemandangan indah.",
      features: ["Peralatan Safety", "Guide Profesional", "Makan Siang", "Asuransi"]
    },
    {
      title: "Adrenaline Rush",
      image: "/images/rafting_action_one_1780579284140.png",
      price: "Rp 350.000",
      duration: "3 Jam",
      level: "Menengah (Grade III)",
      desc: "Tantangan seru dengan jeram yang memacu adrenalin. Ideal untuk kawula muda.",
      features: ["Peralatan Safety Ekstra", "Dokumentasi", "Makan Siang", "Asuransi"]
    },
    {
      title: "Pro Explorer",
      image: "/images/rafting_action_three_1780579313910.png",
      price: "Rp 500.000",
      duration: "5 Jam",
      level: "Mahir (Grade IV)",
      desc: "Menyusuri hulu sungai dengan jeram ekstrem. Wajib bisa berenang.",
      features: ["Peralatan Pro", "2 Guide per Perahu", "Dokumentasi VIP", "BBQ"]
    },
    {
      title: "Corporate Team Building",
      image: "/images/rafting_action_two_1780579299448.png",
      price: "Mulai Rp 450.000",
      duration: "4 Jam",
      level: "Custom",
      desc: "Paket lengkap dengan fun games, makan siang, dan sesi team building.",
      features: ["Fasilitator Game", "Peralatan Safety", "Aula Meeting", "Catering"]
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background text-text-body">
      <Navbar />
      <main className="flex-grow pt-24 pb-24">
        {/* Header */}
        <div className="bg-primary py-20 text-center text-white mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-heading text-4xl md:text-5xl font-bold mb-4"
          >
            Paket Arung Jeram
          </motion.h1>
          <p className="text-white/80 max-w-2xl mx-auto text-lg">Pilih petualangan yang paling sesuai dengan gaya dan keberanian Anda.</p>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {packages.map((pkg, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 border border-neutral-100 flex flex-col md:flex-row"
              >
                <div className="w-full md:w-2/5 h-64 md:h-auto relative">
                  <img src={pkg.image} alt={pkg.title} className="w-full h-full object-cover" />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-primary">
                    {pkg.level}
                  </div>
                </div>
                <div className="p-8 w-full md:w-3/5 flex flex-col justify-between">
                  <div>
                    <h3 className="font-heading text-2xl font-bold text-text-body mb-2">{pkg.title}</h3>
                    <p className="text-text-body/70 mb-4 text-sm leading-relaxed">{pkg.desc}</p>
                    <ul className="mb-6 space-y-2">
                      {pkg.features.map((f, i) => (
                        <li key={i} className="text-xs text-text-body/60 flex items-center gap-2">
                          <span className="w-1.5 h-1.5 bg-primary rounded-full"></span> {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <div className="flex items-center gap-4 text-sm text-text-body/60 mb-4">
                      <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" /> {pkg.duration}</span>
                      <span className="flex items-center gap-1.5"><Users className="w-4 h-4" /> Min. 5 Org</span>
                    </div>
                    <div className="flex items-center justify-between mt-auto pt-4 border-t border-neutral-100">
                      <span className="font-bold text-xl text-secondary">{pkg.price}</span>
                      <Link href="/reservasi" className="bg-primary hover:bg-primary-hover text-white px-5 py-2.5 rounded-xl font-medium transition-colors text-sm">
                        Booking
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
