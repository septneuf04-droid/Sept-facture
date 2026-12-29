import React from "react";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  size?: "sm" | "md" | "lg";
  subtitle?: string;
  inverted?: boolean;
  className?: string;
}

/**
 * Logo officiel de Sept-facture :
 * Feuille de facture pliée intégrant un "7" géométrique épuré.
 */
export function BrandLogo({
  size = "md",
  subtitle,
  inverted = false,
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
          "relative flex items-center justify-center shrink-0 ring-1 ring-inset transition-transform duration-200 group-hover:scale-105",
          inverted
            ? "bg-white text-[#030712] shadow-sm shadow-white/10 ring-white/25"
            : "bg-gradient-to-br from-[#000000] via-[#111827] to-[#1F2937] text-white shadow-sm shadow-black/20 ring-white/15",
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
            "font-black tracking-tight block leading-none",
            inverted ? "text-white" : "text-[#0F172A]",
            textSize
          )}
        >
          Sept<span className={cn("font-semibold", inverted ? "text-neutral-400" : "text-neutral-500")}>-facture</span>
        </span>
        {subtitle && (
          <p className={cn("text-[10px] font-medium truncate mt-0.5", inverted ? "text-neutral-400" : "text-neutral-500")}>
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
}
