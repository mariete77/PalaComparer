// Bloque-respuesta: la versión corta y citable de una ficha o de un listado.
// Se pinta como tarjeta con el acento del deporte, la frase-respuesta y, si
// hay, un punto a favor y otro a tener en cuenta (los mismos del veredicto).
// Componente de servidor: sin estado ni hooks.

import Link from "next/link";

interface Point {
  label: string;
  text: string;
}

interface QuickAnswerProps {
  sport: "padel" | "tenis";
  eyebrow: string;
  title?: string;
  text: string;
  pro?: Point;
  con?: Point;
  links?: { href: string; label: string }[];
  /** Nivel del título: h2 en listados, h3 en fichas (el h1 ya es el modelo). */
  titleTag?: "h2" | "h3";
  className?: string;
}

function CheckIcon() {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M4 12.5 9.5 18 20 6.5" />
    </svg>
  );
}

function AlertIcon() {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M12 3.5 21 20H3z" />
      <path d="M12 9.5v4.5" />
      <path d="M12 17.2h.01" />
    </svg>
  );
}

export default function QuickAnswer({
  sport,
  eyebrow,
  title,
  text,
  pro,
  con,
  links,
  titleTag = "h2",
  className = "",
}: QuickAnswerProps) {
  // Acento «strong»: oliva oscuro en tema claro y lima brillante en oscuro,
  // el mismo token que usan las etiquetas del resto del sitio (contraste AA).
  const accentVar =
    sport === "padel" ? "var(--accent-padel-strong)" : "var(--accent-tenis-strong)";
  const Heading = titleTag;

  return (
    <section
      className={`relative overflow-hidden rounded-2xl border border-overlay-8 bg-overlay-2 p-5 md:p-6 ${className}`}
      style={{ borderLeft: `3px solid ${accentVar}` }}
    >
      <p
        className="text-[10px] font-bold uppercase tracking-[0.2em]"
        style={{ color: accentVar }}
      >
        {eyebrow}
      </p>
      {title && (
        <Heading className="font-display text-xl md:text-2xl font-bold mt-1.5 text-balance leading-snug">
          {title}
        </Heading>
      )}
      <p className="mt-2 text-sm md:text-[15px] leading-relaxed text-foreground">{text}</p>

      {(pro || con) && (
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {pro && (
            <li className="rounded-xl bg-overlay-3 px-3 py-2.5">
              <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-muted">
                <span className="shrink-0 text-success" aria-hidden>
                  <CheckIcon />
                </span>
                {pro.label}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-foreground">{pro.text}</p>
            </li>
          )}
          {con && (
            <li className="rounded-xl bg-overlay-3 px-3 py-2.5">
              <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-muted">
                <span className="shrink-0 text-warning" aria-hidden>
                  <AlertIcon />
                </span>
                {con.label}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-foreground">{con.text}</p>
            </li>
          )}
        </ul>
      )}

      {links && links.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="inline-flex items-center gap-1.5 rounded-full border border-overlay-10 bg-overlay-5 px-3 py-1.5 text-xs font-semibold text-foreground transition-colors hover:border-primary-strong hover:text-primary-strong"
            >
              {l.label}
              <span aria-hidden="true">→</span>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
