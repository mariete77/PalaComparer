// Motor del Finder: puntuación de encaje y razones ("por qué esta pala").
//
// Todo lo que sale de aquí se apoya en datos reales del catálogo: specs del
// fabricante, nivel/estilo declarados, valoraciones derivadas 1–10
// (`src/data/ratings.ts`) y el mejor precio verificado (`getBestPrice`).
// Nada de notas inventadas: los números son las mismas métricas que enseña
// la ficha de producto.

import type { Level, PlayStyle, Product, Sport } from "./products";
import { PRODUCTS } from "./products";
import { getBestPrice, formatPrice } from "./offers";
import { getRatings } from "./ratings";
import type { TranslationKey } from "@/i18n/locales";

export type HandPriority = "manejo" | "equilibrio" | "estabilidad";
export type Frequency = "ocasional" | "habitual" | "intenso";

export interface FinderAnswers {
  sport: Sport;
  level: Level;
  frequency: Frequency;
  style: PlayStyle;
  priority: HandPriority;
  budget: number;
}

export interface FinderReason {
  key: TranslationKey;
  params?: Record<string, string | number>;
}

export interface FinderRecommendation {
  product: Product;
  /** 0–99: cuánto encaja el producto con TODAS las respuestas del quiz. */
  score: number;
  price: number;
  reasons: FinderReason[];
}

/** Mejor precio de tienda (lo que se paga) o PVP si no hay oferta. */
export function priceOf(p: Product): number {
  return getBestPrice(p.id) ?? p.price;
}

const clamp01 = (n: number) => Math.max(0, Math.min(1, n));

/** Peso medio de un rango tipo "360-375 g" → 367.5. */
export function weightMid(weight: string): number {
  const m = weight.match(/(\d{3})\s*[-–]\s*(\d{3})/);
  if (m) return (parseInt(m[1]) + parseInt(m[2])) / 2;
  const single = weight.match(/(\d{3})/);
  return single ? parseInt(single[1]) : 365;
}

/** Encaje 0–1 con la prioridad de mano elegida (balance, peso, punto dulce). */
export function priorityFit(p: Product, priority: HandPriority): number {
  if (p.padel) {
    const weight = weightMid(p.padel.weight);
    const light = weight <= 365 ? 0.35 : 0.1;
    const heavy = weight >= 365 ? 0.35 : 0.1;
    if (priority === "manejo") {
      return clamp01((p.padel.balance === "bajo" ? 0.65 : p.padel.balance === "medio" ? 0.25 : 0) + light);
    }
    if (priority === "equilibrio") {
      return clamp01(
        (p.padel.balance === "medio" ? 0.6 : 0.25) + (p.style.includes("polivalente") ? 0.4 : 0.1)
      );
    }
    return clamp01(
      (p.padel.balance === "alto" ? 0.65 : p.padel.balance === "medio" ? 0.25 : 0) + heavy
    );
  }

  const t = p.tenis;
  if (!t) return 0;
  const sw = t.swingweight ?? 320;
  if (priority === "manejo") {
    return clamp01((t.weightStrung <= 305 ? 0.5 : 0.15) + (sw <= 315 ? 0.5 : 0.15));
  }
  if (priority === "equilibrio") {
    return clamp01(
      (t.weightStrung >= 298 && t.weightStrung <= 315 ? 0.5 : 0.2) +
        (sw >= 312 && sw <= 328 ? 0.5 : 0.2)
    );
  }
  return clamp01((t.weightStrung >= 305 ? 0.5 : 0.2) + (sw >= 322 ? 0.5 : 0.2));
}

/**
 * Encaje 0–1 con la frecuencia de juego. Heurística de ajuste, no un dato
 * del fabricante: jugar pocos días premia núcleos blandos (pádel) y rigideces
 * bajas (tenis); jugar mucho premia lo contrario.
 */
export function frequencyFit(p: Product, frequency: Frequency): number {
  if (p.padel) {
    const table: Record<Frequency, Record<string, number>> = {
      ocasional: { blanda: 1, media: 0.75, dura: 0.3 },
      habitual: { blanda: 0.75, media: 1, dura: 0.65 },
      intenso: { blanda: 0.5, media: 0.8, dura: 1 },
    };
    return table[frequency][p.padel.hardness] ?? 0.5;
  }
  const ra = p.tenis?.stiffness ?? 65;
  if (frequency === "ocasional") return ra <= 64 ? 1 : ra <= 67 ? 0.75 : 0.35;
  if (frequency === "habitual") return ra >= 63 && ra <= 68 ? 1 : 0.7;
  return ra >= 66 ? 1 : ra >= 63 ? 0.8 : 0.5;
}

/**
 * Puntuación de encaje 0–99 para un producto que pase los filtros duros
 * (deporte, nivel, estilo y presupuesto). Reparte 100 puntos:
 * estilo 30 · nivel 20 · prioridad 15 · frecuencia 15 · año 10 · margen de precio 10.
 */
export function scoreProduct(p: Product, a: FinderAnswers): number | null {
  if (p.sport !== a.sport) return null;
  const price = priceOf(p);
  if (price > a.budget) return null;

  let score = 0;
  if (p.style.includes(a.style)) score += 30;
  if (p.level.includes(a.level)) score += 20;
  score += priorityFit(p, a.priority) * 15;
  score += frequencyFit(p, a.frequency) * 15;
  score += p.year >= 2025 ? 10 : p.year >= 2024 ? 6 : 2;
  score += clamp01(1 - price / a.budget) * 10;

  return Math.max(1, Math.min(99, Math.round(score)));
}

/** Top recomendaciones del catálogo que cumplen deporte, nivel, estilo y tope. */
export function recommend(
  a: FinderAnswers,
  term: (key: string) => string,
  limit = 6
): FinderRecommendation[] {
  const rows: { product: Product; score: number; price: number }[] = [];
  for (const p of PRODUCTS) {
    if (!p.level.includes(a.level) || !p.style.includes(a.style)) continue;
    const score = scoreProduct(p, a);
    if (score == null) continue;
    rows.push({ product: p, score, price: priceOf(p) });
  }
  rows.sort((x, y) => y.score - x.score || x.price - y.price);
  return rows.slice(0, limit).map((r) => ({
    ...r,
    reasons: buildReasons(r.product, a, term),
  }));
}

const LEVELS: Level[] = ["principiante", "intermedio", "avanzado", "profesional"];

/**
 * Niveles que tienen al menos un producto en el catálogo para ese deporte.
 * El tenis no tiene raquetas de nivel principiante: el widget de portada no
 * debe ofrecer una respuesta que no puede cumplir.
 */
export function availableLevels(sport: Sport): Level[] {
  return LEVELS.filter((l) => PRODUCTS.some((p) => p.sport === sport && p.level.includes(l)));
}

export interface MiniAnswers {
  sport: Sport;
  level: Level;
  style: PlayStyle;
}

/**
 * Recomendación del widget de portada: solo nivel y estilo, con el resto de
 * respuestas fijadas al caso más común (2-3 días por semana, equilibrio,
 * sin tope de presupuesto). Si el nivel+estilo no tiene tres fichas, se
 * relaja el estilo y se devuelven las más cercanas con `relaxed: true` — la
 * UI lo avisa en vez de inventar una coincidencia.
 */
export function widgetRecommend(
  a: MiniAnswers,
  term: (key: string) => string,
  limit = 3
): { items: FinderRecommendation[]; relaxed: boolean } {
  const answers: FinderAnswers = {
    sport: a.sport,
    level: a.level,
    style: a.style,
    frequency: "habitual",
    priority: "equilibrio",
    budget: 9999,
  };

  const strict = recommend(answers, term, limit);
  if (strict.length >= limit) return { items: strict, relaxed: false };

  const rows: { product: Product; score: number; price: number }[] = [];
  for (const p of PRODUCTS) {
    if (p.sport !== a.sport || !p.level.includes(a.level)) continue;
    const score = scoreProduct(p, answers);
    if (score == null) continue;
    rows.push({ product: p, score, price: priceOf(p) });
  }
  rows.sort((x, y) => y.score - x.score || x.price - y.price);

  return {
    items: rows.slice(0, limit).map((r) => ({
      ...r,
      reasons: buildReasons(r.product, answers, term),
    })),
    relaxed: true,
  };
}

/**
 * Tres razones concretas para recomendar un producto, encadenadas a las
 * specs y a las valoraciones 1–10 que ya se calculan para la ficha:
 *  1) estilo ↔ forma / balance (o tamaño / rigidez) + nota de potencia o control
 *  2) prioridad de mano ↔ peso / balance / punto dulce
 *  3) frecuencia (si encaja ≥ 0.7), nivel o precio, según lo que falte
 * `term` traduce las etiquetas del catálogo (forma, balance, dureza, nivel…).
 */
export function buildReasons(
  p: Product,
  a: FinderAnswers,
  term: (key: string) => string
): FinderReason[] {
  const r = getRatings(p);
  if (!r) return [];

  const reasons: FinderReason[] = [];
  const price = priceOf(p);

  if (p.padel) {
    const forma = term(`catalog.formaPala.${p.padel.shape}`);
    const balance = term(`catalog.balance.${p.padel.balance}`).toLowerCase();
    const dureza = term(`catalog.dureza.${p.padel.hardness}`).toLowerCase();
    const frecuencia = term(`finder.frecuencia.${a.frequency}`).toLowerCase();

    if (a.style === "potencia") {
      reasons.push({ key: "finder.razonEstiloPotencia", params: { forma, balance, potencia: r.potencia } });
    } else if (a.style === "control") {
      reasons.push({ key: "finder.razonEstiloControl", params: { forma, balance, control: r.control } });
    } else {
      reasons.push({
        key: "finder.razonEstiloPolivalente",
        params: { forma, balance, potencia: r.potencia, control: r.control },
      });
    }

    if (a.priority === "manejo") {
      reasons.push({
        key: "finder.razonPrioridadManejo",
        params: { balance, peso: p.padel.weight, manejo: r.manejo },
      });
    } else if (a.priority === "equilibrio") {
      reasons.push({
        key: "finder.razonPrioridadEquilibrio",
        params: { dulce: r.dulce, control: r.control },
      });
    } else {
      reasons.push({
        key: "finder.razonPrioridadEstabilidad",
        params: { potencia: r.potencia, dulce: r.dulce },
      });
    }

    if (frequencyFit(p, a.frequency) >= 0.7) {
      reasons.push({
        key: "finder.razonFrecuencia",
        params: { dureza, nucleo: p.padel.core, frecuencia },
      });
    }
  } else if (p.tenis) {
    const cabeza = p.tenis.headSize;
    const rigidez = p.tenis.stiffness;
    const frecuencia = term(`finder.frecuencia.${a.frequency}`).toLowerCase();

    // En tenis las razones se apoyan en las specs duras (tamaño, rigidez, peso
    // y swingweight): son los números que separan unos cuadros de otros.
    const swing = p.tenis.swingweight ?? "—";
    if (a.style === "potencia") {
      reasons.push({ key: "finder.razonEstiloPotenciaTenis", params: { cabeza, rigidez } });
    } else if (a.style === "control") {
      reasons.push({ key: "finder.razonEstiloControlTenis", params: { cabeza, rigidez } });
    } else {
      reasons.push({ key: "finder.razonEstiloPolivalenteTenis", params: { cabeza, rigidez } });
    }

    if (a.priority === "manejo") {
      reasons.push({
        key: "finder.razonPrioridadManejoTenis",
        params: { peso: p.tenis.weightStrung, swing },
      });
    } else if (a.priority === "equilibrio") {
      reasons.push({
        key: "finder.razonPrioridadEquilibrioTenis",
        params: { peso: p.tenis.weightStrung, swing },
      });
    } else {
      reasons.push({
        key: "finder.razonPrioridadEstabilidadTenis",
        params: { peso: p.tenis.weightStrung, swing },
      });
    }

    if (frequencyFit(p, a.frequency) >= 0.7) {
      reasons.push({ key: "finder.razonFrecuenciaTenis", params: { rigidez, frecuencia } });
    }
  }

  if (price <= a.budget) {
    reasons.push({
      key: "finder.razonPrecio",
      params: { precio: formatPrice(price), tope: a.budget },
    });
  }

  return reasons.slice(0, 3);
}
