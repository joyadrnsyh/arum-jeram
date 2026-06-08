"use client";
import { motion } from "framer-motion";

export default function Gallery() {
  const images = [
    { src: "/images/rafting_action_one_1780579284140.png", alt: "Arung Jeram Aksi 1" },
    { src: "/images/rafting_action_two_1780579299448.png", alt: "Arung Jeram Aksi 2" },
    { src: "/images/rafting_action_three_1780579313910.png", alt: "Arung Jeram Aksi 3" },
    { src: "/images/rafting_action_four_1780579328699.png", alt: "Arung Jeram Aksi 4" },
  ];

  return (
    <section id="galeri" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary font-bold tracking-wider uppercase text-sm mb-3 block"
          >
            Galeri Preview
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-heading text-4xl md:text-5xl font-bold text-text-body"
          >
            Momen Tak Terlupakan
          </motion.h2>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6">
          {images.map((img, idx) => (
            <motion.div 
              key={idx} 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="relative aspect-video overflow-hidden rounded-3xl shadow-md group cursor-pointer"
            >
              <img 
                src={img.src} 
                alt={img.alt} 
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-in-out" 
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-500"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
