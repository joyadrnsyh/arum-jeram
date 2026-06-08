"use client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export default function Reservasi() {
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
            Reservasi Online
          </motion.h1>
          <p className="text-white/80 max-w-2xl mx-auto text-lg">Booking mudah dan cepat. Amankan jadwal petualangan Anda hari ini.</p>
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-neutral-100">
            <form className="space-y-8">
              
              {/* Data Peserta */}
              <div>
                <h3 className="font-heading text-xl font-bold mb-6 flex items-center gap-2"><CheckCircle2 className="text-secondary w-5 h-5" /> Data Peserta</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold mb-2">Nama Lengkap</label>
                    <input type="text" className="w-full border border-neutral-200 rounded-xl px-4 py-3 bg-background focus:border-primary outline-none transition-colors" placeholder="Nama sesuai KTP" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold mb-2">Nomor WhatsApp</label>
                    <input type="tel" className="w-full border border-neutral-200 rounded-xl px-4 py-3 bg-background focus:border-primary outline-none transition-colors" placeholder="081234567890" />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-bold mb-2">Email</label>
                    <input type="email" className="w-full border border-neutral-200 rounded-xl px-4 py-3 bg-background focus:border-primary outline-none transition-colors" placeholder="alamat@email.com" />
                  </div>
                </div>
              </div>

              <hr className="border-neutral-100" />

              {/* Detail Reservasi */}
              <div>
                <h3 className="font-heading text-xl font-bold mb-6 flex items-center gap-2"><CheckCircle2 className="text-secondary w-5 h-5" /> Detail Reservasi</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="md:col-span-2">
                    <label className="block text-sm font-bold mb-2">Pilih Paket</label>
                    <select className="w-full border border-neutral-200 rounded-xl px-4 py-3 bg-background focus:border-primary outline-none transition-colors appearance-none">
                      <option>Family Adventure (Rp 250.000 / org)</option>
                      <option>Adrenaline Rush (Rp 350.000 / org)</option>
                      <option>Pro Explorer (Rp 500.000 / org)</option>
                      <option>Corporate Team Building (Custom)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-bold mb-2">Tanggal Berangkat</label>
                    <input type="date" className="w-full border border-neutral-200 rounded-xl px-4 py-3 bg-background focus:border-primary outline-none transition-colors" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold mb-2">Jumlah Peserta (Min. 5)</label>
                    <input type="number" min="5" className="w-full border border-neutral-200 rounded-xl px-4 py-3 bg-background focus:border-primary outline-none transition-colors" defaultValue="5" />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-bold mb-2">Catatan Tambahan (Opsional)</label>
                    <textarea rows={3} className="w-full border border-neutral-200 rounded-xl px-4 py-3 bg-background focus:border-primary outline-none transition-colors" placeholder="Kondisi kesehatan khusus, request makan, dll..."></textarea>
                  </div>
                </div>
              </div>

              <button type="button" className="w-full bg-secondary hover:bg-secondary-hover text-white font-bold py-5 rounded-xl transition-colors shadow-lg shadow-secondary/30 text-lg">
                Booking Sekarang (via WhatsApp)
              </button>
              
            </form>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
