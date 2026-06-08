"use client";
import { ShieldCheck, MapPin, Award } from "lucide-react";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="tentang-kami" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* Soft decorative background shape */}
            <div className="absolute -inset-4 bg-primary/10 rounded-[3rem] transform -rotate-3 z-0"></div>
            
            <img 
              src="/images/rafting_action_two_1780579299448.png" 
              alt="Tentang Arus Liar" 
              className="relative z-10 rounded-3xl shadow-2xl object-cover h-[550px] w-full"
            />
            
            {/* Floating badge */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-xl z-20 hidden sm:flex items-center gap-4"
            >
              <div className="bg-accent/20 p-3 rounded-full">
                <Award className="w-8 h-8 text-secondary" />
              </div>
              <div>
                <p className="text-3xl font-heading font-black text-text-body leading-none">15+</p>
                <p className="text-sm font-medium text-text-body/70 mt-1">Tahun Pengalaman</p>
              </div>
            </motion.div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-primary font-bold tracking-wider uppercase text-sm mb-3 block">Company Story</span>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-text-body mb-6 leading-tight">
              Menyatu Dengan Alam, Melawan Arus.
            </h2>
            <p className="text-text-body/70 mb-6 text-lg leading-relaxed">
              Berdiri sejak lebih dari 15 tahun lalu, <strong>ArusLiar</strong> telah menjadi destinasi utama bagi para pencinta alam dan pemacu adrenalin. Kami menawarkan pengalaman arung jeram yang murni dan menantang di sungai dengan panorama terbaik.
            </p>
            <p className="text-text-body/70 mb-8 text-lg leading-relaxed">
              Bagi kami, alam bukan sekadar tempat bermain, melainkan ruang untuk menemukan keberanian dan kebersamaan. Bersama tim ahli kami, petualangan Anda akan selalu aman.
            </p>
            <ul className="space-y-4">
              {[
                { icon: ShieldCheck, text: "Sertifikasi Keselamatan Internasional" },
                { icon: MapPin, text: "Lokasi Strategis & Basecamp Nyaman" },
              ].map((item, idx) => (
                <li key={idx} className="flex items-center gap-4 bg-background p-4 rounded-2xl">
                  <div className="bg-primary/10 p-2 rounded-xl">
                    <item.icon className="w-6 h-6 text-primary" />
                  </div>
                  <span className="text-text-body font-medium">{item.text}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
