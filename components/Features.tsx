"use client";
import { ShieldCheck, Map, Clock, Star } from "lucide-react";
import { motion } from "framer-motion";

export default function Features() {
  const features = [
    { icon: ShieldCheck, title: "Safety First", desc: "Peralatan keselamatan lengkap dan instruktur bersertifikat internasional." },
    { icon: Star, title: "Profesional Guide", desc: "Dipandu oleh tenaga ahli berpengalaman yang ramah dan menyenangkan." },
    { icon: Map, title: "Lokasi Strategis", desc: "Mudah dijangkau dengan pemandangan alam yang sangat menakjubkan." },
    { icon: Clock, title: "Harga Terjangkau", desc: "Pilihan paket terbaik dengan harga kompetitif untuk semua kalangan." },
  ];

  return (
    <section id="keunggulan" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary font-bold tracking-wider uppercase text-sm mb-3 block"
          >
            Keunggulan
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-heading text-4xl md:text-5xl font-bold text-text-body mb-6"
          >
            Mengapa Memilih Kami?
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-text-body/70 text-lg"
          >
            Fokuslah pada keseruan petualangan Anda, kami yang mengurus sisanya dengan fasilitas yang lengkap dan nyaman.
          </motion.p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((Feature, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * idx }}
              className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-shadow duration-300 border border-neutral-100"
            >
              <div className="bg-primary/10 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                <Feature.icon className="w-8 h-8 text-primary" />
              </div>
              <h4 className="font-heading text-xl font-bold mb-3 text-text-body">{Feature.title}</h4>
              <p className="text-text-body/70 leading-relaxed">{Feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
