"use client";
import React from "react";
import Link from "next/link";
import { galleryItems } from "@/lib/data";
import ImagePlaceholder from "@/components/ImagePlaceholder";
import AnimatedSection from "@/components/AnimatedSection";
import { motion } from "framer-motion";

export default function Gallery() {
  const heights = ["h-[420px]", "h-[280px]", "h-[360px]"];

  return (
    <div className="bg-background-deep pt-16">
      {/* 1. Page Hero */}
      <section className="section-padding container-custom text-center">
        <AnimatedSection>
          <p className="font-mono text-xs tracking-[0.3em] uppercase text-[#D4A853] mb-6">
            // the space
          </p>
          <h1 className="font-display font-light text-6xl md:text-8xl text-[#F5F0E8] mb-6">
            The Space
          </h1>
          <p className="font-body text-[#9C9489] max-w-xl mx-auto text-lg">
            47 plants. One wood-fire oven. Endless warm light.
          </p>
        </AnimatedSection>
      </section>

      {/* 2. Masonry-Style Gallery Grid */}
      <section className="pb-20 container-custom">
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {galleryItems.map((item, i) => (
            <AnimatedSection
              key={item.label}
              delay={i * 0.08}
              className="break-inside-avoid"
            >
              <div className="relative group overflow-hidden rounded-2xl cursor-pointer">
                <ImagePlaceholder
                  height={heights[i % 3]}
                  variant={item.variant as any}
                  className="transition-transform duration-700 group-hover:scale-110"
                />
                <motion.div
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  className="absolute inset-0 bg-black/60 flex items-center justify-center p-6 text-center transition-all duration-500"
                >
                  <span className="font-display text-2xl text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    {item.label}
                  </span>
                </motion.div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* 3. Video Reel Placeholder */}
      <section className="section-padding bg-[#1A1714]">
        <div className="container-custom">
          <AnimatedSection className="text-center mb-12">
            <h2 className="font-display text-4xl md:text-5xl mb-4 text-[#F5F0E8]">Watch Our Story</h2>
          </AnimatedSection>

          <AnimatedSection direction="up" className="relative max-w-5xl mx-auto h-[300px] md:h-[500px] rounded-2xl overflow-hidden border border-[#2E2A25] bg-[#0E0C0A] group cursor-pointer">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-20 h-20 rounded-full border border-[#D4A853] flex items-center justify-center bg-[#D4A853]/10 group-hover:bg-[#D4A853] transition-all duration-500">
                <span className="text-[#D4A853] group-hover:text-[#0E0C0A] text-2xl ml-1">▶</span>
              </div>
            </div>
            {/* TODO: Replace with real Vimeo/YouTube embed when client provides video */}
          </AnimatedSection>
        </div>
      </section>

      {/* 4. Gallery CTA */}
      <section className="section-padding container-custom text-center">
        <AnimatedSection>
          <h2 className="font-display text-4xl md:text-5xl mb-8 text-[#F5F0E8]">Come see it in person.</h2>
          <Link href="/reservations" className="btn-primary">
            Reserve a Table
          </Link>
        </AnimatedSection>
      </section>
    </div>
  );
}
