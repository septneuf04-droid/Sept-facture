"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  Download,
  Send,
  Trash2,
  Check,
  FileText,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Edit,
  RefreshCw,
  ChevronDown,
  Mail,
  Printer,
  Loader2,
  MessageCircle,
  Building2,
  UserCheck,
} from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { useAppStore } from "@/lib/store";
import { getInvoiceById, updateInvoiceStatusData, deleteInvoiceData } from "@/lib/data/invoices";
import { getActiveCompany } from "@/lib/data/companies";
import { formatMoney } from "@/lib/money";
import { formatDate } from "@/lib/utils";
import { InvoiceStatus } from "@/lib/types";
import { cn } from "@/lib/utils";
import { toast } from "@/lib/toast";
import { useHydrated } from "@/lib/useHydrated";
import { downloadInvoicePdf } from "@/lib/pdf";
import { InvoiceDetailSkeleton } from "@/components/ui/Skeleton";
import { WhatsAppInvoiceModal } from "@/components/invoices/WhatsAppInvoiceModal";

export default function InvoiceDetailPage() {
  const params = useParams();
  const router = useRouter();
  const invoiceId = params?.id as string;

  const mounted = useHydrated();
  const [showStatusDropdown, setShowStatusDropdown] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  const [showWhatsAppModal, setShowWhatsAppModal] = useState(false);

  const { invoices } = useAppStore();

  const company = getActiveCompany();
  const invoice = getInvoiceById(invoiceId);

  if (!mounted || !invoice) {
    return <InvoiceDetailSkeleton />;
  }

  const client = invoice.client;
  const invoiceVatRate = invoice.items[0]?.vatRate ?? company.defaultVatRate ?? 16;

  const handleDownloadPdf = async () => {
    setIsGeneratingPdf(true);
    toast.info("Génération du document PDF...");
    try {
      const filename = invoice.number ? `facture-${invoice.number}` : `facture-brouillon-${invoice.id}`;
      const success = await downloadInvoicePdf("invoice-document", filename);
      if (success) {
        toast.success("Facture PDF téléchargée !");
      } else {
        toast.error("Échec de la génération PDF");
      }
    } catch {
      toast.error("Une erreur est survenue lors du téléchargement");
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleChangeStatus = (newStatus: InvoiceStatus) => {
    const res = updateInvoiceStatusData(invoice.id, newStatus);
    if (res.success) {
      toast.success(`Statut mis à jour : ${newStatus}`);
      setShowStatusDropdown(false);
    } else {
      toast.error(res.error || "Erreur lors de la mise à jour");
    }
  };

  const handleConfirmDelete = () => {
    deleteInvoiceData(invoice.id);
    toast.success("Facture supprimée");
    router.push("/invoices");
  };

  return (
    <div className="flex-1 p-4 sm:p-6 lg:p-8 space-y-5 sm:space-y-6 overflow-y-auto bg-white dark:bg-[#0F172A] transition-colors">
      {/* Fil d'Ariane & Barre d'actions supérieure */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#F1F5F9] dark:border-[#1E293B]">
        <div className="flex items-center gap-3">
          <Link
            href="/invoices"
            className="w-9 h-9 rounded-xl border border-[#E2E8F0] dark:border-[#334155] bg-white dark:bg-[#1E293B] hover:bg-neutral-50 dark:hover:bg-neutral-800 flex items-center justify-center text-neutral-600 dark:text-neutral-300 transition-colors shadow-2xs"
            title="Retour à la liste des factures"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <div className="flex items-center gap-1.5 text-xs text-neutral-400 font-medium mb-0.5">
              <Link href="/invoices" className="hover:text-neutral-700 dark:hover:text-neutral-200">
                Factures
              </Link>
              <span>&gt;</span>
              <span className="text-neutral-700 dark:text-neutral-300 font-semibold">
                {invoice.number || "Détail Brouillon"}
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-[#0F172A] dark:text-white tracking-tight flex items-center gap-2.5">
              <span>{invoice.number || "Facture Brouillon"}</span>
              <StatusBadge status={invoice.status} />
            </h1>
          </div>
        </div>

        {/* 3 Boutons d'Action requis : Changer Statut (Popover inline), Modifier, Supprimer (Inline confirm) */}
        <div className="flex items-center gap-2 sm:gap-2.5 flex-wrap">
          {/* Menu déroulant Popover inline pour le statut */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowStatusDropdown(!showStatusDropdown)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#E2E8F0] dark:border-[#334155] bg-white dark:bg-[#1E293B] hover:bg-neutral-50 dark:hover:bg-neutral-800 text-xs font-semibold text-neutral-700 dark:text-neutral-200 shadow-2xs transition-colors"
            >
              <RefreshCw className={cn("w-3.5 h-3.5 text-[#5B64E0] dark:text-[#4ADE80] transition-transform", showStatusDropdown && "rotate-180")} />
              <span>Changer le statut</span>
              <ChevronDown className="w-3.5 h-3.5 text-neutral-400" />
            </button>

            {showStatusDropdown && (
              <>
                <div
                  className="fixed inset-0 z-20"
                  onClick={() => setShowStatusDropdown(false)}
                />
                <div className="absolute right-0 top-full mt-1.5 w-64 bg-white dark:bg-[#1E293B] rounded-2xl shadow-xl border border-[#E2E8F0] dark:border-[#334155] p-1.5 z-30 space-y-1 animate-in fade-in zoom-in-95 duration-150">
                  <div className="px-3 py-1.5 text-[10px] font-bold text-neutral-400 dark:text-neutral-500 uppercase tracking-wider border-b border-neutral-100 dark:border-neutral-800/80">
                    Nouveau statut
                  </div>
                  {[
                    { id: "draft", desc: "Non encore émise" },
                    { id: "sent", desc: "Transmise au client" },
                    { id: "paid", desc: "Règlement intégral" },
                    { id: "overdue", desc: "Échéance dépassée" },
                  ].map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => handleChangeStatus(s.id as InvoiceStatus)}
                      className={cn(
                        "w-full flex items-center justify-between p-2 rounded-xl text-left text-xs transition-colors",
                        invoice.status === s.id
                          ? "bg-emerald-50 dark:bg-emerald-950/60 font-bold text-[#5B64E0] dark:text-[#4ADE80]"
                          : "hover:bg-neutral-50 dark:hover:bg-neutral-800 text-neutral-700 dark:text-neutral-300"
                      )}
                    >
                      <div className="flex items-center gap-2">
                        <StatusBadge status={s.id as InvoiceStatus} size="sm" />
                        <span className="text-[11px] text-neutral-400">{s.desc}</span>
                      </div>
                      {invoice.status === s.id && (
                        <Check className="w-3.5 h-3.5 text-[#5B64E0] dark:text-[#4ADE80]" />
                      )}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Bouton Envoyer par WhatsApp */}
          <button
            type="button"
            onClick={() => setShowWhatsAppModal(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#25D366] hover:bg-[#20ba5a] text-white text-xs font-bold shadow-sm shadow-emerald-500/25 active:scale-95 transition-all"
            title="Transmettre la facture au client via WhatsApp"
          >
            <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
            <span>WhatsApp</span>
          </button>

          {/* Bouton Télécharger PDF (Client-side A4 direct) */}
          <button
            type="button"
            disabled={isGeneratingPdf}
            onClick={handleDownloadPdf}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#7C85FF] hover:bg-[#6B74F5] text-[#1C184B] text-xs font-bold shadow-sm shadow-[#7C85FF]/25 active:scale-95 transition-all disabled:opacity-60"
            title="Télécharger la facture en document PDF officiel"
          >
            {isGeneratingPdf ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Download className="w-3.5 h-3.5" />
            )}
            <span>{isGeneratingPdf ? "Création..." : "Télécharger PDF"}</span>
          </button>

          {/* Bouton Imprimer */}
          <button
            type="button"
            onClick={handlePrint}
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#E2E8F0] dark:border-[#334155] bg-white dark:bg-[#1E293B] hover:bg-neutral-50 dark:hover:bg-neutral-800 text-xs font-semibold text-neutral-700 dark:text-neutral-200 shadow-2xs transition-colors"
            title="Imprimer directement"
          >
            <Printer className="w-3.5 h-3.5 text-neutral-500" />
            <span>Imprimer</span>
          </button>

          {/* Bouton Modifier (formulaire pré-rempli) */}
          <Link
            href={`/invoices/${invoice.id}/edit`}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 hover:bg-blue-100 text-[#5B64E0] dark:text-[#4ADE80] text-xs font-bold transition-colors"
          >
            <Edit className="w-3.5 h-3.5" />
            <span>Modifier</span>
          </Link>

          {/* Bouton Supprimer avec confirmation inline professionnelle */}
          {isDeleting ? (
            <div className="inline-flex items-center gap-1.5 animate-in fade-in duration-150">
              <button
                type="button"
                onClick={handleConfirmDelete}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition-all shadow-sm"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Confirmer</span>
              </button>
              <button
                type="button"
                onClick={() => setIsDeleting(false)}
                className="px-2.5 py-2 rounded-xl border border-[#E2E8F0] dark:border-[#334155] text-neutral-500 hover:bg-neutral-50 dark:hover:bg-neutral-800 text-xs font-medium"
              >
                Annuler
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setIsDeleting(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-rose-200 dark:border-rose-900/60 bg-white dark:bg-[#1E293B] text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 text-xs font-semibold transition-colors shadow-2xs"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Supprimer</span>
            </button>
          )}
        </div>
      </div>

      {/* FEUILLE DE FACTURE BLANCHE OFFICIELLE (Style A4 Corporate) */}
      <div
        id="invoice-document"
        className="max-w-4xl mx-auto bg-white text-neutral-800 rounded-2xl shadow-paper border border-neutral-200/90 overflow-hidden text-xs"
      >
        {/* Bandeau d'accentuation supérieur */}
        <div className="h-2 bg-gradient-to-r from-[#4F46E5] via-[#4338CA] to-[#0F766E]" />

        <div className="p-6 sm:p-10 space-y-8">
          {/* Entête du document */}
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6 pb-6 border-b border-neutral-200/80">
            <div className="space-y-3">
              <BrandLogo size="lg" subtitle={company.tagline || "Facturation & Gestion"} />
              <div className="space-y-0.5 text-[11px] text-neutral-600">
                <p className="font-bold text-neutral-900 text-xs">{company.name}</p>
                <p>{company.address}, {company.city}</p>
                <p className="font-mono text-neutral-500">
                  {company.phone} • {company.email}
                </p>
              </div>
            </div>

            <div className="sm:text-right space-y-2.5">
              <div className="text-2xl sm:text-3xl font-black text-[#0F172A] tracking-tight">
                FACTURE
              </div>
              <div className="flex sm:justify-end items-center gap-2">
                <span className="font-mono font-bold px-3 py-1 rounded-lg bg-emerald-50 text-[#1C184B] border border-emerald-200/70 text-xs">
                  {invoice.number || "BROUILLON"}
                </span>
                <StatusBadge status={invoice.status} size="sm" />
              </div>
              <p className="text-[11px] text-neutral-500">
                Émise le <strong className="text-neutral-800">{formatDate(invoice.issueDate)}</strong> • Échéance <strong className="text-neutral-800">{formatDate(invoice.dueDate)}</strong>
              </p>
            </div>
          </div>

          {/* Objet + Coordonnées Émetteur & Client */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-xs">
            {/* Émetteur (Fiscalité RDC) */}
            <div className="p-4 rounded-xl bg-neutral-50/90 border border-neutral-200/70 space-y-1.5">
              <span className="inline-flex items-center gap-1.5 text-[10px] uppercase font-bold text-neutral-500 tracking-wider">
                <Building2 className="w-3 h-3 text-[#5B64E0]" aria-hidden="true" />
                Identifiants Émetteur
              </span>
              <div className="font-bold text-[#0F172A] text-sm">{company.name}</div>
              <div className="grid grid-cols-1 gap-0.5 text-[11px] text-neutral-600 font-mono pt-1">
                <span>NIF : <strong className="text-neutral-800">{company.nif || "-"}</strong></span>
                <span>RCCM : <strong className="text-neutral-800">{company.rccm || "-"}</strong></span>
                <span>Id. Nat. : <strong className="text-neutral-800">{company.idNat || "-"}</strong></span>
              </div>
            </div>

            {/* Destinataire */}
            <div className="p-4 rounded-xl bg-emerald-50/35 border border-emerald-200/60 space-y-1.5">
              <span className="inline-flex items-center gap-1.5 text-[10px] uppercase font-bold text-[#1C184B] tracking-wider">
                <UserCheck className="w-3 h-3" aria-hidden="true" />
                Facturé à
              </span>
              <div className="font-bold text-[#0F172A] text-sm">
                {client?.name || "Client non assigné"}
              </div>
              <div className="text-neutral-600">
                {client?.address || "Adresse non renseignée"}, {client?.city || "RDC"}
              </div>
              <div className="text-neutral-500 pt-1 font-mono text-[11px]">
                {client?.phone || "-"} • {client?.email || "-"}
              </div>
              {client?.taxNumber && (
                <div className="text-[11px] font-mono text-neutral-600">
                  NIF Client : <strong className="text-neutral-800">{client.taxNumber}</strong>
                </div>
              )}
            </div>
          </div>

          {/* Bandeau métadonnées & objet */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-xl bg-neutral-50 border border-neutral-200/80 text-xs">
            <div className="col-span-2 sm:col-span-1">
              <span className="text-[10px] uppercase font-bold text-neutral-500 block mb-0.5">
                Objet
              </span>
              <span className="font-bold text-neutral-900 truncate block">
                {invoice.title}
              </span>
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-neutral-500 block mb-0.5">
                Date d&apos;émission
              </span>
              <span className="font-bold text-neutral-900">
                {formatDate(invoice.issueDate)}
              </span>
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-neutral-500 block mb-0.5">
                Échéance
              </span>
              <span className="font-bold text-neutral-900">
                {formatDate(invoice.dueDate)}
              </span>
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-neutral-500 block mb-0.5">
                Devise & TVA
              </span>
              <span className="font-bold text-[#1C184B]">
                {invoice.currency} • TVA {invoiceVatRate}%
              </span>
            </div>
          </div>

          {/* Tableau complet avec toutes les lignes de la facture */}
          <div>
            <div className="border border-neutral-200 rounded-xl overflow-hidden">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-[#0F172A] text-white font-semibold text-[11px]">
                    <th className="py-3 px-4 w-10">#</th>
                    <th className="py-3 px-4">Désignation de la prestation</th>
                    <th className="py-3 px-4 text-center">Qté</th>
                    <th className="py-3 px-4 text-right">P.U. HT</th>
                    <th className="py-3 px-4 text-right">Total HT</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-200/70">
                  {invoice.items.map((item, idx) => {
                    const lineTotal = Math.round(item.quantity * item.unitPrice);
                    return (
                      <tr key={item.id} className={idx % 2 === 1 ? "bg-neutral-50/50" : "bg-white"}>
                        <td className="py-3.5 px-4 font-mono text-neutral-400">
                          {String(idx + 1).padStart(2, "0")}
                        </td>
                        <td className="py-3.5 px-4 font-semibold text-neutral-900">
                          {item.description}
                        </td>
                        <td className="py-3.5 px-4 text-center font-mono font-medium text-neutral-700">
                          {item.quantity}
                        </td>
                        <td className="py-3.5 px-4 text-right font-mono text-neutral-700">
                          {formatMoney(item.unitPrice, invoice.currency || "CDF")}
                        </td>
                        <td className="py-3.5 px-4 text-right font-mono font-bold text-neutral-900">
                          {formatMoney(lineTotal, invoice.currency || "CDF")}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Récapitulatif : Notes & Totaux */}
          <div className="flex flex-col sm:flex-row justify-between items-start gap-6 pt-2">
            <div className="max-w-sm space-y-2 text-xs text-neutral-600">
              <span className="text-[11px] uppercase tracking-wider font-bold text-neutral-800 block">
                Notes & Conditions de règlement
              </span>
              <p className="leading-relaxed">
                {invoice.notes || "Paiement exigible à échéance par virement bancaire ou Mobile Money (M-Pesa, Airtel Money, Orange Money)."}
              </p>
            </div>

            <div className="w-full sm:w-80 rounded-2xl border border-neutral-200 bg-neutral-50/70 p-4 space-y-2.5 text-xs">
              <div className="flex justify-between text-neutral-600">
                <span>Sous-total HT</span>
                <span className="font-mono font-semibold text-neutral-900">
                  {formatMoney(invoice.subtotal, invoice.currency || "CDF")}
                </span>
              </div>

              <div className="flex justify-between text-neutral-600">
                <span>TVA ({invoiceVatRate}%)</span>
                <span className="font-mono font-semibold text-neutral-900">
                  +{formatMoney(invoice.vatTotal, invoice.currency || "CDF")}
                </span>
              </div>

              <div className="flex justify-between items-center pt-2.5 border-t border-neutral-200 text-sm font-black text-[#0F172A]">
                <span>Total TTC</span>
                <span className="font-mono text-base text-[#1C184B] bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200/70">
                  {formatMoney(invoice.total, invoice.currency || "CDF")}
                </span>
              </div>

              {invoice.amountPaid > 0 && (
                <div className="pt-2 border-t border-dashed border-neutral-200 space-y-1 text-[11px]">
                  <div className="flex justify-between text-neutral-600">
                    <span>Déjà réglé</span>
                    <span className="font-mono font-semibold text-[#1C184B]">
                      -{formatMoney(invoice.amountPaid, invoice.currency || "CDF")}
                    </span>
                  </div>
                  <div className="flex justify-between font-bold text-neutral-900">
                    <span>Solde restant dû</span>
                    <span className="font-mono">
                      {formatMoney(Math.max(0, invoice.total - invoice.amountPaid), invoice.currency || "CDF")}
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Pied de facture légal */}
          <div className="pt-4 border-t border-neutral-100 flex flex-col sm:flex-row items-center justify-between gap-2 text-[10px] text-neutral-400">
            <span>
              {company.name} • NIF: {company.nif || "-"} • RCCM: {company.rccm || "-"}
            </span>
            <span>Merci pour votre confiance</span>
          </div>
        </div>
      </div>

      {/* Modale d'envoi WhatsApp */}
      <WhatsAppInvoiceModal
        isOpen={showWhatsAppModal}
        onClose={() => setShowWhatsAppModal(false)}
        invoice={invoice}
        company={company}
        client={client}
        onInvoiceSent={() => {
          if (invoice.status === "draft") {
            handleChangeStatus("sent");
          }
        }}
      />
    </div>
  );
}
