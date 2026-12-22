import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  CURATED_LISTS,
  curatedEntries,
  getCuratedList,
  type L10n,
} from "@/data/lists";
import { formatPrice, PRICE_SNAPSHOT } from "@/data/offers";
import { getProductImage } from "@/data/product-image";
import { buildBreadcrumbSchema, buildItemListSchema } from "@/data/schema";
import JsonLd from "@/components/JsonLd";
import ProductCard from "@/components/ProductCard";
import ProductImage from "@/components/ProductImage";
import { LOCALES, isLocale, localePath, translate, type Locale } from "@/i18n/locales";

export function generateStaticParams() {
  return LOCALES.flatMap((locale) => CURATED_LISTS.map((l) => ({ locale, slug: l.slug })));
}

// Solo existen las listas definidas en `src/data/lists.ts`: cualquier otro slug es 404.
export const dynamicParams = false;

/* ------------------------------------------------------------------ */
/* Etiquetas                                                          */
/* ------------------------------------------------------------------ */

const LEVEL_LABEL: Record<string, L10n> = {
  principiante: { es: "Principiante", en: "Beginner" },
  intermedio: { es: "Intermedio", en: "Intermediate" },
  avanzado: { es: "Avanzado", en: "Advanced" },
  profesional: { es: "Profesional", en: "Pro" },
};

const STYLE_LABEL: Record<string, L10n> = {
  control: { es: "Control", en: "Control" },
  potencia: { es: "Potencia", en: "Power" },
  polivalente: { es: "Polivalente", en: "All-round" },
};

const SHAPE_LABEL: Record<string, L10n> = {
  redonda: { es: "Redonda", en: "Round" },
  lagrima: { es: "Lágrima", en: "Teardrop" },
  diamante: { es: "Diamante", en: "Diamond" },
  hibrida: { es: "Híbrida", en: "Hybrid" },
};

const HARDNESS_LABEL: Record<string, L10n> = {
  blanda: { es: "Goma blanda", en: "Soft core" },
  media: { es: "Goma media", en: "Medium core" },
  dura: { es: "Goma dura", en: "Hard core" },
};

const BALANCE_LABEL: Record<string, L10n> = {
  bajo: { es: "Balance bajo", en: "Low balance" },
  medio: { es: "Balance medio", en: "Mid balance" },
  alto: { es: "Balance alto", en: "High balance" },
};

const pick = (map: Record<string, L10n>, key: string, locale: Locale) =>
  map[key]?.[locale] ?? key;

/**
 * Nombre del modelo sin el año suelto al final ("AT10 Genius Ultra Light 2026
 * by Agustín Tapia" → "AT10 Genius Ultra Light by Agustín Tapia"): el año ya
 * se pinta aparte en la fila y repetirlo dos veces se lee como un error.
 */
function displayModel(model: string): string {
  return model.replace(/\s+(20\d\d)(?=\s+by\b|\s*$)/, "");
}

/** "26 ago 2026" sin depender de Intl (mismo formato que la ficha de producto). */
function formatSnapshotDate(iso: string, locale: Locale): string {
  const d = new Date(`${iso}T12:00:00Z`);
  if (Number.isNaN(d.getTime())) return iso;
  const months =
    locale === "en"
      ? ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
      : ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
  return `${d.getUTCDate()} ${months[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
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
  const list = getCuratedList(slug);
  if (!list) return {};

  const title = `${list.title[locale]} — PalaComparer`;
  return {
    title,
    description: list.metaDesc[locale],
    alternates: {
      canonical: `/${locale}/mejores/${slug}`,
      languages: {
        es: `/es/mejores/${slug}`,
        en: `/en/mejores/${slug}`,
        "x-default": `/es/mejores/${slug}`,
      },
    },
    openGraph: {
      title,
      description: list.metaDesc[locale],
      type: "article",
    },
  };
}

/* ------------------------------------------------------------------ */
/* Página                                                             */
/* ------------------------------------------------------------------ */

export default async function ListaPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  const locale: Locale = isLocale(raw) ? raw : "es";
  const list = getCuratedList(slug);
  if (!list) notFound();

  const t = (key: Parameters<typeof translate>[1], p?: Record<string, string | number>) =>
    translate(locale, key, p);
  const en = locale === "en";
  const entries = curatedEntries(slug);
  if (entries.length === 0) notFound();

  const [lead, ...rest] = entries;
  const others = CURATED_LISTS.filter((l) => l.slug !== slug);
  const updatedLabel = formatSnapshotDate(PRICE_SNAPSHOT, locale);

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <JsonLd
        data={buildItemListSchema(
          list.title[locale],
          entries.map((e) => e.product),
          locale
        )}
      />
      <JsonLd
        data={buildBreadcrumbSchema(
          [
            { name: en ? "Home" : "Inicio", path: "/" },
            { name: en ? "Best lists" : "Mejores", path: "/mejores" },
            { name: list.name[locale], path: `/mejores/${slug}` },
          ],
          locale
        )}
      />

      <nav className="text-xs text-muted mb-5">
        <Link href={localePath(locale, "/")} className="hover:text-foreground">
          {en ? "Home" : "Inicio"}
        </Link>
        {" / "}
        <Link href={localePath(locale, "/mejores")} className="hover:text-foreground">
          {en ? "Best lists" : "Mejores"}
        </Link>
        {" / "}
        <span className="text-foreground">{list.name[locale]}</span>
      </nav>

      {/* ---------- Cabecera ---------- */}
      <header className="max-w-3xl">
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-padel-strong">
          {t("listas.eyebrow")} · {en ? "Padel" : "Pádel"}
        </p>
        <h1 className="mt-2 font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-balance">
          {list.title[locale]}
        </h1>
        <p className="mt-4 leading-relaxed text-muted">{list.lead[locale]}</p>
        <div className="mt-5 flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-overlay-10 bg-overlay-5 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-foreground">
            {t("listas.palas", { n: entries.length })}
          </span>
          <span className="rounded-full border border-overlay-10 bg-overlay-5 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-muted">
            {en ? "Prices checked" : "Precios revisados"}: {updatedLabel}
          </span>
        </div>
      </header>

      {/* ---------- Cómo se ordena ---------- */}
      <section
        aria-labelledby="como-se-ordena"
        className="mt-8 rounded-[22px] border border-overlay-10 bg-surface-container-low/60 p-5 sm:p-6"
      >
        <h2 id="como-se-ordena" className="font-display text-base font-bold">
          {t("listas.comoSeOrdena")}
        </h2>
        <ol className="mt-4 grid gap-4 md:grid-cols-3">
          {list.criteria.map((c, i) => (
            <li key={i} className="flex gap-3">
              <span className="shrink-0 font-display text-[11px] font-bold tabular-nums leading-5 text-padel-strong">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="text-xs leading-relaxed text-muted">{c[locale]}</p>
            </li>
          ))}
        </ol>
        <p className="mt-4 border-t border-overlay-5 pt-3 text-[11px] leading-relaxed text-muted">
          {t("listas.aviso")}
        </p>
      </section>

      {/* ---------- La lista: nº 1 destacado ---------- */}
      <section aria-labelledby="la-lista" className="mt-10">
        <div className="mb-5 flex items-end justify-between gap-4">
          <h2 id="la-lista" className="font-display text-2xl font-bold">
            {t("listas.laLista")}
          </h2>
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted">
            {t("listas.notaOrden")}
          </p>
        </div>

        <article className="relative overflow-hidden rounded-[26px] border border-overlay-10 bg-surface-container-low p-4 sm:p-6">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 dossier-grid opacity-50" />
          <div className="relative grid gap-6 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-9">
            {/* Media + precio */}
            <div className="mx-auto w-full max-w-[280px]">
              <Link
                href={localePath(locale, `/producto/${lead.product.id}`)}
                aria-label={`${lead.product.brand} ${lead.product.model}`}
                className="group relative block aspect-[4/5] overflow-hidden rounded-[20px] border border-overlay-10 bg-white"
              >
                <ProductImage
                  src={getProductImage(lead.product).src}
                  unoptimized={getProductImage(lead.product).unoptimized}
                  alt={`${lead.product.brand} ${lead.product.model}`}
                  fill
                  priority
                  className="object-contain p-6 transition-transform duration-300 ease-out group-hover:scale-[1.04]"
                  sizes="280px"
                />
                <span className="absolute left-3 top-3 rounded border border-overlay-10 bg-surface/70 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-on-surface">
                  {en ? "Padel" : "Pádel"}
                </span>
              </Link>
              <div className="mt-3 rounded-2xl border border-overlay-10 bg-surface-container-lowest/50 px-3 py-2.5 text-center">
                <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-muted">
                  {lead.realPrice ? t("listas.precioVerificado") : t("listas.pvpFabricante")}
                </p>
                <p className="mt-0.5 font-display text-xl font-bold tabular-nums text-primary-strong">
                  {formatPrice(lead.price)}
                </p>
                {lead.realPrice && lead.pvp > lead.price && (
                  <p className="text-[11px] text-muted tabular-nums">
                    {en ? "RRP" : "PVP"} {formatPrice(lead.pvp)}
                  </p>
                )}
              </div>
            </div>

            {/* Ficha editorial */}
            <div className="flex min-w-0 flex-col">
              <div className="flex items-center gap-2">
                <span className="font-display text-3xl font-extrabold tabular-nums leading-none text-padel-strong">
                  01
                </span>
                <span className="rounded-full bg-primary-container px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-on-primary">
                  ★ {t("listas.lidera")}
                </span>
              </div>

              <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.18em] text-muted">
                {lead.product.brand} · {lead.product.year}
              </p>
              <h3 className="mt-1 font-display text-2xl sm:text-3xl font-bold leading-tight tracking-tight text-balance">
                {displayModel(lead.product.model)}
              </h3>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {lead.product.level.map((l) => (
                  <span
                    key={l}
                    className="rounded-full border border-overlay-10 bg-overlay-5 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.1em] text-muted"
                  >
                    {pick(LEVEL_LABEL, l, locale)}
                  </span>
                ))}
                {lead.product.style.map((s) => (
                  <span
                    key={s}
                    className="rounded-full border border-overlay-10 bg-overlay-5 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.1em] text-muted"
                  >
                    {pick(STYLE_LABEL, s, locale)}
                  </span>
                ))}
              </div>

              <ul className="mt-5 space-y-2.5">
                {lead.reasons.slice(0, 2).map((r, i) => (
                  <li key={i} className="flex gap-2.5 text-sm leading-relaxed text-foreground">
                    <span aria-hidden="true" className="mt-0.5 shrink-0 font-bold text-primary-strong">
                      ✓
                    </span>
                    <span>{r[locale]}</span>
                  </li>
                ))}
              </ul>

              {lead.product.padel && (
                <dl className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {[
                    {
                      label: t("product.forma"),
                      value: pick(SHAPE_LABEL, lead.product.padel.shape, locale),
                    },
                    {
                      label: t("product.peso"),
                      value: lead.product.padel.weight.replace(/\s*\(.*\)\s*/, ""),
                    },
                    {
                      label: t("product.balance"),
                      value: pick(BALANCE_LABEL, lead.product.padel.balance, locale),
                    },
                    { label: t("product.nucleo"), value: lead.product.padel.core },
                    { label: t("product.caras"), value: lead.product.padel.faces },
                    {
                      label: t("product.dureza"),
                      value: pick(HARDNESS_LABEL, lead.product.padel.hardness, locale),
                    },
                  ].map((sp) => (
                    <div key={sp.label} className="spec-cell px-2.5 py-1.5">
                      <dt className="text-[9px] font-bold uppercase tracking-wider text-muted leading-none">
                        {sp.label}
                      </dt>
                      <dd className="mt-0.5 text-xs font-semibold leading-tight text-foreground">
                        {sp.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              )}

              <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3 pt-6">
                <Link href={localePath(locale, `/producto/${lead.product.id}`)} className="btn-lime">
                  {t("listas.verFicha")}
                </Link>
              </div>
            </div>
          </div>
        </article>

        {/* ---------- Del 2.º al último ---------- */}
        <ol className="mt-6">
          {rest.map((e) => {
            const image = getProductImage(e.product);
            return (
              <li
                key={e.product.id}
                className="border-t border-overlay-5 py-5 first:border-t-0 first:pt-0"
              >
                <div className="flex items-start gap-4 sm:items-center sm:gap-5">
                  <span className="w-8 shrink-0 font-display text-2xl font-bold tabular-nums leading-none text-muted">
                    {String(e.rank).padStart(2, "0")}
                  </span>

                  <Link
                    href={localePath(locale, `/producto/${e.product.id}`)}
                    aria-label={`${e.product.brand} ${e.product.model}`}
                    className="relative hidden h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-overlay-10 bg-white sm:block"
                  >
                    <ProductImage
                      src={image.src}
                      unoptimized={image.unoptimized}
                      alt={`${e.product.brand} ${e.product.model}`}
                      fill
                      className="object-contain p-1"
                      sizes="64px"
                    />
                  </Link>

                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted">
                      {e.product.brand} · {e.product.year}
                    </p>
                    <Link
                      href={localePath(locale, `/producto/${e.product.id}`)}
                      className="font-display text-base sm:text-lg font-bold leading-tight text-foreground transition-colors hover:text-primary-strong"
                    >
                      {displayModel(e.product.model)}
                    </Link>
                    <p className="mt-1 text-[13px] leading-snug text-muted">
                      {(list.kind === "budget" ? e.reasons[0] : e.reasons[1])?.[locale] ??
                        e.reasons[0]?.[locale]}
                    </p>
                    <p className="mt-1.5 text-[11px] font-semibold leading-snug text-muted">
                      {e.product.padel
                        ? [
                            pick(SHAPE_LABEL, e.product.padel.shape, locale),
                            e.product.padel.weight.replace(/\s*\(.*\)\s*/, ""),
                            pick(HARDNESS_LABEL, e.product.padel.hardness, locale),
                            pick(BALANCE_LABEL, e.product.padel.balance, locale),
                          ].join(" · ")
                        : null}
                    </p>
                  </div>

                  <div className="shrink-0 text-right">
                    <p className="font-display text-base sm:text-lg font-bold tabular-nums text-primary-strong">
                      {formatPrice(e.price)}
                    </p>
                    <p
                      className={`text-[10px] font-bold uppercase tracking-[0.1em] ${
                        e.realPrice ? "text-padel-strong" : "text-muted"
                      }`}
                    >
                      {e.realPrice ? (en ? "Best price" : "Mejor precio") : "PVP"}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      {/* ---------- Otras listas ---------- */}
      <section aria-labelledby="otras-listas" className="mt-14 border-t border-overlay-5 pt-8">
        <h2 id="otras-listas" className="font-display text-2xl font-bold">
          {t("listas.otrasListas")}
        </h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {others.map((l) => (
            <Link
              key={l.slug}
              href={localePath(locale, `/mejores/${l.slug}`)}
              className="group rounded-[20px] border border-overlay-10 bg-surface-container-low p-4 transition-[border-color,transform] duration-200 ease-out hover:border-primary-container/50 hover:-translate-y-0.5"
            >
              <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-padel-strong">
                {l.name[locale]}
              </span>
              <p className="mt-1.5 font-display text-sm font-bold leading-tight">
                {l.title[locale]}
              </p>
              <span className="mt-3 inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-muted transition-colors group-hover:text-primary-strong">
                {t("listas.verLista")}
                <span aria-hidden="true">→</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* ---------- CTA finder + nota de precios ---------- */}
      <section className="mt-10 flex flex-col gap-4 rounded-[24px] border border-overlay-10 bg-surface-container-low/60 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div className="max-w-2xl">
          <h2 className="font-display text-lg font-bold">{t("listas.dudas")}</h2>
          <p className="mt-1.5 text-sm leading-relaxed text-muted">{t("listas.dudasTexto")}</p>
        </div>
        <Link href={localePath(locale, "/finder")} className="btn-lime shrink-0 self-start sm:self-auto">
          {t("listas.dudasCta")}
        </Link>
      </section>

      <p className="mt-6 text-[11px] leading-relaxed text-muted">
        {t("product.preciosRevisados", { fecha: updatedLabel })}{" "}
        <Link
          href={localePath(locale, "/metodologia")}
          className="underline decoration-overlay-20 underline-offset-2 transition-colors hover:text-primary-strong"
        >
          {t("listas.metodo")}
        </Link>
        .
      </p>
    </div>
  );
}
