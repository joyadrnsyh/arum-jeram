"use client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

export default function FAQ() {
  const faqs = [
    { q: "Apakah aman untuk pemula?", a: "Ya, seluruh peserta akan mendapatkan briefing keselamatan dari instruktur kami, dan rute pemula (Grade II) sangat aman bahkan untuk anak-anak." },
    { q: "Berapa usia minimal peserta?", a: "Usia minimal untuk mengikuti arung jeram di rute pemula adalah 7 tahun dengan persetujuan orang tua." },
    { q: "Apakah tersedia paket corporate?", a: "Ya, kami menyediakan paket khusus gathering perusahaan yang mencakup sesi team building, aula meeting, dan catering." },
    { q: "Apakah harus bisa berenang?", a: "Tidak wajib. Anda akan dilengkapi dengan pelampung berstandar internasional yang akan membuat Anda tetap mengapung dengan aman." },
    { q: "Apa yang harus dibawa?", a: "Pakaian ganti, sandal gunung atau sepatu air, sunblock, dan perlengkapan mandi." }
  ];

  const [openIdx, setOpenIdx] = useState<number | null>(0);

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
            Tanya Jawab (FAQ)
          </motion.h1>
          <p className="text-white/80 max-w-2xl mx-auto text-lg">Temukan jawaban atas pertanyaan umum seputar aktivitas arung jeram kami.</p>
        </div>

        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          {faqs.map((faq, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl shadow-sm border border-neutral-100 overflow-hidden"
            >
              <button 
                onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
                className="w-full px-6 py-5 text-left flex justify-between items-center focus:outline-none"
              >
                <span className="font-bold text-lg">{faq.q}</span>
                {openIdx === idx ? <ChevronUp className="text-primary" /> : <ChevronDown className="text-neutral-400" />}
              </button>
              {openIdx === idx && (
                <div className="px-6 pb-5 text-text-body/70 border-t border-neutral-50 pt-4">
                  {faq.a}
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
