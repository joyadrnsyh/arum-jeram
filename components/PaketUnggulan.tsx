"use client";
import { motion } from "framer-motion";
import { Clock, Users, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function PaketUnggulan() {
  const packages = [
    {
      title: "Family Adventure",
      image: "/images/rafting_action_four_1780579328699.png",
      price: "Rp 250.000",
      duration: "2 Jam",
      level: "Pemula (Grade II)",
      desc: "Cocok untuk keluarga dan anak-anak. Arus tenang dengan pemandangan indah."
    },
    {
      title: "Adrenaline Rush",
      image: "/images/rafting_action_one_1780579284140.png",
      price: "Rp 350.000",
      duration: "3 Jam",
      level: "Menengah (Grade III)",
      desc: "Tantangan seru dengan jeram yang memacu adrenalin. Ideal untuk kawula muda."
    },
    {
      title: "Corporate Team Building",
      image: "/images/rafting_action_two_1780579299448.png",
      price: "Rp 450.000",
      duration: "4 Jam",
      level: "Custom",
      desc: "Paket lengkap dengan fun games, makan siang, dan sesi team building."
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <motion.span 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-primary font-bold tracking-wider uppercase text-sm mb-3 block"
            >
              Paket Arung Jeram
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-heading text-4xl md:text-5xl font-bold text-text-body"
            >
              Pilih Petualangan Anda
            </motion.h2>
          </div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <Link href="/paket" className="text-secondary hover:text-secondary-hover font-semibold flex items-center gap-2 group">
              Lihat Semua Paket <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {packages.map((pkg, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-shadow duration-300 border border-neutral-100 flex flex-col"
            >
              <div className="relative h-56 overflow-hidden">
                <img src={pkg.image} alt={pkg.title} className="w-full h-full object-cover" />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-sm font-bold text-primary">
                  {pkg.level}
                </div>
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="font-heading text-2xl font-bold text-text-body mb-2">{pkg.title}</h3>
                <p className="text-text-body/70 mb-6 flex-grow">{pkg.desc}</p>
                <div className="flex items-center gap-4 text-sm text-text-body/60 mb-6">
                  <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" /> {pkg.duration}</span>
                  <span className="flex items-center gap-1.5"><Users className="w-4 h-4" /> Min. 5 Org</span>
                </div>
                <div className="flex items-center justify-between mt-auto">
                  <div>
                    <span className="block text-xs text-text-body/50 font-medium">Mulai dari</span>
                    <span className="font-bold text-xl text-secondary">{pkg.price}</span>
                  </div>
                  <Link href="/reservasi" className="bg-primary hover:bg-primary-hover text-white px-5 py-2.5 rounded-xl font-medium transition-colors">
                    Detail
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
