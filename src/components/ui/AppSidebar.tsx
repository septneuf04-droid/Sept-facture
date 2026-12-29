"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutGrid,
  ArrowDownUp,
  FileText,
  Users,
  Settings,
  X,
  LogOut,
  User,
  LogIn,
} from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { CompanySwitcher } from "./CompanySwitcher";
import { useAppStore } from "@/lib/store";
import { useAuth } from "@/lib/supabase/auth-context";
import { cn } from "@/lib/utils";
import { toast } from "@/lib/toast";
import { HamburgerButton } from "./HamburgerButton";

const NAV_ITEMS = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutGrid },
  { href: "/invoices", label: "Factures", icon: FileText },
  { href: "/clients", label: "Clients", icon: Users },
  { href: "/payments", label: "Paiements", icon: ArrowDownUp },
  { href: "/settings", label: "Paramètres", icon: Settings },
];

export function AppSidebar() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const companies = useAppStore((s) => s.companies);
  const activeCompanyId = useAppStore((s) => s.activeCompanyId);
  const invoices = useAppStore((s) => s.invoices);
  const clients = useAppStore((s) => s.clients);
  const { user, signOut } = useAuth();
  const activeCompany =
    companies.find((c) => c.id === activeCompanyId) || companies[0];

  const companyInvoicesCount = invoices.filter((i) => i.companyId === activeCompanyId).length;
  const companyClientsCount = clients.filter((c) => c.companyId === activeCompanyId).length;

  // Fermer le menu mobile lors d'un changement d'URL
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  // Bloquer le scroll d'arrière-plan quand le drawer mobile est ouvert
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  // Fermer avec la touche Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Contenu unifié de la navigation
  const sidebarContent = (
    <div className="flex flex-col justify-between h-full p-4 sm:p-5 text-sm select-none overflow-y-auto">
      <div className="space-y-5">
        {/* En-tête / Logo de l'application */}
        <div className="flex items-center justify-between px-1 py-1">
          <Link
            href="/dashboard"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <BrandLogo size="md" subtitle="Facturation & Finance" />
          </Link>

          {/* Bouton de fermeture sur mobile */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(false)}
            aria-label="Fermer le menu"
            className="lg:hidden w-8 h-8 rounded-xl border border-[#E2E8F0] dark:border-[#334155] flex items-center justify-center text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Section MENU */}
        <div>
          <div className="px-2.5 mb-2.5 text-[10px] font-bold tracking-widest text-neutral-400 dark:text-neutral-500 uppercase">
            Menu principal
          </div>
          <nav aria-label="Menu principal" className="space-y-1.5">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive =
                (item.href === "/invoices" && (pathname === "/invoices" || pathname?.startsWith("/invoices/"))) ||
                (item.href === "/dashboard" && pathname === "/dashboard") ||
                (item.href === "/clients" && pathname === "/clients") ||
                (item.href === "/payments" && pathname === "/payments") ||
                (item.href === "/settings" && pathname === "/settings");

              const badgeCount =
                item.href === "/invoices"
                  ? companyInvoicesCount
                  : item.href === "/clients"
                  ? companyClientsCount
                  : null;

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  prefetch={true}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={cn(
                    "group relative flex items-center justify-between px-3 py-2.5 rounded-xl text-[13px] transition-all duration-150 active:scale-[0.98] min-h-[44px]",
                    isActive
                      ? "bg-emerald-50/90 dark:bg-emerald-950/50 border border-emerald-200/80 dark:border-emerald-800/60 text-[#15803D] dark:text-[#4ADE80] font-semibold"
                      : "border border-transparent text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100/80 dark:hover:bg-neutral-800/60 font-medium"
                  )}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    {isActive && (
                      <span
                        className="absolute left-1 top-1/2 -translate-y-1/2 w-1 h-4 rounded-full bg-[#16A34A] dark:bg-[#4ADE80]"
                        aria-hidden="true"
                      />
                    )}
                    <span
                      className={cn(
                        "w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-colors",
                        isActive
                          ? "bg-white dark:bg-emerald-900/60 text-[#16A34A] dark:text-[#4ADE80] shadow-2xs"
                          : "bg-neutral-100/80 dark:bg-neutral-800/70 text-neutral-500 dark:text-neutral-400 group-hover:text-neutral-900 dark:group-hover:text-white"
                      )}
                    >
                      <Icon className="w-3.5 h-3.5 stroke-[2.2]" aria-hidden="true" />
                    </span>
                    <span className="truncate">{item.label}</span>
                  </div>

                  {badgeCount !== null && badgeCount > 0 && (
                    <span
                      className={cn(
                        "text-[10px] font-mono font-bold px-1.5 py-0.5 rounded-md shrink-0",
                        isActive
                          ? "bg-white/90 dark:bg-emerald-900/80 text-[#15803D] dark:text-[#4ADE80]"
                          : "bg-neutral-100 dark:bg-neutral-800 text-neutral-500 dark:text-neutral-400"
                      )}
                    >
                      {badgeCount}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Bas de Sidebar */}
      <div className="space-y-3 pt-4 border-t border-[#F1F5F9] dark:border-[#1E293B] mt-6">
        {/* Compte Utilisateur & Déconnexion (Unique profil au bas de la sidebar) */}
        {user ? (
          <div className="flex items-center justify-between p-2.5 rounded-2xl bg-white dark:bg-[#1E293B] border border-[#E2E8F0] dark:border-[#334155] text-xs shadow-2xs">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-xl bg-emerald-100 dark:bg-emerald-900/60 text-[#15803D] dark:text-[#4ADE80] flex items-center justify-center font-bold text-xs shrink-0">
                <User className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <div className="text-xs font-bold text-neutral-800 dark:text-neutral-200 truncate">
                  {user.user_metadata?.full_name || user.email?.split("@")[0]}
                </div>
                <div className="text-[10px] text-neutral-400 truncate -mt-0.5">
                  {user.email}
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={async () => {
                await signOut();
                toast.success("Déconnexion réussie");
              }}
              title="Se déconnecter"
              className="p-1.5 rounded-lg text-neutral-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors shrink-0"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <Link
            href="/login"
            onClick={() => setIsMobileMenuOpen(false)}
            className="flex items-center justify-center gap-2 p-2.5 rounded-xl border border-dashed border-[#E2E8F0] dark:border-[#334155] text-neutral-600 dark:text-neutral-400 hover:text-[#16A34A] dark:hover:text-[#4ADE80] hover:border-[#16A34A] text-xs font-semibold transition-colors"
          >
            <LogIn className="w-3.5 h-3.5" />
            <span>Connexion Compte</span>
          </Link>
        )}
      </div>
    </div>
  );

  return (
    <>
      {/* 1. NAVBAR MOBILE UNIQUE (Affichée uniquement < 1024px) */}
      <header className="lg:hidden w-full bg-white/95 backdrop-blur-md border-b border-[#E2E8F0] px-3.5 h-14 flex items-center justify-between gap-2 sticky top-0 z-40">
        {/* Brand */}
        <Link href="/dashboard" className="shrink-0" aria-label="Sept-facture - Tableau de bord">
          <BrandLogo size="sm" />
        </Link>

        {/* Sélecteur d'entreprise compact + Bouton Hamburger */}
        <div className="flex items-center gap-2 min-w-0">
          <CompanySwitcher />
          <HamburgerButton
            isOpen={isMobileMenuOpen}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          />
        </div>
      </header>

      {/* 2. TIROIR LATÉRAL (DRAWER) MOBILE AVEC ANIMATION SMOOTH (OUVERTURE & FERMETURE) */}
      <div
        aria-hidden={!isMobileMenuOpen}
        className={cn(
          "lg:hidden fixed inset-0 z-50 flex transition-visibility duration-300",
          isMobileMenuOpen ? "pointer-events-auto visible" : "pointer-events-none invisible"
        )}
      >
        {/* Arrière-plan flouté semi-transparent cliquable */}
        <div
          onClick={() => setIsMobileMenuOpen(false)}
          className={cn(
            "fixed inset-0 bg-black/45 backdrop-blur-xs transition-opacity duration-300 ease-out",
            isMobileMenuOpen ? "opacity-100" : "opacity-0"
          )}
        />

        {/* Contenu du tiroir avec glissement fluide */}
        <div
          className={cn(
            "relative w-80 max-w-[85vw] bg-white h-full shadow-2xl z-10 flex flex-col border-r border-[#E2E8F0] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform",
            isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
          )}
        >
          {sidebarContent}
        </div>
      </div>

      {/* 3. SIDEBAR DESKTOP STATIQUE & FIXE À L'ÉCRAN (Affichée sur écrans >= 1024px) */}
      <aside className="hidden lg:flex w-64 bg-white border-r border-[#E2E8F0] flex-col shrink-0 lg:sticky lg:top-0 lg:h-screen lg:overflow-y-auto">
        {sidebarContent}
      </aside>
    </>
  );
}
