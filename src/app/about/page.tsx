"use client";
import React from "react";
import { team, stats, restaurant } from "@/lib/data";
import ImagePlaceholder from "@/components/ImagePlaceholder";
import AnimatedSection from "@/components/AnimatedSection";

export default function About() {
  return (
    <div className="bg-background-deep pt-16">
      {/* 1. Page Hero */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <ImagePlaceholder variant="E" className="opacity-30" />
        </div>
        <div className="relative z-10 container-custom text-center">
          <AnimatedSection>
            <p className="font-mono text-xs tracking-[0.3em] uppercase text-[#D4A853] mb-6">
              // about us
            </p>
            <h1 className="font-display font-light text-6xl md:text-8xl text-[#F5F0E8] mb-6">
              Fire. Plants. People.
            </h1>
            <p className="font-body text-[#9C9489] max-w-xl mx-auto text-lg px-4">
              This is the short version. The longer one lives in every dish we serve.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* 2. Origin Story — Two Column */}
      <section className="section-padding container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <AnimatedSection>
              <span className="font-mono text-sm text-[#D4A853] uppercase tracking-widest mb-4 block">// how it started</span>
              <h2 className="font-display text-4xl md:text-5xl font-light mb-8 leading-tight">
                A wood-fire oven and <br /> a wall of plants
              </h2>
              <div className="space-y-6 font-body text-[#9C9489] leading-relaxed">
                <p>
                  In 2021, Vikram Sethi came back to Bhubaneswar from a decade in professional kitchens across Dubai and Singapore. He didn&apos;t want to open a fine dining restaurant. He wanted a place that felt like someone&apos;s home — if that someone had a wood-fire oven and a serious coffee problem.
                </p>
                <p>
                  Ember & Bloom opened with 32 seats, no signage, and a handwritten menu. Within three months, weekend reservations were fully booked. Within six, they&apos;d expanded into the garden space. The plants came first — the indoor garden was the original design brief. The fire came second. Everything else grew from there.
                </p>
                <p>
                  Today, the team is 22 people strong. The menu changes seasonally. The wood-fire oven runs every single day. And the plants — there are now 47 of them — are all still alive.
                </p>
              </div>
            </AnimatedSection>
          </div>
          <AnimatedSection direction="right">
            <ImagePlaceholder height="h-[400px] md:h-[500px]" rounded="rounded-2xl" variant="A" />
          </AnimatedSection>
        </div>
      </section>

      {/* 3. Stats Row */}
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

      {/* 4. Philosophy Section */}
      <section className="bg-[#1A1714] py-24 md:py-32">
        <div className="container-custom text-center">
          <AnimatedSection>
            <span className="font-mono text-sm text-[#4A6741] uppercase tracking-widest mb-12 block">// what we believe</span>
            <blockquote className="max-w-4xl mx-auto">
              <p className="font-display text-4xl md:text-5xl lg:text-6xl font-light italic text-[#F5F0E8] leading-tight mb-12">
                &ldquo;Slow fire. Fresh produce. No shortcuts. These aren&apos;t values — they&apos;re just how we cook.&rdquo;
              </p>
              <cite className="font-mono text-xs uppercase tracking-[0.3em] text-[#D4A853] not-italic">
                — Vikram Sethi, Executive Chef
              </cite>
            </blockquote>
          </AnimatedSection>
        </div>
      </section>

      {/* 5. Meet The Team */}
      <section className="section-padding container-custom">
        <AnimatedSection className="text-center mb-16">
          <h2 className="font-display text-5xl md:text-6xl mb-4">The People Behind the Plates</h2>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {team.map((member, i) => (
            <AnimatedSection key={member.name} delay={i * 0.15} className="card-base p-8 text-center h-full flex flex-col">
              <div className="mb-8 flex justify-center">
                <ImagePlaceholder height="h-28" rounded="rounded-full" variant="D" className="w-28 border-2 border-[#D4A853]/20" />
              </div>
              <h3 className="font-display text-2xl text-[#F5F0E8] mb-2">{member.name}</h3>
              <p className="font-mono text-[10px] text-[#D4A853] uppercase tracking-[0.2em] mb-6">{member.role}</p>
              <p className="font-body text-sm text-[#9C9489] leading-relaxed flex-grow">
                {member.bio}
              </p>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* 6. Awards & Recognition Strip */}
      <section className="bg-background-surface py-12 border-t border-[#2E2A25]">
        <div className="container-custom">
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
            {[
              { name: "Best New Cafe", org: "Odisha Food Awards", year: "2022" },
              { name: "Top 10 Brunch Spots", org: "Times Food", year: "2023" },
              { name: "Best Coffee", org: "Bhubaneswar Foodies Choice", year: "2023" },
              { name: "Excellence in Design", org: "India Cafe Awards", year: "2024" }
            ].map((award, i) => (
              <React.Fragment key={award.name}>
                <div className="flex items-center gap-4">
                  <span className="text-[#D4A853] text-xl">⭐</span>
                  <div className="flex flex-col">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#F5F0E8]">{award.name}</span>
                    <span className="font-body text-[10px] text-[#9C9489]">{award.org} {award.year}</span>
                  </div>
                </div>
                {i < 3 && <div className="hidden lg:block w-[1px] h-8 bg-[#2E2A25]" />}
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
