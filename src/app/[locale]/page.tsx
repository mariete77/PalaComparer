import Link from "next/link";
import { PRODUCTS } from "@/data/products";
import { getBestPrice, getPriceSummary } from "@/data/offers";
import { ARTICLES, kindLabel, formatArticleDate, articleHref } from "@/data/news";
import { getDailyPlayer } from "@/data/daily-player";
import ProductCarousel from "@/components/ProductCarousel";
import Hero from "@/components/Hero";
import StoreMarquee from "@/components/StoreMarquee";
import PlayerOfTheDay from "@/components/PlayerOfTheDay";
import PalaIdealWidget from "@/components/PalaIdealWidget";
import { isLocale, type Locale, localePath } from "@/i18n/locales";
import { translate, type TranslationKey } from "@/i18n/locales";

/**
 * El "jugador del día" rota con la fecha (determinista, sin fetch). Con ISR a
 * 6 h la portada regenera hasta 4 veces al día y recoge el cambio de jugador
 * sin redeploy.
 */
export const revalidate = 21600;

/** Fecha ISO → "14 sept 2026" / "14 Sep 2026" (UTC, estable en el build). */
function factDate(iso: string, locale: Locale): string {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString(
    locale === "en" ? "en-GB" : "es-ES",
    { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }
  );
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "es";
  const lp = (path: string) => localePath(locale, path);
  const t = (key: TranslationKey, params?: Record<string, string | number>) =>
    translate(locale, key, params);

  const destacadosPadel = PRODUCTS.filter(
    (p) =>
      p.sport === "padel" &&
      [
        "nox-at10-genius-18k-2026",
        "bullpadel-vertex-05-2026",
        "siux-diablo-pro-2026",
        "starvie-raptor-2026",
        "adidas-metalbone-2026",
        "bullpadel-hack-04-2026",
        "bullpadel-neuron-02-2026",
        "varlion-carrera-c-black-ltd-2025",
      ].includes(p.id)
  );
  const destacadosTenis = PRODUCTS.filter(
    (p) =>
      p.sport === "tenis" &&
      [
        "wilson-blade-98-v10-2026",
        "babolat-pure-aero-2026",
        "head-speed-mp-2026",
        "yonex-vcore-98-2026",
        "head-gravity-tour-zverev-2026",
        "babolat-pure-aero-98-2026",
        "head-boom-mp-2026",
        "yonex-ezone-98-2025",
      ].includes(p.id)
  );
  const ultimasNoticias = ARTICLES.slice(0, 3);

  // Jugador del día: rotación determinista por fecha (ver daily-player.ts).
  const daily = getDailyPlayer();

  // Ofertas de la semana: los 4 productos con mayor descuento real verificado.
  const ofertasSemana = PRODUCTS.map((p) => ({ p, s: getPriceSummary(p.id) }))
    .filter(
      (x): x is { p: (typeof PRODUCTS)[number]; s: NonNullable<ReturnType<typeof getPriceSummary>> } =>
        Boolean(x.s && x.s.min < x.p.price && (x.s.discountPct ?? 0) >= 10)
    )
    .sort((a, b) => (b.s.discountPct ?? 0) - (a.s.discountPct ?? 0))
    .slice(0, 4)
    .map((x) => x.p);

  const pilares = [
    {
      title: t("home.pilarSpecsTitulo"),
      desc: t("home.pilarSpecsDesc"),
    },
    {
      title: t("home.pilarFiltrosTitulo"),
      desc: t("home.pilarFiltrosDesc"),
    },
    {
      title: t("home.pilarComparadorTitulo"),
      desc: t("home.pilarComparadorDesc"),
    },
  ];

  return (
    <div>
      {/* HERO — Artistic Asymmetry with video background */}
      <Hero
        content={{
          eyebrow: `${PRODUCTS.length} ${t("home.modelosRango")}`,
          titleA: t("home.encuentraTu"),
          titleB: t("home.armaPerfecta"),
          tagline: t("footer.tagline"),
          updateNote: t("home.actualizacionSemanal"),
          primaryHref: lp("/finder"),
          primaryLabel: t("home.encontrarMiPala"),
          secondaryHref: lp("/comparar"),
          secondaryLabel: t("home.compararModelos"),
        }}
      />

      {/* Store marquee */}
      <div className="pc-reveal">
        <StoreMarquee />
      </div>

      {/* JUGADOR DEL DÍA — rotación diaria con datos verificados */}
      <div className="pc-reveal">
        <PlayerOfTheDay
          feature={daily.feature}
          product={daily.product}
          locale={locale}
          labels={{
            eyebrow: t("home.jugadorDiaEyebrow"),
            pregunta: t("home.jugadorDiaPregunta", {
              arma: daily.product.sport === "padel" ? t("common.padelLower") : t("common.tenisLower"),
              nombre: daily.feature.name,
            }),
            verFicha: t("home.jugadorDiaVerFicha"),
            verProducto: t("home.jugadorDiaVerProducto", {
              arma: daily.product.sport === "padel" ? t("common.padelLower") : t("common.tenisLower"),
            }),
            nota: t("home.jugadorDiaNota", { fecha: factDate(daily.feature.facts[0].since, locale) }),
            desde: t("common.desde"),
            padel: t("common.padel"),
            tenis: t("common.tenis"),
          }}
        />
      </div>

      {/* PILARES */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:py-28 pc-reveal">
        <div className="grid gap-8 md:grid-cols-12 md:gap-12">
          <h2 className="font-display text-2xl font-bold leading-tight tracking-tight sm:text-3xl md:col-span-4">
            {t("home.pilarTitulo")}
          </h2>
          <dl className="divide-y divide-overlay-10 border-t border-overlay-10 md:col-span-7 md:col-start-6 pc-reveal-group">
            {pilares.map((p) => (
              <div key={p.title} className="grid gap-1 py-5 sm:grid-cols-[13rem_1fr] sm:gap-8">
                <dt className="font-display font-semibold text-primary-strong">
                  {p.title}
                </dt>
                <dd className="text-sm leading-relaxed text-muted">{p.desc}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* TU PALA IDEAL — mini-finder de dos toques (nivel + estilo) */}
      <PalaIdealWidget />

      {/* OFERTAS DE LA SEMANA — las 4 con mayor descuento real */}
      <section className="max-w-7xl mx-auto px-6 mb-20 md:mb-28 pc-reveal">
        <div className="flex items-end justify-between gap-4 mb-8">
          <h2 className="font-display text-3xl font-bold tracking-tight">
            {t("home.ofertasSemana")}
          </h2>
          <Link href={lp("/ofertas")} className="shrink-0 text-sm font-semibold text-padel-strong hover:underline">
            {t("common.verTodas")}
          </Link>
        </div>
        <ProductCarousel
          id="ofertas"
          autoplay
          items={ofertasSemana.map((p) => ({
            product: p,
            bestPrice: getBestPrice(p.id),
          }))}
        />
      </section>

      {/* PADEL DESTACADO */}
      <section className="max-w-7xl mx-auto px-6 mb-20 md:mb-28 pc-reveal">
        <div className="flex items-end justify-between gap-4 mb-8">
          <h2 className="font-display text-3xl font-bold tracking-tight">
            {t("home.palasDelMomento")}
          </h2>
          <Link href={lp("/palas")} className="shrink-0 text-sm font-semibold text-padel-strong hover:underline">
            {t("common.verTodas")}
          </Link>
        </div>
        <ProductCarousel
          id="padel"
          items={destacadosPadel.map((p) => ({
            product: p,
            bestPrice: getBestPrice(p.id),
          }))}
        />
      </section>

      {/* TENIS DESTACADO */}
      <section className="max-w-7xl mx-auto px-6 mb-20 md:mb-28 pc-reveal">
        <div className="flex items-end justify-between gap-4 mb-8">
          <h2 className="font-display text-3xl font-bold tracking-tight">
            {t("home.raquetasDestacadas")}
          </h2>
          <Link href={lp("/raquetas")} className="shrink-0 text-sm font-semibold text-tenis-strong hover:underline">
            {t("common.verTodas")}
          </Link>
        </div>
        <ProductCarousel
          id="tenis"
          items={destacadosTenis.map((p) => ({
            product: p,
            bestPrice: getBestPrice(p.id),
          }))}
        />
      </section>

      {/* NOTICIAS — editorial layout */}
      <section className="max-w-7xl mx-auto px-6 mb-24 pc-reveal">
        <div className="flex items-end justify-between gap-4 mb-8">
          <h2 className="font-display text-3xl font-bold tracking-tight">
            {t("home.antesDeComprar")}
          </h2>
          <Link href={lp("/noticias")} className="shrink-0 text-sm font-semibold text-padel-strong hover:underline">
            {t("common.verTodas")}
          </Link>
        </div>
        <div className="grid md:grid-cols-3 gap-6 pc-reveal-group">
          {ultimasNoticias.map((a) => (
            <Link
              key={a.slug}
              href={articleHref(a, locale)}
              className="group card-glow rounded-2xl bg-overlay-2 p-6 flex flex-col"
            >
              <span className="text-xs font-semibold text-padel-strong">
                {kindLabel(a.kind, locale)}
              </span>
              <h3 className="mt-3 font-display text-lg font-bold leading-snug transition-colors group-hover:text-primary-strong flex-1">
                {a.title[locale]}
              </h3>
              <p className="mt-3 text-sm text-muted leading-relaxed line-clamp-2">
                {a.excerpt[locale]}
              </p>
              <p className="mt-4 text-xs text-muted">
                {formatArticleDate(a.date, locale)} · {a.readingMinutes} {t("common.min")}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
