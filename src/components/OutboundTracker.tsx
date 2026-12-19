"use client";

import { useEffect } from "react";
import { sendGAEvent } from "@next/third-parties/google";

/**
 * Mide en GA4 los clics hacia tiendas (evento `store_click`). Es la base para
 * saber el CTR ficha → tienda antes de meter afiliación.
 *
 * Un único listener delegado en el documento: así OfferTable sigue siendo
 * componente de servidor. Solo cuenta enlaces marcados con
 * `data-outbound="store"`; los datos van en atributos data-*:
 *   data-store, data-product, data-price, data-best, data-placement.
 *
 * `auxclick` cubre el clic con rueda (abrir en pestaña nueva).
 */
export default function OutboundTracker() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.type === "auxclick" && e.button !== 1) return;
      const target = e.target as Element | null;
      const link = target?.closest<HTMLAnchorElement>('a[data-outbound="store"]');
      if (!link) return;
      const d = link.dataset;
      let domain = "";
      try {
        domain = new URL(link.href).hostname;
      } catch {
        /* href relativo o inválido: se envía sin dominio. */
      }
      sendGAEvent("event", "store_click", {
        store: d.store ?? "",
        product_id: d.product ?? "",
        price: d.price ? Number(d.price) : undefined,
        currency: "EUR",
        is_best_price: d.best === "true",
        placement: d.placement ?? "",
        link_domain: domain,
      });
    };
    document.addEventListener("click", onClick);
    document.addEventListener("auxclick", onClick);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("auxclick", onClick);
    };
  }, []);

  return null;
}
