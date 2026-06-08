"use client";
import { Waves } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? "bg-white/90 backdrop-blur-md shadow-sm py-4" : "bg-white/90 backdrop-blur-md text-blue-500 py-6"}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="bg-primary p-2 rounded-xl group-hover:bg-secondary transition-colors">
              <Waves className="h-6 w-6 text-white" strokeWidth={2} />
            </div>
            <span className="font-heading font-bold text-2xl tracking-tight text-text-body">Natu<span className="text-primary">Wahana</span></span>
          </Link>
          <div className="hidden md:flex space-x-8 items-center">
            <Link href="/tentang-kami" className="text-text-body/70 hover:text-primary transition-colors font-medium">Tentang Kami</Link>
            <Link href="/paket" className="text-text-body/70 hover:text-primary transition-colors font-medium">Paket</Link>
            <Link href="/galeri" className="text-text-body/70 hover:text-primary transition-colors font-medium">Galeri</Link>
            <Link href="/blog" className="text-text-body/70 hover:text-primary transition-colors font-medium">Blog</Link>
            <Link href="/reservasi" className="bg-secondary hover:bg-secondary-hover text-white px-6 py-2.5 rounded-full font-medium transition-all shadow-lg shadow-secondary/30 hover:shadow-secondary/50 transform hover:-translate-y-0.5">
              Booking Sekarang
            </Link>
          </div>
        </div>
      </div>
    </motion.nav>
  );
}
