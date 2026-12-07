"use client";

import Image, { type ImageProps } from "next/image";
import { useEffect, useRef, useState } from "react";

/**
 * Imagen de producto con skeleton shimmer.
 *
 * next/image por sí solo deja un hueco vacío hasta que la foto (o el SVG de
 * respaldo) termina de cargar: en catálogos con muchos modelos eso se ve como
 * tarjetas parpadeando en blanco. Este wrapper pinta un shimmer del tamaño
 * exacto del contenedor (los usos son siempre `fill` dentro de un padre
 * `relative`) y lo retira cuando la imagen está lista.
 *
 * Detalles que evitan bugs clásicos:
 * - Si la imagen ya venía en caché y terminó antes de hidratar, el evento
 *   `onLoad` no se dispara: lo comprobamos con `img.complete` en un efecto.
 * - Si la imagen falla (`onError`), también quitamos el shimmer; dejamos el
 *   fondo del contenedor en vez de una animación infinita.
 * - `priority` se pasa sin tocar: las imágenes above-the-fold cargan ya y el
 *   shimmer apenas se percibe.
 */
export default function ProductImage({
  alt,
  className = "",
  onLoad,
  onError,
  ...props
}: ImageProps) {
  const imgRef = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const img = imgRef.current;
    if (img?.complete && img.naturalWidth > 0) setLoaded(true);
  }, []);

  return (
    <>
      {!loaded && <span aria-hidden="true" className="img-skeleton" />}
      <Image
        {...props}
        alt={alt}
        ref={imgRef}
        className={`${className} transition-opacity duration-500 ease-out ${
          loaded ? "opacity-100" : "opacity-0"
        }`}
        onLoad={(event) => {
          setLoaded(true);
          onLoad?.(event);
        }}
        onError={(event) => {
          setLoaded(true);
          onError?.(event);
        }}
      />
    </>
  );
}
