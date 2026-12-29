"use client";

import React, { useState } from "react";
import { Wifi, CheckCircle2, ShieldCheck } from "lucide-react";

export function LandingPreview() {
  const [currency, setCurrency] = useState<"CDF" | "USD">("USD");

  return (
    <div className="relative max-w-md mx-auto lg:ml-auto lg:mr-0">
      {/* Halo discret derrière la carte */}
      <div
        aria-hidden="true"
        className="absolute -inset-3 sm:-inset-4 rounded-[32px] sm:rounded-[36px] bg-gradient-to-tr from-black/15 via-[#00C850]/10 to-[#EEAF00]/15 blur-2xl pointer-events-none"
      />

      {/* Carte Bancaire Corporate */}
      <div className="relative overflow-hidden rounded-[22px] sm:rounded-[26px] bg-gradient-to-br from-[#000000] via-[#030712] to-[#1F2937] text-white p-5 sm:p-7 shadow-[0_20px_45px_-12px_rgba(0,0,0,0.45)] border border-white/15 space-y-5 sm:space-y-7">
        {/* Reflets géométriques subtils */}
        <div
          aria-hidden="true"
          className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-white/10 blur-2xl pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-20 -left-12 w-44 h-44 rounded-full bg-[#00C850]/10 blur-xl pointer-events-none"
        />

        {/* Ligne supérieure : Marque, sans-contact et sélecteur de devise */}
        <div className="relative flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="text-sm font-black tracking-wider uppercase text-white">
              Sept-facture
            </span>
            <Wifi
              className="w-4 h-4 text-white/70 rotate-90"
              aria-hidden="true"
            />
          </div>

          <div
            role="group"
            aria-label="Basculer la devise de la carte"
            className="inline-flex p-0.5 rounded-full bg-black/30 border border-white/15 text-[11px] font-bold backdrop-blur-sm"
          >
            <button
              type="button"
              aria-pressed={currency === "CDF"}
              onClick={() => setCurrency("CDF")}
              className={`px-3 py-1 rounded-full transition-all ${
                currency === "CDF"
                  ? "bg-white text-black shadow-xs"
                  : "text-white/80 hover:text-white"
              }`}
            >
              CDF
            </button>
            <button
              type="button"
              aria-pressed={currency === "USD"}
              onClick={() => setCurrency("USD")}
              className={`px-3 py-1 rounded-full transition-all ${
                currency === "USD"
                  ? "bg-white text-black shadow-xs"
                  : "text-white/80 hover:text-white"
              }`}
            >
              USD
            </button>
          </div>
        </div>

        {/* Puce EMV métallique + Solde bidevise */}
        <div className="relative flex items-center justify-between gap-3 sm:gap-4">
          <div className="space-y-1 min-w-0">
            <span className="text-[11px] uppercase tracking-widest text-neutral-300 font-medium block">
              Trésorerie facturée
            </span>
            <div className="text-2xl sm:text-3xl font-black font-mono tracking-tight text-white truncate">
              {currency === "USD" ? "$14,250.00" : "40 612 500 FC"}
            </div>
          </div>

          {/* Puce EMV stylisée en CSS pur */}
          <div
            aria-hidden="true"
            className="w-11 h-8 rounded-lg bg-gradient-to-br from-amber-200 via-amber-300 to-amber-500 border border-amber-100/60 shadow-inner shrink-0 grid grid-cols-3 gap-px p-1 opacity-90"
          >
            <span className="border-r border-amber-700/30" />
            <span className="border-r border-amber-700/30" />
            <span />
          </div>
        </div>

        {/* Numéro masqué + Bas de carte */}
        <div className="relative space-y-4 pt-1">
          <p className="font-mono text-xs sm:text-sm tracking-[0.22em] text-white/75">
            •••• &nbsp;•••• &nbsp;•••• &nbsp;2026
          </p>

          <div className="flex items-end justify-between gap-3 pt-2 border-t border-white/10">
            <div className="min-w-0 space-y-0.5">
              <span className="text-[10px] uppercase tracking-wider text-neutral-400 block">
                Titulaire • Taux 1$ = 2 850 FC
              </span>
              <span className="text-xs font-bold tracking-wide uppercase text-white truncate block">
                Compte Bidevise RDC
              </span>
            </div>

            {/* Emblème double cercle type carte bancaire */}
            <div className="flex items-center gap-2 shrink-0">
              <span className="font-mono text-xs font-extrabold text-white">
                {currency}
              </span>
              <div className="flex items-center" aria-hidden="true">
                <span className="w-6 h-6 rounded-full bg-[#00C850]/90" />
                <span className="w-6 h-6 rounded-full bg-[#EEAF00]/90 -ml-2.5 backdrop-blur-xs" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mini bandeau de dernière facture encaissée sous la carte */}
      <div className="relative mt-3.5 rounded-2xl border border-neutral-200/90 bg-white px-4 py-3 shadow-sm flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="w-7 h-7 rounded-lg bg-emerald-50 text-[#16A34A] flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <p className="text-xs font-bold text-[#171717] truncate">
              FAC-2026-089 • Vodacom Congo SA
            </p>
            <p className="text-[11px] text-neutral-500 flex items-center gap-1">
              <ShieldCheck className="w-3 h-3 text-[#16A34A]" aria-hidden="true" />
              <span>TVA 16% incluse</span>
            </p>
          </div>
        </div>

        <span className="font-mono text-xs sm:text-sm font-black text-[#15803D] shrink-0">
          {currency === "USD" ? "+$4,060" : "+11 571 000 FC"}
        </span>
      </div>
    </div>
  );
}
