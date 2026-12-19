import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PRODUCTS, type Product } from "@/data/products";
import { PLAYERS, getPlayer, type Player } from "@/data/players";
import { getBestPrice, formatPrice } from "@/data/offers";
import { getProductImage } from "@/data/product-image";
import { getRatings } from "@/data/ratings";
import { getPlayerBio } from "@/data/player-bios";
import { brandColors, withAlpha } from "@/data/brand-colors";
import { LOCALES, isLocale, localePath, type Locale } from "@/i18n/locales";
import { buildBreadcrumbSchema, buildFaqSchema } from "@/data/schema";
import { absoluteLocaleUrl } from "@/data/site";
import JsonLd from "@/components/JsonLd";
import ProductCard from "@/components/ProductCard";
import RatingBar from "@/components/RatingBar";
import ProductImage from "@/components/ProductImage";

export function generateStaticParams() {
  return LOCALES.flatMap((locale) =>
    PLAYERS.map((p) => ({ locale, slug: p.slug }))
  );
}

export const dynamicParams = false;

/* ------------------------------------------------------------------ */
/* Etiquetas                                                          */
/* ------------------------------------------------------------------ */

const SHAPE: Record<string, { es: string; en: string }> = {
  redonda: { es: "Redonda", en: "Round" },
  lagrima: { es: "Lágrima", en: "Teardrop" },
  diamante: { es: "Diamante", en: "Diamond" },
  hibrida: { es: "Híbrida", en: "Hybrid" },
};

const BALANCE: Record<string, { es: string; en: string }> = {
  bajo: { es: "Balance bajo", en: "Low balance" },
  medio: { es: "Balance medio", en: "Mid balance" },
  alto: { es: "Balance alto", en: "High balance" },
};

const HARDNESS: Record<string, { es: string; en: string }> = {
  blanda: { es: "Goma blanda", en: "Soft foam" },
  media: { es: "Goma media", en: "Medium foam" },
  dura: { es: "Goma dura", en: "Hard foam" },
};

const STYLE: Record<string, { es: string; en: string }> = {
  control: { es: "Control", en: "Control" },
  potencia: { es: "Potencia", en: "Power" },
  polivalente: { es: "Polivalente", en: "All-round" },
};

const LEVEL: Record<string, { es: string; en: string }> = {
  principiante: { es: "Nivel iniciación", en: "Beginner level" },
  intermedio: { es: "Nivel intermedio", en: "Intermediate level" },
  avanzado: { es: "Nivel avanzado", en: "Advanced level" },
  profesional: { es: "Nivel profesional", en: "Pro level" },
};

function label(map: Record<string, { es: string; en: string }>, key: string, locale: Locale) {
  return map[key]?.[locale] ?? key;
}

/** `1999-07-24` → `24 jul 1999` / `24 Jul 1999`. Sin `Date`: el SSR no depende de la zona. */
const MONTHS: Record<Locale, string[]> = {
  es: ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"],
  en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
};
function formatDay(iso: string, locale: Locale): string {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${MONTHS[locale][m - 1]} ${y}`;
}

/**
 * Frase de respuesta directa, 40-60 palabras, al principio de la página.
 * Es el formato que extraen AI Overviews, ChatGPT y Perplexity para responder
 * "qué pala usa X"; sin ella la página no se cita aunque tenga el dato.
 */
function answerSentence(
  name: string,
  modelo: string,
  marca: string,
  year: number,
  locale: Locale
): string {
  return locale === "en"
    ? `${name} plays with the ${marca} ${modelo} (${year}). Below are its manufacturer specs and current prices across stores, plus the other models the player has used.`
    : `${name} juega con la ${marca} ${modelo} (${year}). Debajo tienes sus especificaciones de fabricante y los precios actuales en varias tiendas, además del resto de modelos que ha usado.`;
}

/* ------------------------------------------------------------------ */
/* Datos derivados                                                    */
/* ------------------------------------------------------------------ */

/** Specs de la ficha técnica, ya etiquetadas y en el orden de la ficha. */
function technicalSpecs(p: Product, locale: Locale): [string, string][] {
  const en = locale === "en";
  if (p.padel) {
    return [
      [en ? "Shape" : "Forma", label(SHAPE, p.padel.shape, locale)],
      [en ? "Weight" : "Peso", p.padel.weight],
      [en ? "Balance" : "Balance", p.padel.balance],
      [en ? "Core" : "Núcleo", p.padel.core],
      [en ? "Faces" : "Caras", p.padel.faces],
      [en ? "Foam" : "Goma", label(HARDNESS, p.padel.hardness, locale)],
    ];
  }
  if (p.tenis) {
    return [
      [en ? "Head size" : "Tamiz", `${p.tenis.headSize} in²`],
      [en ? "Strung weight" : "Peso con cuerdas", `${p.tenis.weightStrung} g`],
      [en ? "Pattern" : "Patrón", p.tenis.stringPattern],
      [en ? "Stiffness (RA)" : "Rigidez (RA)", String(p.tenis.stiffness)],
      [en ? "Length" : "Longitud", `${p.tenis.length} cm`],
      [en ? "Swingweight" : "Swingweight", String(p.tenis.swingweight)],
    ];
  }
  return [];
}

/** Specs cortas para la fila del armamento. */
function rowSpecs(p: Product, locale: Locale): string {
  if (p.padel) {
    return `${label(SHAPE, p.padel.shape, locale)} · ${p.padel.weight.replace(/\s+/g, " ")} · ${label(
      BALANCE,
      p.padel.balance,
      locale
    )}`;
  }
  if (p.tenis) {
    return `${p.tenis.headSize} in² · ${p.tenis.weightStrung} g · ${p.tenis.stringPattern} · RA ${
      p.tenis.stiffness
    }`;
  }
  return "";
}

/**
 * Similitud honesta entre dos modelos del mismo deporte: se calcula solo con
 * specs verificadas (forma, balance, goma, tamiz, peso, patrón, rigidez) y con
 * el estilo de juego catalogado. Nunca con opiniones ni con el precio como
 * criterio principal.
 */
function similarityScore(base: Product, cand: Product): number {
  if (cand.id === base.id || cand.sport !== base.sport) return -1;
  let score = 0;

  if (base.padel && cand.padel) {
    if (cand.padel.shape === base.padel.shape) score += 3;
    if (cand.padel.balance === base.padel.balance) score += 2;
    if (cand.padel.hardness === base.padel.hardness) score += 2;
    if (cand.padel.core === base.padel.core) score += 0.5;
  }
  if (base.tenis && cand.tenis) {
    if (Math.abs(cand.tenis.headSize - base.tenis.headSize) <= 5) score += 3;
    if (Math.abs(cand.tenis.weightStrung - base.tenis.weightStrung) <= 10) score += 2;
    if (cand.tenis.stringPattern === base.tenis.stringPattern) score += 1.5;
    if (Math.abs(cand.tenis.stiffness - base.tenis.stiffness) <= 5) score += 1;
  }

  score += cand.style.filter((s) => base.style.includes(s)).length * 2;
  if (cand.brand === base.brand) score += 1;
  if (base.price > 0) {
    const ratio = cand.price / base.price;
    if (ratio >= 0.7 && ratio <= 1.3) score += 1;
  }
  return score;
}

function similarProducts(base: Product, own: Product[], limit = 4): Product[] {
  const ownIds = new Set(own.map((p) => p.id));
  return PRODUCTS.map((cand) => ({
    cand,
    score: ownIds.has(cand.id) ? -1 : similarityScore(base, cand),
  }))
    .filter((x) => x.score > 0)
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      const ra = getProductImage(a.cand).isReal ? 1 : 0;
      const rb = getProductImage(b.cand).isReal ? 1 : 0;
      return rb - ra;
    })
    .slice(0, limit)
    .map((x) => x.cand);
}

/* ------------------------------------------------------------------ */
/* Metadata                                                           */
/* ------------------------------------------------------------------ */

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  const locale: Locale = isLocale(raw) ? raw : "es";
  const player = getPlayer(slug);
  if (!player) return {};

  const actual = player.products[0];
  const esPadel = player.sport === "padel";
  const title =
    locale === "en"
      ? `What ${esPadel ? "paddle" : "racket"} does ${player.name} use? — PalaComparer`
      : `¿Qué ${esPadel ? "pala" : "raqueta"} usa ${player.name}? — PalaComparer`;

  return {
    title,
    description: answerSentence(
      player.name,
      actual.model,
      actual.brand,
      actual.year,
      locale
    ),
    alternates: {
      canonical: `/${locale}/jugadores/${slug}`,
      languages: {
        es: `/es/jugadores/${slug}`,
        en: `/en/jugadores/${slug}`,
        "x-default": `/es/jugadores/${slug}`,
      },
    },
  };
}

/* ------------------------------------------------------------------ */
/* FAQ del jugador                                                    */
/* ------------------------------------------------------------------ */

/**
 * Preguntas frecuentes del jugador. Cada respuesta se construye SOLO con datos
 * que ya están en la ficha: modelo en uso, specs de fabricante, clasificación
 * nivel/estilo del catálogo, mejor precio real de las tiendas y el resto de
 * modelos del jugador. Nada se redacta a mano ni se inventa; si un dato falta
 * (sin ofertas, sin clasificación, un único modelo) la pregunta no se pinta.
 * Alimenta también el JSON-LD FAQPage, que es lo que citan los buscadores y
 * los asistentes de IA.
 */
interface PlayerFaqItem {
  q: string;
  a: string;
  link?: { label: string; href: string };
}

/** Balance corto y localizado («alto» → «high») solo para el texto del FAQ. */
const FAQ_BALANCE: Record<string, { es: string; en: string }> = {
  bajo: { es: "bajo", en: "low" },
  medio: { es: "medio", en: "mid" },
  alto: { es: "alto", en: "high" },
};

/** Specs de fabricante en pares etiqueta: valor, sin duplicar el año en el modelo. */
function faqSpecs(p: Product, locale: Locale): string[] {
  const en = locale === "en";
  if (p.padel) {
    return [
      `${en ? "Shape" : "Forma"}: ${label(SHAPE, p.padel.shape, locale)}`,
      `${en ? "Weight" : "Peso"}: ${p.padel.weight}`,
      `${en ? "Balance" : "Balance"}: ${FAQ_BALANCE[p.padel.balance]?.[locale] ?? p.padel.balance}`,
      `${en ? "Core" : "Núcleo"}: ${p.padel.core}`,
      `${en ? "Faces" : "Caras"}: ${en ? facesEn(p.padel.faces) : p.padel.faces}`,
      `${en ? "Foam" : "Goma"}: ${label(HARDNESS, p.padel.hardness, locale)}`,
    ];
  }
  if (p.tenis) {
    return [
      `${en ? "Head size" : "Tamiz"}: ${p.tenis.headSize} in²`,
      `${en ? "Strung weight" : "Peso con cuerdas"}: ${p.tenis.weightStrung} g`,
      `${en ? "Pattern" : "Patrón"}: ${p.tenis.stringPattern}`,
      `${en ? "Stiffness (RA)" : "Rigidez (RA)"}: ${p.tenis.stiffness}`,
      `${en ? "Length" : "Longitud"}: ${p.tenis.length} cm`,
      `${en ? "Swingweight" : "Swingweight"}: ${p.tenis.swingweight}`,
    ];
  }
  return [];
}

/** Materiales de caras que el catálogo guarda en español, para el texto inglés. */
function facesEn(v: string): string {
  return v
    .replace(/\bCarbono\b/g, "Carbon")
    .replace(/Fibra de vidrio/gi, "Glass fibre")
    .replace(/fibra de vidrio/gi, "glass fibre")
    .replace(/Aluminizado/g, "Aluminised")
    .replace(/aluminizada/g, "aluminised")
    .replace(/híbrido/g, "hybrid")
    .replace(/fibra \+ carbono/g, "fibre + carbon");
}

/** «Nivel intermedio» → «intermedio» (ES) / «Intermediate level» → «intermediate» (EN). */
function shortLevel(v: string, locale: Locale): string {
  return locale === "en"
    ? v.toLowerCase().replace(/ level$/, "")
    : v.toLowerCase().replace(/^nivel /, "");
}

/** «Nox AT10 Pro Cup Hard 2027» ya lleva el año: no se repite como «(2027)». */
function conAno(marca: string, modelo: string, year: number): string {
  return modelo.includes(String(year)) ? `${marca} ${modelo}` : `${marca} ${modelo} (${year})`;
}

function playerFaq(player: Player, actual: Product, locale: Locale): PlayerFaqItem[] {
  const en = locale === "en";
  const esPadel = player.sport === "padel";
  const cosa = en ? (esPadel ? "paddle" : "racket") : esPadel ? "pala" : "raqueta";
  const corto = (p: Product) => p.model.replace(/\s+by\s+.*$/i, "");
  const modelo = corto(actual);
  const faq: PlayerFaqItem[] = [];

  /* 1 — qué pala/raqueta usa */
  const latestYear = player.products[0].year;
  const enElAño = player.products.filter((p) => p.year === latestYear).length;
  const resto = en
    ? player.products.length > 1
      ? enElAño > 1
        ? ` It is one of the ${latestYear} models in our catalogue.`
        : " It is the most recent model in our catalogue."
      : ""
    : player.products.length > 1
      ? enElAño > 1
        ? ` Es uno de sus modelos de ${latestYear} en el catálogo.`
        : " Es su modelo más reciente en el catálogo."
      : "";
  faq.push({
    q: en ? `What ${cosa} does ${player.name} use?` : `¿Qué ${cosa} usa ${player.name}?`,
    a: en
      ? `${player.name} plays with the ${conAno(actual.brand, modelo, actual.year)}.${resto}`
      : `${player.name} juega con la ${conAno(actual.brand, modelo, actual.year)}.${resto}`,
    link: {
      label: en ? `Specs and price: ${actual.brand} ${modelo}` : `Ficha y precio: ${actual.brand} ${modelo}`,
      href: `/producto/${actual.id}`,
    },
  });

  /* 2 — specs de fabricante + clasificación del catálogo */
  const specs = faqSpecs(actual, locale).join(" · ");
  const estilos = actual.style.map((s) => label(STYLE, s, locale).toLowerCase());
  const niveles = actual.level.map((l) => shortLevel(label(LEVEL, l, locale), locale));
  const join = (arr: string[]) =>
    arr.length > 1
      ? `${arr.slice(0, -1).join(", ")} ${en ? "and" : "y"} ${arr[arr.length - 1]}`
      : arr[0];
  const clasificacion =
    estilos.length || niveles.length
      ? en
        ? `${estilos.length ? ` Style: ${join(estilos)}.` : ""}${niveles.length ? ` Level: ${join(niveles)}.` : ""}`
        : `${estilos.length ? ` Estilo: ${join(estilos)}.` : ""}${niveles.length ? ` Nivel: ${join(niveles)}.` : ""}`
      : "";
  faq.push({
    q: en
      ? `What are the specs of the ${actual.brand} ${modelo}?`
      : `¿Qué especificaciones tiene la ${actual.brand} ${modelo}?`,
    a: en ? `Manufacturer specs — ${specs}.${clasificacion}` : `Ficha de fabricante — ${specs}.${clasificacion}`,
  });

  /* 3 — precio real: PVP y mejor oferta verificada */
  const best = getBestPrice(actual.id);
  const precio = formatPrice(actual.price);
  faq.push({
    q: en ? `How much does the ${actual.brand} ${modelo} cost?` : `¿Cuánto cuesta la ${actual.brand} ${modelo}?`,
    a:
      best != null
        ? en
          ? `Its list price is ${precio}; the best price verified in stores right now is ${formatPrice(best)}.`
          : `Su PVP es ${precio}; el mejor precio verificado hoy en tiendas es ${formatPrice(best)}.`
        : en
          ? `Its list price is ${precio}. We have not verified store offers for this model yet.`
          : `Su PVP es ${precio}. Todavía no tenemos ofertas de tiendas verificadas para este modelo.`,
    link: {
      label: en ? "Compare current prices" : "Comparar precios actuales",
      href: `/producto/${actual.id}`,
    },
  });

  /* 4 — otros modelos del jugador en el catálogo */
  const otros = player.products.filter((p) => p.id !== actual.id);
  if (otros.length > 0) {
    const listados = otros
      .slice(0, 4)
      .map((p) => conAno(p.brand, corto(p), p.year))
      .join(", ");
    const mas =
      otros.length > 4
        ? en
          ? ` and ${otros.length - 4} more`
          : ` y ${otros.length - 4} más`
        : "";
    faq.push({
      q: en ? `What other ${cosa}s has ${player.name} used?` : `¿Qué otras ${cosa}s ha usado ${player.name}?`,
      a: en
        ? `Besides the ${modelo}, our catalogue lists: ${listados}${mas}.`
        : `Además de la ${modelo}, el catálogo recoge: ${listados}${mas}.`,
    });
  }

  return faq;
}

/* ------------------------------------------------------------------ */
/* Página                                                             */
/* ------------------------------------------------------------------ */

export default async function JugadorPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  const locale: Locale = isLocale(raw) ? raw : "es";
  const player = getPlayer(slug);
  if (!player) notFound();

  const lp = (path: string) => localePath(locale, path);
  const en = locale === "en";
  const actual = player.products[0];
  const esPadel = player.sport === "padel";
  const colors = brandColors(actual.brand);
  const imagen = getProductImage(actual);
  const mejorPrecio = getBestPrice(actual.id);
  const ratings = getRatings(actual);
  const specs = technicalSpecs(actual, locale);
  const similares = similarProducts(actual, player.products);
  const listado = esPadel ? "/palas" : "/raquetas";
  // Los modelos del catálogo llevan a veces "by <jugador>" en el nombre; en un
  // titular no aporta nada y alarga la línea sin necesidad.
  const modeloCorto = actual.model.replace(/\s+by\s+.*$/i, "");

  /* Ficha de identidad: solo si hay bio verificada (src/data/player-bios.ts). */
  const bio = getPlayerBio(player.slug);
  const faq = playerFaq(player, actual, locale);
  const bioFacts: [string, string][] = [];
  if (bio) {
    bioFacts.push([
      en ? "Born" : "Nacimiento",
      `${formatDay(bio.born, locale)} · ${bio.birthplace[locale]}`,
    ]);
    bioFacts.push([en ? "Height" : "Altura", `${bio.heightCm} cm`]);
    if (bio.hand && bio.side) {
      bioFacts.push([
        en ? "Hand / side" : "Mano / lado",
        `${bio.hand[locale]} · ${bio.side[locale].toLowerCase()}`,
      ]);
    }
    if (bio.nickname) bioFacts.push([en ? "Nickname" : "Apodo", bio.nickname]);
    if (bio.proSince) bioFacts.push([en ? "Pro since" : "Profesional desde", String(bio.proSince)]);
    if (bio.coaches?.length) {
      bioFacts.push([
        en ? "Coach" : "Entrenador",
        bio.coaches.join(en ? " & " : " y "),
      ]);
    }
    if (bio.titlesPP != null) {
      bioFacts.push([en ? "Premier Padel titles" : "Títulos Premier Padel", String(bio.titlesPP)]);
    }
    if (bio.record2026) {
      bioFacts.push([
        en ? "2026 record" : "Balance 2026",
        bio.titles2026
          ? `${bio.record2026} · ${bio.titles2026} ${en ? "titles" : "títulos"}`
          : bio.record2026,
      ]);
    }
  }

  /* Chips: todo sale de specs catalogadas del modelo en uso. */
  const chips: { text: string; brand?: boolean }[] = [
    { text: actual.brand, brand: true },
    { text: String(actual.year) },
  ];
  if (actual.padel) {
    chips.push(
      { text: label(SHAPE, actual.padel.shape, locale) },
      { text: label(BALANCE, actual.padel.balance, locale) },
      { text: label(HARDNESS, actual.padel.hardness, locale) }
    );
  } else if (actual.tenis) {
    chips.push(
      { text: `${actual.tenis.headSize} in²` },
      { text: actual.tenis.stringPattern },
      { text: `RA ${actual.tenis.stiffness}` }
    );
  }
  for (const s of actual.style) chips.push({ text: label(STYLE, s, locale) });
  const nivel = actual.level[actual.level.length - 1];
  if (nivel) chips.push({ text: label(LEVEL, nivel, locale) });

  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: player.name,
    jobTitle: en
      ? esPadel
        ? "Professional padel player"
        : "Professional tennis player"
      : esPadel
        ? "Jugador profesional de pádel"
        : "Jugador profesional de tenis",
    url: absoluteLocaleUrl(locale, `/jugadores/${player.slug}`),
    ...(bio
      ? {
          birthDate: bio.born,
          nationality: bio.country,
          height: { "@type": "QuantitativeValue", value: bio.heightCm, unitCode: "CMT" },
          description: bio.bio[locale],
        }
      : {}),
    // El vínculo jugador-producto es el dato que hace citable la página.
    owns: player.products.map((p) => ({
      "@type": "Product",
      name: `${p.brand} ${p.model}`,
      url: absoluteLocaleUrl(locale, `/producto/${p.id}`),
    })),
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <JsonLd data={personSchema} />
      <JsonLd data={buildFaqSchema(faq)} />
      <JsonLd
        data={buildBreadcrumbSchema(
          [
            { name: en ? "Home" : "Inicio", path: "/" },
            { name: en ? "Players" : "Jugadores", path: "/jugadores" },
            { name: player.name, path: `/jugadores/${player.slug}` },
          ],
          locale
        )}
      />

      <nav className="text-xs text-muted mb-5">
        <Link href={lp("/")} className="hover:text-foreground">
          {en ? "Home" : "Inicio"}
        </Link>
        {" / "}
        <Link href={lp("/jugadores")} className="hover:text-foreground">
          {en ? "Players" : "Jugadores"}
        </Link>
        {" / "}
        <span className="text-foreground">{player.name}</span>
      </nav>

      {/* ---------- Cabecera: dossier con el color de la marca ---------- */}
      <section className="relative overflow-hidden rounded-[26px] border border-overlay-10 bg-surface-container-low">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background: `radial-gradient(88% 130% at 86% -18%, ${withAlpha(
              colors.primary,
              0.34
            )} 0%, ${withAlpha(colors.primary, 0)} 58%), radial-gradient(75% 95% at 104% 112%, ${withAlpha(
              colors.accent,
              0.18
            )} 0%, ${withAlpha(colors.accent, 0)} 55%)`,
          }}
        />
        <div aria-hidden className="pointer-events-none absolute inset-0 dossier-grid opacity-70" />
        <div
          aria-hidden
          className="absolute inset-x-0 top-0 h-[3px]"
          style={{ background: `linear-gradient(90deg, ${colors.primary}, ${colors.accent})` }}
        />
        {/* Marca en vertical: textura, nunca texto informativo. */}
        <span
          aria-hidden
          className="pointer-events-none absolute right-3 top-24 hidden xl:block font-display font-bold uppercase tracking-[0.35em] text-[11px] opacity-[0.28]"
          style={{ color: colors.primary, writingMode: "vertical-rl" }}
        >
          {actual.brand}
        </span>

        <div className="relative grid gap-8 px-6 py-8 sm:px-9 sm:py-10 lg:grid-cols-12 lg:gap-6 lg:items-center">
          <div className="lg:col-span-7 dossier-in">
            <div className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.24em] text-muted">
              <span
                aria-hidden
                className="inline-block h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: colors.primary }}
              />
              <span>{en ? "Equipment file" : "Ficha de material"}</span>
              <span aria-hidden className="h-px w-8 bg-overlay-20" />
              <span style={{ color: esPadel ? "var(--accent-padel-strong)" : "var(--accent-tenis-strong)" }}>
                {esPadel ? (en ? "Padel" : "Pádel") : en ? "Tennis" : "Tenis"}
              </span>
            </div>

            <h1 className="mt-4 font-display font-bold tracking-tight leading-[0.94] text-[clamp(2.1rem,8.4vw,3.75rem)]">
              <span className="block text-base sm:text-lg font-semibold text-muted tracking-normal mb-1.5">
                {en
                  ? `What ${esPadel ? "paddle" : "racket"} does`
                  : `¿Qué ${esPadel ? "pala" : "raqueta"} usa`}
              </span>{" "}
              <span className="block break-words">
                {player.name}
                <span className="text-primary-strong">?</span>
              </span>
            </h1>

            <p className="mt-4 max-w-[54ch] text-[15px] leading-relaxed text-muted">
              {answerSentence(player.name, actual.model, actual.brand, actual.year, locale)}
            </p>

            <ul className="mt-6 flex flex-wrap gap-2">
              {chips.map((c, i) => (
                <li
                  key={`${c.text}-${i}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-overlay-15 bg-overlay-5 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-foreground"
                >
                  {c.brand && (
                    <span
                      aria-hidden
                      className="inline-block h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: colors.primary }}
                    />
                  )}
                  {c.text}
                </li>
              ))}
            </ul>

            {ratings && (
              <div className="mt-7 max-w-md">
                <div className="grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
                  <RatingBar labelKey="potencia" value={ratings.potencia} variant="full" />
                  <RatingBar labelKey="control" value={ratings.control} variant="full" />
                  <RatingBar labelKey="dulce" value={ratings.dulce} variant="full" />
                  <RatingBar labelKey="manejo" value={ratings.manejo} variant="full" />
                </div>
                <p className="mt-2.5 text-[10px] text-muted">
                  {en
                    ? `Estimated from the manufacturer specs of the ${actual.brand} ${actual.model}.`
                    : `Estimación a partir de las specs de fabricante de la ${actual.brand} ${actual.model}.`}
                </p>
              </div>
            )}
          </div>

          {/* Modelo en uso */}
          <div className="lg:col-span-5 dossier-in" style={{ animationDelay: "0.12s" }}>
            <div className="mx-auto w-full max-w-[19rem]">
              <div
                className={`relative aspect-[4/5] overflow-hidden rounded-2xl border border-overlay-10 ${
                  imagen.isReal ? "bg-white" : "bg-overlay-3"
                }`}
              >
                <ProductImage
                  src={imagen.src}
                  unoptimized={imagen.unoptimized}
                  alt={`${actual.brand} ${actual.model}`}
                  fill
                  priority
                  className="object-contain p-5"
                  sizes="(max-width: 1024px) 70vw, 300px"
                />
                <span className="absolute left-3 top-3 rounded-full bg-background/70 px-2 py-1 text-[9px] font-bold uppercase tracking-[0.14em] text-muted backdrop-blur-sm">
                  {en ? "In play" : "En uso"}
                </span>
              </div>
              <div className="mt-3 flex items-start justify-between gap-3 px-0.5">
                <div className="min-w-0">
                  <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted">
                    {actual.brand}
                  </div>
                  <div className="font-display font-semibold leading-snug truncate">
                    {actual.model}
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-[9px] uppercase tracking-wider text-muted">
                    {mejorPrecio != null ? (en ? "From" : "Desde") : "PVP"}
                  </div>
                  <div className="font-display font-bold tabular-nums text-primary-strong">
                    {formatPrice(mejorPrecio ?? actual.price)}
                  </div>
                </div>
              </div>
              <Link
                href={lp(`/producto/${actual.id}`)}
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-foreground hover:text-primary-strong transition-colors"
              >
                {en ? "Full specs and stores" : "Ficha y tiendas"}
                <span aria-hidden>→</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Ficha técnica del modelo en uso */}
        <div className="relative border-t border-overlay-10">
          <dl className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-px bg-overlay-10">
            {specs.map(([k, v]) => (
              <div key={k} className="bg-surface-container-low px-4 py-3">
                <dt className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted">{k}</dt>
                <dd className="mt-1 font-display text-sm font-semibold tabular-nums leading-snug">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ---------- Quién es: bio verificada + carné FIP ---------- */}
      {bio && (
        <section className="mt-12 grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.24em] text-muted">
              <span
                aria-hidden
                className="inline-block h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: colors.primary }}
              />
              <span>{en ? "The player" : "El jugador"}</span>
              <span aria-hidden className="h-px w-8 bg-overlay-20" />
              <span>{en ? "Verified profile" : "Perfil verificado"}</span>
            </div>
            <h2 className="mt-3 font-display text-2xl sm:text-3xl font-bold tracking-tight">
              {en ? `Who is ${player.name}?` : `Quién es ${player.name}`}
            </h2>
            <p className="mt-4 max-w-[62ch] text-[15px] leading-relaxed text-muted">
              {bio.bio[locale]}
            </p>
            <p className="mt-4 text-[11px] leading-relaxed text-muted">
              {en ? "Profile, ranking and career record: " : "Perfil, ranking y palmarés: "}
              <a
                href={bio.source}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-overlay-20 underline-offset-2 hover:text-foreground"
              >
                {en ? "official FIP profile" : "perfil oficial de la FIP"}
              </a>
              {` (${en ? "checked" : "consultado"} ${formatDay(bio.checked, locale)}).`}
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-[22px] border border-overlay-10 bg-surface-container-low p-5 sm:p-6">
              <div
                aria-hidden
                className="absolute inset-x-0 top-0 h-[3px]"
                style={{ background: `linear-gradient(90deg, ${colors.primary}, ${colors.accent})` }}
              />
              {bio.ranking && (
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted">
                      {en ? "FIP ranking" : "Ranking FIP"}
                    </div>
                    <div className="mt-1.5 flex items-baseline gap-1">
                      <span className="font-display text-5xl font-bold leading-none tabular-nums">
                        {bio.ranking.position}
                      </span>
                      <span className="font-display text-2xl leading-none text-muted">º</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-display text-sm font-semibold tabular-nums">
                      {bio.ranking.points.toLocaleString("es-ES")} {en ? "pts" : "puntos"}
                    </div>
                    <div className="mt-0.5 text-[10px] uppercase tracking-[0.14em] text-muted">
                      {en ? `Week ${bio.ranking.week} · ${bio.ranking.season}` : `Semana ${bio.ranking.week} · ${bio.ranking.season}`}
                    </div>
                    {bio.bestRank && (
                      <div className="mt-1 text-[11px] text-muted">
                        {en ? `Career best: No. ${bio.bestRank}` : `Mejor histórico: nº ${bio.bestRank}`}
                      </div>
                    )}
                  </div>
                </div>
              )}
              <dl
                className={`grid gap-x-5 gap-y-3.5 sm:grid-cols-2 ${
                  bio.ranking ? "mt-5 border-t border-overlay-10 pt-4" : ""
                }`}
              >
                {bioFacts.map(([k, v]) => (
                  <div key={k} className="min-w-0">
                    <dt className="text-[9px] font-bold uppercase tracking-[0.18em] text-muted">
                      {k}
                    </dt>
                    <dd className="mt-0.5 break-words text-[13px] font-semibold leading-snug tabular-nums">
                      {v}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>
      )}

      {/* ---------- Preguntas frecuentes (respuestas con datos de la ficha) ---------- */}
      {faq.length > 0 && (
        <section className="mt-12">
          <div className="grid gap-6 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <div className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.24em] text-muted">
                <span
                  aria-hidden
                  className="inline-block h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: colors.primary }}
                />
                <span>{en ? "FAQ" : "Preguntas frecuentes"}</span>
                <span aria-hidden className="h-px w-8 bg-overlay-20" />
                <span>{en ? "Straight answers" : "Respuesta directa"}</span>
              </div>
              <h2 className="mt-3 font-display text-2xl sm:text-3xl font-bold tracking-tight">
                {en
                  ? `Questions about ${player.name}'s ${esPadel ? "paddle" : "racket"}`
                  : `Dudas sobre la ${esPadel ? "pala" : "raqueta"} de ${player.name}`}
              </h2>
              <p className="mt-3 max-w-[46ch] text-[13px] leading-relaxed text-muted">
                {en
                  ? "Answers built from the manufacturer specs on file and the best price verified in stores — no opinions, no guesses."
                  : "Respuestas construidas con las specs de fabricante de la ficha y el mejor precio verificado en tiendas. Sin opiniones ni inventos."}
              </p>
            </div>

            <div className="lg:col-span-8">
              <div className="border-t border-overlay-10">
                {faq.map((item, i) => (
                  <details
                    key={item.q}
                    className="group border-b border-overlay-10"
                    open={i === 0}
                  >
                    <summary className="flex cursor-pointer list-none items-start gap-4 py-4 [&::-webkit-details-marker]:hidden">
                      <span className="mt-0.5 font-display text-[11px] font-bold tabular-nums text-muted transition-colors group-open:text-primary-strong">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <h3 className="flex-1 font-display text-base sm:text-[17px] font-semibold leading-snug tracking-tight">
                        {item.q}
                      </h3>
                      <span
                        aria-hidden
                        className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border border-overlay-20 text-sm leading-none text-muted transition-transform duration-200 group-open:rotate-45"
                      >
                        +
                      </span>
                    </summary>
                    <div className="pb-5 pl-8 pr-2 sm:pr-10">
                      <p className="max-w-[70ch] text-sm leading-relaxed text-muted">{item.a}</p>
                      {item.link && (
                        <Link
                          href={lp(item.link.href)}
                          className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-foreground transition-colors hover:text-primary-strong"
                        >
                          {item.link.label}
                          <span aria-hidden>→</span>
                        </Link>
                      )}
                    </div>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ---------- Armamento ---------- */}
      <section className="mt-12">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-display text-2xl font-bold">{en ? "Armoury" : "Armamento"}</h2>
          <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted">
            {player.products.length} {en ? "models" : "modelos"}
          </span>
        </div>
        <p className="mt-1.5 max-w-[62ch] text-sm text-muted">
          {en
            ? `Every model ${player.name} has been linked with in our catalogue, newest first, with the specs the manufacturer publishes.`
            : `Todos los modelos de ${player.name} que tenemos catalogados, con las specs que publica el fabricante.`}
        </p>

        <ul className="mt-5 border-t border-overlay-10">
          {player.products.map((p) => {
            const img = getProductImage(p);
            const isCurrent = p.id === actual.id;
            const best = getBestPrice(p.id);
            return (
              <li key={`${p.id}-${p.year}`} className="relative border-b border-overlay-10">
                {isCurrent && (
                  <span
                    aria-hidden
                    className="absolute left-0 top-3 bottom-3 w-[3px] rounded-full"
                    style={{ background: `linear-gradient(180deg, ${colors.primary}, ${colors.accent})` }}
                  />
                )}
                <Link
                  href={lp(`/producto/${p.id}`)}
                  className="group grid grid-cols-[56px_minmax(0,1fr)_auto] items-center gap-3 py-3.5 pl-3 pr-1 transition-colors hover:bg-overlay-3 sm:grid-cols-[64px_minmax(0,1fr)_8.5rem_auto] sm:gap-5"
                >
                  <div
                    className={`relative h-14 w-14 overflow-hidden rounded-lg border border-overlay-10 ${
                      img.isReal ? "bg-white" : "bg-overlay-4"
                    }`}
                  >
                    <ProductImage
                      src={img.src}
                      unoptimized={img.unoptimized}
                      alt=""
                      fill
                      className="object-contain p-1"
                      sizes="56px"
                    />
                  </div>

                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-muted">
                        {p.brand}
                      </span>
                      {isCurrent && (
                        <span className="rounded-full bg-primary-container px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-[0.12em] text-on-primary">
                          {en ? "In use" : "En uso"}
                        </span>
                      )}
                    </div>
                    <div className="truncate font-display font-semibold leading-snug">{p.model}</div>
                    <div className="truncate text-xs text-muted">
                      {p.year} · {rowSpecs(p, locale)}
                    </div>
                  </div>

                  <div className="hidden text-right sm:block">
                    <div className="text-[9px] uppercase tracking-wider text-muted">
                      {best != null ? (en ? "From" : "Desde") : "PVP"}
                    </div>
                    <div className="font-display text-sm font-bold tabular-nums">
                      {formatPrice(best ?? p.price)}
                    </div>
                  </div>

                  <span className="text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-primary-strong" aria-hidden>
                    →
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      {/* ---------- Parecidas ---------- */}
      {similares.length > 0 && (
        <section className="mt-14">
          <h2 className="font-display text-2xl font-bold">
            {en ? `Similar build to the ${modeloCorto}` : `Con el ADN de la ${modeloCorto}`}
          </h2>
          <p className="mt-1.5 max-w-[62ch] text-sm text-muted">
            {en
              ? "Chosen by shape, balance, foam, head size and playing style from the catalogue — not by price. Every model keeps its own verified specs."
              : "Elegidas por forma, balance, goma, tamiz y estilo de juego del catálogo, no por precio. Cada modelo conserva sus specs verificadas."}
          </p>
          <div className="mt-5 grid grid-cols-2 gap-4 md:grid-cols-4">
            {similares.map((s) => (
              <ProductCard key={s.id} product={s} bestPrice={getBestPrice(s.id)} />
            ))}
          </div>
        </section>
      )}

      {/* ---------- Salida al catálogo ---------- */}
      <div className="mt-12 flex flex-wrap items-center gap-4 border-t border-overlay-10 pt-6">
        <Link href={lp(listado)} className="btn-outline px-4 py-2 text-sm">
          {esPadel
            ? en
              ? "All padel paddles"
              : "Todas las palas de pádel"
            : en
              ? "All tennis rackets"
              : "Todas las raquetas de tenis"}
        </Link>
        <Link href={lp("/comparar")} className="text-sm text-muted hover:text-primary-strong">
          {en ? "Compare two models side by side →" : "Comparar dos modelos lado a lado →"}
        </Link>
      </div>
    </div>
  );
}
