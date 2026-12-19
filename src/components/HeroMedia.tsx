"use client";

import { useEffect, useRef } from "react";

/**
 * Video del hero. Como fondo absoluto cubre toda la sección con
 * object-cover y un gradiente oscuro para que el texto sea legible.
 *
 * Cada vez que la sección entra en el viewport (`playSignal` cambia) el video
 * se reproduce una vez desde el principio; al salir (`active=false`) se pausa.
 * Con prefers-reduced-motion se queda en el primer frame (el poster).
 */
export default function HeroMedia({
  playSignal,
  active,
}: {
  /** Se incrementa cada vez que el hero vuelve a entrar en el viewport. */
  playSignal: number;
  /** false cuando el hero está fuera de la viewport (se pausa el video). */
  active: boolean;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);

  // Reproducir desde el principio en cada entrada al viewport.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const query = window.matchMedia("(prefers-reduced-motion: reduce)");

    const apply = () => {
      video.currentTime = 0;
      if (query.matches) {
        video.pause();
        return;
      }
      // Autoplay bloqueado: se queda el poster, el contenido ya es visible.
      video.play()?.catch(() => {});
    };

    apply();
    query.addEventListener("change", apply);
    return () => query.removeEventListener("change", apply);
  }, [playSignal]);

  // Pausar cuando el hero sale de la viewport.
  useEffect(() => {
    const video = videoRef.current;
    if (!video || active) return;
    video.pause();
  }, [active]);

  return (
    <div className="absolute inset-0 overflow-hidden">
      <video
        ref={videoRef}
        className="h-full w-full object-cover"
        poster="/hero-palas.jpg"
        preload="auto"
        muted
        playsInline
        aria-hidden="true"
        tabIndex={-1}
      >
        <source src="/hero-palas.mp4" type="video/mp4" />
      </video>

      {/* Gradient overlay for text readability */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-surface via-surface/90 to-surface/40"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-surface/60"
        aria-hidden="true"
      />
    </div>
  );
}
