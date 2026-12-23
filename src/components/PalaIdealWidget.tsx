"use client";

import { useCallback, useMemo, useState } from "react";
import Link from "next/link";
import type { Level, PlayStyle, Product, Sport } from "@/data/products";
import { availableLevels, widgetRecommend } from "@/data/finder";
import { getProductImage } from "@/data/product-image";
import { getBestPrice, formatPrice } from "@/data/offers";
import ProductImage from "@/components/ProductImage";
import { useLocale } from "@/i18n/LocaleContext";
import type { TranslationKey } from "@/i18n/locales";

/**
 * Widget «Tu pala ideal» de la portada.
 *
 * Dos preguntas (nivel y estilo) y tres candidatas, con el mismo motor que el
 * Finder (`widgetRecommend` en src/data/finder.ts): nada de ranking propio ni
 * de notas inventadas — las razones salen de las specs y de las valoraciones
 * 1–10 de cada ficha.
 *
 * Arranca con la respuesta más común (intermedio + polivalente) para que el
 * módulo nunca se vea vacío; cambiar un chip recalcula la lista al momento.
 * Si un nivel+estilo no tiene tres fichas, el motor relaja el estilo y la UI
 * lo avisa (`relaxed`) en vez de fingir una coincidencia.
 */

const STYLES: PlayStyle[] = ["control", "potencia", "polivalente"];
const SPORTS: Sport[] = ["padel", "tenis"];

export default function PalaIdealWidget() {
  const { lp, t } = useLocale();
  const [sport, setSport] = useState<Sport>("padel");
  const [level, setLevel] = useState<Level>("intermedio");
  const [style, setStyle] = useState<PlayStyle>("polivalente");

  const levels = useMemo(() => availableLevels(sport), [sport]);

  const term = useCallback((key: string) => t(key as TranslationKey), [t]);

  const { items, relaxed } = useMemo(
    () => widgetRecommend({ sport, level, style }, term, 3),
    [sport, level, style, term]
  );

  // Al cambiar de deporte, un nivel sin fichas (tenis no tiene principiantes)
  // se recoloca al primero disponible: el widget nunca pide algo imposible.
  const changeSport = (next: Sport) => {
    setSport(next);
    const nextLevels = availableLevels(next);
    if (!nextLevels.includes(level)) setLevel(nextLevels[0] ?? "intermedio");
  };

  const arma = sport === "tenis" ? t("common.tenisLower") : t("common.padelLower");
  const armas = sport === "tenis" ? t("catalog.cuentaRaquetas") : t("catalog.cuentaPalas");

  return (
    <section
      aria-labelledby="pala-ideal-titulo"
      className="mx-auto mb-20 max-w-7xl px-6 md:mb-28 pc-reveal"
    >
      <div className="relative overflow-hidden rounded-3xl border border-overlay-10 bg-surface-container-low">
        <div aria-hidden="true" className="ideal-grid pointer-events-none absolute inset-0" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 right-[-8%] h-72 w-72 rounded-full bg-primary-container/10 blur-3xl"
        />

        <div className="relative grid gap-8 p-6 sm:p-9 lg:grid-cols-12 lg:gap-10">
          {/* Pregunta */}
          <div className="lg:col-span-5">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-padel-strong">
              {t("home.palaIdealEyebrow")}
            </p>
            <h2
              id="pala-ideal-titulo"
              className="mt-2 font-display text-2xl font-bold leading-tight text-balance md:text-3xl"
            >
              {t("home.palaIdealTitulo")}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">{t("home.palaIdealSub")}</p>

            {/* Deporte */}
            <div
              role="group"
              aria-label={t("finder.preguntaDeporte")}
              className="mt-6 inline-flex rounded-full border border-overlay-10 bg-overlay-3 p-1"
            >
              {SPORTS.map((s) => {
                const active = s === sport;
                return (
                  <button
                    key={s}
                    type="button"
                    aria-pressed={active}
                    onClick={() => changeSport(s)}
                    className={`rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wider transition-colors duration-150 ease-out ${
                      active
                        ? "bg-primary-container text-on-primary"
                        : "text-muted hover:text-foreground"
                    }`}
                  >
                    {s === "padel" ? t("common.padel") : t("common.tenis")}
                  </button>
                );
              })}
            </div>

            {/* Paso 1 — nivel */}
            <div className="mt-6">
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted">
                {t("home.palaIdealPaso1")}
              </p>
              <div
                role="group"
                aria-label={t("home.palaIdealPaso1")}
                className="mt-2.5 flex flex-wrap gap-2"
              >
                {levels.map((l) => {
                  const active = l === level;
                  return (
                    <button
                      key={l}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setLevel(l)}
                      className={`pill rounded-full px-3.5 py-1.5 text-xs font-semibold ${active ? "active" : ""}`}
                    >
                      {t(`catalog.nivel.${l}` as TranslationKey)}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Paso 2 — estilo */}
            <div className="mt-5">
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted">
                {t("home.palaIdealPaso2")}
              </p>
              <div
                role="group"
                aria-label={t("home.palaIdealPaso2")}
                className="mt-2.5 flex flex-wrap gap-2"
              >
                {STYLES.map((s) => {
                  const active = s === style;
                  return (
                    <button
                      key={s}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setStyle(s)}
                      className={`pill rounded-full px-3.5 py-1.5 text-xs font-semibold ${active ? "active" : ""}`}
                    >
                      {t(`catalog.estilo.${s}` as TranslationKey)}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Resultados */}
          <div className="lg:col-span-7">
            <p
              aria-live="polite"
              className={
                relaxed
                  ? "mb-3 flex gap-2 text-xs leading-snug text-warning"
                  : "mb-3 text-[11px] font-bold uppercase tracking-[0.16em] text-muted"
              }
            >
              {relaxed
                ? t("home.palaIdealRelaxed", {
                    armas,
                    estilo: t(`catalog.estilo.${style}` as TranslationKey).toLowerCase(),
                    nivel: t(`catalog.nivel.${level}` as TranslationKey).toLowerCase(),
                  })
                : `${t(`catalog.nivel.${level}` as TranslationKey)} · ${t(
                    `catalog.estilo.${style}` as TranslationKey
                  )}`}
            </p>

            <ol className="space-y-3">
              {items.map((rec, i) => {
                const p = rec.product;
                const image = getProductImage(p);
                const best = getBestPrice(p.id);
                const top = i === 0 && !relaxed;
                return (
                  <li
                    key={`${p.id}-${sport}-${level}-${style}`}
                    className="ideal-row"
                    style={{ animationDelay: `${i * 70}ms` }}
                  >
                    <Link
                      href={lp(`/producto/${p.id}`)}
                      className={`group flex items-center gap-3 rounded-2xl border p-3 transition-colors duration-150 ease-out sm:gap-4 sm:p-4 ${
                        top
                          ? "border-primary-container/40 bg-primary-container/[0.06] hover:bg-primary-container/[0.1]"
                          : "border-overlay-10 bg-overlay-2 hover:bg-overlay-5"
                      }`}
                    >
                      <span
                        className={`w-6 shrink-0 text-center font-display text-xl font-bold tabular-nums sm:text-2xl ${
                          top ? "text-primary-strong" : "text-muted"
                        }`}
                        aria-hidden="true"
                      >
                        {i + 1}
                      </span>

                      <span
                        className={`relative h-20 w-16 shrink-0 overflow-hidden rounded-xl sm:h-24 sm:w-20 ${
                          image.isReal ? "bg-white" : "bg-overlay-3"
                        }`}
                      >
                        <ProductImage
                          src={image.src}
                          unoptimized={image.unoptimized}
                          alt=""
                          fill
                          className="object-contain p-2"
                          sizes="80px"
                        />
                      </span>

                      <span className="min-w-0 flex-1">
                        <span className="block text-[10px] font-bold uppercase tracking-wider text-muted">
                          {p.brand}
                        </span>
                        <span className="block line-clamp-2 font-display text-sm font-bold leading-snug sm:text-base">
                          {p.model}
                        </span>
                        <span className="mt-1 block text-[11px] text-muted">{specLine(p, t)}</span>
                        {!relaxed && rec.reasons[0] && (
                          <span className="mt-1.5 hidden gap-1.5 text-[11px] leading-snug text-on-surface sm:flex">
                            <span aria-hidden="true" className="shrink-0 font-bold text-primary-strong">
                              ✓
                            </span>
                            <span>{t(rec.reasons[0].key, rec.reasons[0].params)}</span>
                          </span>
                        )}
                      </span>

                      <span className="shrink-0 text-right">
                        {best != null && (
                          <span className="block text-[10px] text-muted">{t("common.desde")}</span>
                        )}
                        <span
                          className={`block font-display text-base font-bold sm:text-lg ${
                            top ? "text-primary-strong" : "text-on-surface"
                          }`}
                        >
                          {formatPrice(rec.price)}
                        </span>
                        <span className="block text-[10px] tabular-nums text-muted">{p.year}</span>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ol>

            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
              <Link
                href={lp("/finder")}
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-foreground transition-colors hover:text-primary-strong"
              >
                {t("home.palaIdealTest")}
                <span aria-hidden="true">→</span>
              </Link>
              <Link
                href={lp(sport === "padel" ? "/palas" : "/raquetas")}
                className="text-xs text-muted transition-colors hover:text-primary-strong"
              >
                {t("home.palaIdealCatalogo")}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Una línea con las tres specs que más se leen de un vistazo. */
function specLine(
  p: Product,
  t: (key: TranslationKey) => string
): string {
  if (p.padel) {
    return [
      t(`catalog.formaPala.${p.padel.shape}` as TranslationKey),
      p.padel.weight,
      t(`catalog.balance.${p.padel.balance}` as TranslationKey),
    ].join(" · ");
  }
  if (p.tenis) {
    return [
      `${p.tenis.headSize} in²`,
      `${p.tenis.weightStrung} g`,
      `${p.tenis.stiffness} RA`,
    ].join(" · ");
  }
  return "";
}
