"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  Plus,
  ArrowUp,
  FileText,
  Clock,
  AlertTriangle,
  TrendingUp,
  CheckCircle2,
  Eye,
  ArrowRight,
  BarChart3,
  PieChart,
} from "lucide-react";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Money } from "@/components/ui/Money";
import { useAppStore } from "@/lib/store";
import { getDashboardStats } from "@/lib/data/dashboard";
import { getInvoices } from "@/lib/data/invoices";
import { getPayments } from "@/lib/data/payments";
import { getActiveCompany } from "@/lib/data/companies";
import { Currency, convertCurrency, formatMoney } from "@/lib/money";
import { formatDate, cn } from "@/lib/utils";
import { useHydrated } from "@/lib/useHydrated";
import { DashboardSkeleton } from "@/components/ui/Skeleton";

const MONTH_LABELS = [
  "Jan",
  "Fév",
  "Mar",
  "Avr",
  "Mai",
  "Juin",
  "Juil",
  "Août",
  "Sep",
  "Oct",
  "Nov",
  "Déc",
];

export default function DashboardPage() {
  const [activeCurrencyTab, setActiveCurrencyTab] = useState<Currency>("CDF");
  const mounted = useHydrated();

  // S'abonner aux changements du store pour recalculer en direct
  useAppStore((s) => s.invoices);
  useAppStore((s) => s.payments);
  useAppStore((s) => s.activeCompanyId);

  const company = getActiveCompany();
  const stats = getDashboardStats(activeCurrencyTab);
  const allInvoices = getInvoices();
  const allPayments = getPayments();

  // Données dynamiques du graphique mensuel (6 derniers mois)
  const monthlyChartData = useMemo(() => {
    const map = new Map<string, { label: string; invoiced: number; collected: number }>();
    const now = new Date();

    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
      map.set(key, {
        label: MONTH_LABELS[d.getMonth()],
        invoiced: 0,
        collected: 0,
      });
    }

    for (const inv of allInvoices) {
      if (inv.status === "cancelled" || !inv.issueDate) continue;
      const key = inv.issueDate.slice(0, 7);
      const bucket = map.get(key);
      if (bucket) {
        bucket.invoiced += convertCurrency(
          inv.total,
          inv.currency,
          activeCurrencyTab,
          company.exchangeRate
        );
        bucket.collected += convertCurrency(
          inv.amountPaid,
          inv.currency,
          activeCurrencyTab,
          company.exchangeRate
        );
      }
    }

    const rows = Array.from(map.values());
    const maxVal = Math.max(1, ...rows.map((r) => Math.max(r.invoiced, r.collected)));
    return { rows, maxVal };
  }, [allInvoices, activeCurrencyTab, company.exchangeRate]);

  // Répartition des factures par statut
  const statusBreakdown = useMemo(() => {
    const counts = { paid: 0, sent: 0, draft: 0, overdue: 0 };
    for (const inv of allInvoices) {
      if (inv.status === "paid") counts.paid++;
      else if (inv.status === "sent") counts.sent++;
      else if (inv.status === "draft") counts.draft++;
      else if (inv.status === "overdue") counts.overdue++;
    }
    const total = Math.max(1, counts.paid + counts.sent + counts.draft + counts.overdue);

    return [
      {
        key: "paid",
        label: "Payées",
        count: counts.paid,
        pct: Math.round((counts.paid / total) * 100),
        barClass: "bg-[#7C85FF]",
        textClass: "text-[#1C184B]",
      },
      {
        key: "sent",
        label: "Envoyées",
        count: counts.sent,
        pct: Math.round((counts.sent / total) * 100),
        barClass: "bg-sky-500",
        textClass: "text-sky-700",
      },
      {
        key: "draft",
        label: "Brouillons",
        count: counts.draft,
        pct: Math.round((counts.draft / total) * 100),
        barClass: "bg-neutral-400",
        textClass: "text-neutral-600",
      },
      {
        key: "overdue",
        label: "En retard",
        count: counts.overdue,
        pct: Math.round((counts.overdue / total) * 100),
        barClass: "bg-rose-500",
        textClass: "text-rose-700",
      },
    ];
  }, [allInvoices]);

  if (!mounted) {
    return <DashboardSkeleton />;
  }

  return (
    <div className="flex-1 p-4 sm:p-6 lg:p-9 space-y-5 sm:space-y-7 overflow-y-auto">
      {/* Header & Fil d'Ariane */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-white via-white to-emerald-50/70 border border-neutral-200/80 shadow-2xs">
        <div className="space-y-1">
          <div className="flex items-center gap-1.5 text-xs text-neutral-500 font-medium">
            <span>Dashboard</span>
            <span aria-hidden="true">&gt;</span>
            <span className="text-neutral-800 font-semibold truncate max-w-[240px]">
              {company.name}
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-[#0F172A] tracking-tight">
            Dashboard Financier
          </h1>
          <p className="text-xs sm:text-sm text-neutral-600">
            Suivi en temps réel en CDF & USD (1 $ = {company.exchangeRate} FC)
          </p>
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          <div
            role="group"
            aria-label="Devise d'affichage du dashboard"
            className="flex p-1 bg-neutral-100 rounded-xl text-xs font-semibold border border-neutral-200/70"
          >
            <button
              type="button"
              aria-pressed={activeCurrencyTab === "CDF"}
              onClick={() => setActiveCurrencyTab("CDF")}
              className={cn(
                "px-3 py-1.5 rounded-lg transition-colors",
                activeCurrencyTab === "CDF"
                  ? "bg-white text-[#1C184B] shadow-xs font-bold"
                  : "text-neutral-600 hover:text-neutral-900"
              )}
            >
              CDF (FC)
            </button>
            <button
              type="button"
              aria-pressed={activeCurrencyTab === "USD"}
              onClick={() => setActiveCurrencyTab("USD")}
              className={cn(
                "px-3 py-1.5 rounded-lg transition-colors",
                activeCurrencyTab === "USD"
                  ? "bg-white text-[#1C184B] shadow-xs font-bold"
                  : "text-neutral-600 hover:text-neutral-900"
              )}
            >
              USD ($)
            </button>
          </div>

          <Link
            href="/invoices/new"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#7C85FF] hover:bg-[#6B74F5] text-[#1C184B] text-xs sm:text-sm font-bold shadow-sm shadow-[#7C85FF]/25 active:scale-95 transition-all whitespace-nowrap"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            <span>Créer Facture</span>
          </Link>
        </div>
      </div>

      {/* 4 KPI Cards (2x2 sur mobile et 4 colonnes sur desktop) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
        <div className="border border-neutral-200/90 border-t-2 border-t-[#4F46E5] rounded-2xl p-4 sm:p-5 bg-white space-y-2 shadow-2xs">
          <div className="flex justify-between items-center text-xs text-neutral-600 font-medium">
            <span className="truncate">Total Facturé</span>
            <span className="p-1.5 rounded-lg bg-emerald-50 text-[#5B64E0]" aria-hidden="true">
              <FileText className="w-4 h-4" />
            </span>
          </div>
          <div className="text-base sm:text-xl font-bold text-[#0F172A] truncate">
            <Money amount={stats.totalInvoiced} currency={activeCurrencyTab} size="xl" />
          </div>
          <div className="text-xs text-[#1C184B] font-semibold flex items-center gap-1 truncate">
            <TrendingUp className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{allInvoices.length} factures</span>
          </div>
        </div>

        <div className="border border-neutral-200/90 border-t-2 border-t-teal-500 rounded-2xl p-4 sm:p-5 bg-white space-y-2 shadow-2xs">
          <div className="flex justify-between items-center text-xs text-neutral-600 font-medium">
            <span className="truncate">Encaissé</span>
            <span className="p-1.5 rounded-lg bg-teal-50 text-teal-600" aria-hidden="true">
              <CheckCircle2 className="w-4 h-4" />
            </span>
          </div>
          <div className="text-base sm:text-xl font-bold text-[#0F172A] truncate">
            <Money amount={stats.totalCollected} currency={activeCurrencyTab} size="xl" />
          </div>
          <div className="text-xs text-teal-700 font-medium truncate">
            Recouvrement : <span className="font-bold">{stats.collectionRate}%</span>
          </div>
        </div>

        <div className="border border-neutral-200/90 border-t-2 border-t-amber-500 rounded-2xl p-4 sm:p-5 bg-white space-y-2 shadow-2xs">
          <div className="flex justify-between items-center text-xs text-neutral-600 font-medium">
            <span className="truncate">En Attente</span>
            <span className="p-1.5 rounded-lg bg-amber-50 text-amber-600" aria-hidden="true">
              <Clock className="w-4 h-4" />
            </span>
          </div>
          <div className="text-base sm:text-xl font-bold text-[#0F172A] truncate">
            <Money amount={stats.totalPending} currency={activeCurrencyTab} size="xl" />
          </div>
          <div className="text-xs text-amber-700 font-semibold truncate">
            {stats.openCount} en cours
          </div>
        </div>

        <div className="border border-neutral-200/90 border-t-2 border-t-rose-500 rounded-2xl p-4 sm:p-5 bg-white space-y-2 shadow-2xs">
          <div className="flex justify-between items-center text-xs text-rose-700 font-medium">
            <span className="truncate">Échu / Retard</span>
            <span className="p-1.5 rounded-lg bg-rose-50 text-rose-600" aria-hidden="true">
              <AlertTriangle className="w-4 h-4" />
            </span>
          </div>
          <div className="text-base sm:text-xl font-bold text-[#0F172A] truncate">
            <Money amount={stats.overdueAmount} currency={activeCurrencyTab} size="xl" />
          </div>
          <div className="text-xs text-rose-700 font-semibold truncate">
            {stats.overdueCount} facture(s)
          </div>
        </div>
      </div>

      {/* Section Graphiques Analytiques (100% React + Tailwind) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6">
        {/* Graphique 1 : Évolution Facturé vs Encaissé sur 6 mois */}
        <section
          aria-label="Graphique d'activité mensuelle"
          className="lg:col-span-2 border border-neutral-200/90 rounded-2xl p-5 sm:p-6 bg-white shadow-2xs space-y-5"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-xl bg-emerald-50 text-[#5B64E0] flex items-center justify-center shrink-0">
                <BarChart3 className="w-4 h-4" aria-hidden="true" />
              </span>
              <div>
                <h2 className="text-sm font-bold text-[#0F172A]">
                  Activité sur 6 mois ({activeCurrencyTab})
                </h2>
                <p className="text-xs text-neutral-500">
                  Comparatif mensuel entre montants facturés et encaissés
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 text-xs font-medium text-neutral-600">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-slate-300" aria-hidden="true" />
                Facturé
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-[#7C85FF]" aria-hidden="true" />
                Encaissé
              </span>
            </div>
          </div>

          {/* Barres comparatives */}
          <div className="grid grid-cols-6 gap-2 sm:gap-4 pt-2 h-48 items-end border-b border-neutral-200/80 pb-3">
            {monthlyChartData.rows.map((row) => {
              const invPct = Math.max(4, Math.round((row.invoiced / monthlyChartData.maxVal) * 100));
              const colPct = Math.max(4, Math.round((row.collected / monthlyChartData.maxVal) * 100));

              return (
                <div key={row.label} className="flex flex-col items-center h-full justify-end gap-2 group">
                  <div className="w-full flex items-end justify-center gap-1.5 h-36">
                    <div
                      title={`Facturé (${row.label}) : ${formatMoney(row.invoiced, activeCurrencyTab)}`}
                      style={{ height: `${row.invoiced > 0 ? invPct : 4}%` }}
                      className="w-3 sm:w-4 rounded-t-md bg-slate-300/90 group-hover:bg-slate-400 transition-all"
                    />
                    <div
                      title={`Encaissé (${row.label}) : ${formatMoney(row.collected, activeCurrencyTab)}`}
                      style={{ height: `${row.collected > 0 ? colPct : 4}%` }}
                      className="w-3 sm:w-4 rounded-t-md bg-[#7C85FF] group-hover:bg-[#6B74F5] transition-all"
                    />
                  </div>
                  <span className="text-[11px] font-semibold text-neutral-600">
                    {row.label}
                  </span>
                </div>
              );
            })}
          </div>
        </section>

        {/* Graphique 2 : Répartition par statut & Taux de recouvrement */}
        <section
          aria-label="Répartition des factures par statut"
          className="border border-neutral-200/90 rounded-2xl p-5 sm:p-6 bg-white shadow-2xs space-y-5"
        >
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-xl bg-emerald-50 text-[#5B64E0] flex items-center justify-center shrink-0">
              <PieChart className="w-4 h-4" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-sm font-bold text-[#0F172A]">
                Répartition des statuts
              </h2>
              <p className="text-xs text-neutral-500">
                Performance d&apos;encaissement globale
              </p>
            </div>
          </div>

          {/* Barre de recouvrement */}
          <div className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-200/70 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-neutral-700">Taux de recouvrement</span>
              <span className="font-mono font-black text-[#1C184B]">{stats.collectionRate}%</span>
            </div>
            <div className="w-full h-2.5 rounded-full bg-neutral-200 overflow-hidden">
              <div
                style={{ width: `${Math.min(100, stats.collectionRate)}%` }}
                className="h-full rounded-full bg-[#7C85FF] transition-all duration-300"
              />
            </div>
          </div>

          {/* Détail par statut */}
          <div className="space-y-3">
            {statusBreakdown.map((item) => (
              <div key={item.key} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-neutral-700">{item.label}</span>
                  <span className={cn("font-mono font-bold", item.textClass)}>
                    {item.count} ({item.pct}%)
                  </span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-neutral-100 overflow-hidden">
                  <div
                    style={{ width: `${item.pct}%` }}
                    className={cn("h-full rounded-full transition-all duration-300", item.barClass)}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Main Grid : Invoices & Recent Transactions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6">
        {/* Colonne Gauche (2/3) : Factures récentes */}
        <div className="lg:col-span-2 border border-neutral-200/90 rounded-2xl p-5 bg-white shadow-2xs space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-neutral-100">
            <div>
              <h2 className="text-sm font-bold text-[#0F172A]">
                Factures Récentes
              </h2>
              <p className="text-xs text-neutral-500">
                Dernières émissions et règlements
              </p>
            </div>
            <Link
              href="/invoices"
              className="text-xs font-semibold text-[#1C184B] hover:underline flex items-center gap-1"
            >
              <span>Voir tout</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          {/* VUE MOBILE */}
          <div className="md:hidden space-y-2.5">
            {allInvoices.slice(0, 5).map((inv) => (
              <Link
                key={inv.id}
                href={`/invoices/${inv.id}`}
                className="block p-3 rounded-xl border border-neutral-200/80 bg-neutral-50/60 hover:border-emerald-300 transition-colors"
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="font-mono font-bold text-xs text-neutral-900">
                    {inv.number || "BROUILLON"}
                  </span>
                  <StatusBadge status={inv.status} size="sm" />
                </div>
                <div className="text-xs font-medium text-neutral-800 truncate mb-1">
                  {inv.client?.name || "Client"}
                </div>
                <div className="flex items-center justify-between text-[11px] text-neutral-500 pt-1 border-t border-neutral-200/60">
                  <span>Échéance : {formatDate(inv.dueDate)}</span>
                  <span className="font-bold text-neutral-900 text-xs">
                    {formatMoney(inv.total, inv.currency || activeCurrencyTab)}
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {/* VUE DESKTOP */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-neutral-100 text-neutral-500 text-[11px] font-semibold">
                  <th className="py-2.5">N° Facture</th>
                  <th className="py-2.5">Client</th>
                  <th className="py-2.5">Échéance</th>
                  <th className="py-2.5">Statut</th>
                  <th className="py-2.5 text-right">Montant</th>
                  <th className="py-2.5 text-center">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100">
                {allInvoices.slice(0, 5).map((inv) => (
                  <tr key={inv.id} className="hover:bg-neutral-50/70 transition-colors">
                    <td className="py-3 font-mono font-semibold text-neutral-800">
                      <Link href={`/invoices/${inv.id}`} className="hover:text-[#1C184B]">
                        {inv.number || "BROUILLON"}
                      </Link>
                    </td>
                    <td className="py-3 font-semibold text-neutral-900">
                      {inv.client?.name || "Client"}
                    </td>
                    <td className="py-3 text-neutral-600">
                      {formatDate(inv.dueDate)}
                    </td>
                    <td className="py-3">
                      <StatusBadge status={inv.status} size="sm" />
                    </td>
                    <td className="py-3 text-right font-bold text-neutral-900">
                      {formatMoney(inv.total, inv.currency || activeCurrencyTab)}
                    </td>
                    <td className="py-3 text-center">
                      <Link
                        href={`/invoices/${inv.id}`}
                        className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-neutral-200 hover:bg-neutral-50 text-neutral-600"
                        title="Consulter"
                        aria-label={`Consulter la facture ${inv.number || "brouillon"}`}
                      >
                        <Eye className="w-4 h-4" aria-hidden="true" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Colonne Droite (1/3) : Transactions Récentes */}
        <div className="border border-neutral-200/90 rounded-2xl p-5 bg-white shadow-2xs space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-neutral-100">
            <div>
              <h2 className="text-sm font-bold text-[#0F172A]">
                Règlements Récents
              </h2>
              <p className="text-xs text-neutral-500">
                Virements & Mobile Money
              </p>
            </div>
            <Link
              href="/payments"
              className="text-xs font-semibold text-[#1C184B] hover:underline"
            >
              Tous →
            </Link>
          </div>

          <div className="space-y-2.5">
            {allPayments.slice(0, 4).map((p) => (
              <div
                key={p.id}
                className="flex items-center justify-between p-3 rounded-xl border border-neutral-200/70 bg-neutral-50/60"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-8 h-8 rounded-lg bg-emerald-50 text-[#5B64E0] flex items-center justify-center shrink-0">
                    <ArrowUp className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-neutral-800 truncate">
                      {p.clientName}
                    </div>
                    <div className="text-[11px] text-neutral-500 capitalize truncate">
                      {p.method.replace("_", " ")} • {formatDate(p.paidOn)}
                    </div>
                  </div>
                </div>
                <div className="text-right shrink-0 pl-2">
                  <span className="text-xs font-bold text-[#1C184B] block">
                    {formatMoney(p.amount, p.currency || activeCurrencyTab)}
                  </span>
                  <span className="text-[10px] text-neutral-500 font-mono">
                    {p.reference.slice(0, 10)}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-2">
            <Link
              href="/invoices/new"
              className="w-full py-2.5 rounded-xl border border-dashed border-neutral-300 text-xs font-semibold text-neutral-700 hover:text-[#1C184B] hover:border-[#7C85FF] transition-colors flex items-center justify-center gap-1.5"
            >
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Créer une Facture</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
