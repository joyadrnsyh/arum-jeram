"use client";
import { Star, Quote } from "lucide-react";
import { motion } from "framer-motion";

export default function Testimoni() {
  const reviews = [
    {
      name: "Budi Santoso",
      role: "Family Trip",
      content: "Pengalaman yang luar biasa! Instrukturnya sangat sabar menghadapi anak-anak. Keamanannya top, peralatan yang dipakai terlihat masih baru dan terawat.",
      rating: 5,
    },
    {
      name: "Siska Amelia",
      role: "Corporate Gathering",
      content: "Acara kantor jadi super seru berkat tim ArusLiar. Fasilitas basecampnya luas, kamar mandinya bersih, dan makan siangnya enak sekali!",
      rating: 5,
    },
    {
      name: "Rangga Pratama",
      role: "Adventure Seeker",
      content: "Rute Grade III benar-benar memacu adrenalin. Guide-nya sangat profesional dan tau celah-celah seru di jeram. Bakal balik lagi bawa teman-teman kampus.",
      rating: 4,
    }
  ];

  return (
    <section className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary font-bold tracking-wider uppercase text-sm mb-3 block"
          >
            Testimoni
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-heading text-4xl md:text-5xl font-bold text-text-body"
          >
            Apa Kata Mereka?
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-md transition-shadow relative"
            >
              <Quote className="absolute top-8 right-8 w-10 h-10 text-primary/10" />
              <div className="flex gap-1 mb-6">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                ))}
              </div>
              <p className="text-text-body/80 italic mb-8 relative z-10 leading-relaxed">
                "{review.content}"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center font-bold text-primary">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-text-body">{review.name}</h4>
                  <span className="text-sm text-text-body/60">{review.role}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
