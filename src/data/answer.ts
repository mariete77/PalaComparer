// Bloques-respuesta (GEO/SEO): la ficha y el listado responden en 40–60
// palabras a la pregunta que se hace el usuario y que citan los buscadores y
// los sistemas de IA. Igual que el veredicto (`verdict.ts`), el texto no es una
// opinión: sale de las specs del fabricante, del nivel/estilo que declara el
// propio producto, de su PVP y del mejor precio real de tienda (`real-best-price`).
//
// Cada bloque se valida con `wordCount()` (ver `scripts/check-answers.ts`):
// 40–60 palabras por idioma, sin relleno.

import type { Locale } from "@/i18n/locales";
import type { Product } from "./products";
import { getVerdict, type VerdictItem } from "./verdict";
import { curatedEntries } from "./lists";
import { getRealBestPrice } from "./real-best-price";
import { formatPrice } from "./offers";

type L10n = { es: string; en: string };

const LEVEL_ORDER = ["principiante", "intermedio", "avanzado", "profesional"] as const;

const LEVEL_WORD: Record<string, L10n> = {
  principiante: { es: "principiante", en: "beginner" },
  intermedio: { es: "intermedio", en: "intermediate" },
  avanzado: { es: "avanzado", en: "advanced" },
  profesional: { es: "profesional", en: "pro" },
};

const STYLE_WORD: Record<string, L10n> = {
  control: { es: "control", en: "control" },
  potencia: { es: "potencia", en: "power" },
  polivalente: { es: "polivalente", en: "all-round" },
};

const SHAPE_WORD: Record<string, L10n> = {
  redonda: { es: "redonda", en: "round" },
  lagrima: { es: "lágrima", en: "teardrop" },
  diamante: { es: "diamante", en: "diamond" },
  hibrida: { es: "híbrida", en: "hybrid" },
};

const BALANCE_WORD: Record<string, L10n> = {
  bajo: { es: "bajo", en: "low" },
  medio: { es: "medio", en: "mid" },
  alto: { es: "alto", en: "high" },
};

const HARDNESS_WORD: Record<string, L10n> = {
  blanda: { es: "blanda", en: "soft" },
  media: { es: "media", en: "medium" },
  dura: { es: "dura", en: "hard" },
};

function joinWords(words: string[], locale: Locale): string {
  if (words.length === 0) return "";
  if (words.length === 1) return words[0];
  const head = words.slice(0, -1).join(", ");
  return locale === "es" ? `${head} y ${words[words.length - 1]}` : `${head} and ${words[words.length - 1]}`;
}

/** Palabras de un texto (para el rango 40–60 del bloque-respuesta). */
export function wordCount(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function levelWords(p: Product, locale: Locale): string {
  const levels = LEVEL_ORDER.filter((l) => p.level.includes(l));
  return joinWords(levels.map((l) => LEVEL_WORD[l][locale]), locale);
}

function styleWords(p: Product, locale: Locale): string {
  return joinWords(p.style.map((s) => (STYLE_WORD[s] ?? { es: s, en: s })[locale]), locale);
}

/** "En tienda desde 179,95 € (PVP 229,95 €)." / "PVP 229,95 €." */
function priceClause(p: Product, locale: Locale, withStore: boolean): string {
  const pvp = formatPrice(p.price);
  const best = getRealBestPrice(p.id);
  if (withStore && best != null && best < p.price) {
    const real = formatPrice(best);
    return locale === "es"
      ? `En tienda desde ${real} (PVP ${pvp}).`
      : `From ${real} in stores (RRP ${pvp}).`;
  }
  return locale === "es" ? `PVP ${pvp}.` : `RRP ${pvp}.`;
}

/** Pro sin repetir la forma/tamiz que ya abre la frase. */
function pickPro(pros: VerdictItem[], sport: Product["sport"]): VerdictItem {
  const intro = sport === "padel" ? /^Forma / : /^Tamiz /;
  return pros.find((x) => !intro.test(x.es)) ?? pros[0];
}

export interface ProductAnswer {
  /** Pregunta que responde el bloque (H2/H3 de la ficha). */
  question: L10n;
  /** Frase-respuesta: identidad + encaje + precio. */
  text: L10n;
  /** Un punto a favor y uno a tener en cuenta (mismo veredicto de la ficha). */
  pro: VerdictItem;
  con: VerdictItem;
}

function productSentence(p: Product, locale: Locale, withStore: boolean, compact: boolean): string {
  const price = priceClause(p, locale, withStore);
  if (p.sport === "padel" && p.padel) {
    const s = p.padel;
    const shape = SHAPE_WORD[s.shape]?.[locale] ?? s.shape;
    const balance = BALANCE_WORD[s.balance]?.[locale] ?? s.balance;
    const hardness = HARDNESS_WORD[s.hardness]?.[locale] ?? s.hardness;
    const style = styleWords(p, locale);
    const level = levelWords(p, locale);
    if (compact) {
      return locale === "es"
        ? `La ${p.brand} ${p.model} es una pala ${shape} de perfil ${style} para nivel ${level}. ${price}`
        : `The ${p.brand} ${p.model} is a ${shape} paddle tuned for ${style} play, aimed at ${level} players. ${price}`;
    }
    return locale === "es"
      ? `La ${p.brand} ${p.model} es una pala ${shape} de perfil ${style}, para nivel ${level}, con balance ${balance} y goma ${hardness}. ${price}`
      : `The ${p.brand} ${p.model} is a ${shape} paddle tuned for ${style} play, aimed at ${level} players, with ${balance} balance and a ${hardness} core. ${price}`;
  }
  if (p.sport === "tenis" && p.tenis) {
    const style = styleWords(p, locale);
    const level = levelWords(p, locale);
    const { headSize, weightStrung, stringPattern, stiffness } = p.tenis;
    if (compact) {
      return locale === "es"
        ? `La ${p.brand} ${p.model} es una raqueta de ${headSize} in² y ${weightStrung} g, de perfil ${style}, para nivel ${level}. ${price}`
        : `The ${p.brand} ${p.model} is a ${headSize} in², ${weightStrung} g racket tuned for ${style} play, aimed at ${level} players. ${price}`;
    }
    return locale === "es"
      ? `La ${p.brand} ${p.model} es una raqueta de ${headSize} in² y ${weightStrung} g, de perfil ${style}, con patrón ${stringPattern} y rigidez RA ${stiffness}, para nivel ${level}. ${price}`
      : `The ${p.brand} ${p.model} is a ${headSize} in², ${weightStrung} g racket tuned for ${style} play, with a ${stringPattern} pattern and RA ${stiffness} stiffness for ${level} players. ${price}`;
  }
  return "";
}

/**
 * Bloque-respuesta de una ficha. Prueba tres versiones (con precio de tienda,
 * solo PVP y frase compacta sin specs de construcción) y elige la primera que
 * cae en 40–60 palabras en los dos idiomas; así los nombres largos no se pasan.
 */
export function productAnswer(p: Product): ProductAnswer | null {
  const verdict = getVerdict(p);
  if (!verdict) return null;

  const pro = pickPro(verdict.pros, p.sport);
  const con = verdict.cons[0];

  const build = (withStore: boolean, compact: boolean): L10n => ({
    es: productSentence(p, "es", withStore, compact),
    en: productSentence(p, "en", withStore, compact),
  });

  const variants = [build(true, false), build(false, false), build(false, true)];
  // Se mide el bloque completo: frase + punto a favor + punto a tener en cuenta.
  const inRange = (v: L10n) => {
    const es = wordCount(v.es) + wordCount(pro.es) + wordCount(con.es);
    const en = wordCount(v.en) + wordCount(pro.en) + wordCount(con.en);
    return es >= 40 && es <= 60 && en >= 40 && en <= 60;
  };
  const text = variants.find(inRange) ?? variants[variants.length - 1];

  return {
    question: {
      es: `¿Merece la pena la ${p.brand} ${p.model}?`,
      en: `Is the ${p.brand} ${p.model} worth it?`,
    },
    text,
    pro,
    con,
  };
}

/* ------------------------------------------------------------------ */
/* Bloque-respuesta del listado (/palas)                              */
/* ------------------------------------------------------------------ */

export interface CatalogPick {
  /** Lista curada de la que sale el ganador. */
  slug: string;
  product: Product;
  price: number;
  /** true si `price` es un precio real de tienda (no PVP). */
  realPrice: boolean;
}

export interface CatalogAnswer {
  question: L10n;
  text: L10n;
  picks: CatalogPick[];
}

function topPick(slug: string): CatalogPick | null {
  const [entry] = curatedEntries(slug, 1);
  if (!entry) return null;
  return {
    slug,
    product: entry.product,
    price: entry.price,
    realPrice: entry.realPrice,
  };
}

/**
 * Respuesta de portada del catálogo de pádel: tres ganadores reales (avanzado,
 * principiante y menos de 150 €) según las listas curadas publicadas.
 */
export function padelCatalogAnswer(): CatalogAnswer | null {
  const advanced = topPick("palas-avanzado");
  const beginner = topPick("palas-principiante");
  const budget = topPick("palas-menos-de-150");
  if (!advanced || !beginner || !budget) return null;

  const picks = [advanced, beginner, budget];
  const name = (k: CatalogPick) => `${k.product.brand} ${k.product.model}`;
  // Si la ganadora de «menos de 150 €» es la misma que la de principiante, se
  // dice una sola vez en vez de repetir el nombre (es el caso hoy: Nox X-One).
  const budgetIsBeginner = budget.product.id === beginner.product.id;

  const build = (withClosing: boolean): L10n => {
    const closingEs = withClosing
      ? " El orden sale de specs de fabricante, encaje y precio real de tienda."
      : "";
    const closingEn = withClosing
      ? " The ranking comes from manufacturer specs, fit and real store prices."
      : "";
    if (budgetIsBeginner) {
      return {
        es:
          `No hay una mejor pala para todos: depende de tu nivel. Para avanzado y profesional manda la ${name(advanced)} (${formatPrice(advanced.price)}); y si empiezas, la ${name(beginner)} (${formatPrice(beginner.price)}), que además es la mejor por menos de 150 €.` +
          closingEs,
        en:
          `There is no single best paddle for everyone: it depends on your level. For advanced and pro players the pick is the ${name(advanced)} (${formatPrice(advanced.price)}); and to start out, the ${name(beginner)} (${formatPrice(beginner.price)}), which is also the best under €150.` +
          closingEn,
      };
    }
    return {
      es:
        `No hay una mejor pala para todos: depende de tu nivel. Para avanzado y profesional manda la ${name(advanced)} (${formatPrice(advanced.price)}); si empiezas, la ${name(beginner)} (${formatPrice(beginner.price)}); y la mejor por menos de 150 € es la ${name(budget)} (${formatPrice(budget.price)}).` +
        closingEs,
      en:
        `There is no single best paddle for everyone: it depends on your level. For advanced and pro players the pick is the ${name(advanced)} (${formatPrice(advanced.price)}); to start out, the ${name(beginner)} (${formatPrice(beginner.price)}); and the best under €150 is the ${name(budget)} (${formatPrice(budget.price)}).` +
        closingEn,
    };
  };

  const variants = [build(true), build(false)];
  const ok = variants.find(
    (v) => wordCount(v.es) >= 40 && wordCount(v.es) <= 60 && wordCount(v.en) >= 40 && wordCount(v.en) <= 60,
  );

  return {
    question: { es: "¿Cuál es la mejor pala de pádel?", en: "What is the best padel paddle?" },
    text: ok ?? variants[0],
    picks,
  };
}
