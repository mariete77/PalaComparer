"use client";

import { useCallback, useMemo, useState } from "react";
import Link from "next/link";
import { PRODUCTS, Sport, Level, PlayStyle, type Product } from "@/data/products";
import { getBestPrice, formatPrice } from "@/data/offers";
import { getProductImage } from "@/data/product-image";
import {
  recommend,
  type FinderRecommendation,
  type Frequency,
  type HandPriority,
} from "@/data/finder";
import ProductCard from "@/components/ProductCard";
import ProductImage from "@/components/ProductImage";
import { PadelIcon, TennisIcon } from "@/components/icons";
import { useLocale } from "@/i18n/LocaleContext";
import { translate, type TranslationKey } from "@/i18n/locales";

type Step = "sport" | "level" | "frequency" | "style" | "priority" | "budget" | "results";

export default function FinderPage() {
  const { locale, lp, t } = useLocale();

  const [step, setStep] = useState<Step>("sport");
  const [sport, setSport] = useState<Sport | null>(null);
  const [level, setLevel] = useState<Level | null>(null);
  const [frequency, setFrequency] = useState<Frequency | null>(null);
  const [style, setStyle] = useState<PlayStyle | null>(null);
  const [priority, setPriority] = useState<HandPriority | null>(null);
  const [budget, setBudget] = useState<number>(350);

  // Traduce etiquetas del catálogo (forma, balance, dureza…) para las razones.
  const term = useCallback(
    (key: string) => translate(locale, key as TranslationKey),
    [locale]
  );

  const recommendations = useMemo(() => {
    if (!sport || !level || !frequency || !style || !priority) return [];
    return recommend({ sport, level, frequency, style, priority, budget }, term);
  }, [sport, level, frequency, style, priority, budget, term]);

  // Sin resultados, el filtro de presupuesto es casi siempre el culpable: el
  // catálogo rara vez se queda corto de palas del nivel/estilo pedido, pero sí
  // de presupuesto. Relajamos por tramos (primero dinero, luego estilo, luego
  // nivel) y devolvemos lo más cercano con el motivo exacto, para no dejar al
  // usuario con un "no hay nada" y un botón de reinicio.
  const closest = useMemo(() => {
    if (!sport) return null;
    const pool = PRODUCTS.filter((p) => p.sport === sport);
    if (pool.length === 0) return null;

    const tiers: { items: Product[]; dropped: "budget" | "style" | "level" }[] = [
      {
        items: pool.filter(
          (p) =>
            (!level || p.level.includes(level)) && (!style || p.style.includes(style))
        ),
        dropped: "budget",
      },
      {
        items: pool.filter((p) => !level || p.level.includes(level)),
        dropped: "style",
      },
      { items: pool, dropped: "level" },
    ];

    const tier = tiers.find((candidate) => candidate.items.length > 0);
    if (!tier) return null;

    const priceOf = (p: Product) => getBestPrice(p.id) ?? p.price;
    const items = [...tier.items].sort((a, b) => priceOf(a) - priceOf(b)).slice(0, 3);
    const cheapest = priceOf(items[0]);
    const suggested = Math.min(350, Math.ceil(cheapest / 10) * 10);

    return {
      items,
      dropped: tier.dropped,
      suggested,
      // Solo ofrecemos "ampliar presupuesto" si el motivo real es el dinero.
      canRaise: tier.dropped === "budget" && suggested > budget,
    };
  }, [sport, level, style, budget]);

  const restart = () => {
    setStep("sport");
    setSport(null);
    setLevel(null);
    setFrequency(null);
    setStyle(null);
    setPriority(null);
    setBudget(350);
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      {step !== "results" ? (
        <>
          <div className="text-center mb-12">
            <p className="text-xs font-bold text-padel-strong mb-2">
              {t("finder.etiqueta")}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold">
              {t("finder.titulo", { arma: sport === "tenis" ? t("common.tenisLower") : t("common.padelLower") })}
            </h1>
            <Progress step={step} />
          </div>

          {step === "sport" && (
            <QuestionStep
              question={t("finder.preguntaDeporte")}
              options={[
                { value: "padel", label: t("common.padel"), desc: t("finder.deportePadel"), icon: <PadelIcon className="w-7 h-7 text-padel-strong" /> },
                { value: "tenis", label: t("common.tenis"), desc: t("finder.deporteTenis"), icon: <TennisIcon className="w-7 h-7 text-tenis-strong" /> },
              ]}
              onSelect={(v) => {
                setSport(v as Sport);
                setStep("level");
              }}
            />
          )}

          {step === "level" && (
            <QuestionStep
              question={t("finder.preguntaNivel")}
              options={[
                { value: "principiante", label: t("catalog.nivel.principiante"), desc: t("finder.nivelPrincipiante") },
                { value: "intermedio", label: t("catalog.nivel.intermedio"), desc: t("finder.nivelIntermedio") },
                { value: "avanzado", label: t("catalog.nivel.avanzado"), desc: t("finder.nivelAvanzado") },
                { value: "profesional", label: t("catalog.nivel.profesional"), desc: t("finder.nivelProfesional") },
              ]}
              onSelect={(v) => {
                setLevel(v as Level);
                setStep("frequency");
              }}
              onBack={() => setStep("sport")}
            />
          )}

          {step === "frequency" && (
            <QuestionStep
              question={t("finder.preguntaFrecuencia")}
              options={[
                { value: "ocasional", label: t("finder.frecuencia.ocasional"), desc: t("finder.frecuenciaOcasionalDesc") },
                { value: "habitual", label: t("finder.frecuencia.habitual"), desc: t("finder.frecuenciaHabitualDesc") },
                { value: "intenso", label: t("finder.frecuencia.intenso"), desc: t("finder.frecuenciaIntensoDesc") },
              ]}
              onSelect={(v) => {
                setFrequency(v as Frequency);
                setStep("style");
              }}
              onBack={() => setStep("level")}
            />
          )}

          {step === "style" && (
            <QuestionStep
              question={t("finder.preguntaEstilo")}
              options={[
                { value: "control", label: t("finder.estiloControl"), desc: t("finder.estiloControlDesc") },
                { value: "potencia", label: t("finder.estiloPotencia"), desc: t("finder.estiloPotenciaDesc") },
                { value: "polivalente", label: t("finder.estiloPolivalente"), desc: t("finder.estiloPolivalenteDesc") },
              ]}
              onSelect={(v) => {
                setStyle(v as PlayStyle);
                setStep("priority");
              }}
              onBack={() => setStep("frequency")}
            />
          )}

          {step === "priority" && (
            <QuestionStep
              question={t("finder.preguntaPrioridad")}
              options={[
                { value: "manejo", label: t("finder.prioridadManejo"), desc: t("finder.prioridadManejoDesc") },
                { value: "equilibrio", label: t("finder.prioridadEquilibrio"), desc: t("finder.prioridadEquilibrioDesc") },
                { value: "estabilidad", label: t("finder.prioridadEstabilidad"), desc: t("finder.prioridadEstabilidadDesc") },
              ]}
              onSelect={(v) => {
                setPriority(v as HandPriority);
                setStep("budget");
              }}
              onBack={() => setStep("style")}
            />
          )}

          {step === "budget" && (
            <div className="text-center">
              <h2 className="font-display text-2xl font-bold mb-8">
                {t("finder.preguntaPresupuesto")}
              </h2>
              <p className="font-display text-5xl font-bold text-padel-strong mb-6">
                {budget} €
              </p>
              <input
                type="range"
                min={60}
                max={350}
                step={10}
                value={budget}
                onChange={(e) => setBudget(Number(e.target.value))}
                className="w-full max-w-md accent-lime-400 mb-10"
                aria-label={t("finder.preguntaPresupuesto")}
              />
              <div className="flex items-center justify-center gap-3">
                <button
                  onClick={() => setStep("priority")}
                  className="px-6 py-3 rounded-xl border border-overlay-10 hover:bg-overlay-5"
                >
                  ← {t("finder.atras")}
                </button>
                <button
                  onClick={() => setStep("results")}
                  className="px-8 py-3 rounded-xl bg-padel text-black font-semibold hover:bg-lime-300"
                >
                  {t("finder.verRecomendaciones")} →
                </button>
              </div>
            </div>
          )}
        </>
      ) : (
        <div>
          <div className="text-center mb-10">
            <p className="text-xs font-bold text-padel-strong mb-2">
              {t("finder.tusRecomendaciones")}
            </p>
            <h1 className="font-display text-4xl font-bold">
              {recommendations.length > 0
                ? t("finder.resultadoOk", { arma: sport === "tenis" ? t("common.tenisLower") : t("common.padelLower") })
                : t("finder.resultadoVacio")}
            </h1>
            <p className="text-muted mt-3">
              {level && translate(locale, `catalog.nivel.${level}`)} ·{" "}
              {style && translate(locale, `catalog.estilo.${style}`)} ·{" "}
              {priority && t(`finder.prioridad.${priority}` as TranslationKey)} ·{" "}
              {frequency && t(`finder.frecuencia.${frequency}` as TranslationKey)} ·{" "}
              {t("finder.hasta")} {budget} €
            </p>
          </div>

          {recommendations.length > 0 ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
                {recommendations.map((rec, i) => (
                  <FinderResultCard key={rec.product.id} rec={rec} best={i === 0} />
                ))}
              </div>
              <div className="text-center">
                <button
                  onClick={restart}
                  className="px-6 py-3 rounded-xl border border-overlay-10 hover:bg-overlay-5"
                >
                  ↺ {t("finder.empezarDeNuevo")}
                </button>
              </div>
            </>
          ) : (
            <EmptyResults
              items={closest?.items ?? []}
              dropped={closest?.dropped ?? null}
              suggested={closest?.canRaise ? closest.suggested : null}
              budget={budget}
              onRaise={(value) => setBudget(value)}
              onRestart={restart}
              guideHref={lp(
                sport === "tenis"
                  ? "/guias/tamis-y-patron-de-cuerdas"
                  : "/guias/formas-de-pala-cual-te-toca"
              )}
            />
          )}
        </div>
      )}
    </div>
  );
}

/**
 * Tarjeta de resultado: ProductCard + panel "Por qué esta pala" con el
 * porcentaje de encaje y tres razones sacadas de specs y valoraciones 1–10.
 */
function FinderResultCard({
  rec,
  best,
}: {
  rec: FinderRecommendation;
  best: boolean;
}) {
  const { t } = useLocale();
  const product = rec.product;
  const arma = product.sport === "tenis" ? t("common.tenisLower") : t("common.padelLower");

  return (
    <article className="finder-result flex flex-col">
      <div className="flex flex-1 flex-col">
        <ProductCard product={product} bestPrice={getBestPrice(product.id)} />
      </div>
      <div
        className={`relative mt-2 flex flex-1 flex-col rounded-2xl border p-3.5 transition-colors ${
          best
            ? "border-primary-container/40 bg-primary-container/[0.06]"
            : "border-overlay-10 bg-surface-container-low/60"
        }`}
      >
        <div className="flex items-center justify-between gap-2">
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-padel-strong">
            {t("finder.porQue", { arma })}
          </p>
          <span
            className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold tabular-nums ${
              best
                ? "bg-primary-container text-on-primary"
                : "bg-overlay-5 text-on-surface"
            }`}
          >
            {best ? "★ " : ""}
            {t("finder.encaje", { pct: rec.score })}
          </span>
        </div>
        <ul className="mt-2.5 space-y-1.5">
          {rec.reasons.map((r, i) => (
            <li key={i} className="flex gap-2 text-xs leading-snug text-muted">
              <span aria-hidden="true" className="mt-px shrink-0 font-bold text-primary-strong">
                ✓
              </span>
              <span>{t(r.key, r.params)}</span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

function NoMatchIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="M15.4 15.4 21 21" />
      <path d="m8.3 8.3 4.4 4.4M12.7 8.3l-4.4 4.4" />
    </svg>
  );
}

/**
 * Estado vacío del finder. En lugar de un "no hay nada" seco: dice qué filtro
 * sobra, enseña los modelos más cercanos con su precio real y permite subir el
 * presupuesto en un clic hasta la cifra exacta que desbloquea el catálogo.
 */
function EmptyResults({
  items,
  dropped,
  suggested,
  budget,
  onRaise,
  onRestart,
  guideHref,
}: {
  items: Product[];
  dropped: "budget" | "style" | "level" | null;
  suggested: number | null;
  budget: number;
  onRaise: (value: number) => void;
  onRestart: () => void;
  guideHref: string;
}) {
  const { lp, t } = useLocale();

  return (
    <div className="relative mb-10 overflow-hidden rounded-3xl border border-overlay-10 bg-overlay-2">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-primary-container/10 blur-3xl"
      />
      <div className="relative p-6 sm:p-9">
        <div className="flex items-start gap-4">
          <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-overlay-10 bg-surface-container-low text-primary-strong">
            <NoMatchIcon />
          </span>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-padel-strong">
              {t("finder.vacioEtiqueta")}
            </p>
            <p className="mt-1 text-sm text-muted sm:text-base">
              {t("finder.vacioCuerpo")}
            </p>
          </div>
        </div>

        {items.length > 0 && (
          <div className="mt-7">
            <p className="mb-2.5 text-[11px] font-bold uppercase tracking-[0.18em] text-muted">
              {t("finder.vacioCerca")}
            </p>
            <ul className="overflow-hidden rounded-2xl border border-overlay-5 bg-surface-container-low/70">
              {items.map((p) => {
                const img = getProductImage(p);
                const price = getBestPrice(p.id) ?? p.price;
                const over = price - budget;
                return (
                  <li key={p.id} className="border-b border-overlay-5 last:border-0">
                    <Link
                      href={lp(`/producto/${p.id}`)}
                      className="flex items-center gap-3 px-3 py-2.5 transition-colors hover:bg-overlay-5"
                    >
                      <span
                        className={`relative h-14 w-11 shrink-0 overflow-hidden rounded-lg ${
                          img.isReal ? "bg-white" : "bg-overlay-3"
                        }`}
                      >
                        <ProductImage
                          src={img.src}
                          unoptimized={img.unoptimized}
                          alt=""
                          fill
                          className="object-contain p-1"
                          sizes="44px"
                        />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-[10px] font-bold uppercase tracking-wider text-muted">
                          {p.brand}
                        </span>
                        <span className="block text-sm font-semibold leading-tight">
                          {p.model}
                        </span>
                      </span>
                      <span className="shrink-0 text-right">
                        <span className="block font-display text-sm font-bold text-primary-strong">
                          {formatPrice(price)}
                        </span>
                        {dropped === "budget" && over > 0 && (
                          <span className="block text-[10px] text-muted">
                            {t("finder.vacioFalta", { dif: Math.ceil(over) })}
                          </span>
                        )}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
            {dropped === "style" && (
              <p className="mt-2 text-xs text-muted">{t("finder.vacioMotivoEstilo")}</p>
            )}
            {dropped === "level" && (
              <p className="mt-2 text-xs text-muted">{t("finder.vacioMotivoNivel")}</p>
            )}
          </div>
        )}

        <div className="mt-6 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
          {suggested != null && (
            <button
              type="button"
              onClick={() => onRaise(suggested)}
              className="rounded-xl bg-primary-container px-6 py-3 text-sm font-semibold text-on-primary transition-transform hover:-translate-y-0.5 hover:brightness-105"
            >
              {t("finder.vacioAmpliar", { precio: `${suggested} €` })}
            </button>
          )}
          <button
            type="button"
            onClick={onRestart}
            className="rounded-xl border border-overlay-10 px-6 py-3 text-sm transition-colors hover:bg-overlay-5"
          >
            ↺ {t("finder.empezarDeNuevo")}
          </button>
          <Link
            href={guideHref}
            className="text-center text-sm text-muted underline decoration-overlay-20 underline-offset-4 transition-colors hover:text-foreground sm:ml-1 sm:text-left"
          >
            {t("finder.vacioGuia")} →
          </Link>
        </div>
      </div>
    </div>
  );
}

function Progress({ step }: { step: Step }) {
  const steps = ["sport", "level", "frequency", "style", "priority", "budget"];
  const idx = steps.indexOf(step);
  return (
    <div className="flex items-center justify-center gap-2 mt-6">
      {steps.map((s, i) => (
        <div
          key={s}
          className={`h-1.5 rounded-full transition-[width,background-color] duration-300 ease-out ${
            i <= idx ? "w-10 bg-padel" : "w-6 bg-overlay-10"
          }`}
        />
      ))}
    </div>
  );
}

function QuestionStep({
  question,
  options,
  onSelect,
  onBack,
}: {
  question: string;
  options: { value: string; label: string; desc: string; icon?: React.ReactNode }[];
  onSelect: (v: string) => void;
  onBack?: () => void;
}) {
  const { locale } = useLocale();
  const t = (k: TranslationKey) => translate(locale, k);
  return (
    <div>
      <h2 className="font-display text-2xl font-bold text-center mb-8">
        {question}
      </h2>
      <div className="grid sm:grid-cols-2 gap-3 max-w-2xl mx-auto">
        {options.map((o) => (
          <button
            key={o.value}
            onClick={() => onSelect(o.value)}
            className="card-glow rounded-2xl bg-overlay-2 p-6 text-left hover:bg-overlay-5 transition-colors flex items-start gap-4"
          >
            {o.icon && <div className="mt-0.5 shrink-0">{o.icon}</div>}
            <div>
              <p className="font-display font-semibold text-lg">{o.label}</p>
              <p className="text-sm text-muted mt-1">{o.desc}</p>
            </div>
          </button>
        ))}
      </div>
      {onBack && (
        <div className="text-center mt-8">
          <button
            onClick={onBack}
            className="text-sm text-muted hover:text-foreground"
          >
            ← {t("finder.atras")}
          </button>
        </div>
      )}
    </div>
  );
}
