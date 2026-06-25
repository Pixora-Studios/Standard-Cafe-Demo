"use client";
import React from "react";
import Link from "next/link";
import { testimonials, restaurant } from "@/lib/data";
import AnimatedSection from "@/components/AnimatedSection";
import { motion, Variants } from "framer-motion";
import { FaGoogle, FaWhatsapp } from "react-icons/fa";

export default function Testimonials() {
  const featured = testimonials[0];
  const others = testimonials.slice(1);

  const starVariants: Variants = {
    hidden: { opacity: 0, scale: 0 },
    visible: (i: number) => ({
      opacity: 1,
      scale: 1,
      transition: {
        delay: 0.5 + i * 0.1,
        type: "spring",
        stiffness: 200,
      } as any
    })
  };

  return (
    <div className="bg-background-deep pt-16">
      {/* 1. Page Hero */}
      <section className="section-padding container-custom text-center">
        <AnimatedSection>
          <p className="font-mono text-xs tracking-[0.3em] uppercase text-[#D4A853] mb-6">
            // guest reviews
          </p>
          <h1 className="font-display font-light text-6xl md:text-8xl text-[#F5F0E8] mb-8">
            What Our Guests Say
          </h1>
          <p className="font-body text-[#9C9489] max-w-xl mx-auto text-lg mb-10">
            We let the reviews do the talking.
          </p>

          <div className="flex justify-center gap-2 text-[#D4A853] text-2xl md:text-3xl">
            {[...Array(5)].map((_, i) => (
              <motion.span
                key={i}
                custom={i}
                initial="hidden"
                animate="visible"
                variants={starVariants}
              >
                ★
              </motion.span>
            ))}
          </div>
        </AnimatedSection>
      </section>

      {/* 2. Featured Testimonial */}
      <section className="section-padding bg-[#1A1714]/30 border-y border-[#2E2A25]">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-5xl mx-auto"
          >
            <span className="text-6xl text-[#D4A853]/20 font-display block mb-4">&ldquo;</span>
            <blockquote className="font-display italic text-3xl md:text-5xl lg:text-6xl text-[#F5F0E8] leading-tight mb-12">
              {featured.text}
            </blockquote>
            <div className="flex flex-col items-center">
              <span className="w-12 h-[1px] bg-[#D4A853] mb-6"></span>
              <p className="font-mono text-sm uppercase tracking-widest text-[#D4A853]">
                {featured.name}
              </p>
              <p className="font-body text-xs text-[#9C9489] mt-2">
                {featured.role}
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. Testimonials Grid */}
      <section className="section-padding container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {others.map((testimonial, i) => (
            <AnimatedSection key={testimonial.name} delay={i * 0.1} className="card-base p-8 flex flex-col">
              <div className="flex text-[#D4A853] gap-1 mb-6 text-sm">
                {[...Array(5)].map((_, i) => <span key={i}>★</span>)}
              </div>
              <p className="font-display italic text-xl text-[#F5F0E8] mb-8 leading-relaxed flex-grow">
                &ldquo;{testimonial.text}&rdquo;
              </p>
              <div>
                <p className="font-body text-[#F5F0E8] font-medium">{testimonial.name}</p>
                <p className="font-body text-[#9C9489] text-xs uppercase tracking-widest mt-1">{testimonial.role}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* 4. "Leave a Review" CTA */}
      <section className="section-padding bg-[#1A1714] border-t border-[#2E2A25]">
        <div className="container-custom text-center">
          <AnimatedSection>
            <h2 className="font-display text-4xl md:text-5xl mb-4 text-[#F5F0E8]">Had a great experience?</h2>
            <p className="font-body text-[#9C9489] mb-12">We&apos;d love to hear from you.</p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost flex items-center gap-3 w-full sm:w-auto justify-center"
              >
                <FaGoogle className="text-lg" /> Write a Review on Google
              </a>
              <Link
                href={`https://wa.me/${restaurant.whatsapp}`}
                className="flex items-center gap-3 text-[#25D366] font-body hover:underline w-full sm:w-auto justify-center"
              >
                <FaWhatsapp className="text-xl" /> Send us a Message
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
