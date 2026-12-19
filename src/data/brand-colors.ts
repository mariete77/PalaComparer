// Paleta de marca por fabricante.
//
// Vive en su propio módulo (y no en `images.ts`) para que las páginas puedan
// usar el color de marca sin arrastrar al bundle el generador de SVG
// procedural. `images.ts` importa de aquí.

export interface BrandPalette {
  primary: string;
  accent: string;
}

const BRAND_COLORS: Record<string, BrandPalette> = {
  Nox: { primary: "#e11d48", accent: "#f43f5e" },
  Bullpadel: { primary: "#0ea5e9", accent: "#38bdf8" },
  Head: { primary: "#f97316", accent: "#fb923c" },
  Adidas: { primary: "#111827", accent: "#4b5563" },
  Babolat: { primary: "#2563eb", accent: "#60a5fa" },
  Wilson: { primary: "#dc2626", accent: "#ef4444" },
  Siux: { primary: "#7c3aed", accent: "#a78bfa" },
  "Black Crown": { primary: "#0f172a", accent: "#475569" },
  StarVie: { primary: "#0891b2", accent: "#22d3ee" },
  Dunlop: { primary: "#65a30d", accent: "#a3e635" },
  Yonex: { primary: "#166534", accent: "#4ade80" },
  Tecnifibre: { primary: "#b91c1c", accent: "#f87171" },
  Varlion: { primary: "#eab308", accent: "#facc15" },
  "Drop Shot": { primary: "#1d4ed8", accent: "#60a5fa" },
  "Royal Padel": { primary: "#be123c", accent: "#f43f5e" },
  Kombat: { primary: "#ea580c", accent: "#fb923c" },
  Joma: { primary: "#e30613", accent: "#facc15" },
  Oxdog: { primary: "#111827", accent: "#facc15" },
  "Vibor-a": { primary: "#134e4a", accent: "#facc15" },
};

const FALLBACK: BrandPalette = { primary: "#64748b", accent: "#94a3b8" };

/** Color de marca de un fabricante; gris neutro si no está mapeado. */
export function brandColors(brand: string): BrandPalette {
  return BRAND_COLORS[brand] ?? FALLBACK;
}

/** `#0ea5e9` + 0.18 → `rgba(14, 165, 233, 0.18)`. */
export function withAlpha(hex: string, alpha: number): string {
  const h = hex.replace("#", "");
  const full =
    h.length === 3
      ? h
          .split("")
          .map((c) => c + c)
          .join("")
      : h;
  const r = parseInt(full.slice(0, 2), 16);
  const g = parseInt(full.slice(2, 4), 16);
  const b = parseInt(full.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}
