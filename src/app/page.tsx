"use client";
import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { HiChevronDown } from "react-icons/hi";
import { FaHeart } from "react-icons/fa";
import {
  restaurant,
  marqueItems,
  testimonials,
  stats
} from "@/lib/data";
import ImagePlaceholder from "@/components/ImagePlaceholder";
import MarqueeTicker from "@/components/MarqueeTicker";
import AnimatedSection from "@/components/AnimatedSection";

export default function Home() {
  const signatureDishes = [
    { name: "Ember Espresso", price: "₹180", desc: "Double shot over a brown sugar syrup base. Smoky, sweet, unapologetic." },
    { name: "Wood-Fired Shakshuka", price: "₹380", desc: "Eggs poached in a smoked tomato and harissa sauce. Served with sourdough." },
    { name: "Charred Lamb Chops", price: "₹890", desc: "Four French-trimmed chops, chimichurri, ember-roasted garlic mash." },
    { name: "Ember Chocolate Fondant", price: "₹320", desc: "Warm dark chocolate core, gold-dusted, served with vanilla bean ice cream." }
  ];

  return (
    <div className="bg-background-deep overflow-hidden">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 z-0">
          <ImagePlaceholder variant="C" opacity-40 className="opacity-40" />
        </div>

        {/* Content */}
        <div className="relative z-10 container-custom text-center">
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="font-mono text-xs tracking-[0.3em] uppercase text-[#D4A853] mb-6"
          >
            {restaurant.name} · Bhubaneswar
          </motion.p>

          <h1 className="font-display font-light text-7xl md:text-[9vw] leading-[0.95] text-[#F5F0E8] flex flex-col items-center">
            <motion.span
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
            >
              Where Fire
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.55 }}
              className="italic text-[#D4A853]"
            >
              Meets Foliage
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.7 }}
            className="font-body text-lg text-[#9C9489] max-w-md mx-auto mt-8 px-4"
          >
            {restaurant.subTagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.9 }}
            className="mt-12 flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Link href="/reservations" className="btn-primary w-full sm:w-auto">
              Reserve a Table
            </Link>
            <Link href="/menu" className="btn-ghost w-full sm:w-auto">
              Explore Menu
            </Link>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-[#D4A853] text-2xl"
        >
          <HiChevronDown />
        </motion.div>
      </section>

      {/* 2. MARQUEE TICKER */}
      <MarqueeTicker items={marqueItems} speed={40} className="bg-[#1A1714]" />

      {/* 3. SIGNATURE DISHES SECTION */}
      <section className="section-padding container-custom">
        <AnimatedSection>
          <h2 className="font-display text-5xl md:text-6xl mb-16 text-center md:text-left">
            The Dishes People <br className="hidden md:block" /> Come Back For
          </h2>
        </AnimatedSection>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left: Featured Image */}
          <AnimatedSection direction="left" className="relative group overflow-hidden rounded-2xl">
            <ImagePlaceholder height="h-[400px] md:h-[500px]" variant="A" className="transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-8">
              <span className="font-mono text-xs text-[#D4A853] uppercase tracking-widest mb-2">Signature Dish</span>
              <h3 className="font-display text-3xl text-[#F5F0E8]">Wood-Fired Masterpieces</h3>
            </div>
          </AnimatedSection>

          {/* Right: List of Dishes */}
          <div className="flex flex-col">
            {signatureDishes.map((dish, i) => (
              <AnimatedSection
                key={dish.name}
                direction="right"
                delay={i * 0.1}
                className={`py-8 ${i !== 0 ? "border-t border-[#2E2A25]" : "pt-0"}`}
              >
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-display text-2xl text-[#F5F0E8]">{dish.name}</h4>
                  <span className="font-mono text-[#D4A853]">{dish.price}</span>
                </div>
                <p className="font-body text-[#9C9489] text-sm md:text-base">{dish.desc}</p>
              </AnimatedSection>
            ))}

            <div className="mt-12 text-right">
              <Link href="/menu" className="text-[#D4A853] font-body flex items-center gap-2 justify-end group">
                See Full Menu <span className="transition-transform group-hover:translate-x-1">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. MARQUEE TICKER (second one) */}
      <MarqueeTicker items={marqueItems} speed={55} className="bg-[#1A1714]" />

      {/* 5. ABOUT TEASER */}
      <section className="bg-[#1A1714] overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="relative h-[400px] lg:h-[600px]">
            <ImagePlaceholder variant="B" height="h-full" />
          </div>
          <div className="section-padding px-8 md:px-16 lg:px-20 flex flex-col justify-center">
            <AnimatedSection>
              <span className="font-mono text-sm text-[#4A6741] uppercase tracking-widest mb-4 block">// our story</span>
              <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-light mb-8 leading-tight">
                Born from a love of <br /> fire and living things
              </h2>
              <p className="font-body text-[#9C9489] leading-relaxed mb-10 max-w-lg">
                Ember & Bloom opened in 2021 in Jaydev Vihar with a wood-fire oven, a coffee roaster, and a wall of plants. Three years later, it&apos;s become one of Bhubaneswar&apos;s most talked-about dining spaces. The menu changes with the season. The fire never goes out.
              </p>
              <Link href="/about" className="text-[#D4A853] font-body flex items-center gap-2 group w-fit">
                Read Our Story <span className="transition-transform group-hover:translate-x-1">→</span>
              </Link>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* 6. STATS ROW */}
      <section className="bg-[#D4A853]/5 py-16 border-y border-[#2E2A25]">
        <div className="container-custom grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <AnimatedSection key={stat.label} delay={i * 0.15} className="text-center">
              <span className="block font-display text-5xl md:text-6xl text-[#D4A853] mb-2">{stat.value}</span>
              <span className="block font-body text-xs text-[#9C9489] uppercase tracking-widest">{stat.label}</span>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* 7. TESTIMONIALS PREVIEW */}
      <section className="section-padding container-custom">
        <AnimatedSection className="text-center mb-16">
          <h2 className="font-display text-5xl md:text-6xl">What People Are Saying</h2>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.slice(0, 3).map((testimonial, i) => (
            <AnimatedSection key={testimonial.name} delay={i * 0.1} className="card-base p-8">
              <div className="flex text-[#D4A853] gap-1 mb-6">
                {[...Array(5)].map((_, i) => <span key={i}>★</span>)}
              </div>
              <p className="font-display italic text-xl text-[#F5F0E8] mb-8 leading-relaxed">
                &ldquo;{testimonial.text}&rdquo;
              </p>
              <div>
                <p className="font-body text-[#F5F0E8] font-medium">{testimonial.name}</p>
                <p className="font-body text-[#9C9489] text-xs uppercase tracking-widest mt-1">{testimonial.role}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link href="/testimonials" className="text-[#D4A853] font-body flex items-center gap-2 justify-center group">
            Read All Reviews <span className="transition-transform group-hover:translate-x-1">→</span>
          </Link>
        </div>
      </section>

      {/* 8. INSTAGRAM EMBED TEASER */}
      <section className="section-padding bg-[#1A1714]/50">
        <div className="container-custom">
          <AnimatedSection className="text-center mb-12">
            <h2 className="font-display text-5xl md:text-6xl mb-4">Follow the Story</h2>
            <p className="font-body text-[#9C9489]">@emberandbloom on Instagram</p>
          </AnimatedSection>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {[
              { variant: "A" as const },
              { variant: "B" as const },
              { variant: "C" as const },
              { variant: "D" as const }
            ].map((item, i) => (
              <AnimatedSection key={i} delay={i * 0.1} className="aspect-square rounded-xl overflow-hidden relative group">
                <ImagePlaceholder variant={item.variant} height="h-full" />
                <motion.div
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  className="absolute inset-0 bg-black/40 flex items-center justify-center text-white"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    whileHover={{ scale: 1.2 }}
                  >
                    <FaHeart className="text-3xl" />
                  </motion.div>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>

          {/* Hidden Real Embed for future activation */}
          <div className="hidden">
            <blockquote
              className="instagram-media"
              data-instgrm-permalink="https://www.instagram.com/p/placeholder/"
              data-instgrm-version="14"
              style={{ display: 'none' }}
            />
            <script async src="//www.instagram.com/embed.js" />
            {/* TODO: Replace gradient placeholders with real Instagram embed when client provides account access */}
          </div>
        </div>
      </section>

      {/* 9. RESERVATION CTA BANNER */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#1C1508] to-[#0E2010] z-0" />
        <div className="container-custom relative z-10 text-center">
          <AnimatedSection>
            <h2 className="font-display text-5xl md:text-7xl font-light text-white mb-6">Ready to Dine?</h2>
            <p className="font-body text-[#F5F0E8]/80 text-lg mb-12 max-w-xl mx-auto">
              Book your table online or reach us on WhatsApp.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href="/reservations" className="btn-primary w-full sm:w-auto">
                Make a Reservation
              </Link>
              <Link
                href={`https://wa.me/${restaurant.whatsapp}`}
                className="btn-ghost !text-white !border-white/30 hover:!bg-white/10 w-full sm:w-auto"
              >
                WhatsApp Us
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
