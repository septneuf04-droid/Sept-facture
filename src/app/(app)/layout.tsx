import React from "react";
import { AppSidebar } from "@/components/ui/AppSidebar";
import { CompanySwitcher } from "@/components/ui/CompanySwitcher";
import { SupabaseSyncProvider } from "@/components/SupabaseSyncProvider";
import { AuthProvider } from "@/lib/supabase/auth-context";

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthProvider>
      <SupabaseSyncProvider>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-xl focus:bg-[#16A34A] focus:text-white focus:text-xs focus:font-bold focus:shadow-lg"
        >
          Aller au contenu principal
        </a>
        <div className="min-h-screen min-h-[100dvh] lg:h-screen lg:overflow-hidden bg-[#F5F7F6] text-[#0F172A] flex flex-col lg:flex-row antialiased">
          {/* Barre latérale (Sidebar desktop statique & Header mobile) */}
          <AppSidebar />

          {/* Zone de contenu principale avec défilement indépendant */}
          <div className="flex-1 flex flex-col min-w-0 bg-[#F5F7F6] lg:h-screen lg:overflow-y-auto">
            {/* Barre supérieure d'espace de travail desktop (sur mobile, le sélecteur est intégré au header) */}
            <div className="hidden lg:flex w-full bg-white/90 backdrop-blur-sm border-b border-neutral-200/80 px-9 h-14 items-center justify-end sticky top-0 z-30">
              <CompanySwitcher />
            </div>

            <main
              id="main-content"
              tabIndex={-1}
              className="flex-1 flex flex-col min-w-0 overflow-y-auto focus:outline-none"
            >
              <div className="w-full max-w-[1400px] mx-auto flex-1 flex flex-col">
                {children}
              </div>
            </main>
          </div>
        </div>
      </SupabaseSyncProvider>
    </AuthProvider>
  );
}
