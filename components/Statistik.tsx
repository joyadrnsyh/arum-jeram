"use client";
import { Users, Briefcase, Award, Star } from "lucide-react";
import { motion } from "framer-motion";

export default function Statistik() {
  const stats = [
    { icon: Users, value: "10.000+", label: "Peserta Puas" },
    { icon: Briefcase, value: "500+", label: "Event Corporate" },
    { icon: Award, value: "15", label: "Tahun Pengalaman" },
    { icon: Star, value: "4.9/5", label: "Rating Pelanggan" },
  ];

  return (
    <section className="py-20 bg-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((stat, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="flex flex-col items-center"
            >
              <div className="bg-white/20 p-4 rounded-2xl mb-4 backdrop-blur-sm">
                <stat.icon className="w-8 h-8 text-accent" />
              </div>
              <h3 className="font-heading text-3xl md:text-4xl font-bold text-white mb-2">{stat.value}</h3>
              <p className="text-white/80 font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
