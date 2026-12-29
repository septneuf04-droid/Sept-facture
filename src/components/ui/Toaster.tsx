"use client";

import React, { useEffect, useState } from "react";
import { CheckCircle2, AlertCircle, Info } from "lucide-react";
import { subscribeToasts, dismissToast, type ToastItem } from "@/lib/toast";

/**
 * Barre d'état minimaliste en pilule centrée en bas de l'écran.
 * Remplace les pop-ups flottantes en haut à droite par un retour discret et non intrusif.
 */
export function Toaster() {
  const [items, setItems] = useState<ToastItem[]>([]);

  useEffect(() => {
    return subscribeToasts(setItems);
  }, []);

  const latest = items[items.length - 1];
  if (!latest) return null;

  const isSuccess = latest.type === "success";
  const isError = latest.type === "error";

  return (
    <div
      aria-live="polite"
      aria-label="Notification"
      className="fixed bottom-5 left-1/2 -translate-x-1/2 z-[100] pointer-events-none px-4 max-w-[92vw]"
    >
      <button
        type="button"
        onClick={() => dismissToast(latest.id)}
        role="status"
        className="pointer-events-auto inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#171717] dark:bg-white text-white dark:text-[#171717] text-xs font-semibold shadow-lg border border-neutral-800 dark:border-neutral-200 cursor-pointer"
      >
        {isSuccess ? (
          <CheckCircle2 className="w-4 h-4 text-[#4ADE80] dark:text-[#000000] shrink-0" aria-hidden="true" />
        ) : isError ? (
          <AlertCircle className="w-4 h-4 text-rose-400 dark:text-rose-600 shrink-0" aria-hidden="true" />
        ) : (
          <Info className="w-4 h-4 text-neutral-300 dark:text-neutral-600 shrink-0" aria-hidden="true" />
        )}
        <span className="truncate">{latest.message}</span>
      </button>
    </div>
  );
}
