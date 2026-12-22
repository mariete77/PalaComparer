import type { Metadata } from "next";
import Link from "next/link";
import { CURATED_LISTS, curatedEntries } from "@/data/lists";
import { bySport } from "@/data/products";
import { formatPrice } from "@/data/offers";
import { getProductImage } from "@/data/product-image";
import { absoluteLocaleUrl } from "@/data/site";
import JsonLd from "@/components/JsonLd";
import ProductImage from "@/components/ProductImage";
import { isLocale, localePath, translate, type Locale } from "@/i18n/locales";

const TITLE: Record<Locale, string> = {
  es: "Mejores palas de pádel por nivel y presupuesto — PalaComparer",
  en: "Best padel paddles by level and budget — PalaComparer",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "es";
  const title = TITLE[locale];
  const description = translate(locale, "listas.metaDesc");
  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}/mejores`,
      languages: {
        es: "/es/mejores",
        en: "/en/mejores",
        "x-default": "/es/mejores",
      },
    },
    openGraph: { title, description, type: "website" },
  };
}

export default async function MejoresPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "es";
  const t = (key: Parameters<typeof translate>[1], p?: Record<string, string | number>) =>
    translate(locale, key, p);
  const padelCount = bySport("padel").length;

  // Top pick de cada lista, para enseñar quién manda en cada una.
  const cards = CURATED_LISTS.map((list) => ({
    list,
    top: curatedEntries(list.slug, 1)[0] ?? null,
  }));

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: locale === "en" ? "Curated padel paddle lists" : "Listas curadas de palas de pádel",
          numberOfItems: cards.length,
          itemListElement: cards.map(({ list }, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: list.title[locale],
            url: absoluteLocaleUrl(locale, `/mejores/${list.slug}`),
          })),
        }}
      />

      <header className="max-w-3xl">
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-padel-strong">
          {t("listas.eyebrow")}
        </p>
        <h1 className="mt-2 font-display text-4xl md:text-5xl font-bold tracking-tight text-balance">
          {t("listas.titulo")}
        </h1>
        <p className="mt-4 text-muted leading-relaxed">{t("listas.subtitulo")}</p>
      </header>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map(({ list, top }, i) => {
          const image = top ? getProductImage(top.product) : null;
          return (
            <Link
              key={list.slug}
              href={localePath(locale, `/mejores/${list.slug}`)}
              className="group flex flex-col rounded-[24px] border border-overlay-10 bg-surface-container-low p-5 transition-[border-color,transform] duration-200 ease-out hover:border-primary-container/50 hover:-translate-y-0.5"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-padel-strong">
                  {list.name[locale]}
                </span>
                <span className="font-display text-xs font-bold tabular-nums text-muted">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>

              <h2 className="mt-3 font-display text-xl font-bold leading-tight text-balance">
                {list.title[locale]}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">{list.metaDesc[locale]}</p>

              {top && image && (
                <div className="mt-5 flex items-center gap-3 rounded-2xl border border-overlay-10 bg-surface-container-lowest/40 p-3">
                  <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-white">
                    <ProductImage
                      src={image.src}
                      unoptimized={image.unoptimized}
                      alt={`${top.product.brand} ${top.product.model}`}
                      fill
                      className="object-contain p-1"
                      sizes="56px"
                    />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-muted">
                      ★ {t("listas.lidera")}
                    </p>
                    <p className="truncate text-xs font-semibold text-foreground">
                      {top.product.brand} {top.product.model}
                    </p>
                    <p className="font-display text-sm font-bold text-primary-strong tabular-nums">
                      {formatPrice(top.price)}
                    </p>
                  </div>
                </div>
              )}

              <span className="mt-5 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-foreground transition-colors group-hover:text-primary-strong">
                {t("listas.verLista")}
                <span aria-hidden="true">→</span>
              </span>
            </Link>
          );
        })}
      </div>

      <section className="mt-10 flex flex-col gap-4 rounded-[24px] border border-overlay-10 bg-surface-container-low/60 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div className="max-w-2xl">
          <h2 className="font-display text-lg font-bold">{t("listas.dudas")}</h2>
          <p className="mt-1.5 text-sm leading-relaxed text-muted">{t("listas.dudasTexto")}</p>
        </div>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 sm:flex-col sm:items-end sm:gap-2">
          <Link href={localePath(locale, "/finder")} className="btn-lime">
            {t("listas.dudasCta")}
          </Link>
          <Link
            href={localePath(locale, "/palas")}
            className="text-xs text-muted transition-colors hover:text-primary-strong"
          >
            {t("listas.catalogo", { n: padelCount })}
          </Link>
        </div>
      </section>
    </div>
  );
}
