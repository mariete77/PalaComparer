import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct, getDescription, PRODUCTS } from "@/data/products";
import { productPlayers } from "@/data/players";
import { getProductImage } from "@/data/product-image";
import {
  formatPrice,
  getOffers,
  getPriceHistory,
  getPriceSummary,
  PRICE_SNAPSHOT,
} from "@/data/offers";
import { kindLabel, getArticlesForProduct, articleHref } from "@/data/news";
import { buildProductSchema, buildBreadcrumbSchema } from "@/data/schema";
import { getVerdict } from "@/data/verdict";
import { productAnswer } from "@/data/answer";
import JsonLd from "@/components/JsonLd";
import QuickAnswer from "@/components/QuickAnswer";
import AddToCompare from "@/components/AddToCompare";
import SimilarProducts from "@/components/SimilarProducts";
import OfferTable from "@/components/OfferTable";
import PriceHistoryChart from "@/components/PriceHistoryChart";
import type { Metadata } from "next";
import { isLocale, type Locale, localePath } from "@/i18n/locales";
import { translate, type TranslationKey } from "@/i18n/locales";
import { getRatings } from "@/data/ratings";
import { RatingGrid } from "@/components/RatingBar";
import ProductImage from "@/components/ProductImage";

// Un id que no está en el catálogo es 404 sin ejecutar servidor.
export const dynamicParams = false;

export function generateStaticParams() {
  return PRODUCTS.flatMap((p) => [
    { locale: "es", id: p.id },
    { locale: "en", id: p.id },
  ]);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}): Promise<Metadata> {
  const { locale: raw, id } = await params;
  const locale: Locale = isLocale(raw) ? raw : "es";
  const p = getProduct(id);
  if (!p) return {};
  const description = getDescription(p, locale);
  return {
    title: `${p.brand} ${p.model} (${p.year}) — PalaComparer`,
    description,
    // Evita duplicados por www/apex y por parámetros de campaña.
    alternates: {
      canonical: `/${locale}/producto/${p.id}`,
      languages: {
        es: `/es/producto/${p.id}`,
        en: `/en/producto/${p.id}`,
        "x-default": `/es/producto/${p.id}`,
      },
    },
    openGraph: {
      title: `${p.brand} ${p.model} (${p.year})`,
      description,
      url: `/${locale}/producto/${p.id}`,
      type: "website",
      locale: locale === "en" ? "en_US" : "es_ES",
    },
  };
}

/** Escala de nivel del catálogo, para el medidor de la ficha. */
const LEVEL_SCALE = ["principiante", "intermedio", "avanzado", "profesional"] as const;

export default async function ProductPage({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}) {
  const { locale: raw, id } = await params;
  const locale: Locale = isLocale(raw) ? raw : "es";
  const lp = (path: string) => localePath(locale, path);
  const t = (key: TranslationKey, params?: Record<string, string | number>) =>
    translate(locale, key, params);

  const p = getProduct(id);
  if (!p) notFound();

  const accentText = p.sport === "padel" ? "text-padel-strong" : "text-tenis-strong";
  const accentBg = p.sport === "padel" ? "bg-padel" : "bg-tenis";
  const accentVar = p.sport === "padel" ? "var(--accent-padel)" : "var(--accent-tenis)";

  const image = getProductImage(p);
  const playerLinks = productPlayers(p);
  const summary = getPriceSummary(p.id);
  const offers = getOffers(p.id);
  const history = getPriceHistory(p.id);
  const noticias = getArticlesForProduct(p.id);
  const description = getDescription(p, locale);
  const verdict = getVerdict(p);
  const answer = productAnswer(p);
  const updatedLabel = formatSnapshotDate(PRICE_SNAPSHOT, locale);

  // Etiquetas de specs localizadas, vía el diccionario. Se agrupan en dos
  // bloques (construcción / peso y juego) para que la tabla se lea de un vistazo.
  const specsLabel = (k: TranslationKey) => t(k);
  const specGroups: { title: string; rows: [string, string][] }[] =
    p.sport === "padel" && p.padel
      ? [
          {
            title: t("product.grupoConstruccion"),
            rows: [
              [specsLabel("product.forma"), localizeEnumShape(p.padel.shape, locale)],
              [specsLabel("product.caras"), p.padel.faces],
              [specsLabel("product.nucleo"), p.padel.core],
              [specsLabel("product.superficie"), localizeEnumSurface(p.padel.surface, locale)],
            ],
          },
          {
            title: t("product.grupoPesoBalance"),
            rows: [
              [specsLabel("product.peso"), p.padel.weight],
              [specsLabel("product.balance"), localizeEnumBalance(p.padel.balance, locale)],
              [specsLabel("product.dureza"), localizeEnumHardness(p.padel.hardness, locale)],
            ],
          },
        ]
      : p.tenis
        ? [
            {
              title: t("product.grupoMarco"),
              rows: [
                [specsLabel("product.tamis"), `${p.tenis.headSize} in²`],
                [specsLabel("product.longitud"), `${p.tenis.length} cm`],
                [specsLabel("product.patronEncordado"), p.tenis.stringPattern],
              ],
            },
            {
              title: t("product.grupoPesoRigidez"),
              rows: [
                [specsLabel("product.pesoEncordada"), `${p.tenis.weightStrung} g`],
                [specsLabel("product.rigidez"), String(p.tenis.stiffness)],
                [specsLabel("product.balance"), `${p.tenis.balancePoints} mm`],
                [specsLabel("product.swingweight"), String(p.tenis.swingweight)],
              ],
            },
          ]
        : [];

  const listado = p.sport === "padel" ? "/palas" : "/raquetas";

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      {/* El dato que hace citable esta ficha: specs de fabricante + precios
          reales de varias tiendas, legibles como entidad por sistemas de IA. */}
      <JsonLd data={buildProductSchema(p, offers, locale, description, image.isReal ? image.src : undefined)} />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: t("product.inicio"), path: "/" },
          { name: p.sport === "padel" ? t("nav.palas") : t("nav.raquetas"), path: listado },
          { name: `${p.brand} ${p.model}`, path: `/producto/${p.id}` },
        ], locale)}
      />

      {/* Breadcrumb */}
      <nav className="text-xs text-muted mb-6">
        <Link href={lp("/")} className="hover:text-foreground">{t("product.inicio")}</Link>
        {" / "}
        <Link href={lp(listado)} className="hover:text-foreground">
          {p.sport === "padel" ? t("nav.palas") : t("nav.raquetas")}
        </Link>
        {" / "}
        <span className="text-foreground">{p.model}</span>
      </nav>

      {/* Ficha a dos columnas: foto fija a la izquierda, specs y veredicto a la
          derecha. En móvil se apila (foto arriba, datos debajo). */}
      <div className="grid lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1fr)] gap-8 lg:gap-14 mb-16">
        <div>
          {/* Wrapper que estira la columna: sin él, `sticky` no tiene recorrido. */}
          <div className="lg:sticky lg:top-24">
          <div
            className={`relative aspect-[2/3] max-h-[calc(100vh-11rem)] rounded-3xl overflow-hidden card-glow ${
              image.isReal ? "bg-white" : "bg-gradient-to-b from-overlay-5 to-transparent"
            }`}
          >
            <ProductImage
              src={image.src}
              unoptimized={image.unoptimized}
              alt={`${p.brand} ${p.model}`}
              fill
              className="object-contain p-8"
              priority
              sizes="(max-width: 1024px) 100vw, 45vw"
            />
            {!image.isReal && (
              <span className="absolute bottom-3 left-3 text-[10px] text-muted bg-background/70 px-2 py-1 rounded-full">
                {t("product.ilustracionOrientativa")}
              </span>
            )}
            {/* Cinta de deporte sobre la foto: contexto inmediato. */}
            <span
              className="absolute top-3 left-3 text-[10px] font-bold uppercase tracking-[0.16em] px-2.5 py-1 rounded-full text-black"
              style={{ background: accentVar }}
            >
              {p.sport === "padel" ? t("common.padel") : t("common.tenis")}
            </span>
          </div>
          {image.credit && (
            <p className="mt-2 text-[11px] text-muted text-right">
              {image.source ? (
                <a
                  href={image.source}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-foreground"
                >
                  {image.credit}
                </a>
              ) : (
                image.credit
              )}
            </p>
          )}
          </div>
        </div>

        <div>
          <p className={`text-xs font-bold uppercase tracking-wider ${accentText}`}>
            {p.brand} · {p.year}
          </p>
          <h1 className="font-display text-4xl font-bold mt-2 leading-tight text-balance">
            {p.model}
          </h1>
          {playerLinks.length > 0 && (
            <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1.5 text-sm">
              <span className="text-muted">🏆 {t("product.eleccionDe")}</span>
              {playerLinks.map((pl) => (
                <Link
                  key={pl.slug}
                  href={lp(`/jugadores/${pl.slug}`)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-overlay-10 bg-overlay-5 px-3 py-1 text-xs font-medium text-foreground transition-colors hover:border-primary-strong hover:text-primary-strong"
                >
                  {pl.name}
                  <svg
                    aria-hidden
                    width="11"
                    height="11"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M9 6l6 6-6 6" />
                  </svg>
                </Link>
              ))}
            </div>
          )}

          {/* Precio */}
          <div className="mt-6 rounded-2xl border border-overlay-5 bg-overlay-2 p-5">
            <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted">
                  {summary ? t("product.mejorPrecio") : t("product.pvpOrientativo")}
                </p>
                <div className="flex items-baseline flex-wrap gap-x-3 gap-y-1 mt-1">
                  <span className="font-display text-4xl font-bold tabular-nums">
                    {formatPrice(summary ? summary.min : p.price)}
                  </span>
                  {summary && summary.discountPct > 0 && (
                    <>
                      <span className="text-muted line-through text-sm tabular-nums">
                        {formatPrice(p.price)}
                      </span>
                      <span className={`text-sm font-semibold ${accentText}`}>
                        −{summary.discountPct}%
                      </span>
                    </>
                  )}
                </div>
                <p className="mt-1 text-xs text-muted">
                  {summary
                    ? t("product.mejorPrecioTiendas", {
                        n: summary.offerCount,
                        tiendas: summary.offerCount === 1
                          ? (locale === "en" ? "store" : "tienda")
                          : (locale === "en" ? "stores" : "tiendas"),
                        pvp: formatPrice(p.price),
                      })
                    : t("product.pvpOrientativo")}
                </p>
              </div>
              {offers.length > 0 && (
                <a
                  href="#donde-comprar"
                  className="btn-primary px-4 py-2.5 rounded-lg whitespace-nowrap"
                >
                  {t("product.verTiendas", { n: offers.length })}
                </a>
              )}
            </div>
            <div className="mt-4 pt-3 border-t border-overlay-5 flex flex-wrap items-center gap-x-4 gap-y-2">
              {summary?.atHistoricalLow && (
                <span className="inline-block text-xs font-semibold px-3 py-1 rounded-full bg-padel/15 text-padel border border-padel/30">
                  {t("product.minimoHistorico")}
                </span>
              )}
              <p className="text-[11px] text-muted flex items-center gap-1.5">
                <ClockIcon />
                {t("product.preciosRevisados", { fecha: updatedLabel })}
              </p>
            </div>
          </div>

          {/* Bloque-respuesta (GEO): la ficha contesta en 40-60 palabras, con un
              punto a favor y otro a tener en cuenta, antes de las specs. */}
          {answer && (
            <QuickAnswer
              sport={p.sport}
              eyebrow={t("product.respuestaRapida")}
              title={answer.question[locale]}
              titleTag="h2"
              text={answer.text[locale]}
              pro={{ label: t("product.aFavor"), text: answer.pro[locale] }}
              con={{ label: t("product.aTenerEnCuenta"), text: answer.con[locale] }}
              className="mt-4"
            />
          )}

          {/* Perfil de juego: nivel con medidor + estilo con icono */}
          <div className="mt-4 rounded-2xl border border-overlay-5 bg-overlay-2 p-5 grid gap-4 sm:grid-cols-2">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted mb-2">
                {t("product.nivel")}
              </p>
              <div className="flex flex-wrap gap-2">
                {p.level.map((l) => {
                  const pos = LEVEL_SCALE.indexOf(l as (typeof LEVEL_SCALE)[number]);
                  return (
                    <span
                      key={l}
                      className="inline-flex items-center gap-2 rounded-full border border-overlay-10 bg-overlay-3 pl-2.5 pr-3 py-1 text-xs font-medium"
                    >
                      <span aria-hidden className="flex gap-[3px]">
                        {LEVEL_SCALE.map((_, i) => (
                          <span
                            key={i}
                            className="h-1.5 w-1.5 rounded-full"
                            style={{
                              background: i <= pos ? accentVar : "var(--overlay-20)",
                            }}
                          />
                        ))}
                      </span>
                      {translate(locale, `catalog.nivel.${l}`)}
                    </span>
                  );
                })}
              </div>
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted mb-2">
                {t("product.estiloLabel")}
              </p>
              <div className="flex flex-wrap gap-2">
                {p.style.map((s) => (
                  <span
                    key={s}
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${accentBg} text-black`}
                  >
                    <StyleIcon style={s} />
                    {translate(locale, `catalog.estilo.${s}`)}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <p className="mt-6 text-muted leading-relaxed">{description}</p>

          {/* Rating bars */}
          {(() => {
            const ratings = getRatings(p);
            return ratings ? (
              <div className="mt-6 rounded-2xl bg-overlay-3 border border-overlay-5 p-5">
                <h2 className="font-display text-sm font-bold uppercase tracking-wider text-muted mb-3">
                  {t("product.rendimiento")}
                </h2>
                <RatingGrid ratings={ratings} />
              </div>
            ) : null;
          })()}

          <div className="mt-6">
            <AddToCompare productId={p.id} />
          </div>

          {/* Specs — viven junto a la foto, en la misma columna de datos */}
          <section className="mt-10">
            <h2 className="font-display text-2xl font-bold mb-4">
              {t("product.specsTecnicas")}
            </h2>
            <div className="rounded-2xl border border-overlay-5 bg-overlay-2 overflow-hidden">
              {specGroups.map((group, gi) => (
                <div
                  key={group.title}
                  className={gi > 0 ? "border-t border-overlay-10" : ""}
                >
                  <p className="flex items-center gap-2 px-5 pt-4 pb-2 text-[10px] font-bold uppercase tracking-[0.18em] text-muted">
                    <span
                      aria-hidden
                      className="w-1.5 h-1.5 rounded-full"
                      style={{ background: accentVar }}
                    />
                    {group.title}
                  </p>
                  <dl>
                    {group.rows.map(([label, value]) => (
                      <div
                        key={label}
                        className="flex items-baseline justify-between gap-4 px-5 py-2.5 border-t border-overlay-5"
                      >
                        <dt className="text-sm text-muted">{label}</dt>
                        <dd className="text-sm font-semibold text-right tabular-nums">{value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ))}
            </div>
            <p className="mt-2 text-[11px] text-muted">{t("product.datosFabricante")}</p>
          </section>
        </div>
      </div>

      {/* Veredicto: pros y contras derivados de las specs */}
      {verdict && (
        <section className="mb-16 pc-reveal">
          <div className="rounded-3xl border border-overlay-5 bg-overlay-2 px-6 py-8 md:px-10 md:py-10">
            <div className="flex flex-col gap-2">
              <span
                className="text-[10px] font-bold uppercase tracking-[0.2em]"
                style={{ color: accentVar }}
              >
                {t("product.veredicto")}
              </span>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-balance">
                {p.sport === "padel" ? t("product.comoJuegaPala") : t("product.comoJuegaRaqueta")}
              </h2>
              <p className="text-sm text-muted max-w-2xl leading-relaxed">
                {t("product.veredictoSub")}
              </p>
            </div>

            <div className="mt-8 grid gap-8 md:grid-cols-2 md:gap-12">
              <div>
                <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-muted mb-3">
                  <CheckIcon />
                  {t("product.aFavor")}
                </h3>
                <ul>
                  {verdict.pros.map((item) => (
                    <li
                      key={item.es}
                      className="flex gap-3 py-3 border-t border-overlay-5 text-sm leading-relaxed"
                    >
                      <span className="mt-0.5 shrink-0 text-success" aria-hidden>
                        <CheckIcon />
                      </span>
                      {item[locale]}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-muted mb-3">
                  <AlertIcon />
                  {t("product.aTenerEnCuenta")}
                </h3>
                <ul>
                  {verdict.cons.map((item) => (
                    <li
                      key={item.es}
                      className="flex gap-3 py-3 border-t border-overlay-5 text-sm leading-relaxed"
                    >
                      <span
                        className="mt-0.5 shrink-0"
                        style={{ color: "var(--warning)" }}
                        aria-hidden
                      >
                        <AlertIcon />
                      </span>
                      {item[locale]}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <p
              className="mt-8 pl-5 py-1 border-l-2 text-sm"
              style={{ borderColor: accentVar }}
            >
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted block mb-1">
                {t("product.paraQuien")}
              </span>
              {verdict.fit[locale]}
            </p>
          </div>
        </section>
      )}

      {/* Dónde comprar */}
      {offers.length > 0 && (
        <section id="donde-comprar" className="mb-16 scroll-mt-24">
          <div className="flex items-end justify-between mb-6 gap-4 flex-wrap">
            <h2 className="font-display text-2xl font-bold">{t("product.dondeComprar")}</h2>
            <p className="text-xs text-muted">
              {t("product.dondeComprarNota")}
            </p>
          </div>

          <div className="flex flex-col lg:grid lg:grid-cols-[1fr_380px] gap-8 items-start">
            <OfferTable offers={offers} locale={locale} productId={p.id} />

            {history.length > 1 && (
              <div className="rounded-2xl bg-overlay-2 border border-overlay-5 p-5">
                <h3 className="font-display font-semibold mb-1">
                  {t("product.evolucionPrecio")}
                </h3>
                <p className="text-xs text-muted mb-4">
                  {t("product.evolucionPrecioSub")}
                </p>
                <PriceHistoryChart points={history} accent={accentVar} />
                {summary && (
                  <dl className="mt-5 grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <dt className="text-xs text-muted uppercase tracking-wider">
                        {t("product.minimoHistoricoLabel")}
                      </dt>
                      <dd className="font-semibold tabular-nums mt-0.5">
                        {formatPrice(summary.historicalMin)}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-muted uppercase tracking-wider">
                        {t("product.maximoActual")}
                      </dt>
                      <dd className="font-semibold tabular-nums mt-0.5">
                        {formatPrice(summary.max)}
                      </dd>
                    </div>
                  </dl>
                )}
              </div>
            )}
          </div>
        </section>
      )}

      {/* Ficha del jugador: cierre del cluster "¿Qué pala usa X?" desde la ficha. */}
      {playerLinks.length > 0 && (
        <section className="mb-16">
          <div className="rounded-2xl border border-overlay-10 bg-overlay-2 p-6 sm:p-8">
            <p className={`text-[10px] font-bold uppercase tracking-[0.18em] ${accentText}`}>
              {t("product.jugadorDetras")}
            </p>
            <ul className="mt-4 border-t border-overlay-5">
              {playerLinks.map((pl) => (
                <li key={pl.slug} className="border-b border-overlay-5">
                  <Link
                    href={lp(`/jugadores/${pl.slug}`)}
                    className="group flex items-center justify-between gap-4 py-3.5"
                  >
                    <span className="font-display text-lg font-semibold leading-snug transition-colors group-hover:text-primary-strong">
                      {t(
                        p.sport === "padel" ? "product.quePalaUsaJugador" : "product.queRaquetaUsaJugador",
                        { nombre: pl.name }
                      )}
                    </span>
                    <span
                      aria-hidden
                      className="shrink-0 text-muted transition-all group-hover:translate-x-1 group-hover:text-primary-strong"
                    >
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Noticias relacionadas */}
      {noticias.length > 0 && (
        <section className="mb-16">
          <h2 className="font-display text-2xl font-bold mb-6">
            {p.sport === "padel" ? t("product.hablamosPala") : t("product.hablamosRaqueta")}
          </h2>
          <ul className="grid md:grid-cols-2 gap-4">
            {noticias.map((a) => (
              <li key={a.slug}>
                <Link
                  href={articleHref(a, locale)}
                  className="block h-full rounded-xl bg-overlay-2 border border-overlay-5 p-5 hover:bg-overlay-5 transition-colors"
                >
                  <span className="text-xs font-bold uppercase tracking-wider text-muted">
                    {kindLabel(a.kind, locale)} · {a.readingMinutes} {t("common.min")}
                  </span>
                  <p className="font-display font-semibold mt-1.5 leading-snug">
                    {a.title[locale]}
                  </p>
                  <p className="text-sm text-muted mt-1.5 leading-relaxed">
                    {a.excerpt[locale]}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Parecidas a esta — similitud por specs, con el porqué */}
      <SimilarProducts product={p} locale={locale} />
    </div>
  );
}

/** "2026-08-26" → "26 ago 2026" / "26 Aug 2026". */
function formatSnapshotDate(iso: string, locale: Locale): string {
  const d = new Date(`${iso}T12:00:00Z`);
  if (Number.isNaN(d.getTime())) return iso;
  const months =
    locale === "en"
      ? ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
      : ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
  return `${d.getUTCDate()} ${months[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}

/** Iconos de estilo de juego (stroke, heredan color). */
function StyleIcon({ style }: { style: string }) {
  const common = {
    width: 13,
    height: 13,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2.4,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };
  if (style === "potencia") {
    return (
      <svg {...common}>
        <path d="M13 2 4.5 13.5H11l-1 8.5L19.5 10H13z" />
      </svg>
    );
  }
  if (style === "polivalente") {
    return (
      <svg {...common}>
        <path d="M3 7h13l-3-3M21 17H8l3 3" />
      </svg>
    );
  }
  // control
  return (
    <svg {...common}>
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.4}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M4 12.5 9.5 18 20 6.5" />
    </svg>
  );
}

function AlertIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M12 3.5 21 20H3z" />
      <path d="M12 9.5v4.5" />
      <path d="M12 17.2h.01" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      aria-hidden
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7.5V12l3 2" />
    </svg>
  );
}

// Traducciones de enums de specs de pádel. Viven aquí porque son específicas de
// la ficha de producto; las del catálogo (chips) usan el diccionario.
function localizeEnumShape(v: string, locale: Locale): string {
  const map: Record<Locale, Record<string, string>> = {
    es: { redonda: "Redonda", lagrima: "Lágrima", diamante: "Diamante", hibrida: "Híbrida" },
    en: { redonda: "Round", lagrima: "Teardrop", diamante: "Diamond", hibrida: "Hybrid" },
  };
  return map[locale][v] ?? v;
}
function localizeEnumBalance(v: string, locale: Locale): string {
  const map: Record<Locale, Record<string, string>> = {
    es: { bajo: "Bajo", medio: "Medio", alto: "Alto" },
    en: { bajo: "Low", medio: "Medium", alto: "High" },
  };
  return map[locale][v] ?? v;
}
function localizeEnumSurface(v: string, locale: Locale): string {
  const map: Record<Locale, Record<string, string>> = {
    es: { rugosa: "Rugosa", lisa: "Lisa" },
    en: { rugosa: "Rough", lisa: "Smooth" },
  };
  return map[locale][v] ?? v;
}
function localizeEnumHardness(v: string, locale: Locale): string {
  const map: Record<Locale, Record<string, string>> = {
    es: { blanda: "Blanda", media: "Media", dura: "Dura" },
    en: { blanda: "Soft", media: "Medium", dura: "Hard" },
  };
  return map[locale][v] ?? v;
}
