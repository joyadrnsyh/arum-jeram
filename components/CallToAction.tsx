"use client";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

export default function CallToAction() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-primary rounded-[3rem] p-10 md:p-20 text-center relative overflow-hidden shadow-2xl"
        >
          {/* Abstract circles for decoration */}
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-accent/20 rounded-full blur-3xl"></div>
          
          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="font-heading text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Siap Memulai Petualangan Anda?
            </h2>
            <p className="text-primary-50 text-xl mb-10 text-white/90 font-light">
              Pesan sekarang dan dapatkan pengalaman arung jeram terbaik untuk liburan tak terlupakan bersama keluarga atau rekan kerja.
            </p>
            <Link href="/reservasi" className="inline-flex items-center gap-2 bg-secondary hover:bg-secondary-hover text-white px-10 py-4 rounded-full font-bold text-lg transition-all shadow-xl shadow-secondary/40 hover:-translate-y-1">
              Pesan Sekarang <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
