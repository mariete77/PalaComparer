// Listas curadas: rankings por nivel y por presupuesto.
//
// El orden no es una opinión: sale de las specs del fabricante (forma, goma,
// balance, caras, peso) convertidas a las notas 1–10 de `ratings.ts`, del
// encaje con el nivel que declara el propio fabricante y del precio de tienda
// (`getRealBestPrice`, y PVP si aún no hay oferta verificada). Cada lista
// publica sus pesos en la página y cada pala lleva sus razones sacadas de los
// mismos datos que la ficha.

import { PRODUCTS, type Level, type Product } from "./products";
import { getRatings } from "./ratings";
import { getRealBestPrice } from "./real-best-price";
import { formatPrice } from "./offers";

/** Texto bilingüe (mismo patrón que las descripciones de producto). */
export type L10n = { es: string; en: string };

export type CuratedListKind = "level" | "budget";

export interface CuratedList {
  slug: string;
  kind: CuratedListKind;
  /** Nivel objetivo (solo listas `level`). */
  level?: Level;
  /** Tope de precio de tienda en euros (solo listas `budget`). */
  maxPrice?: number;
  /** Cuántas palas se publican. */
  limit: number;
  /** Nombre corto para el hub y los enlaces cruzados. */
  name: L10n;
  /** H1 de la página. */
  title: L10n;
  metaDesc: L10n;
  /** Entradilla: por qué existe la lista y qué criterio manda. */
  lead: L10n;
  /** Criterios publicados tal cual en «Cómo se ordena esta lista». */
  criteria: L10n[];
}

/* ------------------------------------------------------------------ */
/* Etiquetas                                                          */
/* ------------------------------------------------------------------ */

const SHAPE: Record<string, L10n> = {
  redonda: { es: "redonda", en: "round" },
  lagrima: { es: "lágrima", en: "teardrop" },
  diamante: { es: "diamante", en: "diamond" },
  hibrida: { es: "híbrida", en: "hybrid" },
};

const HARDNESS: Record<string, L10n> = {
  blanda: { es: "blanda", en: "soft" },
  media: { es: "media", en: "medium" },
  dura: { es: "dura", en: "hard" },
};

const BALANCE: Record<string, L10n> = {
  bajo: { es: "bajo", en: "low" },
  medio: { es: "medio", en: "mid" },
  alto: { es: "alto", en: "high" },
};

const LEVEL: Record<Level, L10n> = {
  principiante: { es: "principiante", en: "beginner" },
  intermedio: { es: "intermedio", en: "intermediate" },
  avanzado: { es: "avanzado", en: "advanced" },
  profesional: { es: "profesional", en: "pro" },
};

/* ------------------------------------------------------------------ */
/* Definición de las listas                                           */
/* ------------------------------------------------------------------ */

const CRITERIA_PRICE: L10n = {
  es: "Precio (20 %) y vigencia (10 %): el mejor precio de tienda pesa frente al resto de la lista y las colecciones 2027 y 2026 van por delante de las anteriores.",
  en: "Price (20%) and recency (10%): the best store price counts against the rest of the list, and 2027/2026 collections rank ahead of older ones.",
};

export const CURATED_LISTS: CuratedList[] = [
  {
    slug: "palas-principiante",
    kind: "level",
    level: "principiante",
    limit: 5,
    name: { es: "Para empezar", en: "Getting started" },
    title: {
      es: "Mejores palas de pádel para principiantes",
      en: "Best padel paddles for beginners",
    },
    metaDesc: {
      es: "Las palas de pádel para principiantes con mejor encaje por specs: punto dulce, manejo, goma blanda y precio de tienda real.",
      en: "The beginner padel paddles with the best spec fit: sweet spot, manoeuvrability, soft core and real store prices.",
    },
    lead: {
      es: "Si llevas menos de un año o juegas de vez en cuando, la pala no tiene que darte más potencia: tiene que perdonar. Estas cinco son las que mejor combinan punto dulce, manejabilidad y goma blanda entre las que el fabricante clasifica para iniciación. El orden sale de la ficha técnica, no de una opinión.",
      en: "If you have been playing for less than a year, or only get on court now and then, the paddle does not need to give you more power — it needs to forgive. These five combine sweet spot, manoeuvrability and a soft core better than any other paddle the manufacturer classes as beginner. The order comes from the spec sheet, not an opinion.",
    },
    criteria: [
      {
        es: "Nivel declarado: solo entran palas que el fabricante clasifica como principiante.",
        en: "Declared level: only paddles the manufacturer classes as beginner are eligible.",
      },
      {
        es: "Encaje (70 %): punto dulce 30 %, manejo 30 %, goma blanda 20 % y forma redonda o híbrida 20 %.",
        en: "Fit (70%): sweet spot 30%, manoeuvrability 30%, soft core 20% and round or hybrid shape 20%.",
      },
      CRITERIA_PRICE,
    ],
  },
  {
    slug: "palas-intermedio",
    kind: "level",
    level: "intermedio",
    limit: 5,
    name: { es: "Nivel intermedio", en: "Intermediate" },
    title: {
      es: "Mejores palas de pádel para nivel intermedio",
      en: "Best padel paddles for intermediate players",
    },
    metaDesc: {
      es: "Palas de pádel para nivel intermedio ordenadas por specs: control, punto dulce, manejo y goma, con precio real y razones de cada puesto.",
      en: "Intermediate padel paddles ranked on specs — control, sweet spot, manoeuvrability and core — with real prices and the reason for every spot.",
    },
    lead: {
      es: "Ya juegas con regularidad y los golpes básicos están: toca una pala que acompañe sin quedarse corta. Estas cinco suman control, punto dulce y manejabilidad con gomas blandas o medias, sin saltar a precios de gama alta.",
      en: "You play regularly and the basic shots are there: it is time for a paddle that keeps up. These five add control, sweet spot and manoeuvrability with soft or medium cores, without jumping to top-tier prices.",
    },
    criteria: [
      {
        es: "Nivel declarado: palas clasificadas para intermedio (también las que comparten intermedio y avanzado).",
        en: "Declared level: paddles classed as intermediate (including those shared with advanced).",
      },
      {
        es: "Encaje (70 %): control 30 %, punto dulce 25 %, manejo 20 %, goma 15 % y forma 10 %.",
        en: "Fit (70%): control 30%, sweet spot 25%, manoeuvrability 20%, core 15% and shape 10%.",
      },
      CRITERIA_PRICE,
    ],
  },
  {
    slug: "palas-avanzado",
    kind: "level",
    level: "avanzado",
    limit: 5,
    name: { es: "Nivel avanzado", en: "Advanced" },
    title: {
      es: "Mejores palas de pádel para nivel avanzado",
      en: "Best padel paddles for advanced players",
    },
    metaDesc: {
      es: "Palas de pádel para nivel avanzado: potencia y control a partes iguales, gomas medias o duras y carbono, ordenadas por specs y con precio real.",
      en: "Advanced padel paddles: even split of power and control, medium or hard cores and carbon, ranked on specs with real prices.",
    },
    lead: {
      es: "Compites o juegas a alto nivel y la pala ya decide puntos. En esta categoría mandan la potencia y el control a partes iguales, con gomas medias o duras, balance medio o alto y caras de carbono. Son palas que piden un golpe consolidado a cambio de pegada.",
      en: "You compete or play at a high level, and the paddle now decides points. In this category power and control carry equal weight, with medium or hard cores, mid or high balance and carbon faces. These paddles ask for a settled stroke in exchange for punch.",
    },
    criteria: [
      {
        es: "Nivel declarado: palas clasificadas para avanzado o para avanzado y profesional.",
        en: "Declared level: paddles classed as advanced, or as advanced and pro.",
      },
      {
        es: "Encaje (70 %): potencia 35 %, control 35 %, punto dulce 10 %, goma 10 %, balance 5 % y carbono de las caras 5 %.",
        en: "Fit (70%): power 35%, control 35%, sweet spot 10%, core 10%, balance 5% and face carbon 5%.",
      },
      CRITERIA_PRICE,
    ],
  },
  {
    slug: "palas-profesional",
    kind: "level",
    level: "profesional",
    limit: 5,
    name: { es: "Nivel profesional", en: "Pro level" },
    title: {
      es: "Mejores palas de pádel de nivel profesional",
      en: "Best pro-level padel paddles",
    },
    metaDesc: {
      es: "Palas de pádel de gama de competición: diamantes e híbridas con balance alto, goma dura y carbono 18K o 24K, ordenadas por specs y con precio real.",
      en: "Competition-grade padel paddles: diamonds and hybrids with high balance, hard cores and 18K or 24K carbon, ranked on specs with real prices.",
    },
    lead: {
      es: "Gama de competición: diamantes e híbridas con balance alto, goma dura y caras de carbono de alto gramaje. Son las que más pegan del catálogo y también las que más piden a cambio: si tu golpe todavía no es regular, la lista de nivel avanzado te va a servir mejor.",
      en: "Competition grade: diamonds and hybrids with high balance, hard cores and high-grammage carbon faces. These hit hardest in the catalogue and also ask for the most in return — if your stroke is not consistent yet, the advanced list will serve you better.",
    },
    criteria: [
      {
        es: "Nivel declarado: palas clasificadas para profesional (también las que comparten avanzado y profesional).",
        en: "Declared level: paddles classed as pro (including those shared with advanced).",
      },
      {
        es: "Encaje (70 %): potencia 40 %, control 25 %, goma 15 %, balance 10 % y carbono de las caras 10 %.",
        en: "Fit (70%): power 40%, control 25%, core 15%, balance 10% and face carbon 10%.",
      },
      CRITERIA_PRICE,
    ],
  },
  {
    slug: "palas-menos-de-150",
    kind: "budget",
    maxPrice: 150,
    limit: 6,
    name: { es: "Por menos de 150 €", en: "Under €150" },
    title: {
      es: "Mejores palas de pádel por menos de 150 €",
      en: "Best padel paddles under €150",
    },
    metaDesc: {
      es: "Las mejores palas de pádel por menos de 150 €: nota media de specs, precio de tienda verificado y el motivo de cada puesto.",
      en: "The best padel paddles under €150: average spec score, verified store price and the reason behind every spot.",
    },
    lead: {
      es: "Jugar bien no exige gastar 300 €. Estas seis son las que mejor nota media de specs sacan entre todas las palas del catálogo con un precio de tienda por debajo de 150 €. Es una lista generalista: cada ficha indica el nivel al que va dirigida, así que cruza el dato con la lista de tu nivel.",
      en: "Playing well does not require spending €300. These six post the best average spec score among every paddle in the catalogue with a store price under €150. It is a general list: each product page states the level it targets, so cross-check it with the list for your level.",
    },
    criteria: [
      {
        es: "Tope de precio: mejor precio verificado en tienda, o PVP cuando todavía no hay una oferta verificable, por debajo de 150 €.",
        en: "Price cap: best verified store price — or RRP where no verifiable offer exists yet — under €150.",
      },
      {
        es: "Encaje (70 %): media de las cuatro notas de specs (potencia, control, punto dulce y manejo).",
        en: "Fit (70%): average of the four spec scores (power, control, sweet spot and manoeuvrability).",
      },
      CRITERIA_PRICE,
    ],
  },
];

export function getCuratedList(slug: string): CuratedList | undefined {
  return CURATED_LISTS.find((l) => l.slug === slug);
}

/* ------------------------------------------------------------------ */
/* Precio y puntuación                                                */
/* ------------------------------------------------------------------ */

/** Precio honesto: mejor precio real de tienda o, si no lo hay, el PVP. */
export function listPrice(p: Product): number {
  return getRealBestPrice(p.id) ?? p.price;
}

export function hasRealStorePrice(p: Product): boolean {
  return getRealBestPrice(p.id) != null;
}

const clamp01 = (n: number) => Math.max(0, Math.min(1, n));

/** K del carbono de las caras: 24, 18, 12, 3 o 0 si no se reconoce. */
function carbonK(faces: string): number {
  const f = faces.toLowerCase();
  if (/24\s*k/.test(f)) return 24;
  if (/18\s*k/.test(f)) return 18;
  if (/12\s*k/.test(f)) return 12;
  if (/3\s*k/.test(f)) return 3;
  return 0;
}

/**
 * Encaje 0–100 de la pala con el nivel de la lista. Los pesos de cada nivel
 * son los que se publican en `criteria` y los mismos que se usan al ordenar:
 * cambiar uno aquí obliga a cambiar el texto de la lista.
 */
function levelFit(p: Product, level: Level): number {
  const r = getRatings(p);
  if (!r || !p.padel) return 0;
  const s = p.padel;
  const k = carbonK(s.faces);
  const carbon = k >= 18 ? 1 : k === 12 ? 0.8 : 0.4;
  const hard = { blanda: 0.25, media: 0.65, dura: 1 }[s.hardness];
  const balance = { bajo: 0.4, medio: 0.8, alto: 1 }[s.balance];
  const roundness = { redonda: 1, hibrida: 0.75, lagrima: 0.55, diamante: 0.3 }[s.shape];
  const anyShape = { redonda: 0.8, hibrida: 1, lagrima: 0.9, diamante: 0.7 }[s.shape];

  switch (level) {
    case "principiante":
      return 100 * (0.3 * (r.dulce / 10) + 0.3 * (r.manejo / 10) + 0.2 * (1 - hard) + 0.2 * roundness);
    case "intermedio":
      return (
        100 *
        (0.3 * (r.control / 10) +
          0.25 * (r.dulce / 10) +
          0.2 * (r.manejo / 10) +
          0.15 * Math.max(hard, 1 - hard) * 0.8 +
          0.1 * anyShape)
      );
    case "avanzado":
      return (
        100 *
        (0.35 * (r.potencia / 10) +
          0.35 * (r.control / 10) +
          0.1 * (r.dulce / 10) +
          0.1 * hard +
          0.05 * balance +
          0.05 * carbon)
      );
    case "profesional":
      return 100 * (0.4 * (r.potencia / 10) + 0.25 * (r.control / 10) + 0.15 * hard + 0.1 * balance + 0.1 * carbon);
  }
}

/** Encaje 0–100 con la lista: nivel declarado o media de las cuatro notas. */
function fitScore(p: Product, list: CuratedList): number {
  if (list.kind === "level" && list.level) return levelFit(p, list.level);
  const r = getRatings(p);
  if (!r) return 0;
  return ((r.potencia + r.control + r.dulce + r.manejo) / 4) * 10;
}

/** 0–1: 1 en la pala más barata de la lista, 0 en la más cara. */
function valueFit(price: number, poolPrices: number[]): number {
  const min = Math.min(...poolPrices);
  const max = Math.max(...poolPrices);
  if (max <= min) return 0.5;
  return clamp01(1 - (price - min) / (max - min));
}

/** 0–1: vigencia del modelo. */
function freshness(year: number): number {
  return year >= 2027 ? 1 : year >= 2026 ? 0.85 : year >= 2025 ? 0.55 : 0.3;
}

/* ------------------------------------------------------------------ */
/* Razones                                                            */
/* ------------------------------------------------------------------ */

/**
 * Tres razones por pala, construidas con los mismos números que la ficha
 * (notas 1–10 y specs) y el precio. Son frases cerradas en ES y EN.
 */
function buildReasons(p: Product, list: CuratedList): L10n[] {
  const r = getRatings(p);
  const s = p.padel;
  if (!r || !s) return [];

  const shape = SHAPE[s.shape];
  const hard = HARDNESS[s.hardness];
  const balance = BALANCE[s.balance];
  const price = listPrice(p);
  const real = hasRealStorePrice(p);
  const k = carbonK(s.faces);

  const priceReason: L10n = real
    ? {
        es: `Mejor precio verificado en tienda: ${formatPrice(price)} (PVP ${formatPrice(p.price)}).`,
        en: `Best verified store price: ${formatPrice(price)} (RRP ${formatPrice(p.price)}).`,
      }
    : {
        es: `PVP de ${formatPrice(price)}: todavía no hay una oferta de tienda verificable para este modelo.`,
        en: `RRP ${formatPrice(price)}: no verifiable store offer for this model yet.`,
      };

  if (list.kind === "budget") {
    const avg = (r.potencia + r.control + r.dulce + r.manejo) / 4;
    const avgEs = avg.toFixed(1).replace(".", ",");
    const avgEn = avg.toFixed(1);
    const levels = p.level.map((l) => LEVEL[l]);
    return [
      {
        es: `Media de specs ${avgEs}/10: potencia ${r.potencia}, control ${r.control}, punto dulce ${r.dulce}, manejo ${r.manejo}.`,
        en: `Average spec score ${avgEn}/10: power ${r.potencia}, control ${r.control}, sweet spot ${r.dulce}, manoeuvrability ${r.manejo}.`,
      },
      {
        es: `Nivel declarado: ${levels.map((l) => l.es).join(" y ")} · forma ${shape.es}, goma ${hard.es}.`,
        en: `Declared level: ${levels.map((l) => l.en).join(" and ")} · ${shape.en} shape, ${hard.en} core.`,
      },
      priceReason,
    ];
  }

  switch (list.level) {
    case "principiante": {
      const shapeClause: Record<string, L10n> = {
        redonda: {
          es: "la geometría que más perdona cuando la bola no va al centro",
          en: "the most forgiving geometry when you do not find the centre",
        },
        hibrida: {
          es: "perdona más que una lágrima sin renunciar a algo de pegada",
          en: "more forgiving than a teardrop without giving up all the punch",
        },
        lagrima: {
          es: "algo menos de margen que una redonda, con más pegada",
          en: "a little less margin than a round, with more punch",
        },
        diamante: {
          es: "la forma más exigente: pide golpe centrado",
          en: "the most demanding shape: asks for centred contact",
        },
      };
      return [
        {
          es: `Punto dulce ${r.dulce}/10 en forma ${shape.es}: ${shapeClause[s.shape].es}.`,
          en: `Sweet spot ${r.dulce}/10 in a ${shape.en} shape: ${shapeClause[s.shape].en}.`,
        },
        {
          es:
            r.manejo >= 9
              ? `Manejo ${r.manejo}/10 con goma ${hard.es} (${s.core}): se mueve sin esfuerzo en la volea.`
              : `Manejo ${r.manejo}/10 con goma ${hard.es} (${s.core}): se maneja con soltura y no carga el brazo.`,
          en:
            r.manejo >= 9
              ? `Manoeuvrability ${r.manejo}/10 with a ${hard.en} core (${s.core}): effortless at the net.`
              : `Manoeuvrability ${r.manejo}/10 with a ${hard.en} core (${s.core}): easy to swing and kind on the arm.`,
        },
        priceReason,
      ];
    }
    case "intermedio":
      return [
        {
          es: `Control ${r.control}/10 y punto dulce ${r.dulce}/10 en forma ${shape.es}: precisa sin dejar de perdonar.`,
          en: `Control ${r.control}/10 and sweet spot ${r.dulce}/10 in a ${shape.en} shape: precise without giving up forgiveness.`,
        },
        {
          es: `Manejo ${r.manejo}/10 con goma ${hard.es} (${s.core}) y balance ${balance.es}: ${
            r.manejo >= 9 ? "rapidísima en la volea" : "ágil en la volea y sin lastre atrás"
          }.`,
          en: `Manoeuvrability ${r.manejo}/10 with a ${hard.en} core (${s.core}) and ${balance.en} balance: ${
            r.manejo >= 9 ? "very quick at the net" : "lively at the net, no dragging at the back"
          }.`,
        },
        priceReason,
      ];
    case "avanzado":
      return [
        {
          es:
            r.potencia >= 8 && r.control <= 4
              ? `Potencia ${r.potencia}/10 con control ${r.control}/10: pegada de remate, pide golpe centrado.`
              : `Potencia ${r.potencia}/10 y control ${r.control}/10: ${
                  r.control >= 7 ? "margen de sobra para defender" : "equilibrio entre ataque y defensa"
                }.`,
          en:
            r.potencia >= 8 && r.control <= 4
              ? `Power ${r.potencia}/10 with control ${r.control}/10: smash punch, asks for centred contact.`
              : `Power ${r.potencia}/10 and control ${r.control}/10: ${
                  r.control >= 7 ? "plenty of margin to defend" : "a balance between attack and defence"
                }.`,
        },
        {
          es: `Caras: ${s.faces} · goma ${hard.es} (${s.core}) · balance ${balance.es}.`,
          en: `Faces: ${s.faces} · ${hard.en} core (${s.core}) · ${balance.en} balance.`,
        },
        priceReason,
      ];
    default:
      return [
        {
          es: `Perfil de competición: potencia ${r.potencia}/10, goma ${hard.es} y balance ${balance.es}.`,
          en: `Competition profile: power ${r.potencia}/10, ${hard.en} core and ${balance.en} balance.`,
        },
        k >= 18
          ? {
              es: `Caras: ${s.faces} — carbono de alto gramaje, tacto seco y la pegada más alta del catálogo.`,
              en: `Faces: ${s.faces} — high-grammage carbon, crisp feel and the hardest hitting end of the catalogue.`,
            }
          : k === 12
            ? {
                es: `Caras: ${s.faces} — carbono estándar de gama alta, más elástico que el 18K.`,
                en: `Faces: ${s.faces} — standard high-end carbon, more elastic than 18K.`,
              }
            : {
                es: `Caras: ${s.faces}.`,
                en: `Faces: ${s.faces}.`,
              },
        priceReason,
      ];
  }
}

/* ------------------------------------------------------------------ */
/* Salida                                                             */
/* ------------------------------------------------------------------ */

export interface CuratedEntry {
  rank: number;
  product: Product;
  /** Precio de la lista: mejor precio real o PVP. */
  price: number;
  pvp: number;
  /** true si `price` es un precio de tienda verificado. */
  realPrice: boolean;
  /** Nota de la lista 0–100 (encaje 70 % · precio 20 % · vigencia 10 %). */
  score: number;
  reasons: L10n[];
}

/** Pool de candidatos de una lista (pádel, nivel o tope de precio). */
export function candidatePool(list: CuratedList): Product[] {
  return PRODUCTS.filter((p) => {
    if (p.sport !== "padel" || !p.padel) return false;
    if (list.kind === "level") return !!list.level && p.level.includes(list.level);
    return list.maxPrice != null && listPrice(p) <= list.maxPrice;
  });
}

/**
 * Ranking de una lista: encaje 70 % · precio 20 % · vigencia 10 %. Empates a
 * precio (la más barata primero). Devuelve como mucho `limit` entradas.
 */
export function curatedEntries(slug: string, limitOverride?: number): CuratedEntry[] {
  const list = getCuratedList(slug);
  if (!list) return [];
  const pool = candidatePool(list);
  const prices = pool.map(listPrice);

  const rows = pool
    .map((product) => {
      const fit = fitScore(product, list);
      const value = valueFit(listPrice(product), prices);
      const score = Math.round(0.7 * fit + 0.2 * 100 * value + 0.1 * 100 * freshness(product.year));
      return { product, score };
    })
    .sort((a, b) => b.score - a.score || listPrice(a.product) - listPrice(b.product));

  return rows.slice(0, limitOverride ?? list.limit).map((row, i) => ({
    rank: i + 1,
    product: row.product,
    price: listPrice(row.product),
    pvp: row.product.price,
    realPrice: hasRealStorePrice(row.product),
    score: row.score,
    reasons: buildReasons(row.product, list),
  }));
}
