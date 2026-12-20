// Similitud entre productos ("Parecidas a esta").
//
// Scoring propio y determinista construido SOLO con las specs reales del
// catálogo (forma, peso, balance, núcleo, caras, dureza, superficie, nivel y
// estilo en pádel; tamiz, peso encordada, patrón, rigidez, balance y
// swingweight en tenis). No hay notas inventadas ni pesos «mágicos»: cada
// punto sale de un dato que ya enseña la ficha, y las razones que se muestran
// debajo de cada tarjeta son exactamente los criterios que más han sumado.

import type { Locale, TranslationKey } from "@/i18n/locales";
import { translate } from "@/i18n/locales";
import type { Product } from "./products";
import { PRODUCTS } from "./products";

export interface SimilarityReason {
  key: TranslationKey;
  params?: Record<string, string | number>;
}

export interface SimilarProduct {
  product: Product;
  /** 0–100: afinidad de specs con el producto de partida. */
  score: number;
  reasons: SimilarityReason[];
}

type ReasonDraft = SimilarityReason & { points: number };

const SHAPE_ORDER = ["redonda", "lagrima", "hibrida", "diamante"];
const BALANCE_ORDER = ["bajo", "medio", "alto"];
const HARDNESS_ORDER = ["blanda", "media", "dura"];

/** Peso medio de un rango tipo "360-375 g" → 367.5. */
function weightMid(weight: string): number {
  const m = weight.match(/(\d{3})\s*[-–]\s*(\d{3})/);
  if (m) return (parseInt(m[1]) + parseInt(m[2])) / 2;
  const single = weight.match(/(\d{3})/);
  return single ? parseInt(single[1]) : 365;
}

function levelBreak(pts: number, steps: [number, number][]): number {
  // steps: [[umbral, puntos], ...] de menor a mayor umbral
  for (const [max, value] of steps) if (pts <= max) return value;
  return 0;
}

/** Familia de núcleo: agrupa los nombres comerciales que son el mismo material. */
function coreFamily(core: string): string {
  const c = core.toLowerCase();
  if (/multi\s*-?\s*eva|m-eva/.test(c)) return "multieva";
  if (/black\s*eva|mld/.test(c)) return "black";
  if (/hr3/.test(c)) return "hr3";
  if (/foam/.test(c)) {
    if (/power/.test(c)) return "powerfoam";
    if (/control/.test(c)) return "controlfoam";
    return "foam";
  }
  if (/soft/.test(c)) return "soft";
  if (/hard|firm|dura|alta densidad|high density|high memory|media dureza|media/.test(c)) return "hard";
  return c.replace(/[^a-z0-9]+/g, " ").trim();
}

/** Familia de caras + grosor del tejido de carbono (12K, 18K…). */
function facesInfo(faces: string): { family: string; k: number | null } {
  const f = faces.toLowerCase();
  if (/fibrix/.test(f)) return { family: "fibrix", k: null };
  if (/fibra de vidrio|fiberglass|glass/.test(f)) return { family: "glass", k: null };
  if (/carbono|carbon|3d/.test(f)) {
    const m = f.match(/(\d{2})\s*k/);
    return { family: "carbon", k: m ? parseInt(m[1]) : null };
  }
  return { family: f.replace(/[^a-z0-9]+/g, " ").trim(), k: null };
}

function surfaceKey(surface: string): string {
  const s = surface.toLowerCase();
  if (s.includes("rugosa")) return "rugosa";
  if (s.includes("lisa")) return "lisa";
  return s.trim();
}

/** Fracción de elementos compartidos (Jaccard) entre dos listas. */
function overlap<T>(a: T[], b: T[]): number {
  if (a.length === 0 || b.length === 0) return 0;
  const shared = a.filter((x) => b.includes(x)).length;
  return shared / (a.length + b.length - shared);
}

function shared<T>(a: T[], b: T[]): T[] {
  return a.filter((x) => b.includes(x));
}

function padelSimilarity(a: Product, b: Product, locale: Locale): { score: number; reasons: SimilarityReason[] } {
  const A = a.padel;
  const B = b.padel;
  if (!A || !B) return { score: 0, reasons: [] };

  const reasons: ReasonDraft[] = [];
  let score = 0;

  const label = (key: string) => translate(locale, key as TranslationKey);

  // Forma (20) — el molde manda: redonda ↔ lágrima ↔ híbrida ↔ diamante.
  const si = SHAPE_ORDER.indexOf(A.shape);
  const sj = SHAPE_ORDER.indexOf(B.shape);
  if (si >= 0 && sj >= 0) {
    const d = Math.abs(si - sj);
    const pts = levelBreak(d, [[0, 20], [1, 11], [2, 4]]);
    score += pts;
    if (d === 0) {
      reasons.push({
        key: "similar.mismaForma",
        params: { forma: label(`catalog.formaPala.${B.shape}`).toLowerCase() },
        points: pts,
      });
    }
  }

  // Balance (12)
  const bi = BALANCE_ORDER.indexOf(A.balance);
  const bj = BALANCE_ORDER.indexOf(B.balance);
  if (bi >= 0 && bj >= 0) {
    const d = Math.abs(bi - bj);
    const pts = d === 0 ? 12 : d === 1 ? 5 : 0;
    score += pts;
    if (d === 0) {
      reasons.push({
        key: "similar.mismoBalance",
        params: { balance: label(`catalog.balance.${B.balance}`).toLowerCase() },
        points: pts,
      });
    }
  }

  // Peso (14) — pesos medios de los rangos del fabricante.
  const wDiff = Math.abs(weightMid(A.weight) - weightMid(B.weight));
  const wPts = levelBreak(wDiff, [[4, 14], [8, 10], [15, 5], [25, 2]]);
  score += wPts;
  if (wDiff <= 8) {
    reasons.push({ key: "similar.pesoCasiIgual", params: { peso: B.weight }, points: wPts });
  }

  // Núcleo (12)
  if (coreFamily(A.core) === coreFamily(B.core)) {
    score += 12;
    reasons.push({ key: "similar.mismoNucleo", params: { nucleo: B.core }, points: 12 });
  }

  // Caras (10): misma familia y, si las dos declaran K, mismo grosor.
  const fa = facesInfo(A.faces);
  const fb = facesInfo(B.faces);
  if (fa.family === fb.family) {
    const sameK = fa.k != null && fb.k != null && fa.k === fb.k;
    const pts = sameK ? 10 : 7;
    score += pts;
    if (pts >= 7) {
      reasons.push({ key: "similar.mismaCara", params: { caras: B.faces }, points: pts });
    }
  }

  // Dureza (8)
  const hi = HARDNESS_ORDER.indexOf(A.hardness);
  const hj = HARDNESS_ORDER.indexOf(B.hardness);
  if (hi >= 0 && hj >= 0) {
    const d = Math.abs(hi - hj);
    const pts = d === 0 ? 8 : d === 1 ? 4 : 0;
    score += pts;
    if (d === 0) {
      reasons.push({
        key: "similar.mismaDureza",
        params: { dureza: label(`catalog.dureza.${B.hardness}`).toLowerCase() },
        points: pts,
      });
    }
  }

  // Superficie (4)
  if (surfaceKey(A.surface) === surfaceKey(B.surface)) score += 4;

  // Nivel (10) — nivel recomendado compartido.
  const lv = overlap(a.level, b.level);
  score += Math.round(lv * 10);
  if (lv >= 0.5) {
    const txt = shared(a.level, b.level)
      .map((l) => label(`catalog.nivel.${l}`).toLowerCase())
      .join(" · ");
    if (txt) reasons.push({ key: "similar.mismoNivel", params: { nivel: txt }, points: Math.round(lv * 10) });
  }

  // Estilo de juego (10)
  const st = overlap(a.style, b.style);
  score += Math.round(st * 10);
  if (st > 0) {
    const txt = shared(a.style, b.style)
      .map((s) => label(`catalog.estilo.${s}`).toLowerCase())
      .join(" · ");
    if (txt) reasons.push({ key: "similar.mismoEstilo", params: { estilo: txt }, points: Math.round(st * 10) });
  }

  return { score: Math.min(100, score), reasons: topReasons(reasons) };
}

function tenisSimilarity(a: Product, b: Product, locale: Locale): { score: number; reasons: SimilarityReason[] } {
  const A = a.tenis;
  const B = b.tenis;
  if (!A || !B) return { score: 0, reasons: [] };

  const reasons: ReasonDraft[] = [];
  let score = 0;
  const label = (key: string) => translate(locale, key as TranslationKey);

  // Tamiz (22)
  const headDiff = Math.abs(A.headSize - B.headSize);
  const headPts = levelBreak(headDiff, [[0, 22], [2, 15], [4, 8], [6, 3]]);
  score += headPts;
  if (headDiff <= 2 && headPts > 0) {
    reasons.push({ key: "similar.mismoTamiz", params: { tamiz: B.headSize }, points: headPts });
  }

  // Peso encordada (16)
  const wDiff = Math.abs(A.weightStrung - B.weightStrung);
  const wPts = levelBreak(wDiff, [[2, 16], [5, 11], [10, 5]]);
  score += wPts;
  if (wDiff <= 5 && wPts > 0) {
    reasons.push({ key: "similar.pesoEncordada", params: { peso: B.weightStrung }, points: wPts });
  }

  // Patrón de encordado (14)
  if (A.stringPattern === B.stringPattern) {
    score += 14;
    reasons.push({ key: "similar.mismoPatron", params: { patron: B.stringPattern }, points: 14 });
  } else {
    score += 3;
  }

  // Rigidez RA (14)
  const sDiff = Math.abs(A.stiffness - B.stiffness);
  const sPts = levelBreak(sDiff, [[2, 14], [4, 9], [7, 4]]);
  score += sPts;
  if (sDiff <= 4 && sPts > 0) {
    reasons.push({ key: "similar.rigidezCasiIgual", params: { ra: B.stiffness }, points: sPts });
  }

  // Balance en puntos (10)
  score += levelBreak(Math.abs(A.balancePoints - B.balancePoints), [[3, 10], [6, 6], [10, 2]]);

  // Swingweight (10)
  const swDiff = Math.abs((A.swingweight ?? 0) - (B.swingweight ?? 0));
  const swPts = A.swingweight && B.swingweight ? levelBreak(swDiff, [[5, 10], [10, 6], [15, 3]]) : 0;
  score += swPts;
  if (A.swingweight && B.swingweight && swDiff <= 10 && swPts > 0) {
    reasons.push({ key: "similar.swingweightParecido", params: { sw: B.swingweight }, points: swPts });
  }

  // Nivel (8)
  const lv = overlap(a.level, b.level);
  score += Math.round(lv * 8);
  if (lv >= 0.5) {
    const txt = shared(a.level, b.level)
      .map((l) => label(`catalog.nivel.${l}`).toLowerCase())
      .join(" · ");
    if (txt) reasons.push({ key: "similar.mismoNivel", params: { nivel: txt }, points: Math.round(lv * 8) });
  }

  // Estilo (6)
  const st = overlap(a.style, b.style);
  score += Math.round(st * 6);
  if (st > 0) {
    const txt = shared(a.style, b.style)
      .map((s) => label(`catalog.estilo.${s}`).toLowerCase())
      .join(" · ");
    if (txt) reasons.push({ key: "similar.mismoEstilo", params: { estilo: txt }, points: Math.round(st * 6) });
  }

  return { score: Math.min(100, score), reasons: topReasons(reasons) };
}

/** Las tres razones que más pesan en el score, sin repetir criterio. */
function topReasons(reasons: ReasonDraft[]): SimilarityReason[] {
  const seen = new Set<string>();
  return [...reasons]
    .filter((r) => r.points >= 6)
    .sort((x, y) => y.points - x.points)
    .filter((r) => {
      if (seen.has(r.key)) return false;
      seen.add(r.key);
      return true;
    })
    .slice(0, 3)
    .map(({ key, params }) => ({ key, params }));
}

/** Las `limit` fichas del mismo deporte con las specs más cercanas a `p`. */
export function getSimilarProducts(p: Product, locale: Locale, limit = 3): SimilarProduct[] {
  const scored: SimilarProduct[] = PRODUCTS.filter((x) => x.id !== p.id && x.sport === p.sport)
    .map((x) => {
      const { score, reasons } = p.sport === "padel" ? padelSimilarity(p, x, locale) : tenisSimilarity(p, x, locale);
      return { product: x, score, reasons };
    })
    // Por debajo de 45 no es «parecida», es simplemente del mismo deporte.
    .filter((s) => s.score >= 45)
    .sort((a, b) => b.score - a.score || a.product.id.localeCompare(b.product.id));

  return scored.slice(0, limit);
}
