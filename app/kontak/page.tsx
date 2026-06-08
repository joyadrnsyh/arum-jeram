"use client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function Kontak() {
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
            Hubungi Kami
          </motion.h1>
          <p className="text-white/80 max-w-2xl mx-auto text-lg">Punya pertanyaan atau ingin merencanakan acara custom? Tim kami siap membantu.</p>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            
            {/* Contact Info */}
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <h2 className="font-heading text-3xl font-bold mb-8">Informasi Kontak</h2>
              <ul className="space-y-6 mb-12">
                <li className="flex gap-4 items-start">
                  <div className="bg-primary/10 p-3 rounded-full text-primary"><MapPin className="w-6 h-6" /></div>
                  <div>
                    <h4 className="font-bold">Alamat Basecamp</h4>
                    <p className="text-text-body/70">Jl. Raya Alam Asri No. 123, Kabupaten Hijau, Jawa Barat, Indonesia</p>
                  </div>
                </li>
                <li className="flex gap-4 items-start">
                  <div className="bg-primary/10 p-3 rounded-full text-primary"><Phone className="w-6 h-6" /></div>
                  <div>
                    <h4 className="font-bold">Nomor WhatsApp</h4>
                    <p className="text-text-body/70">+62 812 3456 7890</p>
                  </div>
                </li>
                <li className="flex gap-4 items-start">
                  <div className="bg-primary/10 p-3 rounded-full text-primary"><Mail className="w-6 h-6" /></div>
                  <div>
                    <h4 className="font-bold">Email</h4>
                    <p className="text-text-body/70">info@arusliar.com</p>
                  </div>
                </li>
                <li className="flex gap-4 items-start">
                  <div className="bg-primary/10 p-3 rounded-full text-primary"><Clock className="w-6 h-6" /></div>
                  <div>
                    <h4 className="font-bold">Jam Operasional</h4>
                    <p className="text-text-body/70">Setiap Hari: 07.00 - 17.00 WIB</p>
                  </div>
                </li>
              </ul>
            </motion.div>

            {/* Contact Form */}
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <div className="bg-white p-8 rounded-3xl shadow-xl border border-neutral-100">
                <h3 className="font-heading text-2xl font-bold mb-6">Kirim Pesan</h3>
                <form className="space-y-6">
                  <div>
                    <label className="block text-sm font-bold mb-2">Nama Lengkap</label>
                    <input type="text" className="w-full border border-neutral-200 rounded-xl px-4 py-3 bg-background focus:outline-none focus:border-primary transition-colors" placeholder="Masukkan nama Anda" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold mb-2">Email</label>
                    <input type="email" className="w-full border border-neutral-200 rounded-xl px-4 py-3 bg-background focus:outline-none focus:border-primary transition-colors" placeholder="alamat@email.com" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold mb-2">Pesan Anda</label>
                    <textarea rows={4} className="w-full border border-neutral-200 rounded-xl px-4 py-3 bg-background focus:outline-none focus:border-primary transition-colors" placeholder="Ketik pesan Anda di sini..."></textarea>
                  </div>
                  <button type="button" className="w-full bg-primary hover:bg-primary-hover text-white font-bold py-4 rounded-xl transition-colors shadow-lg shadow-primary/30">
                    Kirim Pesan
                  </button>
                </form>
              </div>
            </motion.div>
            
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
