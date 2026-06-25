"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";

interface Props {
  items: string[];
  speed?: number;
  className?: string;
}

export default function MarqueeTicker({ items, speed = 40, className }: Props) {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const totalWidth = track.scrollWidth / 2;
    const tween = gsap.to(track, {
      x: -totalWidth,
      duration: speed,
      ease: "none",
      repeat: -1,
    });
    return () => { tween.kill(); };
  }, [speed, items]);

  const doubled = [...items, ...items];

  return (
    <div className={`overflow-hidden ${className}`}>
      <div ref={trackRef} className="flex whitespace-nowrap gap-12 border-y border-[#2E2A25] py-5 bg-[#1A1714] will-change-transform">
        {doubled.map((item, i) => (
          <span key={i} className="text-[#D4A853] font-mono text-sm tracking-widest uppercase shrink-0">
            {item} <span className="text-[#4A6741] mx-4">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
