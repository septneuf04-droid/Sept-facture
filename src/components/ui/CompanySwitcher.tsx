"use client";

import React, { useState, useRef, useEffect } from "react";
import { ChevronDown, Plus, Check, ArrowLeft, Building2 } from "lucide-react";
import { useAppStore } from "@/lib/store";
import { PLANS } from "@/lib/plans";
import { cn } from "@/lib/utils";
import { toast } from "@/lib/toast";

export function CompanySwitcher() {
  const [isOpen, setIsOpen] = useState(false);
  const [isAddingCompany, setIsAddingCompany] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const {
    companies,
    activeCompanyId,
    setActiveCompanyId,
    addCompany,
    subscription,
  } = useAppStore();

  const activeCompany =
    companies.find((c) => c.id === activeCompanyId) || companies[0];

  const [newCompanyName, setNewCompanyName] = useState("");
  const [newCity, setNewCity] = useState("Kolwezi");
  const [newCurrency, setNewCurrency] = useState<"USD" | "CDF">("USD");

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setIsAddingCompany(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleCreateCompany = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCompanyName.trim()) return;

    const success = addCompany({
      name: newCompanyName.trim(),
      tagline: "Entreprise commerciale",
      city: newCity,
      address: `${newCity}, RDC`,
      phone: "+243 976 208 355",
      email: `contact@${newCompanyName.toLowerCase().replace(/\s+/g, "")}.cd`,
      nif: "A" + Math.floor(1000000 + Math.random() * 9000000) + "X",
      rccm: "CD/KIN/RCCM/26-B-001",
      idNat: "01-83-N00000",
      defaultCurrency: newCurrency,
      exchangeRate: 2850,
      exchangeRateUpdatedAt: new Date().toISOString().split("T")[0],
      defaultVatRate: 16,
      invoicePrefix: newCompanyName.slice(0, 3).toUpperCase(),
      paymentTermsDays: 30,
    });

    if (success) {
      toast.success(`Entreprise ${newCompanyName} créée avec succès !`);
      setNewCompanyName("");
      setIsAddingCompany(false);
      setIsOpen(false);
    } else {
      toast.error("Erreur lors de la création de l'entreprise.");
    }
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => {
          setIsOpen(!isOpen);
          setIsAddingCompany(false);
        }}
        aria-expanded={isOpen}
        aria-label="Changer d'entreprise"
        className="group flex items-center gap-2 pl-1.5 pr-2.5 py-1 rounded-xl sm:rounded-2xl bg-white hover:bg-emerald-50/40 border border-neutral-200/90 hover:border-emerald-300/80 shadow-2xs transition-all text-left min-h-[38px]"
      >
        <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg sm:rounded-xl bg-gradient-to-br from-[#4F46E5] to-[#4338CA] text-white flex items-center justify-center text-[11px] font-black shadow-xs shrink-0">
          {activeCompany.name.slice(0, 2).toUpperCase()}
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-1.5">
            <span className="text-xs font-bold text-neutral-900 leading-tight truncate max-w-[85px] sm:max-w-[190px]">
              {activeCompany.name}
            </span>
            <span className="hidden sm:inline-block px-1.5 py-0.5 rounded-md bg-emerald-50 text-[#1C184B] border border-emerald-200/70 text-[10px] font-mono font-bold">
              {activeCompany.defaultCurrency}
            </span>
          </div>
          <div className="hidden sm:block text-[11px] text-neutral-500 font-medium truncate">
            {activeCompany.city}
          </div>
        </div>
        <ChevronDown
          className={cn(
            "w-3.5 h-3.5 text-neutral-400 group-hover:text-[#5B64E0] transition-transform shrink-0",
            isOpen && "rotate-180 text-[#5B64E0]"
          )}
          aria-hidden="true"
        />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-[min(20rem,calc(100vw-1.5rem))] bg-white rounded-2xl p-3 shadow-xl border border-neutral-200/90 z-50 animate-in fade-in zoom-in-95 duration-150">
          {!isAddingCompany ? (
            <>
              <div className="px-2.5 py-1.5 mb-1.5 text-[10px] font-bold text-neutral-500 uppercase tracking-wider flex items-center justify-between border-b border-neutral-100">
                <span className="flex items-center gap-1.5">
                  <Building2 className="w-3.5 h-3.5 text-[#5B64E0]" aria-hidden="true" />
                  Mes Entreprises
                </span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-[#1C184B] font-bold">
                  {companies.length}
                </span>
              </div>

              <div className="space-y-1 max-h-60 overflow-y-auto">
                {companies.map((company) => {
                  const isSelected = company.id === activeCompany.id;
                  return (
                    <button
                      key={company.id}
                      type="button"
                      onClick={() => {
                        setActiveCompanyId(company.id);
                        setIsOpen(false);
                        toast.info(`Entreprise active : ${company.name}`);
                      }}
                      className={cn(
                        "w-full flex items-center justify-between p-2.5 rounded-xl text-left transition-colors border",
                        isSelected
                          ? "bg-emerald-50/70 border-emerald-200/80 text-[#1C184B] font-bold"
                          : "border-transparent text-neutral-700 hover:bg-neutral-50"
                      )}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div
                          className={cn(
                            "w-7 h-7 rounded-lg flex items-center justify-center shrink-0 text-xs font-bold border",
                            isSelected
                              ? "bg-[#7C85FF] text-[#1C184B] border-[#7C85FF]"
                              : "bg-neutral-100 text-neutral-700 border-neutral-200"
                          )}
                        >
                          {company.name.slice(0, 1).toUpperCase()}
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs truncate">{company.name}</div>
                          <div className="text-[11px] text-neutral-500 font-normal truncate">
                            {company.city} • 1 $ = {company.exchangeRate} FC
                          </div>
                        </div>
                      </div>
                      {isSelected && (
                        <Check className="w-4 h-4 text-[#5B64E0] shrink-0" aria-hidden="true" />
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="my-2 border-t border-neutral-100" />

              <button
                type="button"
                onClick={() => setIsAddingCompany(true)}
                className="w-full flex items-center justify-center gap-1.5 p-2.5 text-xs text-[#1C184B] bg-emerald-50 hover:bg-emerald-100 rounded-xl transition-colors font-bold"
              >
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Ajouter une entreprise</span>
              </button>
            </>
          ) : (
            /* Formulaire intégré dans le menu (Zéro popup) */
            <form onSubmit={handleCreateCompany} className="space-y-3 p-1 text-xs animate-in fade-in duration-150">
              <div className="flex items-center justify-between pb-1 border-b border-neutral-100 dark:border-neutral-800">
                <button
                  type="button"
                  onClick={() => setIsAddingCompany(false)}
                  className="flex items-center gap-1.5 text-neutral-500 hover:text-neutral-900 dark:hover:text-white text-[11px] font-semibold"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Retour</span>
                </button>
                <span className="text-[11px] font-bold text-[#0F172A] dark:text-white">Nouvelle structure</span>
              </div>

              <div className="notched-input-group">
                <label className="notched-label">Nom commercial *</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Kinshasa Digital SARL"
                  value={newCompanyName}
                  onChange={(e) => setNewCompanyName(e.target.value)}
                  className="notched-input"
                  autoFocus
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="notched-input-group">
                  <label className="notched-label">Ville</label>
                  <select
                    value={newCity}
                    onChange={(e) => setNewCity(e.target.value)}
                    className="notched-input bg-white dark:bg-[#0F172A]"
                  >
                    <option value="Kolwezi">Kolwezi</option>
                    <option value="Kinshasa">Kinshasa</option>
                    <option value="Lubumbashi">Lubumbashi</option>
                    <option value="Goma">Goma</option>
                    <option value="Matadi">Matadi</option>
                  </select>
                </div>
                <div className="notched-input-group">
                  <label className="notched-label">Devise</label>
                  <select
                    value={newCurrency}
                    onChange={(e) => setNewCurrency(e.target.value as "USD" | "CDF")}
                    className="notched-input bg-white dark:bg-[#0F172A]"
                  >
                    <option value="USD">USD ($)</option>
                    <option value="CDF">CDF (FC)</option>
                  </select>
                </div>
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddingCompany(false)}
                  className="px-3 py-1.5 rounded-lg border border-neutral-200 dark:border-neutral-700 text-neutral-600 dark:text-neutral-300 font-semibold text-[11px]"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="px-3.5 py-1.5 rounded-lg bg-[#7C85FF] hover:bg-[#6B74F5] text-[#1C184B] font-bold text-[11px] shadow-sm shadow-[#7C85FF]/25"
                >
                  Créer
                </button>
              </div>
            </form>
          )}
        </div>
      )}
    </div>
  );
}
