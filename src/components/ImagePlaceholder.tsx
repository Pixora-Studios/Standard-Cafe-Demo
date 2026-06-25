"use client";
import React from "react";
import { motion } from "framer-motion";

interface Props {
  height?: string;
  rounded?: string;
  variant?: "A" | "B" | "C" | "D" | "E";
  text?: string;
  className?: string;
}

const variants = {
  A: "bg-gradient-to-br from-[#3D2B1A] to-[#8B5E2C]", // warm ember
  B: "bg-gradient-to-br from-[#1A2E1A] to-[#4A6741]", // forest bloom
  C: "bg-gradient-to-tr from-[#1C1508] to-[#D4A853]/40", // gold night
  D: "bg-gradient-to-bl from-[#0E0C0A] to-[#2E2014]", // moody dark
  E: "bg-gradient-to-r from-[#2E1A0E] via-[#1A2E1A] to-[#3D2B1A]", // ember bloom mix
};

export default function ImagePlaceholder({
  height = "h-full",
  rounded = "rounded-none",
  variant = "A",
  text,
  className = "",
}: Props) {
  return (
    <div
      className={`relative w-full overflow-hidden ${height} ${rounded} ${variants[variant]} ${className}`}
    >
      {/* Noise Texture */}
      <div className="absolute inset-0 mix-blend-overlay opacity-10 bg-[url('data:image/svg+xml,...')] shadow-inner" />

      {text && (
        <div className="absolute inset-0 flex items-center justify-center p-4">
          <span className="text-[#F5F0E8] font-display text-2xl text-center">
            {text}
          </span>
        </div>
      )}

      {/* Subtle overlay for better text readability if needed */}
      <div className="absolute inset-0 bg-black/10 hover:bg-black/0 transition-colors duration-500" />
    </div>
  );
}
