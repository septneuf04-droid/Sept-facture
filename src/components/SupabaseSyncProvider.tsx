"use client";

import { useEffect, useRef } from "react";
import { useAppStore } from "@/lib/store";
import { useAuth } from "@/lib/supabase/auth-context";

export function SupabaseSyncProvider({ children }: { children: React.ReactNode }) {
  const hydrateFromSupabase = useAppStore((state) => state.hydrateFromSupabase);
  const { user } = useAuth();
  const syncedUserIdRef = useRef<string | null>(null);

  useEffect(() => {
    if (!user?.id) {
      syncedUserIdRef.current = null;
      return;
    }
    if (syncedUserIdRef.current === user.id) return;
    syncedUserIdRef.current = user.id;
    hydrateFromSupabase();
  }, [user?.id, hydrateFromSupabase]);

  return <>{children}</>;
}
