import React from "react";
import Link from "next/link";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { AuthProvider } from "@/lib/supabase/auth-context";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen min-h-[100dvh] bg-neutral-50 dark:bg-[#090D16] text-[#0F172A] dark:text-[#F8FAFC] flex flex-col justify-center items-center p-4 sm:p-6 antialiased">
      <div className="w-full max-w-[480px] mx-auto space-y-6">
        {/* En-tête / Logo de l'application */}
        <div className="flex flex-col items-center justify-center text-center">
          <Link href="/" aria-label="Sept-facture - Accueil">
            <BrandLogo size="lg" />
          </Link>
        </div>

        {/* Contenu de la page Auth */}
        <main className="bg-white dark:bg-[#0F172A] rounded-2xl sm:rounded-3xl border border-neutral-200/90 dark:border-[#1E293B] p-6 sm:p-8 shadow-[0_12px_36px_-12px_rgba(15,23,42,0.08)]">
          <AuthProvider>{children}</AuthProvider>
        </main>

        {/* Pied de page informatif */}
        <div className="text-center text-xs text-neutral-500 dark:text-neutral-400">
          Facturation bidevise (CDF / USD) & conforme fiscalité RDC.
        </div>
      </div>
    </div>
  );
}
