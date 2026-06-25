import React from "react";
import Link from "next/link";
import { restaurant, marqueItems } from "@/lib/data";
import MarqueeTicker from "./MarqueeTicker";
import { FaWhatsapp, FaInstagram } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#0A0806] text-[#9C9489]">
      <MarqueeTicker items={marqueItems} speed={60} />

      <div className="container-custom pt-20 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Col 1: Logo & Tagline */}
          <div className="flex flex-col gap-6">
            <Link href="/" className="flex items-center gap-2 group w-fit">
              <span className="text-[#D4A853] text-xl">✦</span>
              <span className="font-display text-2xl font-light text-[#F5F0E8] tracking-tight">
                Ember & Bloom
              </span>
            </Link>
            <p className="font-body text-sm leading-relaxed max-w-xs">
              {restaurant.subTagline}
            </p>
            <p className="text-xs uppercase tracking-widest mt-4">
              © 2024 Ember & Bloom. All rights reserved.
            </p>
          </div>

          {/* Col 2: Navigation */}
          <div>
            <h4 className="text-[#F5F0E8] font-display text-xl mb-6">Explore</h4>
            <ul className="flex flex-col gap-4 text-sm font-body">
              <li><Link href="/" className="hover:text-[#D4A853] transition-colors">Home</Link></li>
              <li><Link href="/about" className="hover:text-[#D4A853] transition-colors">About</Link></li>
              <li><Link href="/menu" className="hover:text-[#D4A853] transition-colors">Menu</Link></li>
              <li><Link href="/gallery" className="hover:text-[#D4A853] transition-colors">Gallery</Link></li>
              <li><Link href="/testimonials" className="hover:text-[#D4A853] transition-colors">Testimonials</Link></li>
              <li><Link href="/reservations" className="hover:text-[#D4A853] transition-colors">Reservations</Link></li>
              <li><Link href="/contact" className="hover:text-[#D4A853] transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Col 3: Visit Us */}
          <div>
            <h4 className="text-[#F5F0E8] font-display text-xl mb-6">Visit Us</h4>
            <p className="text-sm font-body leading-relaxed mb-6">
              {restaurant.address}
            </p>
            <div className="flex flex-col gap-2 text-sm font-body italic">
              <p>{restaurant.hours.weekday}</p>
              <p>{restaurant.hours.weekend}</p>
              <p className="text-accent-green">{restaurant.hours.closed}</p>
            </div>
          </div>

          {/* Col 4: Contact & Social */}
          <div>
            <h4 className="text-[#F5F0E8] font-display text-xl mb-6">Connect</h4>
            <div className="flex flex-col gap-4 text-sm font-body mb-8">
              <p>P: {restaurant.phone}</p>
              <p>E: {restaurant.email}</p>
              <p>I: {restaurant.instagram}</p>
            </div>
            <Link
              href={`https://wa.me/${restaurant.whatsapp}`}
              className="flex items-center gap-2 bg-[#25D366]/10 text-[#25D366] border border-[#25D366]/20 py-2 px-4 rounded-full text-sm font-medium w-fit hover:bg-[#25D366] hover:text-white transition-all duration-300"
            >
              <FaWhatsapp /> WhatsApp Us
            </Link>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-20 pt-8 border-t border-[#2E2A25] flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] uppercase tracking-[0.2em]">
          <p>Handcrafted with care in Bhubaneswar</p>
          <p>
            Website by <a href="https://pixorastudios.com" target="_blank" rel="noopener noreferrer" className="text-[#D4A853] hover:text-[#E8C87A] transition-colors">Pixora Studios</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
