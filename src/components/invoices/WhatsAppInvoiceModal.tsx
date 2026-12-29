"use client";

import React, { useState, useEffect } from "react";
import { Invoice, Company, Client } from "@/lib/types";
import {
  generateInvoiceWhatsAppMessage,
  getWhatsAppInvoiceUrl,
  normalizePhoneForWhatsApp,
} from "@/lib/whatsapp";
import { X, Copy, Check, MessageCircle } from "lucide-react";
import { toast } from "@/lib/toast";

interface WhatsAppInvoiceModalProps {
  isOpen: boolean;
  onClose: () => void;
  invoice: Invoice;
  company: Company;
  client?: Client | null;
  onInvoiceSent?: () => void;
}

export function WhatsAppInvoiceModal({
  isOpen,
  onClose,
  invoice,
  company,
  client,
  onInvoiceSent,
}: WhatsAppInvoiceModalProps) {
  const [phone, setPhone] = useState(client?.phone || "");
  const [copied, setCopied] = useState(false);
  const [markAsSent, setMarkAsSent] = useState(invoice.status === "draft");

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const normalizedPhone = normalizePhoneForWhatsApp(phone);
  const messagePreview = generateInvoiceWhatsAppMessage({ invoice, company, client });

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(messagePreview);
      setCopied(true);
      toast.success("Texte copié dans le presse-papier !");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Impossible de copier automatiquement");
    }
  };

  const handleOpenWhatsApp = () => {
    const url = getWhatsAppInvoiceUrl({
      phone,
      invoice,
      company,
      client,
    });

    if (markAsSent && onInvoiceSent) {
      onInvoiceSent();
    }

    window.open(url, "_blank", "noopener,noreferrer");
    toast.success("Discussion WhatsApp ouverte !");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4 animate-in fade-in duration-200">
      <div
        className="fixed inset-0"
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="whatsapp-modal-title"
        className="relative w-full max-w-lg bg-white dark:bg-[#1E293B] rounded-t-3xl sm:rounded-2xl p-5 sm:p-6 shadow-2xl border border-neutral-200 dark:border-neutral-700 space-y-4 max-h-[90vh] overflow-y-auto animate-in slide-in-from-bottom sm:zoom-in-95 duration-200 z-10"
      >
        {/* En-tête de la modale */}
        <div className="flex items-start justify-between pb-3 border-b border-neutral-100 dark:border-neutral-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-[#25D366] flex items-center justify-center shrink-0 shadow-xs">
              <MessageCircle className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h2 id="whatsapp-modal-title" className="text-sm sm:text-base font-bold text-[#0F172A] dark:text-white">
                Envoyer par WhatsApp
              </h2>
              <p className="text-xs text-neutral-500 dark:text-neutral-400">
                {invoice.number ? `Facture ${invoice.number}` : "Facture Brouillon"} • {client?.name || "Client"}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer la fenêtre"
            className="p-1.5 rounded-lg text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Saisie du Numéro du Destinataire */}
        <div className="space-y-1.5">
          <div className="notched-input-group">
            <label htmlFor="whatsapp-recipient-phone" className="notched-label">
              Numéro WhatsApp du destinataire *
            </label>
            <input
              id="whatsapp-recipient-phone"
              type="text"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Ex: 0976208355 ou +243 976 208 355"
              className="notched-input font-medium text-neutral-900 dark:text-white"
            />
          </div>
          <div className="flex items-center justify-between text-[11px] text-neutral-400 px-1">
            <span>Format RDC accepté (081..., 097..., 099...)</span>
            {normalizedPhone && (
              <span className="text-emerald-600 dark:text-emerald-400 font-mono font-medium">
                +{normalizedPhone}
              </span>
            )}
          </div>
        </div>

        {/* Aperçu Bulle de Discussion WhatsApp */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs text-neutral-500 font-medium">
            <span>Aperçu du message formaté :</span>
            <button
              type="button"
              onClick={handleCopyMessage}
              className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#16A34A] dark:text-[#4ADE80] hover:underline"
            >
              {copied ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
              <span>{copied ? "Copié !" : "Copier le texte"}</span>
            </button>
          </div>

          <div className="p-3.5 rounded-2xl bg-[#DCF8C6]/30 dark:bg-emerald-950/20 border border-emerald-200/50 dark:border-emerald-900/40 text-xs text-neutral-800 dark:text-neutral-200 font-mono whitespace-pre-wrap leading-relaxed shadow-2xs max-h-48 overflow-y-auto">
            {messagePreview}
          </div>
        </div>

        {/* Option pour marquer comme transmise */}
        {invoice.status === "draft" && (
          <div className="flex items-center gap-2 p-2.5 rounded-xl bg-emerald-50/60 dark:bg-emerald-950/40 border border-emerald-100 dark:border-blue-900/40 text-xs">
            <input
              id="mark-sent-check"
              type="checkbox"
              checked={markAsSent}
              onChange={(e) => setMarkAsSent(e.target.checked)}
              className="rounded border-neutral-300 text-[#16A34A] focus:ring-[#16A34A]"
            />
            <label htmlFor="mark-sent-check" className="text-neutral-700 dark:text-neutral-300 select-none cursor-pointer">
              Générer le numéro officiel et marquer la facture comme <strong>Envoyée</strong>
            </label>
          </div>
        )}

        {/* Boutons d'Action */}
        <div className="pt-2 flex flex-col sm:flex-row items-center gap-2.5">
          <button
            type="button"
            onClick={handleOpenWhatsApp}
            className="w-full sm:flex-1 py-3 px-4 rounded-xl bg-[#25D366] hover:bg-[#20ba5a] text-white text-xs font-bold transition-all shadow-md shadow-emerald-500/25 active:scale-95 flex items-center justify-center gap-2"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>Ouvrir dans WhatsApp</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="w-full sm:w-auto py-2.5 px-4 rounded-xl border border-[#E2E8F0] dark:border-[#334155] bg-white dark:bg-[#1E293B] hover:bg-neutral-50 dark:hover:bg-neutral-800 text-neutral-700 dark:text-neutral-300 text-xs font-semibold transition-colors"
          >
            Fermer
          </button>
        </div>
      </div>
    </div>
  );
}

