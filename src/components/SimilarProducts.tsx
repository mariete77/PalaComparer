import type { Product } from "@/data/products";
import { getSimilarProducts } from "@/data/similar";
import { getBestPrice } from "@/data/offers";
import type { Locale } from "@/i18n/locales";
import { translate } from "@/i18n/locales";
import ProductCard from "./ProductCard";

/**
 * Bloque «Parecidas a esta» de la ficha: las tres palas (o raquetas) del
 * catálogo con las specs más cercanas según `getSimilarProducts`, cada una con
 * su porcentaje de afinidad y las razones concretas del parecido.
 */
export default function SimilarProducts({
  product,
  locale,
}: {
  product: Product;
  locale: Locale;
}) {
  const similar = getSimilarProducts(product, locale, 3);
  if (similar.length === 0) return null;

  const t = (key: Parameters<typeof translate>[1], params?: Record<string, string | number>) =>
    translate(locale, key, params);
  const isPadel = product.sport === "padel";

  return (
    <section aria-labelledby="parecidas-titulo" className="border-t border-overlay-5 pt-10">
      <div className="mb-7 max-w-2xl">
        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-padel-strong">
          {t("product.parecidasEyebrow")}
        </p>
        <h2
          id="parecidas-titulo"
          className="font-display text-2xl md:text-3xl font-bold mt-1.5 text-balance"
        >
          {t("product.parecidasTitulo")}
        </h2>
        <p className="mt-2 text-sm text-muted leading-relaxed">
          {t(isPadel ? "product.parecidasSubPala" : "product.parecidasSubRaqueta")}
        </p>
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
    </section>
  );
}
