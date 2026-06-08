"use client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";

export default function Blog() {
  const blogs = [
    { title: "Tips Arung Jeram untuk Pemula", category: "Tips", date: "12 Okt 2023", img: "/images/rafting_action_one_1780579284140.png" },
    { title: "Mengenal Grade Sungai dalam Rafting", category: "Edukasi", date: "05 Nov 2023", img: "/images/rafting_action_three_1780579313910.png" },
    { title: "Pentingnya Team Building Bagi Perusahaan", category: "Corporate", date: "20 Des 2023", img: "/images/rafting_action_two_1780579299448.png" },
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
            Blog & Artikel
          </motion.h1>
          <p className="text-white/80 max-w-2xl mx-auto text-lg">Tips, trik, dan berita terbaru seputar dunia arung jeram dan wisata alam.</p>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {blogs.map((blog, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow border border-neutral-100 group cursor-pointer"
              >
                <div className="h-48 overflow-hidden relative">
                  <img src={blog.img} alt={blog.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute top-4 left-4 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full">
                    {blog.category}
                  </div>
                </div>
                <div className="p-6">
                  <span className="text-xs text-text-body/50 mb-2 block">{blog.date}</span>
                  <h3 className="font-heading font-bold text-xl mb-3 group-hover:text-primary transition-colors">{blog.title}</h3>
                  <p className="text-text-body/70 text-sm">Baca selengkapnya untuk mengetahui lebih detail mengenai topik ini...</p>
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
