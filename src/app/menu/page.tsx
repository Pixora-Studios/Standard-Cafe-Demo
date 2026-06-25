"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { menuCategories, restaurant } from "@/lib/data";
import ImagePlaceholder from "@/components/ImagePlaceholder";
import AnimatedSection from "@/components/AnimatedSection";
import { FaWhatsapp } from "react-icons/fa";

export default function Menu() {
  const [activeTab, setActiveTab] = useState(menuCategories[0].id);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 120; // Navbar + Tab bar height
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const sections = menuCategories.map(cat => document.getElementById(cat.id));
      const scrollPosition = window.scrollY + 150;

      sections.forEach(section => {
        if (section) {
          const { top, bottom } = section.getBoundingClientRect();
          const absoluteTop = top + window.scrollY;
          const absoluteBottom = bottom + window.scrollY;

          if (scrollPosition >= absoluteTop && scrollPosition < absoluteBottom) {
            setActiveTab(section.id);
          }
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="bg-background-deep pt-16">
      {/* 1. Page Hero */}
      <section className="section-padding container-custom text-center pb-12">
        <AnimatedSection>
          <p className="font-mono text-xs tracking-[0.3em] uppercase text-[#D4A853] mb-6">
            // what we serve
          </p>
          <h1 className="font-display font-light text-6xl md:text-8xl text-[#F5F0E8] mb-6">
            The Menu
          </h1>
          <p className="font-body text-[#9C9489] max-w-xl mx-auto text-lg">
            Made from scratch. Fired with care. Changed with the season.
          </p>
        </AnimatedSection>
      </section>

      {/* 2. Category Tab Navigation */}
      <div className="sticky top-16 z-40 bg-[#0E0C0A]/90 backdrop-blur-md border-b border-[#2E2A25]">
        <div className="container-custom">
          <div className="flex overflow-x-auto no-scrollbar py-4 gap-8 md:gap-12 justify-center">
            {menuCategories.map((category) => (
              <button
                key={category.id}
                onClick={() => {
                  setActiveTab(category.id);
                  scrollToSection(category.id);
                }}
                className={`whitespace-nowrap font-body text-sm tracking-widest uppercase transition-all relative pb-2 ${
                  activeTab === category.id ? "text-[#D4A853]" : "text-[#9C9489] hover:text-[#F5F0E8]"
                }`}
              >
                {category.label}
                {activeTab === category.id && (
                  <div className="absolute bottom-0 left-0 w-full h-[1px] bg-[#D4A853]" />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 3. Menu Sections */}
      <div className="container-custom py-20">
        {menuCategories.map((category) => (
          <section key={category.id} id={category.id} className="mb-32 last:mb-0">
            <AnimatedSection>
              <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
                <div>
                  <span className="font-mono text-xs text-[#D4A853] uppercase tracking-[0.2em] mb-2 block">
                    {category.tag}
                  </span>
                  <h2 className="font-display text-4xl md:text-5xl text-[#F5F0E8]">
                    {category.label}
                  </h2>
                </div>
              </div>
            </AnimatedSection>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-16 gap-y-12">
              {category.items.map((item, i) => (
                <AnimatedSection key={item.name} delay={i * 0.05} direction="up" className="group">
                  <div className="flex justify-between items-start gap-6 pb-6 border-b border-[#2E2A25]">
                    <div className="flex-grow">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-body font-medium text-[#F5F0E8] text-lg">{item.name}</h3>
                        {item.tag && (
                          <span className="bg-[#D4A853]/10 text-[#D4A853] text-[10px] px-2 py-0.5 rounded-full font-mono uppercase tracking-wider">
                            {item.tag}
                          </span>
                        )}
                      </div>
                      <p className="font-body text-[#9C9489] text-sm leading-relaxed max-w-sm">
                        {item.desc}
                      </p>
                    </div>
                    <div className="flex flex-col items-end gap-3 shrink-0">
                      <ImagePlaceholder
                        height="h-20"
                        variant={i % 2 === 0 ? "A" : "B"}
                        className="w-20 rounded-xl overflow-hidden grayscale hover:grayscale-0 transition-all duration-500"
                      />
                      <span className="font-mono text-[#D4A853] font-bold">{item.price}</span>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </section>
        ))}
      </div>

      {/* 4. Menu Footer CTA */}
      <section className="bg-[#1A1714] section-padding">
        <div className="container-custom text-center">
          <AnimatedSection>
            <h2 className="font-display text-4xl md:text-5xl mb-8">Craving something? <br className="md:hidden" /> Reserve your table now.</h2>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href="/reservations" className="btn-primary w-full sm:w-auto">
                Book a Table
              </Link>
              <Link
                href={`https://wa.me/${restaurant.whatsapp}?text=Hi! I would like to order from your menu.`}
                className="flex items-center gap-2 bg-[#25D366]/10 text-[#25D366] border border-[#25D366]/20 py-3.5 px-8 rounded-full text-sm font-medium w-full sm:w-auto justify-center hover:bg-[#25D366] hover:text-white transition-all duration-300"
              >
                <FaWhatsapp /> WhatsApp Order
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
