// Veredicto de ficha: lectura propia de las specs del fabricante.
//
// No es una opinión de terceros ni una nota inventada: cada punto sale de un
// dato que ya está en el catálogo (forma, balance, goma, caras, peso, tamiz,
// rigidez, patrón de encordado, nivel recomendado). Si un dato no existe, el
// punto no se genera. Los textos van aquí, junto a la regla que los produce,
// igual que las descripciones de producto viven en products.ts.

import { PRODUCTS, type Product } from "./products";

export interface VerdictItem {
  es: string;
  en: string;
}

export interface Verdict {
  pros: VerdictItem[];
  cons: VerdictItem[];
  /** "Para quién es", construido con nivel + estilo reales del producto. */
  fit: VerdictItem;
}

const MAX_PRO = 4;
const MAX_CON = 3;

/** Punto medio de un peso tipo "360-375 g" (o el único valor si no hay rango). */
function weightMid(weight: string): number {
  const range = weight.match(/(\d{2,3})\s*[-–]\s*(\d{2,3})/);
  if (range) return (parseInt(range[1]) + parseInt(range[2])) / 2;
  const single = weight.match(/(\d{2,3})/);
  return single ? parseInt(single[1]) : 0;
}

/** Extremo superior del peso declarado: "360-375 g" → 375. */
function weightMax(weight: string): number {
  const range = weight.match(/(\d{2,3})\s*[-–]\s*(\d{2,3})/);
  if (range) return parseInt(range[2]);
  const single = weight.match(/(\d{2,3})/);
  return single ? parseInt(single[1]) : 0;
}

function carbonK(faces: string): number {
  const f = faces.toLowerCase();
  if (/24\s*k/.test(f)) return 24;
  if (/18\s*k/.test(f)) return 18;
  if (/12\s*k/.test(f)) return 12;
  if (/3\s*k/.test(f)) return 3;
  return 0;
}

const LEVEL_ORDER = ["principiante", "intermedio", "avanzado", "profesional"] as const;

const eur = (n: number) => `${n.toFixed(2).replace(".", ",")} €`;

// La mediana del catálogo del mismo deporte da contexto de precio sin juicios:
// es un dato propio, calculado sobre los PVP del catálogo.
const medianCache: Record<string, number> = {};
function medianPrice(sport: "padel" | "tenis"): number {
  if (medianCache[sport] !== undefined) return medianCache[sport];
  const prices = PRODUCTS.filter((x) => x.sport === sport)
    .map((x) => x.price)
    .sort((a, b) => a - b);
  const med = prices.length ? prices[Math.floor(prices.length / 2)] : 0;
  medianCache[sport] = med;
  return med;
}

function pricePoints(p: Product): { pro?: VerdictItem; con?: VerdictItem } {
  const med = medianPrice(p.sport);
  if (!med) return {};
  const item: VerdictItem = {
    es: `PVP de ${eur(p.price)} frente a la mediana del catálogo (${eur(med)}).`,
    en: `RRP ${eur(p.price)} against the catalogue median (${eur(med)}).`,
  };
  if (p.price <= med * 0.85) return { pro: item };
  if (p.price >= med * 1.15) return { con: item };
  return {};
}

function fitText(
  levels: string[],
  styles: string[],
  locale: "es" | "en",
): string {
  const levelLabel: Record<string, { es: string; en: string }> = {
    principiante: { es: "principiante", en: "beginner" },
    intermedio: { es: "intermedio", en: "intermediate" },
    avanzado: { es: "avanzado", en: "advanced" },
    profesional: { es: "profesional", en: "advanced" },
  };
  const styleLabel: Record<string, { es: string; en: string }> = {
    control: { es: "control", en: "control" },
    potencia: { es: "potencia", en: "power" },
    polivalente: { es: "polivalencia", en: "all-round play" },
  };

  const lv = LEVEL_ORDER.filter((l) => levels.includes(l)).map((l) => levelLabel[l][locale]);
  const st = styles.map((s) => (styleLabel[s] ?? { es: s, en: s })[locale]);

  const joinLv =
    locale === "es"
      ? lv.length <= 1
        ? lv[0] ?? "cualquier nivel"
        : `${lv.slice(0, -1).join(", ")} y ${lv[lv.length - 1]}`
      : lv.length <= 1
        ? lv[0] ?? "any level"
        : `${lv.slice(0, -1).join(", ")} and ${lv[lv.length - 1]}`;
  const joinSt =
    locale === "es"
      ? st.length <= 1
        ? st[0] ?? "todo"
        : `${st.slice(0, -1).join(", ")} y ${st[st.length - 1]}`
      : st.length <= 1
        ? st[0] ?? "everything"
        : `${st.slice(0, -1).join(", ")} and ${st[st.length - 1]}`;

  return locale === "es"
    ? `Pensada para jugadores de nivel ${joinLv} que buscan ${joinSt}.`
    : `Made for ${joinLv} players looking for ${joinSt}.`;
}

function padelVerdict(p: Product): Verdict {
  const s = p.padel!;
  const pros: VerdictItem[] = [];
  const cons: VerdictItem[] = [];
  const wm = weightMid(s.weight);
  const k = carbonK(s.faces);

  // --- Pros: forma ---
  if (s.shape === "redonda") {
    pros.push({
      es: "Forma redonda: el punto dulce más amplio del mercado, perdona los golpes descentrados.",
      en: "Round shape: the widest sweet spot you can buy, forgiving on off-centre hits.",
    });
  } else if (s.shape === "lagrima") {
    pros.push({
      es: "Forma lágrima: reparte pegada y control a partes iguales.",
      en: "Teardrop shape: splits the difference between power and control.",
    });
  } else if (s.shape === "diamante") {
    pros.push({
      es: "Forma diamante: la mayor pegada del catálogo cuando le das en el centro.",
      en: "Diamond shape: top-end power when you find the centre.",
    });
  } else if (s.shape === "hibrida") {
    pros.push({
      es: "Forma híbrida: sirve para defender y para atacar sin cambiar de pala.",
      en: "Hybrid shape: works for defending and attacking without switching paddles.",
    });
  }

  // --- Pros: balance / peso / goma / caras ---
  if (s.balance === "bajo") {
    pros.push({
      es: "Balance bajo: se mueve sola en volea y en el remate.",
      en: "Low balance: swings fast at the net and overhead.",
    });
  } else if (s.balance === "medio") {
    pros.push({
      es: "Balance medio: reparte la masa entre golpe y manejo.",
      en: "Medium balance: shares mass between punch and manoeuvrability.",
    });
  }

  if (wm > 0 && wm <= 362) {
    pros.push({
      es: `Peso contenido (${s.weight}): menos fatiga en partidos largos.`,
      en: `Light build (${s.weight}): less fatigue over long matches.`,
    });
  }

  if (s.hardness === "blanda") {
    pros.push({
      es: `Goma ${s.core}: salida fácil sin cargar el brazo.`,
      en: `${s.core} core: easy power without loading the arm.`,
    });
  } else if (s.hardness === "media") {
    pros.push({
      es: `Goma ${s.core}: equilibrio entre confort y respuesta.`,
      en: `${s.core} core: balanced comfort and response.`,
    });
  } else if (s.hardness === "dura") {
    pros.push({
      es: `Goma ${s.core}: respuesta firme y sensación de control al golpear.`,
      en: `${s.core} core: firm response and a controlled feel.`,
    });
  }

  if (k >= 18) {
    pros.push({
      es: `Caras ${s.faces}: carbono de alto gramaje, tacto seco y mucha potencia.`,
      en: `${s.faces} faces: high-grammage carbon, crisp feel and plenty of power.`,
    });
  } else if (k === 12) {
    pros.push({
      es: `Caras ${s.faces}: mezcla de rigidez y elasticidad, buen tacto.`,
      en: `${s.faces} faces: a blend of stiffness and elasticity, pleasant feel.`,
    });
  }

  if (s.surface === "rugosa") {
    pros.push({
      es: "Superficie rugosa: ayuda a liftar y a cargar efectos.",
      en: "Rough surface: helps lift the ball and load spin.",
    });
  }

  // --- Cons: contrapartidas de la misma spec que da el punto a favor ---
  if (s.shape === "diamante") {
    cons.push({
      es: "Punto dulce centrado: castiga los golpes fuera de la zona óptima.",
      en: "Centred sweet spot: punishes contact outside the optimal zone.",
    });
  } else if (s.shape === "redonda") {
    cons.push({
      es: "Forma redonda: menos pegada en el remate que una diamante.",
      en: "Round shape: less overhead power than a diamond.",
    });
  } else if (s.shape === "lagrima") {
    cons.push({
      es: "Forma lágrima: ni la tolerancia de una redonda ni la pegada de una diamante.",
      en: "Teardrop shape: neither the forgiveness of a round nor the power of a diamond.",
    });
  } else if (s.shape === "hibrida") {
    cons.push({
      es: "Forma híbrida: no llega a los extremos de una diamante ni de una redonda.",
      en: "Hybrid shape: reaches neither the diamond nor the round extreme.",
    });
  }
  if (s.balance === "alto") {
    cons.push({
      es: "Balance alto: cuesta acelerarla cuando toca defender.",
      en: "High balance: slower to accelerate when you have to defend.",
    });
  } else if (s.balance === "bajo") {
    cons.push({
      es: "Balance bajo: menos masa detrás de la bola en el golpe.",
      en: "Low balance: less mass behind the ball.",
    });
  }
  if (s.hardness === "dura") {
    cons.push({
      es: "Goma dura: menos confort en los descentrados, a vigilar con molestias de codo.",
      en: "Hard core: less comfort off-centre — watch out if your elbow complains.",
    });
  } else if (s.hardness === "blanda") {
    cons.push({
      es: "Goma blanda: menos control cuando se pega fuerte.",
      en: "Soft core: less control on hard hits.",
    });
  }
  if (wm >= 370) {
    cons.push({
      es: `Peso alto (${s.weight}): pide físico en sesiones largas.`,
      en: `Heavy build (${s.weight}): demands fitness in long sessions.`,
    });
  } else if (weightMax(s.weight) >= 372) {
    cons.push({
      es: `Rango de peso ${s.weight}: en la unidad más pesada se nota en defensa.`,
      en: `Weight range ${s.weight}: the heavier units feel slow on defence.`,
    });
  }
  if (s.surface === "lisa") {
    cons.push({
      es: "Superficie lisa: menos mordiente para cargar efectos.",
      en: "Smooth surface: less bite for loading spin.",
    });
  }
  if (k >= 24) {
    cons.push({
      es: "Carbono 24K: muy exigente, poca tolerancia al error.",
      en: "24K carbon: highly demanding, little margin for error.",
    });
  }
  if (p.level.includes("profesional") && !p.level.includes("intermedio") && !p.level.includes("principiante")) {
    cons.push({
      es: "Nivel alto: a un jugador que empieza se le queda grande.",
      en: "High-level frame: too much paddle for a beginner.",
    });
  }
  const price = pricePoints(p);
  if (price.pro) pros.push(price.pro);
  if (price.con) cons.push(price.con);

  if (cons.length === 0) {
    cons.push({
      es: "Sin contras claros en las specs: perfil equilibrado, sin extremos.",
      en: "No clear drawbacks in the specs: a balanced profile with no extremes.",
    });
  }

  return {
    pros: pros.slice(0, MAX_PRO),
    cons: cons.slice(0, MAX_CON),
    fit: { es: fitText(p.level, p.style, "es"), en: fitText(p.level, p.style, "en") },
  };
}

function tenisVerdict(p: Product): Verdict {
  const s = p.tenis!;
  const pros: VerdictItem[] = [];
  const cons: VerdictItem[] = [];

  if (s.headSize >= 100) {
    pros.push({
      es: `Tamiz de ${s.headSize} in²: margen y potencia fácil.`,
      en: `${s.headSize} in² head: margin and easy power.`,
    });
  } else if (s.headSize <= 98) {
    pros.push({
      es: `Tamiz compacto (${s.headSize} in²): precisión al golpear fuerte.`,
      en: `Compact head (${s.headSize} in²): precision when you swing big.`,
    });
  }

  if (s.weightStrung <= 305) {
    pros.push({
      es: `Peso contenido (${s.weightStrung} g encordada): fácil de acelerar.`,
      en: `Light build (${s.weightStrung} g strung): easy to accelerate.`,
    });
  } else if (s.weightStrung >= 315) {
    pros.push({
      es: `Peso alto (${s.weightStrung} g encordada): mucha masa detrás de la bola.`,
      en: `High weight (${s.weightStrung} g strung): plenty of mass behind the ball.`,
    });
  }

  if (s.stiffness <= 65) {
    pros.push({
      es: `Marco flexible (RA ${s.stiffness}): confort y sensación al golpear.`,
      en: `Flexible frame (RA ${s.stiffness}): comfort and feel on contact.`,
    });
  } else if (s.stiffness >= 68) {
    pros.push({
      es: `Marco rígido (RA ${s.stiffness}): potencia y respuesta directa.`,
      en: `Stiff frame (RA ${s.stiffness}): power and a direct response.`,
    });
  }

  if (s.stringPattern.startsWith("16")) {
    pros.push({
      es: `Patrón abierto ${s.stringPattern}: más spin y salida de bola.`,
      en: `Open ${s.stringPattern} pattern: more spin and launch.`,
    });
  } else if (s.stringPattern.startsWith("18")) {
    pros.push({
      es: `Patrón cerrado ${s.stringPattern}: control y trayectoria plana.`,
      en: `Dense ${s.stringPattern} pattern: control and a flatter trajectory.`,
    });
  }

  if (s.swingweight >= 325) {
    pros.push({
      es: `Swingweight ${s.swingweight}: la bola sale con más peso.`,
      en: `Swingweight ${s.swingweight}: the ball carries more weight.`,
    });
  }

  // --- Cons: contrapartidas de las mismas specs ---
  if (s.headSize <= 97) {
    cons.push({
      es: `Tamiz de ${s.headSize} in²: poco margen fuera del centro.`,
      en: `${s.headSize} in² head: little margin off-centre.`,
    });
  } else if (s.headSize >= 100) {
    cons.push({
      es: `Tamiz de ${s.headSize} in²: menos precisión que un 98 en golpes planos y fuertes.`,
      en: `${s.headSize} in² head: less precision than a 98 on flat, aggressive hitting.`,
    });
  }
  if (s.stiffness >= 68) {
    cons.push({
      es: `Rigidez RA ${s.stiffness}: menos confort si no golpeas centrado.`,
      en: `RA ${s.stiffness} stiffness: less comfort on off-centre hits.`,
    });
  } else if (s.stiffness <= 63) {
    cons.push({
      es: `Marco flexible (RA ${s.stiffness}): menos potencia gratis que un marco rígido.`,
      en: `Flexible frame (RA ${s.stiffness}): less free power than a stiff frame.`,
    });
  }
  if (s.weightStrung <= 300) {
    cons.push({
      es: `Peso de ${s.weightStrung} g: menos estabilidad contra bolas pesadas.`,
      en: `${s.weightStrung} g: less stability against heavy balls.`,
    });
  } else if (s.weightStrung >= 330) {
    cons.push({
      es: `Peso de ${s.weightStrung} g: pide técnica y físico para moverla.`,
      en: `${s.weightStrung} g: asks for sound technique and fitness to swing it.`,
    });
  }
  if (s.swingweight >= 335) {
    cons.push({
      es: `Swingweight ${s.swingweight}: cuesta acelerarla en defensa.`,
      en: `Swingweight ${s.swingweight}: slower to accelerate on defence.`,
    });
  }
  if (s.stringPattern.startsWith("18")) {
    cons.push({
      es: "Patrón cerrado: cuesta generar spin.",
      en: "Dense pattern: harder to generate spin.",
    });
  } else if (s.stringPattern.startsWith("16")) {
    cons.push({
      es: "Patrón abierto: control menos fino en golpes planos.",
      en: "Open pattern: less precise control on flat shots.",
    });
  }
  if (p.level.includes("profesional") && !p.level.includes("intermedio") && !p.level.includes("principiante")) {
    cons.push({
      es: "Nivel alto: exige un golpe consolidado.",
      en: "High-level frame: needs a well-established stroke.",
    });
  }
  const price = pricePoints(p);
  if (price.pro) pros.push(price.pro);
  if (price.con) cons.push(price.con);

  if (cons.length === 0) {
    cons.push({
      es: "Sin contras claros en las specs: perfil equilibrado, sin extremos.",
      en: "No clear drawbacks in the specs: a balanced profile with no extremes.",
    });
  }

  return {
    pros: pros.slice(0, MAX_PRO),
    cons: cons.slice(0, MAX_CON),
    fit: { es: fitText(p.level, p.style, "es"), en: fitText(p.level, p.style, "en") },
  };
}

/** Veredicto del producto, o null si no hay specs suficientes. */
export function getVerdict(p: Product): Verdict | null {
  if (p.sport === "padel" && p.padel) return padelVerdict(p);
  if (p.sport === "tenis" && p.tenis) return tenisVerdict(p);
  return null;
}
