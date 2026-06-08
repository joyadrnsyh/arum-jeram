"use client";
import { Waves, MapPin, Phone, Mail, Globe, MessageCircle } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-neutral-100 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 border-b border-neutral-100 pb-16 mb-8">

          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <div className="bg-primary p-2 rounded-xl">
                <Waves className="h-6 w-6 text-white" />
              </div>
              <span className="font-heading font-bold text-2xl tracking-tight text-text-body">Arus<span className="text-primary">Liar</span></span>
            </Link>
            <p className="text-text-body/70 font-medium leading-relaxed max-w-sm mb-8">
              Platform reservasi arung jeram terbaik. Nikmati pengalaman petualangan yang mendebarkan, aman, dan tak terlupakan di alam bebas.
            </p>
            <div className="flex gap-4">
              <a href="#" className="bg-background p-3 rounded-full hover:bg-primary hover:text-white text-text-body/70 transition-colors"><Globe className="w-5 h-5" /></a>
              <a href="#" className="bg-background p-3 rounded-full hover:bg-primary hover:text-white text-text-body/70 transition-colors"><Mail className="w-5 h-5" /></a>
              <a href="#" className="bg-background p-3 rounded-full hover:bg-primary hover:text-white text-text-body/70 transition-colors"><MessageCircle className="w-5 h-5" /></a>
            </div>
          </div>

          <div>
            <h4 className="font-heading text-text-body font-bold text-lg mb-6">Navigasi</h4>
            <ul className="space-y-4">
              <li><Link href="/tentang-kami" className="text-text-body/70 hover:text-primary font-medium transition-colors">Tentang Kami</Link></li>
              <li><Link href="/paket" className="text-text-body/70 hover:text-primary font-medium transition-colors">Paket Arung Jeram</Link></li>
              <li><Link href="/galeri" className="text-text-body/70 hover:text-primary font-medium transition-colors">Galeri</Link></li>
              <li><Link href="/faq" className="text-text-body/70 hover:text-primary font-medium transition-colors">FAQ</Link></li>
              <li><Link href="/blog" className="text-text-body/70 hover:text-primary font-medium transition-colors">Blog</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-text-body font-bold text-lg mb-6">Kontak</h4>
            <ul className="space-y-4 text-text-body/70 font-medium">
              <li className="flex gap-3 items-start">
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span>Jl. Raya Alam Asri No. 123, Kabupaten Hijau, Jawa Barat, Indonesia</span>
              </li>
              <li className="flex gap-3 items-center">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <span>+62 812 3456 7890</span>
              </li>
              <li className="flex gap-3 items-center">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <span>info@arusliar.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-text-body/50 font-medium text-sm">
          <span>&copy; {new Date().getFullYear()} ArusLiar. Hak Cipta Dilindungi.</span>
          <div className="flex gap-6">
            <a href="#" className="hover:text-primary transition-colors">Syarat & Ketentuan</a>
            <a href="#" className="hover:text-primary transition-colors">Kebijakan Privasi</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
