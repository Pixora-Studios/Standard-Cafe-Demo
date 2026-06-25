"use client";
import React, { useState } from "react";
import Link from "next/link";
import { restaurant } from "@/lib/data";
import AnimatedSection from "@/components/AnimatedSection";
import { FaWhatsapp } from "react-icons/fa";

export default function Reservations() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    // TODO: Connect to Pixora Appointment Service email notification API
    setSubmitted(true);
  };

  return (
    <div className="bg-background-deep pt-16">
      {/* 1. Page Hero */}
      <section className="section-padding container-custom text-center pb-12">
        <AnimatedSection>
          <p className="font-mono text-xs tracking-[0.3em] uppercase text-[#D4A853] mb-6">
            // visit us
          </p>
          <h1 className="font-display font-light text-6xl md:text-8xl text-[#F5F0E8] mb-6">
            Book Your Table
          </h1>
          <p className="font-body text-[#9C9489] max-w-xl mx-auto text-lg">
            Walk-ins welcome. Reservations guaranteed.
          </p>
        </AnimatedSection>
      </section>

      {/* 2. Two-Column Layout */}
      <section className="pb-20 container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left Column — Reservation Form */}
          <AnimatedSection direction="left" className="card-base p-8 md:p-12">
            {!submitted ? (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="font-mono text-[10px] uppercase tracking-widest text-[#9C9489]">Full Name</label>
                    <input
                      type="text"
                      placeholder="John Doe"
                      className="w-full bg-[#0E0C0A] border border-[#2E2A25] rounded-xl py-3 px-4 text-[#F5F0E8] focus:outline-none focus:border-[#D4A853] transition-colors font-body"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="font-mono text-[10px] uppercase tracking-widest text-[#9C9489]">Phone Number</label>
                    <input
                      type="tel"
                      placeholder="+91 00000 00000"
                      className="w-full bg-[#0E0C0A] border border-[#2E2A25] rounded-xl py-3 px-4 text-[#F5F0E8] focus:outline-none focus:border-[#D4A853] transition-colors font-body"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="font-mono text-[10px] uppercase tracking-widest text-[#9C9489]">Email Address</label>
                    <input
                      type="email"
                      placeholder="john@example.com"
                      className="w-full bg-[#0E0C0A] border border-[#2E2A25] rounded-xl py-3 px-4 text-[#F5F0E8] focus:outline-none focus:border-[#D4A853] transition-colors font-body"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="font-mono text-[10px] uppercase tracking-widest text-[#9C9489]">Date</label>
                    <input
                      type="date"
                      className="w-full bg-[#0E0C0A] border border-[#2E2A25] rounded-xl py-3 px-4 text-[#F5F0E8] focus:outline-none focus:border-[#D4A853] transition-colors font-body"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="font-mono text-[10px] uppercase tracking-widest text-[#9C9489]">Time Slot</label>
                    <select className="w-full bg-[#0E0C0A] border border-[#2E2A25] rounded-xl py-3 px-4 text-[#F5F0E8] focus:outline-none focus:border-[#D4A853] transition-colors font-body appearance-none">
                      <option>Select a time</option>
                      <option>8:00 AM</option>
                      <option>10:00 AM</option>
                      <option>12:00 PM</option>
                      <option>2:00 PM</option>
                      <option>7:00 PM</option>
                      <option>8:30 PM</option>
                      <option>10:00 PM</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="font-mono text-[10px] uppercase tracking-widest text-[#9C9489]">Guests</label>
                    <select className="w-full bg-[#0E0C0A] border border-[#2E2A25] rounded-xl py-3 px-4 text-[#F5F0E8] focus:outline-none focus:border-[#D4A853] transition-colors font-body appearance-none">
                      <option>Number of guests</option>
                      <option>1 Guest</option>
                      <option>2 Guests</option>
                      <option>3-4 Guests</option>
                      <option>5-6 Guests</option>
                      <option>7-10 Guests</option>
                      <option>10+ (Private Dining)</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="font-mono text-[10px] uppercase tracking-widest text-[#9C9489]">Special Requests</label>
                  <textarea
                    rows={4}
                    placeholder="Allergies, birthdays, or special seating requests..."
                    className="w-full bg-[#0E0C0A] border border-[#2E2A25] rounded-xl py-3 px-4 text-[#F5F0E8] focus:outline-none focus:border-[#D4A853] transition-colors font-body resize-none"
                  />
                </div>

                <button
                  onClick={handleSubmit}
                  className="btn-primary w-full py-4 text-lg"
                >
                  Confirm Reservation
                </button>
              </div>
            ) : (
              <div className="text-center py-20 space-y-6">
                <div className="text-5xl text-[#D4A853]">✦</div>
                <h3 className="font-display text-3xl text-[#F5F0E8]">Request Sent</h3>
                <p className="font-body text-[#9C9489] max-w-sm mx-auto">
                  Your reservation request has been sent! We&apos;ll confirm via WhatsApp within 2 hours.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="text-[#D4A853] font-body text-sm uppercase tracking-widest hover:underline"
                >
                  Make another request
                </button>
              </div>
            )}
          </AnimatedSection>

          {/* Right Column — Info Panel */}
          <div className="space-y-12">
            <AnimatedSection direction="right">
              <h3 className="font-display text-3xl mb-8 text-[#F5F0E8]">Good to Know</h3>
              <div className="space-y-8">
                <div>
                  <label className="font-mono text-[10px] uppercase tracking-widest text-[#D4A853] block mb-2">Hours</label>
                  <div className="font-body text-[#9C9489] space-y-1">
                    <p>{restaurant.hours.weekday}</p>
                    <p>{restaurant.hours.weekend}</p>
                    <p className="text-accent-green">{restaurant.hours.closed}</p>
                  </div>
                </div>
                <div>
                  <label className="font-mono text-[10px] uppercase tracking-widest text-[#D4A853] block mb-2">Location</label>
                  <p className="font-body text-[#9C9489] leading-relaxed">
                    {restaurant.address}
                  </p>
                </div>
                <div>
                  <label className="font-mono text-[10px] uppercase tracking-widest text-[#D4A853] block mb-2">Contact</label>
                  <p className="font-body text-[#9C9489]">{restaurant.phone}</p>
                </div>

                <div className="pt-4">
                  <a
                    href={`https://wa.me/${restaurant.whatsapp}?text=Hi! I would like to reserve a table at Ember & Bloom`}
                    className="flex items-center gap-3 bg-[#25D366]/10 text-[#25D366] border border-[#25D366]/20 py-3.5 px-8 rounded-full text-sm font-medium w-fit hover:bg-[#25D366] hover:text-white transition-all duration-300"
                  >
                    <FaWhatsapp className="text-xl" /> Prefer WhatsApp?
                  </a>
                </div>
              </div>
            </AnimatedSection>

            {/* Private Dining Callout */}
            <AnimatedSection direction="right" delay={0.2} className="bg-[#D4A853]/10 border border-[#D4A853]/30 rounded-2xl p-8">
              <h4 className="font-display text-2xl text-[#D4A853] mb-4">Private Dining</h4>
              <p className="font-body text-sm text-[#F5F0E8]/80 leading-relaxed mb-8">
                Hosting a birthday, anniversary, or corporate dinner? We have a dedicated private dining room for 10–20 guests. Reach us to plan your event.
              </p>
              <Link
                href={`https://wa.me/${restaurant.whatsapp}?text=Hi! I'm interested in private dining options.`}
                className="btn-ghost !text-white !border-white/30 hover:!bg-[#D4A853] hover:!text-[#0E0C0A] hover:!border-[#D4A853] text-xs py-2 px-6"
              >
                Enquire About Private Dining
              </Link>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* 3. Google Maps Embed */}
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
          <div className="mt-4 text-right">
            <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className="font-mono text-[10px] text-[#D4A853] uppercase tracking-widest hover:underline">
              Get Directions →
            </a>
          </div>
        </AnimatedSection>
      </section>
    </div>
  );
}
