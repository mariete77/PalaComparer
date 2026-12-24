import Link from "next/link";
import Catalog from "@/components/Catalog";
import QuickAnswer from "@/components/QuickAnswer";
import { bySport } from "@/data/products";
import { buildPriceIndex } from "@/data/offers";
import { padelCatalogAnswer } from "@/data/answer";
import { getCuratedList } from "@/data/lists";
import JsonLd from "@/components/JsonLd";
import { buildItemListSchema } from "@/data/schema";
import type { Metadata } from "next";
import { isLocale, localePath, type Locale } from "@/i18n/locales";
import { translate } from "@/i18n/locales";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "es";
  const title = translate(locale, "palas.metaTitle");
  const description = translate(locale, "palas.metaDesc");
  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}/palas`,
      languages: {
        es: "/es/palas",
        en: "/en/palas",
        "x-default": "/es/palas",
      },
    },
  };
}

export default async function PalasPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "es";
  const t = (k: Parameters<typeof translate>[1], p?: Record<string, string | number>) =>
    translate(locale, k, p);

  const products = bySport("padel");
  const priceIndex = buildPriceIndex(products);
  const answer = padelCatalogAnswer();
  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <JsonLd
        data={buildItemListSchema(
          locale === "en" ? "Padel paddles" : "Palas de pádel",
          products,
          locale
        )}
      />
      <header className="mb-8">
        <p className="text-xs font-bold text-padel-strong uppercase tracking-wider mb-1">
          {t("catalog.catalogoCompleto")}
        </p>
        <h1 className="font-display text-4xl font-bold">{t("palas.titulo")}</h1>
        <p className="text-muted mt-2">
          {t("palas.subtitulo", { n: products.length })}
        </p>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted">
          {t("palas.intro")}
        </p>
        <Link
          href={localePath(locale, "/mejores")}
          className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-padel-strong hover:underline"
        >
          {t("listas.titulo")}
          <span aria-hidden="true">→</span>
        </Link>
      </header>
      {answer && (
        <QuickAnswer
          sport="padel"
          eyebrow={t("palas.respuestaEyebrow")}
          title={answer.question[locale]}
          text={answer.text[locale]}
          links={answer.picks.map((k) => ({
            href: localePath(locale, `/mejores/${k.slug}`),
            label: `${t("palas.respuestaVerLista")}: ${
              getCuratedList(k.slug)?.name[locale] ?? k.slug
            }`,
          }))}
          className="mb-8"
        />
      )}
      <Catalog products={products} sport="padel" priceIndex={priceIndex} />
    </div>
  );
}
