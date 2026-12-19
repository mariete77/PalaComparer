"use client";

import { Suspense, useMemo } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { findProducts, Product, PRODUCTS, getDescription } from "@/data/products";
import { getProductImage } from "@/data/product-image";
import { formatPrice, getBestPrice, getPriceSummary } from "@/data/offers";
import { getRealBestPrice, realDiscountPct } from "@/data/real-best-price";
import { useCompare } from "@/components/CompareContext";
import { ScaleIcon } from "@/components/icons";
import ProductImage from "@/components/ProductImage";
import { useLocale } from "@/i18n/LocaleContext";
import { translate, type TranslationKey } from "@/i18n/locales";
import { getRatings, type RatingKey } from "@/data/ratings";
import RatingBar from "@/components/RatingBar";
import { useState } from "react";

/** Mejor precio entre tiendas, o "—" si no hay ofertas. */
function makeBestPriceLabel(locale: Parameters<typeof translate>[0]) {
  return (p: Product): string => {
    const best = getBestPrice(p.id);
    return best === null ? "—" : formatPrice(best);
  };
}

function makeStoreCountLabel(locale: Parameters<typeof translate>[0]) {
  const t = (k: TranslationKey, params?: Record<string, string | number>) =>
    translate(locale, k, params);
  return (p: Product): string => {
    const summary = getPriceSummary(p.id);
    if (!summary) return "—";
    const tienda = summary.offerCount === 1 ? t("offers.tiendaSingular") : t("offers.tiendaPlural");
    return `${summary.offerCount} ${tienda}`;
  };
}

function CompareContent() {
  const searchParams = useSearchParams();
  const { locale, lp, t } = useLocale();
  const idsParam = searchParams.get("ids");
  const { ids: ctxIds, add, remove } = useCompare();
  const [query, setQuery] = useState("");
  /** false → vista "Esenciales"; true → todas las specs (incluye ratings). */
  const [fullSpecs, setFullSpecs] = useState(false);

  const ids = useMemo(() => {
    if (idsParam) return idsParam.split(",").filter(Boolean);
    return ctxIds;
  }, [idsParam, ctxIds]);

  const products = findProducts(ids);

  // search to add
  const searchResults = useMemo(() => {
    if (!query) return [];
    const q = query.toLowerCase();
    return PRODUCTS.filter(
      (p) =>
        !ids.includes(p.id) &&
        `${p.brand} ${p.model}`.toLowerCase().includes(q)
    ).slice(0, 6);
  }, [query, ids]);

  if (products.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-20 text-center">
        <ScaleIcon className="w-12 h-12 text-muted mx-auto mb-4" />
        <h1 className="font-display text-3xl font-bold mb-3">
          {t("compare.vacioTitulo")}
        </h1>
        <p className="text-muted mb-8">{t("compare.vacioCuerpo")}</p>
        <AddSearch
          query={query}
          setQuery={setQuery}
          results={searchResults}
          onAdd={add}
          placeholder={t("compare.buscarPlaceholder")}
        />
      </div>
    );
  }

  // check same sport
  const sameSport = products.every((p) => p.sport === products[0].sport);
  const isPadel = products[0]?.sport === "padel";

  const bestPriceLabel = makeBestPriceLabel(locale);
  const storeCountLabel = makeStoreCountLabel(locale);
  // Helper para traducir enum de specs según el dict.
  const enumT = (ns: "formaPala", v: string) => translate(locale, `catalog.${ns}.${v}` as TranslationKey);

  type SpecRow = {
    key: string;
    label: string;
    get: (p: Product) => string;
    /** Se muestra en la vista "Esenciales"; el resto solo en "Todas". */
    essential?: boolean;
  };

  const specRows: SpecRow[] = sameSport
    ? isPadel
      ? [
          { key: "price", label: t("product.mejorPrecio"), get: bestPriceLabel, essential: true },
          { key: "stores", label: t("product.disponibleEn"), get: storeCountLabel, essential: true },
          { key: "pvp", label: t("product.pvp"), get: (p) => formatPrice(p.price), essential: true },
          { key: "year", label: t("product.ano"), get: (p) => String(p.year), essential: true },
          { key: "shape", label: t("product.forma"), get: (p) => p.padel ? enumT("formaPala", p.padel.shape) : "—", essential: true },
          { key: "weight", label: t("product.peso"), get: (p) => p.padel?.weight ?? "—", essential: true },
          { key: "balance", label: t("product.balance"), get: (p) => p.padel ? translate(locale, `catalog.balance.${p.padel.balance}` as TranslationKey) : "—", essential: true },
          { key: "core", label: t("product.nucleo"), get: (p) => p.padel?.core ?? "—" },
          { key: "faces", label: t("product.caras"), get: (p) => p.padel?.faces ?? "—" },
          { key: "surface", label: t("product.superficie"), get: (p) => p.padel ? translate(locale, `catalog.superficie.${p.padel.surface}` as TranslationKey) : "—" },
          { key: "hardness", label: t("product.dureza"), get: (p) => p.padel ? translate(locale, `catalog.dureza.${p.padel.hardness}` as TranslationKey) : "—" },
          { key: "level", label: t("product.nivel"), get: (p) => p.level.map((l) => translate(locale, `catalog.nivel.${l}` as TranslationKey)).join(", "), essential: true },
          { key: "style", label: t("product.estiloLabel"), get: (p) => p.style.map((s) => translate(locale, `catalog.estilo.${s}` as TranslationKey)).join(", "), essential: true },
          { key: "player", label: t("product.jugador"), get: (p) => p.player ?? "—", essential: true },
        ]
      : [
          { key: "price", label: t("product.mejorPrecio"), get: bestPriceLabel, essential: true },
          { key: "stores", label: t("product.disponibleEn"), get: storeCountLabel, essential: true },
          { key: "pvp", label: t("product.pvp"), get: (p) => formatPrice(p.price), essential: true },
          { key: "year", label: t("product.ano"), get: (p) => String(p.year), essential: true },
          { key: "headSize", label: t("product.tamis"), get: (p) => (p.tenis ? `${p.tenis.headSize} in²` : "—"), essential: true },
          { key: "weight", label: t("product.pesoEncordada"), get: (p) => (p.tenis ? `${p.tenis.weightStrung} g` : "—"), essential: true },
          { key: "length", label: t("product.longitud"), get: (p) => (p.tenis ? `${p.tenis.length} cm` : "—") },
          { key: "pattern", label: t("product.patronEncordado"), get: (p) => p.tenis?.stringPattern ?? "—" },
          { key: "stiffness", label: t("product.rigidez"), get: (p) => String(p.tenis?.stiffness ?? "—") },
          { key: "balance", label: t("product.balance"), get: (p) => (p.tenis ? `${p.tenis.balancePoints} mm` : "—"), essential: true },
          { key: "swingweight", label: t("product.swingweight"), get: (p) => String(p.tenis?.swingweight ?? "—") },
          { key: "level", label: t("product.nivel"), get: (p) => p.level.map((l) => translate(locale, `catalog.nivel.${l}` as TranslationKey)).join(", "), essential: true },
          { key: "style", label: t("product.estiloLabel"), get: (p) => p.style.map((s) => translate(locale, `catalog.estilo.${s}` as TranslationKey)).join(", "), essential: true },
          { key: "player", label: t("product.jugador"), get: (p) => p.player ?? "—", essential: true },
        ]
    : [
        { key: "price", label: t("product.mejorPrecio"), get: bestPriceLabel, essential: true },
        { key: "stores", label: t("product.disponibleEn"), get: storeCountLabel, essential: true },
        { key: "pvp", label: t("product.pvp"), get: (p) => formatPrice(p.price), essential: true },
        { key: "year", label: t("product.ano"), get: (p) => String(p.year), essential: true },
        { key: "sport", label: t("product.deporte"), get: (p) => (p.sport === "padel" ? t("common.padel") : t("common.tenis")), essential: true },
        { key: "level", label: t("product.nivel"), get: (p) => p.level.map((l) => translate(locale, `catalog.nivel.${l}` as TranslationKey)).join(", "), essential: true },
        { key: "style", label: t("product.estiloLabel"), get: (p) => p.style.map((s) => translate(locale, `catalog.estilo.${s}` as TranslationKey)).join(", "), essential: true },
      ];

  const essentialCount = specRows.filter((r) => r.essential).length;
  const visibleRows = fullSpecs ? specRows : specRows.filter((r) => r.essential);

  // Precio más bajo de la comparativa y descuento real de cada producto
  // frente a su PVP (datos de ofertas, nunca inventados).
  const bestPrices = products.map((p) => getBestPrice(p.id));
  const minBestPrice = bestPrices.reduce<number | null>(
    (min, v) => (v === null ? min : min === null ? v : Math.min(min, v)),
    null
  );

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-4xl font-bold">{t("compare.titulo")}</h1>
          <p className="text-muted mt-2">
            {t("compare.seleccionadas", { n: products.length })}{" "}
            {!sameSport && (
              <span className="text-tenis-strong">
                {t("compare.deportesDistintos")}
              </span>
            )}
          </p>
        </div>
        <div
          role="group"
          aria-label={t("compare.vistaSpecs")}
          className="inline-flex items-center rounded-full border border-overlay-10 bg-overlay-3 p-1 text-[11px] font-display font-bold"
        >
          <button
            type="button"
            onClick={() => setFullSpecs(false)}
            aria-pressed={!fullSpecs}
            className={`px-3 py-1.5 rounded-full transition-colors ${
              !fullSpecs
                ? "bg-primary-container text-on-primary-container"
                : "text-muted hover:text-on-surface"
            }`}
          >
            {t("compare.vistaEsenciales", { n: essentialCount })}
          </button>
          <button
            type="button"
            onClick={() => setFullSpecs(true)}
            aria-pressed={fullSpecs}
            className={`px-3 py-1.5 rounded-full transition-colors ${
              fullSpecs
                ? "bg-primary-container text-on-primary-container"
                : "text-muted hover:text-on-surface"
            }`}
          >
            {t("compare.vistaTodas", { n: specRows.length })}
          </button>
        </div>
      </header>

      {/* Add more */}
      {products.length < 3 && (
        <div className="mb-8 max-w-md">
          <AddSearch
            query={query}
            setQuery={setQuery}
            results={searchResults}
            onAdd={add}
            placeholder={t("compare.anadirPlaceholder")}
          />
        </div>
      )}

      {/* Comparison table */}
      <div className="overflow-x-auto -mx-6 px-6 pb-2 lg:overflow-visible lg:mx-0 lg:px-0">
        <table className="w-full table-fixed border-collapse min-w-[600px] lg:min-w-[640px]">
          <thead>
            <tr>
              <th
                scope="col"
                className="sticky left-0 z-30 bg-surface p-2 sm:p-3 w-24 sm:w-40 lg:top-[84px]"
              />
              {products.map((p) => {
                const img = getProductImage(p);
                return (
                <th
                  key={p.id}
                  scope="col"
                  className="p-2 sm:p-3 align-top lg:sticky lg:top-[84px] z-20 bg-surface"
                >
                  <div className={`relative rounded-2xl border border-overlay-5 p-3 sm:p-4 group ${img.isReal ? "bg-white" : "bg-overlay-3"}`}>
                    <button
                      onClick={() => remove(p.id)}
                      className="absolute top-2 right-2 w-6 h-6 rounded-full bg-overlay-10 hover:bg-red-500/80 text-xs opacity-0 group-hover:opacity-100 transition-opacity z-10"
                    >
                      ✕
                    </button>
                    <Link href={lp(`/producto/${p.id}`)}>
                      <div className="relative w-full aspect-[2/3] max-w-[120px] sm:max-w-[160px] mx-auto mb-3">
                        <ProductImage
                          src={img.src}
                          unoptimized={img.unoptimized}
                          alt={p.model}
                          fill
                          className="object-contain"
                          sizes="(max-width: 640px) 120px, 160px"
                        />
                      </div>
                      <p className="text-xs text-muted text-center">{p.brand}</p>
                      <p className="font-display font-semibold text-xs sm:text-sm text-center leading-tight">
                        {p.model}
                      </p>
                    </Link>
                  </div>
                </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {visibleRows.map((row, i) => {
              const values = products.map((p) => row.get(p));
              const allSame = values.every((v) => v === values[0]);
              const isPrice = row.key === "price";
              return (
                <tr
                  key={row.key}
                  className={i % 2 === 0 ? "bg-overlay-2" : ""}
                >
                  <th
                    scope="row"
                    className="sticky left-0 z-10 bg-surface border-r border-overlay-5 p-2 sm:p-3 text-left text-[10px] sm:text-xs font-bold uppercase tracking-wider text-muted align-top"
                  >
                    {row.label}
                  </th>
                  {values.map((v, j) => {
                    if (isPrice) {
                      const best = bestPrices[j];
                      const pvp = products[j].price;
                      // El % de descuento SOLO se calcula con ofertas reales
                      // scrapeadas (nunca sintéticas): doctrina de la casa.
                      const realBest = getRealBestPrice(products[j].id);
                      const pct =
                        best !== null && realBest !== null && Math.abs(realBest - best) < 0.01
                          ? realDiscountPct(pvp, realBest) ?? 0
                          : 0;
                      const isLowest =
                        best !== null &&
                        products.length > 1 &&
                        best === minBestPrice;
                      return (
                        <td
                          key={products[j].id}
                          className={`p-2 sm:p-3 text-center align-top ${isLowest ? "bg-chip-good/5" : ""}`}
                        >
                          {best === null ? (
                            <span className="text-muted">—</span>
                          ) : (
                            <div className="flex flex-col items-center gap-1">
                              <span className="font-display font-bold text-sm sm:text-base text-padel-strong whitespace-nowrap">
                                {formatPrice(best)}
                              </span>
                              {pct >= 5 && (
                                <span className="inline-flex items-center rounded-full border border-chip-good/30 bg-chip-good/10 px-1.5 py-0.5 text-[9px] sm:text-[10px] font-bold leading-none text-chip-good">
                                  −{pct} %
                                </span>
                              )}
                              {isLowest && (
                                <span className="inline-flex items-center rounded-full border border-chip-good/40 bg-chip-good/10 px-1.5 py-0.5 text-[9px] sm:text-[10px] font-bold uppercase tracking-wide leading-none text-chip-good">
                                  ★ {t("compare.masBarata")}
                                </span>
                              )}
                            </div>
                          )}
                        </td>
                      );
                    }
                    return (
                      <td
                        key={products[j].id}
                        className={`p-2 sm:p-3 text-xs sm:text-sm text-center align-top ${
                          allSame ? "text-muted" : ""
                        }`}
                      >
                        {v}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
            {/* Rating bars — potencia, control, dulce, manejo */}
            {fullSpecs && (() => {
              const ratingKeys: RatingKey[] = ["potencia", "control", "dulce", "manejo"];
              return ratingKeys.map((rk, idx) => (
                <tr key={`rating-${rk}`} className={idx === 0 ? "border-t border-overlay-10" : ""}>
                  <th
                    scope="row"
                    className="sticky left-0 z-10 bg-surface border-r border-overlay-5 p-2 sm:p-3 text-left text-[10px] sm:text-xs font-bold uppercase tracking-wider text-muted align-top"
                  >
                    {rk === "potencia" ? (locale === "en" ? "Power" : "Potencia")
                      : rk === "control" ? "Control"
                      : rk === "dulce" ? (locale === "en" ? "Sweet spot" : "Punto dulce")
                      : (locale === "en" ? "Maneuverability" : "Manejabilidad")}
                  </th>
                  {products.map((p) => {
                    const r = getRatings(p);
                    const val = r ? r[rk] : null;
                    return (
                      <td key={p.id} className="p-2 sm:p-3 align-top">
                        {val !== null ? (
                          <RatingBar labelKey={rk} value={val} variant="compact" showValue />
                        ) : (
                          <span className="text-muted">—</span>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ));
            })()}
          </tbody>
        </table>
      </div>

      {/* Descriptions */}
      <div className="grid md:grid-cols-3 gap-4 mt-8">
        {products.map((p) => (
          <div
            key={p.id}
            className="rounded-2xl bg-overlay-3 border border-overlay-5 p-5"
          >
            <h3 className="font-display font-semibold text-sm mb-2">
              {p.brand} {p.model}
            </h3>
            <p className="text-xs text-muted leading-relaxed">{getDescription(p, locale)}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function AddSearch({
  query,
  setQuery,
  results,
  onAdd,
  placeholder,
}: {
  query: string;
  setQuery: (q: string) => void;
  results: Product[];
  onAdd: (id: string) => void;
  placeholder?: string;
}) {
  return (
    <div className="relative">
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={placeholder}
        className="w-full px-4 py-3 rounded-xl bg-overlay-5 border border-overlay-10 focus:border-padel/50 focus:outline-none"
      />
      {results.length > 0 && (
        <div className="absolute top-full mt-2 left-0 right-0 rounded-xl bg-surface-container border border-overlay-10 shadow-2xl overflow-hidden z-20">
          {results.map((p) => (
            <button
              key={p.id}
              onClick={() => {
                onAdd(p.id);
                setQuery("");
              }}
              className="w-full px-4 py-3 flex items-center gap-3 hover:bg-overlay-5 transition-colors text-left"
            >
              <div className="relative w-8 h-12 flex-shrink-0">
                <ProductImage
                  src={getProductImage(p).src}
                  unoptimized={getProductImage(p).unoptimized}
                  alt={p.model}
                  fill
                  className="object-contain"
                  sizes="32px"
                />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-muted">{p.brand}</p>
                <p className="text-sm font-medium truncate">{p.model}</p>
              </div>
              <span className="ml-auto text-padel-strong font-bold">+</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default function CompararPage() {
  const { t } = useLocale();
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-6 py-20 text-center text-muted">
          {t("compare.cargando")}
        </div>
      }
    >
      <CompareContent />
    </Suspense>
  );
}
