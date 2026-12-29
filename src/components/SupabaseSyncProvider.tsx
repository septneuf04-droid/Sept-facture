"use client";

import { useEffect } from "react";
import { useAppStore } from "@/lib/store";

let hasSyncedRemote = false;

export function SupabaseSyncProvider({ children }: { children: React.ReactNode }) {
  const hydrateFromSupabase = useAppStore((state) => state.hydrateFromSupabase);

  useEffect(() => {
    if (hasSyncedRemote) return;
    hasSyncedRemote = true;
    hydrateFromSupabase();
  }, [hydrateFromSupabase]);

  return <>{children}</>;
}
