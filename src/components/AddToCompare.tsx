"use client";

import { useCompare } from "./CompareContext";
import { useLocale } from "@/i18n/LocaleContext";

export default function AddToCompare({ productId }: { productId: string }) {
  const { add, remove, has, isFull, ids } = useCompare();
  const { lp, t } = useLocale();
  const selected = has(productId);

  return (
    <div className="flex items-center gap-3">
      <button
        onClick={() => (selected ? remove(productId) : add(productId))}
        disabled={!selected && isFull}
        className={`px-6 py-3 rounded-xl font-semibold transition-[color,background-color,border-color,scale] duration-150 ease-out active:scale-[0.97] ${
          selected
            ? "bg-padel text-black"
            : isFull
              ? "bg-overlay-5 text-muted cursor-not-allowed"
              : "bg-overlay-10 hover:bg-padel hover:text-black"
        }`}
      >
        {selected ? t("compare.enComparador") : t("compare.anadirComparador")}
      </button>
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
