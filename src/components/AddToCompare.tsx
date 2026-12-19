"use client";

import { useEffect, useRef, useState } from "react";
import { useCompare } from "./CompareContext";
import { useLocale } from "@/i18n/LocaleContext";

export default function AddToCompare({ productId }: { productId: string }) {
  const { add, remove, has, isFull, ids } = useCompare();
  const { lp, t } = useLocale();
  const selected = has(productId);
  // Feedback efímero: al añadir, el botón confirma ("✓ Añadido") durante 1,6 s
  // y luego vuelve al estado persistente ("✓ En el comparador"). Sin esto el
  // click no produce ninguna señal visible más allá del cambio de color.
  const [justAdded, setJustAdded] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  const toggle = () => {
    if (selected) {
      setJustAdded(false);
      if (timer.current) window.clearTimeout(timer.current);
      remove(productId);
      return;
    }
    add(productId);
    setJustAdded(true);
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setJustAdded(false), 1600);
  };

  const label = justAdded
    ? t("compare.anadido")
    : selected
      ? t("compare.enComparador")
      : t("compare.anadirComparador");

  return (
    <div className="flex items-center gap-3">
      <button
        onClick={toggle}
        disabled={!selected && isFull}
        aria-pressed={selected}
        className={`px-6 py-3 rounded-xl font-semibold transition-[color,background-color,border-color,scale] duration-150 ease-out active:scale-[0.97] ${
          selected
            ? "bg-padel text-black shadow-[0_6px_20px_-8px_rgba(195,244,0,0.55)]"
            : isFull
              ? "bg-overlay-5 text-muted cursor-not-allowed"
              : "bg-overlay-10 hover:bg-padel hover:text-black"
        }`}
      >
        <span key={label} className="cmp-count-pop inline-flex items-center gap-1.5">
          {label}
        </span>
      </button>
      <span className="sr-only" role="status" aria-live="polite">
        {selected ? t("compare.enComparador") : ""}
      </span>
      {ids.length >= 2 && (
        <a
          href={lp(`/comparar?ids=${ids.join(",")}`)}
          className="px-6 py-3 rounded-xl bg-padel text-black font-semibold hover:bg-lime-300 transition-colors"
        >
          {t("compare.compararAhora", { n: ids.length })}
        </a>
      )}
    </div>
  );
}
