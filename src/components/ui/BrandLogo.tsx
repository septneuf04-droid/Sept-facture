import React from "react";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  size?: "sm" | "md" | "lg";
  subtitle?: string;
  className?: string;
}

/**
 * Logo officiel de Sept-facture :
 * Feuille de facture pliée intégrant un "7" géométrique épuré.
 */
export function BrandLogo({
  size = "md",
  subtitle,
  className,
}: BrandLogoProps) {
  const boxSize =
    size === "sm"
      ? "w-8 h-8 rounded-xl"
      : size === "lg"
      ? "w-10 h-10 rounded-2xl"
      : "w-9 h-9 rounded-xl";

  const iconSize =
    size === "sm" ? "w-4 h-4" : size === "lg" ? "w-5 h-5" : "w-[18px] h-[18px]";

  const textSize =
    size === "sm"
      ? "text-[15px]"
      : size === "lg"
      ? "text-xl"
      : "text-[17px]";

  return (
    <div className={cn("inline-flex items-center gap-2.5 group", className)}>
      <div
        className={cn(
          "relative bg-gradient-to-br from-[#000000] via-[#111827] to-[#1F2937] text-white flex items-center justify-center shrink-0 shadow-sm shadow-black/20 ring-1 ring-inset ring-white/15 transition-transform duration-200 group-hover:scale-105",
          boxSize
        )}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className={iconSize}
          aria-hidden="true"
        >
          {/* Contour facture avec coin plié en haut à droite */}
          <path
            d="M6.5 3.5h8l4 4v13a1.5 1.5 0 0 1-1.5 1.5h-10.5A1.5 1.5 0 0 1 5 20.5V5a1.5 1.5 0 0 1 1.5-1.5Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M14.5 3.5v4h4"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* "7" géométrique signature au centre */}
          <path
            d="M8.75 11.25h6.25l-3.75 6.5"
            stroke="currentColor"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      <div className="min-w-0">
        <span
          className={cn(
            "font-black tracking-tight text-[#0F172A] block leading-none",
            textSize
          )}
        >
          Sept<span className="text-neutral-500 font-semibold">-facture</span>
        </span>
        {subtitle && (
          <p className="text-[10px] text-neutral-500 font-medium truncate mt-0.5">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
}
