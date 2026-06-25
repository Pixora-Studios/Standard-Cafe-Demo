"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { HiOutlineMenuAlt3, HiX } from "react-icons/hi";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Menu", href: "/menu" },
  { name: "Gallery", href: "/gallery" },
  { name: "Testimonials", href: "/testimonials" },
  { name: "Reservations", href: "/reservations" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on path change
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <nav
      className={`fixed top-0 left-0 w-full h-16 z-50 transition-all duration-500 flex items-center ${
        scrolled ? "bg-[#0E0C0A]/90 backdrop-blur-md border-b border-[#2E2A25]" : "bg-transparent"
      }`}
    >
      <div className="container-custom flex justify-between items-center w-full">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <span className="text-[#D4A853] text-xl transition-transform group-hover:rotate-45 duration-500">✦</span>
          <span className="font-display text-2xl font-light text-[#F5F0E8] tracking-tight">
            Ember & Bloom
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`font-body text-sm tracking-wide transition-colors relative ${
                pathname === link.href ? "text-[#D4A853]" : "text-[#9C9489] hover:text-[#F5F0E8]"
              }`}
            >
              {link.name}
              {pathname === link.href && (
                <motion.div
                  layoutId="nav-underline"
                  className="absolute -bottom-1 left-0 w-full h-[1px] bg-[#D4A853]"
                />
              )}
            </Link>
          ))}
          <Link href="/reservations" className="btn-primary py-2 px-6 text-sm ml-4">
            Reserve
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden text-[#F5F0E8] text-2xl"
          onClick={() => setIsOpen(true)}
          aria-label="Open Menu"
        >
          <HiOutlineMenuAlt3 />
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 bg-[#0E0C0A] z-[60] flex flex-col items-center justify-center"
          >
            <button
              className="absolute top-5 right-5 text-[#F5F0E8] text-3xl"
              onClick={() => setIsOpen(false)}
            >
              <HiX />
            </button>

            <div className="flex flex-col items-center gap-8">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Link
                    href={link.href}
                    className={`font-display text-4xl ${
                      pathname === link.href ? "text-[#D4A853]" : "text-[#F5F0E8]"
                    }`}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navLinks.length * 0.1 }}
                className="mt-4"
              >
                <Link href="/reservations" className="btn-primary">
                  Reserve a Table
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
