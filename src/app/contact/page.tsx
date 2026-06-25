"use client";
import React, { useState } from "react";
import { restaurant } from "@/lib/data";
import AnimatedSection from "@/components/AnimatedSection";
import { FaWhatsapp, FaInstagram } from "react-icons/fa";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    // TODO: Connect to Pixora email service
    setSubmitted(true);
  };

  return (
    <div className="bg-background-deep pt-16">
      {/* 1. Page Hero */}
      <section className="section-padding container-custom text-center pb-12">
        <AnimatedSection>
          <p className="font-mono text-xs tracking-[0.3em] uppercase text-[#D4A853] mb-6">
            // get in touch
          </p>
          <h1 className="font-display font-light text-6xl md:text-8xl text-[#F5F0E8] mb-6">
            Let&apos;s Talk
          </h1>
          <p className="font-body text-[#9C9489] max-w-xl mx-auto text-lg">
            Questions, feedback, collaborations, press — we&apos;re reachable.
          </p>
        </AnimatedSection>
      </section>

      {/* 2. Three-Column Info Grid */}
      <section className="pb-20 container-custom">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          <AnimatedSection delay={0.1} className="card-base p-10 flex flex-col items-center text-center">
            <span className="font-mono text-[10px] text-[#D4A853] uppercase tracking-[0.2em] mb-6">Visit Us</span>
            <p className="font-body text-[#F5F0E8] mb-6 leading-relaxed">
              {restaurant.address}
            </p>
            <div className="font-body text-xs text-[#9C9489] space-y-1 italic">
              <p>{restaurant.hours.weekday}</p>
              <p>{restaurant.hours.weekend}</p>
              <p className="text-accent-green">{restaurant.hours.closed}</p>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.2} className="card-base p-10 flex flex-col items-center text-center">
            <span className="font-mono text-[10px] text-[#D4A853] uppercase tracking-[0.2em] mb-6">Reach Out</span>
            <div className="font-body text-[#F5F0E8] mb-8 space-y-2">
              <p>{restaurant.phone}</p>
              <p>{restaurant.email}</p>
            </div>
            <a
              href={`https://wa.me/${restaurant.whatsapp}`}
              className="flex items-center gap-2 bg-[#25D366] text-white py-3 px-8 rounded-full text-sm font-medium hover:bg-[#128C7E] transition-colors"
            >
              <FaWhatsapp /> WhatsApp
            </a>
          </AnimatedSection>

          <AnimatedSection delay={0.3} className="card-base p-10 flex flex-col items-center text-center">
            <span className="font-mono text-[10px] text-[#D4A853] uppercase tracking-[0.2em] mb-6">Follow Along</span>
            <p className="font-display text-2xl text-[#F5F0E8] mb-8 italic">
              {restaurant.instagram}
            </p>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-[#9C9489] hover:text-[#D4A853] transition-colors font-body text-sm"
            >
              <FaInstagram /> See our Instagram →
            </a>
          </AnimatedSection>
        </div>

        {/* 3. Contact / Enquiry Form */}
        <AnimatedSection className="card-base p-8 md:p-16 max-w-5xl mx-auto">
          {!submitted ? (
            <div className="space-y-10">
              <div className="text-center">
                <h2 className="font-display text-4xl text-[#F5F0E8] mb-4">Send us a Message</h2>
                <p className="font-body text-[#9C9489]">We usually respond within a few business hours.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="font-mono text-[10px] uppercase tracking-widest text-[#9C9489]">Your Name</label>
                  <input
                    type="text"
                    className="w-full bg-transparent border-b border-[#2E2A25] py-3 text-[#F5F0E8] focus:outline-none focus:border-[#D4A853] transition-colors font-body"
                  />
                </div>
                <div className="space-y-2">
                  <label className="font-mono text-[10px] uppercase tracking-widest text-[#9C9489]">Email Address</label>
                  <input
                    type="email"
                    className="w-full bg-transparent border-b border-[#2E2A25] py-3 text-[#F5F0E8] focus:outline-none focus:border-[#D4A853] transition-colors font-body"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="font-mono text-[10px] uppercase tracking-widest text-[#9C9489]">Phone Number</label>
                  <input
                    type="tel"
                    className="w-full bg-transparent border-b border-[#2E2A25] py-3 text-[#F5F0E8] focus:outline-none focus:border-[#D4A853] transition-colors font-body"
                  />
                </div>
                <div className="space-y-2">
                  <label className="font-mono text-[10px] uppercase tracking-widest text-[#9C9489]">Subject</label>
                  <select className="w-full bg-transparent border-b border-[#2E2A25] py-3 text-[#F5F0E8] focus:outline-none focus:border-[#D4A853] transition-colors font-body appearance-none">
                    <option className="bg-[#1A1714]">General Enquiry</option>
                    <option className="bg-[#1A1714]">Press & Media</option>
                    <option className="bg-[#1A1714]">Event Booking</option>
                    <option className="bg-[#1A1714]">Feedback</option>
                    <option className="bg-[#1A1714]">Partnership</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="font-mono text-[10px] uppercase tracking-widest text-[#9C9489]">Your Message</label>
                <textarea
                  rows={4}
                  className="w-full bg-transparent border-b border-[#2E2A25] py-3 text-[#F5F0E8] focus:outline-none focus:border-[#D4A853] transition-colors font-body resize-none"
                />
              </div>

              <button
                onClick={handleSubmit}
                className="btn-primary w-full py-4 text-lg"
              >
                Send Message
              </button>
            </div>
          ) : (
            <div className="text-center py-10 space-y-6">
              <div className="text-5xl text-[#D4A853]">✦</div>
              <h3 className="font-display text-3xl text-[#F5F0E8]">Message Received</h3>
              <p className="font-body text-[#9C9489] max-w-sm mx-auto">
                Thank you for reaching out. We&apos;ve received your message and will get back to you shortly.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="text-[#D4A853] font-body text-sm uppercase tracking-widest hover:underline"
              >
                Send another message
              </button>
            </div>
          )}
        </AnimatedSection>
      </section>

      {/* 4. Google Maps Embed */}
      <section className="container-custom pb-20">
        <AnimatedSection>
          <div className="w-full h-[400px] rounded-2xl overflow-hidden border border-[#2E2A25] grayscale">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3741.6!2d85.8245!3d20.2961!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjDCsDE3JzQ2LjAiTiA4NcKwNDknMjguMiJF!5e0!3m2!1sen!2sin!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </AnimatedSection>
      </section>
    </div>
  );
}
