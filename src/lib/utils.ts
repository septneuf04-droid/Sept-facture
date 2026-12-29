type ClassValue =
  | string
  | number
  | bigint
  | boolean
  | undefined
  | null
  | ClassValue[]
  | Record<string, boolean | undefined | null>;

/**
 * Utilitaire léger sans dépendance externe pour combiner des classes Tailwind CSS.
 */
export function cn(...inputs: ClassValue[]): string {
  const classes: string[] = [];

  for (const input of inputs) {
    if (!input) continue;
    if (typeof input === "string" || typeof input === "number") {
      classes.push(String(input));
    } else if (Array.isArray(input)) {
      const nested = cn(...input);
      if (nested) classes.push(nested);
    } else if (typeof input === "object") {
      for (const [key, value] of Object.entries(input)) {
        if (value) classes.push(key);
      }
    }
  }

  return classes.join(" ");
}

/**
 * Formate une date en jour/mois/année (ex: 16/10/2026)
 */
export function formatDate(dateStr?: string | null): string {
  if (!dateStr) return "-";
  if (/^\d{2}\/\d{2}\/\d{4}$/.test(dateStr)) return dateStr;

  const parts = dateStr.split("T")[0].split("-");
  if (parts.length === 3) {
    const [year, month, day] = parts;
    return `${day.padStart(2, "0")}/${month.padStart(2, "0")}/${year}`;
  }

  return dateStr;
}

/**
 * Retourne la date du jour au format ISO YYYY-MM-DD (pour les inputs HTML date)
 */
export function getTodayIsoDate(): string {
  return new Date().toISOString().split("T")[0];
}

/**
 * Retourne la date d'échéance par défaut (+30 jours) au format ISO YYYY-MM-DD
 */
export function getDefaultDueDateIso(days: number = 30): string {
  const date = new Date(Date.now() + days * 24 * 60 * 60 * 1000);
  return date.toISOString().split("T")[0];
}
