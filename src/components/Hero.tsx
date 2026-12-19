"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import HeroMedia from "./HeroMedia";

export interface HeroContent {
  eyebrow: string;
  titleA: string;
  titleB: string;
  tagline: string;
  updateNote: string;
  primaryHref: string;
  primaryLabel: string;
  secondaryHref: string;
  secondaryLabel: string;
}

/**
 * Hero con video de fondo. El contenido (título, texto, botones) es visible
 * desde el primer frame con una entrada corta (.rise, < 0,6 s): antes
 * esperaba a que acabara el video (~4,5 s con el H1 a opacidad 0, malo para
 * LCP y para quien llega a leer) y se volvía a ocultar al subir de nuevo.
 *
 * El video es solo fondo: se reproduce desde el principio cada vez que la
 * sección entra en el viewport y se pausa al salir.
 */
export default function Hero({ content }: { content: HeroContent }) {
  const [playSignal, setPlaySignal] = useState(0);
  const [visible, setVisible] = useState(true);
  const sectionRef = useRef<HTMLElement>(null);

  // Observa el hero: al entrar en el viewport reinicia el ciclo del video;
  // al salir marca la sección como no visible (el video se pausa).
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          setPlaySignal((s) => s + 1);
        } else {
          setVisible(false);
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="relative isolate overflow-hidden">
      {/* Video background */}
      <div className="absolute inset-0 -z-10">
        <HeroMedia
          playSignal={playSignal}
          active={visible}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 pt-20 pb-24 md:pt-32 md:pb-36">
        <div className="max-w-3xl">
          <p className="rise text-sm text-muted">{content.eyebrow}</p>
          <h1 className="rise mt-5 font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            {content.titleA}
            <br />
            <span className="text-primary-strong">{content.titleB}</span>
          </h1>
          <p className="rise rise-2 mt-6 max-w-[48ch] text-lg leading-relaxed text-muted">
            {content.tagline}
            <span className="mt-3 block text-sm font-semibold text-primary-strong/90">
              {content.updateNote}
            </span>
          </p>
          <div className="rise rise-3 mt-10 flex flex-wrap items-center gap-4">
            <Link href={content.primaryHref} className="btn-lime rounded-lg px-7 py-4 text-sm">
              {content.primaryLabel}
            </Link>
            <Link href={content.secondaryHref} className="btn-outline rounded-lg px-7 py-4 text-sm">
              {content.secondaryLabel}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
