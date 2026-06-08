"use client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { ShieldCheck, Award, Users } from "lucide-react";

export default function TentangKami() {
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
            Tentang Kami
          </motion.h1>
          <p className="text-white/80 max-w-2xl mx-auto text-lg">Mengenal lebih dekat ArusLiar, penyedia petualangan arung jeram terbaik di Indonesia.</p>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
          {/* Company Story */}
          <section className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <h2 className="font-heading text-3xl font-bold mb-6 text-primary">Sejarah, Visi, dan Misi</h2>
              <p className="text-text-body/70 mb-4 leading-relaxed">
                Didirikan pada tahun 2010, ArusLiar lahir dari semangat sekelompok pecinta alam yang ingin berbagi keindahan sungai nusantara dengan aman dan profesional.
              </p>
              <p className="text-text-body/70 mb-4 leading-relaxed">
                <strong>Visi:</strong> Menjadi penyedia layanan wisata petualangan arung jeram bertaraf internasional yang mengedepankan keamanan dan kelestarian alam.
              </p>
              <p className="text-text-body/70 leading-relaxed">
                <strong>Misi:</strong> Memberikan pengalaman tak terlupakan melalui pelayanan prima, fasilitas berkualitas, dan instruktur yang tersertifikasi.
              </p>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <img src="/images/rafting_action_two_1780579299448.png" alt="Sejarah Kami" className="w-full h-80 object-cover rounded-3xl shadow-xl" />
            </motion.div>
          </section>

          {/* Tim Profesional */}
          <section>
            <div className="text-center mb-12">
              <h2 className="font-heading text-3xl font-bold mb-4">Tim Profesional Kami</h2>
              <p className="text-text-body/70">Instruktur dan pemandu yang siap menjaga keselamatan Anda.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
              {[
                { name: "Budi Setiawan", role: "Head River Guide", icon: Users },
                { name: "Andi Pratama", role: "Safety Officer", icon: ShieldCheck },
                { name: "Siti Rahma", role: "Customer Relations", icon: Users },
              ].map((member, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-white p-8 rounded-3xl shadow-sm border border-neutral-100 text-center"
                >
                  <div className="w-24 h-24 bg-primary/10 rounded-full mx-auto flex items-center justify-center mb-4 text-primary">
                    <member.icon className="w-10 h-10" />
                  </div>
                  <h3 className="font-heading font-bold text-xl">{member.name}</h3>
                  <p className="text-primary font-medium">{member.role}</p>
                </motion.div>
              ))}
            </div>
          </section>

          {/* Sertifikasi */}
          <section className="bg-primary/5 rounded-3xl p-12 text-center border border-primary/10">
            <Award className="w-16 h-16 text-accent mx-auto mb-6" />
            <h2 className="font-heading text-3xl font-bold mb-6">Sertifikasi & Penghargaan</h2>
            <p className="text-text-body/70 max-w-2xl mx-auto mb-8">
              Kami telah memenuhi standar keselamatan nasional dan internasional untuk aktivitas luar ruangan ekstrem.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <span className="bg-white px-6 py-3 rounded-full shadow-sm font-medium border border-neutral-200">ISO 9001:2015</span>
              <span className="bg-white px-6 py-3 rounded-full shadow-sm font-medium border border-neutral-200">World Rafting Federation Member</span>
              <span className="bg-white px-6 py-3 rounded-full shadow-sm font-medium border border-neutral-200">CHSE Certified</span>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
