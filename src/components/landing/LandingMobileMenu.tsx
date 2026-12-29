"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export function LandingMobileMenu() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="sm:hidden p-2 rounded-xl border border-base-300 text-neutral-700"
        aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
        aria-expanded={open}
        aria-controls="landing-mobile-menu"
      >
        {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      <div
        id="landing-mobile-menu"
        aria-hidden={!open}
        className={`sm:hidden absolute top-16 left-0 right-0 border-b border-base-300 bg-white p-4 space-y-3 shadow-lg z-50 transition-all duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] origin-top ${
          open
            ? "opacity-100 translate-y-0 pointer-events-auto visible"
            : "opacity-0 -translate-y-2 pointer-events-none invisible"
        }`}
      >
        <nav aria-label="Navigation mobile" className="flex flex-col space-y-2.5 text-xs font-semibold text-neutral-600 pb-3 border-b border-neutral-100">
          <a href="#features" onClick={() => setOpen(false)} className="py-1.5">
            Fonctionnalités
          </a>
          <a href="#paiements" onClick={() => setOpen(false)} className="py-1.5">
            Paiements
          </a>
          <a href="#contact" onClick={() => setOpen(false)} className="py-1.5">
            Contact
          </a>
        </nav>
        <div className="grid grid-cols-2 gap-2.5">
          <Link
            href="/login"
            onClick={() => setOpen(false)}
            className="py-2.5 text-center text-xs font-semibold text-neutral-700 border border-base-300 rounded-xl"
          >
            Connexion
          </Link>
          <Link
            href="/signup"
            onClick={() => setOpen(false)}
            className="py-2.5 text-center text-xs font-bold bg-[#7C85FF] hover:bg-[#6B74F5] text-[#1C184B] rounded-xl transition-colors"
          >
            Démarrer
          </Link>
        </div>
      </div>
    </>
  );
}
