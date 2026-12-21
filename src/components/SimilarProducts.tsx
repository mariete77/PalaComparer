import type { Product } from "@/data/products";
import { getSimilarProducts } from "@/data/similar";
import { getBestPrice } from "@/data/offers";
import { localePath, type Locale } from "@/i18n/locales";
import { translate } from "@/i18n/locales";
import Link from "next/link";
import ProductCard from "./ProductCard";

/**
 * Bloque de similitud por specs. Dos usos con el mismo motor
 * (`getSimilarProducts`) y las mismas tarjetas:
 *
 * - `variant="ficha"` → «Parecidas a esta», en la ficha de producto.
 * - `variant="jugador"` → «¿Juegas como X?», en la página de jugador: las
 *   palas/raquetas del catálogo más cercanas a la que usa, sin contar las
 *   suyas (`exclude`).
 *
 * Cada tarjeta lleva su % de afinidad y las razones concretas del parecido.
 */
export default function SimilarProducts({
  product,
  locale,
  exclude,
  limit = 3,
  variant = "ficha",
  playerName,
}: {
  product: Product;
  locale: Locale;
  /** ids que no deben salir como recomendación (p. ej. el resto de modelos del jugador). */
  exclude?: string[];
  limit?: number;
  variant?: "ficha" | "jugador";
  /** Nombre del jugador; solo se usa en `variant="jugador"`. */
  playerName?: string;
}) {
  const skip = new Set([product.id, ...(exclude ?? [])]);
  const similar = getSimilarProducts(product, locale, limit + skip.size)
    .filter((s) => !skip.has(s.product.id))
    .slice(0, limit);
  if (similar.length === 0) return null;

  const t = (key: Parameters<typeof translate>[1], params?: Record<string, string | number>) =>
    translate(locale, key, params);
  const isPadel = product.sport === "padel";
  const isPlayer = variant === "jugador" && !!playerName;
  const titleId = isPlayer ? "match-jugador-titulo" : "parecidas-titulo";
  // Los modelos del catálogo llevan a veces "by <jugador>": en la frase sobra.
  const refModel = product.model.replace(/\s+by\s+.*$/i, "");

  const sub = isPlayer
    ? locale === "en"
      ? `The ${similar.length} ${isPadel ? "paddles" : "rackets"} in the catalogue whose specs come closest to ${
          playerName
        }'s ${product.brand} ${refModel}: ${
          isPadel ? "shape, weight, balance, foam and playing style" : "head size, weight, string pattern, stiffness and balance"
        }. The percentage is spec arithmetic, not an opinion.`
      : `Las ${similar.length} ${isPadel ? "palas" : "raquetas"} del catálogo con las specs más cercanas a la ${
          product.brand
        } ${refModel} de ${playerName}: ${
          isPadel ? "forma, peso, balance, goma y estilo de juego" : "tamiz, peso, patrón, rigidez y balance"
        }. El porcentaje sale de la ficha técnica, no de una opinión.`
    : t(isPadel ? "product.parecidasSubPala" : "product.parecidasSubRaqueta");

  return (
    <section aria-labelledby={titleId} className="border-t border-overlay-5 pt-10">
      <div className="mb-7 max-w-2xl">
        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-padel-strong">
          {isPlayer
            ? locale === "en"
              ? "Spec matchmaking"
              : "Matchmaking por specs"
            : t("product.parecidasEyebrow")}
        </p>
        <h2
          id={titleId}
          className="font-display text-2xl md:text-3xl font-bold mt-1.5 text-balance"
        >
          {isPlayer
            ? locale === "en"
              ? `Do you play like ${playerName}?`
              : `¿Juegas como ${playerName}?`
            : t("product.parecidasTitulo")}
        </h2>
        <p className="mt-2 text-sm text-muted leading-relaxed">{sub}</p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {similar.map((s, i) => (
          <article key={s.product.id} className="flex flex-col">
            <div className="flex flex-1 flex-col">
              <ProductCard product={s.product} bestPrice={getBestPrice(s.product.id)} />
            </div>
            <div className="mt-2 rounded-2xl border border-overlay-10 bg-surface-container-low/60 p-3.5">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-padel-strong">
                  {t("product.parecidasPorQue")}
                </p>
                <span
                  className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold tabular-nums ${
                    i === 0
                      ? "bg-primary-container text-on-primary"
                      : "bg-overlay-5 text-on-surface"
                  }`}
                >
                  {i === 0 ? "★ " : ""}
                  {t("product.parecidasAfinidad", { pct: s.score })}
                </span>
              </div>
              <span
                aria-hidden="true"
                className="mt-2 block h-1 w-full overflow-hidden rounded-full bg-overlay-10"
              >
                <span
                  className={`block h-full rounded-full ${
                    i === 0 ? "bg-primary-container" : "bg-padel/60"
                  }`}
                  style={{ width: `${s.score}%` }}
                />
              </span>
              {s.reasons.length > 0 && (
                <ul className="mt-2.5 space-y-1.5">
                  {s.reasons.map((r, j) => (
                    <li key={j} className="flex gap-2 text-xs leading-snug text-muted">
                      <span aria-hidden="true" className="mt-px shrink-0 font-bold text-primary-strong">
                        ✓
                      </span>
                      <span>{t(r.key, r.params)}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </article>
        ))}
      </div>

      {isPlayer && (
        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
          <Link
            href={localePath(locale, "/finder")}
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-foreground transition-colors hover:text-primary-strong"
          >
            {locale === "en" ? "Take the 6-question test" : "Haz el test de 6 preguntas"}
            <span aria-hidden="true">→</span>
          </Link>
          <Link
            href={localePath(locale, isPadel ? "/palas" : "/raquetas")}
            className="text-xs text-muted transition-colors hover:text-primary-strong"
          >
            {locale === "en"
              ? isPadel
                ? "Browse all padel paddles"
                : "Browse all tennis rackets"
              : isPadel
                ? "Ver todas las palas de pádel"
                : "Ver todas las raquetas de tenis"}
          </Link>
        </div>
      )}
    </section>
  );
}
