import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  ArrowLeftRight,
  Smartphone,
  ShieldCheck,
  MapPin,
  MessageCircle,
  Mail,
} from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { SmoothSection } from "@/components/ui/SmoothSection";
import { LandingMobileMenu } from "@/components/landing/LandingMobileMenu";
import { LandingPreview } from "@/components/landing/LandingPreview";

const PILLARS = [
  {
    step: "01",
    icon: ArrowLeftRight,
    title: "Bidevise CDF & USD",
    desc: "Passez du Franc Congolais au Dollar US au taux du jour en un clic.",
    id: undefined,
  },
  {
    step: "02",
    icon: Smartphone,
    title: "PDF & Envoi WhatsApp",
    desc: "Téléchargez vos factures en PDF A4 ou partagez-les directement sur WhatsApp.",
    id: undefined,
  },
  {
    step: "03",
    icon: ShieldCheck,
    title: "Conformité DGI",
    desc: "NIF, RCCM, Id. Nationale et calcul automatique de la TVA à 16%.",
    id: "conformite",
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white text-[#171717] flex flex-col font-sans selection:bg-neutral-900 selection:text-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-xl focus:bg-black focus:text-white focus:text-xs focus:font-bold focus:shadow-lg"
      >
        Aller au contenu principal
      </a>

      {/* ======================================================== */}
      {/* 1. NAVBAR ÉPURÉE                                         */}
      {/* ======================================================== */}
      <header className="sticky top-0 z-50 w-full bg-white/85 backdrop-blur-md border-b border-neutral-200/80">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between relative">
          <Link href="/" aria-label="Sept-facture - Accueil">
            <BrandLogo size="md" />
          </Link>

          <nav
            aria-label="Navigation principale"
            className="hidden md:flex items-center gap-1 p-1 rounded-full bg-neutral-100/85 border border-neutral-200/70 text-[13px] font-medium text-neutral-600"
          >
            <a
              href="#features"
              className="px-3.5 py-1.5 rounded-full hover:text-[#171717] hover:bg-white hover:shadow-2xs transition-all"
            >
              Fonctionnalités
            </a>
            <a
              href="#paiements"
              className="px-3.5 py-1.5 rounded-full hover:text-[#171717] hover:bg-white hover:shadow-2xs transition-all"
            >
              Paiements
            </a>
            <a
              href="#contact"
              className="px-3.5 py-1.5 rounded-full hover:text-[#171717] hover:bg-white hover:shadow-2xs transition-all"
            >
              Contact
            </a>
          </nav>

          <div className="hidden sm:flex items-center gap-2">
            <Link
              href="/login"
              className="px-3.5 py-2 rounded-xl text-[13px] font-semibold text-neutral-700 hover:text-[#171717] hover:bg-neutral-100 transition-colors"
            >
              Se connecter
            </Link>
            <Link
              href="/signup"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-black hover:bg-neutral-800 text-white text-[13px] font-bold shadow-xs active:scale-95 transition-all"
            >
              <span>Démarrer</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          <LandingMobileMenu />
        </div>
      </header>

      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        {/* ======================================================== */}
        {/* 2. HERO ASYMÉTRIQUE AVEC TRAME FINTECH SUBTILE           */}
        {/* ======================================================== */}
        <section className="relative overflow-hidden pt-6 pb-10 sm:py-20 lg:py-24 bg-white">
          {/* Trame de points subtile + halo luxury */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:22px_22px] opacity-45 [mask-image:radial-gradient(ellipse_at_center,black_45%,transparent_80%)] pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute -top-20 left-1/2 -translate-x-1/2 lg:left-auto lg:translate-x-0 lg:right-0 w-[340px] sm:w-[520px] h-[340px] sm:h-[520px] rounded-full bg-neutral-900/5 blur-3xl pointer-events-none"
          />

          <div className="relative max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-10 lg:gap-14 items-center animate-smooth-enter">
            {/* Colonne Gauche */}
            <div className="lg:col-span-6 space-y-4 sm:space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-100 border border-neutral-200 text-[11px] sm:text-xs font-bold text-neutral-900">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00C850] animate-pulse" aria-hidden="true" />
                <span>Facturation bidevise • CDF &amp; USD</span>
              </div>

              <h1 className="text-[32px] sm:text-5xl lg:text-[56px] font-black text-[#101828] tracking-[-0.03em] leading-[1.08]">
                Facturez en{" "}
                <span className="text-black underline decoration-[#00C850] decoration-4 underline-offset-4 sm:underline-offset-8">
                  CDF
                </span>{" "}
                et{" "}
                <span className="text-black underline decoration-[#EEAF00] decoration-4 underline-offset-4 sm:underline-offset-8">
                  USD
                </span>
                , sans effort.
              </h1>

              <p className="text-sm sm:text-[17px] text-neutral-600 max-w-lg mx-auto lg:mx-0 leading-relaxed">
                Émettez vos factures conformes, calculez la TVA automatiquement et suivez vos encaissements en un clin d&apos;œil.
              </p>

              <div className="pt-1 sm:pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-2.5 sm:gap-3">
                <Link
                  href="/signup"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3.5 rounded-xl bg-black hover:bg-neutral-800 text-white text-sm font-bold shadow-md shadow-black/15 active:scale-95 transition-all"
                >
                  <span>Créer un compte gratuit</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/login"
                  className="sm:hidden w-full inline-flex items-center justify-center px-6 py-3 rounded-xl border border-neutral-200 bg-white text-neutral-900 text-sm font-semibold active:scale-95 transition-all"
                >
                  Se connecter
                </Link>
              </div>

              <div className="flex items-center justify-center lg:justify-start gap-5 sm:gap-6 text-[11px] sm:text-xs text-neutral-600 pt-0.5">
                <span className="flex items-center gap-1.5 font-medium">
                  <Check className="w-3.5 h-3.5 text-[#00C850]" aria-hidden="true" />
                  100% Gratuit
                </span>
                <span className="flex items-center gap-1.5 font-medium">
                  <Check className="w-3.5 h-3.5 text-[#00C850]" aria-hidden="true" />
                  Export PDF &amp; WhatsApp
                </span>
              </div>
            </div>

            {/* Colonne Droite */}
            <div className="lg:col-span-6">
              <LandingPreview />
            </div>
          </div>
        </section>

        {/* ======================================================== */}
        {/* 3. BANDEAU COMPATIBILITÉ PAIEMENTS                       */}
        {/* ======================================================== */}
        <section id="paiements" aria-label="Moyens de paiement compatibles" className="scroll-mt-20 py-7 border-y border-neutral-200/80 bg-neutral-50/70">
          <SmoothSection className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-600">
            <span className="font-semibold uppercase tracking-wider text-[11px] text-neutral-500">
              Paiements suivis
            </span>
            <div className="flex items-center justify-center gap-6 sm:gap-9 flex-wrap font-semibold text-neutral-700">
              <span>Vodacom M-Pesa</span>
              <span>Airtel Money</span>
              <span>Orange Money</span>
              <span>Rawbank</span>
              <span>Equity BCDC</span>
            </div>
          </SmoothSection>
        </section>

        {/* ======================================================== */}
        {/* 4. 3 PILIERS ESSENTIELS                                  */}
        {/* ======================================================== */}
        <section id="features" className="scroll-mt-20 py-14 sm:py-24 bg-white">
          <SmoothSection className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-12">
            <div className="max-w-xl space-y-2.5">
              <h2 className="text-2xl sm:text-3xl font-black text-[#171717] tracking-tight">
                L&apos;essentiel pour facturer en RDC
              </h2>
              <p className="text-sm sm:text-base text-neutral-600">
                Un outil pensé pour aller droit au but, sans fonctionnalités superflues.
              </p>
            </div>

            <div className="relative grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
              {/* Ligne de progression subtile reliant les 3 étapes sur desktop */}
              <div
                aria-hidden="true"
                className="hidden md:block absolute top-12 left-16 right-16 h-px bg-gradient-to-r from-neutral-300 via-neutral-200 to-neutral-300 pointer-events-none"
              />
              {PILLARS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.step}
                    id={item.id}
                    className="relative p-5 sm:p-7 rounded-2xl border border-neutral-200/90 bg-white hover:border-black/40 hover:-translate-y-0.5 hover:shadow-md transition-all space-y-4 sm:space-y-5"
                  >
                    <div className="flex items-center justify-between">
                      <div
                        className="w-10 h-10 rounded-xl bg-neutral-100 text-black border border-neutral-200 flex items-center justify-center"
                        aria-hidden="true"
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="font-mono text-xs font-bold text-black bg-neutral-100 border border-neutral-200 px-2 py-0.5 rounded-md">
                        {item.step}
                      </span>
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-base font-bold text-[#171717]">
                        {item.title}
                      </h3>
                      <p className="text-sm text-neutral-600 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </SmoothSection>
        </section>
      </main>

      {/* ======================================================== */}
      {/* 5. FOOTER ÉPURÉ & STRUCTURÉ                              */}
      {/* ======================================================== */}
      <footer id="contact" className="scroll-mt-20 bg-neutral-50/90 text-[#171717] pt-16 pb-10 border-t border-neutral-200/80">
        <SmoothSection className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12">
            {/* Marque & Coordonnées */}
            <div className="md:col-span-5 space-y-5">
              <div className="space-y-2.5">
                <Link href="/" aria-label="Sept-facture - Accueil">
                  <BrandLogo size="md" />
                </Link>
                <p className="text-xs sm:text-[13px] text-neutral-600 max-w-sm leading-relaxed">
                  Facturation bidevise CDF & USD et conformité fiscale pour les entreprises en RDC.
                </p>
              </div>

              <div className="flex flex-wrap gap-2.5 pt-1 text-xs">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-neutral-200/80 text-neutral-700 font-medium">
                  <MapPin className="w-3.5 h-3.5 text-black shrink-0" aria-hidden="true" />
                  <span>Route Kazembe, Péniel, Kolwezi</span>
                </span>

                <a
                  href="https://wa.me/243976208355?text=Bonjour%20Sept-facture"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-neutral-200/80 hover:border-black/40 text-neutral-800 hover:text-black font-medium transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#00C850] shrink-0" aria-hidden="true" />
                  <span>+243 976 208 355</span>
                </a>

                <a
                  href="mailto:septneuf04@gmail.com"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-neutral-200/80 hover:border-black/40 text-neutral-800 hover:text-black font-medium transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-black shrink-0" aria-hidden="true" />
                  <span>septneuf04@gmail.com</span>
                </a>
              </div>
            </div>

            {/* Navigation */}
            <div className="md:col-span-3 space-y-3.5">
              <h2 className="text-[11px] font-bold uppercase tracking-wider text-neutral-600">
                Navigation
              </h2>
              <ul className="space-y-2.5 text-[13px] text-neutral-700">
                <li>
                  <a href="#features" className="hover:text-black font-medium transition-colors">
                    Fonctionnalités
                  </a>
                </li>
                <li>
                  <a href="#paiements" className="hover:text-black font-medium transition-colors">
                    Paiements
                  </a>
                </li>
                <li>
                  <Link href="/login" className="hover:text-black font-medium transition-colors">
                    Se connecter
                  </Link>
                </li>
                <li>
                  <Link href="/signup" className="hover:text-black font-medium transition-colors">
                    Créer un compte
                  </Link>
                </li>
              </ul>
            </div>

            {/* Légal & Disponibilité */}
            <div className="md:col-span-4 space-y-3.5">
              <h2 className="text-[11px] font-bold uppercase tracking-wider text-neutral-600">
                Légal & Statut
              </h2>
              <ul className="space-y-2.5 text-[13px] text-neutral-700">
                <li>
                  <Link href="/terms" className="hover:text-black font-medium transition-colors">
                    Conditions Générales
                  </Link>
                </li>
                <li>
                  <Link href="/privacy" className="hover:text-black font-medium transition-colors">
                    Politique de Confidentialité
                  </Link>
                </li>
              </ul>
              <div className="pt-2">
                <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white border border-neutral-200/80 text-xs font-semibold text-[#15803D]">
                  <span className="w-2 h-2 rounded-full bg-[#16A34A] animate-pulse" aria-hidden="true" />
                  Plateforme 100% opérationnelle
                </span>
              </div>
            </div>
          </div>

          {/* Barre inférieure */}
          <div className="pt-6 border-t border-neutral-200/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-neutral-600">
            <p>© 2026 Sept-facture. Tous droits réservés.</p>
            <p className="text-neutral-500">Kolwezi, Lualaba • RDC</p>
          </div>
        </SmoothSection>
      </footer>
    </div>
  );
}
