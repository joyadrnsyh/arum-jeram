"use client";
import { ArrowRight, Play } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <div className="absolute inset-0 z-0">
        <img
          src="/images/hero-bg.png"
          alt="Arung Jeram Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/20 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col md:flex-row items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="w-full md:w-2/3 lg:w-1/2 pt-20 pb-10"
        >
          <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight drop-shadow-lg">
            Taklukkan Arus Liar, Temukan <span className="text-accent">Jati Diri</span>.
          </h1>
          <p className="text-lg md:text-xl text-white/90 mb-10 max-w-lg font-light leading-relaxed">
            Nikmati petualangan seru menyusuri sungai dengan pemandangan alam yang menakjubkan bersama tim profesional dan peralatan berstandar keselamatan tinggi.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
            <Link href="/reservasi" className="bg-secondary hover:bg-secondary-hover text-white px-8 py-4 rounded-full font-semibold transition-all shadow-xl shadow-secondary/40 flex items-center justify-center gap-2 group w-full sm:w-auto">
              Booking Sekarang <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link href="/paket" className="bg-white hover:bg-background text-text-body px-8 py-4 rounded-full font-semibold transition-all shadow-lg flex items-center justify-center gap-2 group w-full sm:w-auto">
              Lihat Paket
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
