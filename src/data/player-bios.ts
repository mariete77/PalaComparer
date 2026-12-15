// Bio verificada de jugadores del catálogo.
//
// Fuente única: perfil oficial del jugador en padelfip.com (FIP), consultado el
// 2026-12-15. Cada entrada guarda el enlace a su perfil y la fecha de consulta;
// la página de jugador pinta el bloque «Quién es» solo con lo que hay aquí (si
// un jugador no tiene entrada, no se muestra nada; nunca se rellena a medias).
//
// Reglas:
// - Datos de ranking = snapshot de la semana 51 de 2026 que sirve la FIP.
// - `titlesPP` son los títulos de Premier Padel de toda la carrera (columna
//   «Títulos» del perfil), no los del año.
// - La bio es redacción propia a partir de la biografía deportiva y la tabla de
//   estadísticas del perfil oficial; ningún dato procede de terceros.
//
// Al actualizar: revisar primero el perfil oficial y cambiar también `checked`.

export interface PlayerBio {
  /** URL del perfil oficial (FIP). */
  source: string;
  /** Última vez que se leyó el perfil (ISO). */
  checked: string;
  /** Código ISO del país. */
  country: "ESP" | "ARG";
  /** Fecha de nacimiento ISO (YYYY-MM-DD). */
  born: string;
  birthplace: { es: string; en: string };
  heightCm: number;
  hand?: { es: string; en: string };
  side?: { es: string; en: string };
  nickname?: string;
  proSince?: number;
  coaches?: string[];
  ranking?: { position: number; points: number; week: number; season: number };
  bestRank?: number;
  titlesPP?: number;
  titles2026?: number;
  record2026?: string;
  bio: { es: string; en: string };
}

const R = (slug: string) => `https://www.padelfip.com/es/player/${slug}/`;
const CHECKED = "2026-12-15";

const HAND_RIGHT = { es: "Diestro", en: "Right-handed" };
const HAND_LEFT = { es: "Zurdo", en: "Left-handed" };
const SIDE_LEFT = { es: "Revés", en: "Left side" };
const SIDE_RIGHT = { es: "Drive", en: "Right side" };

export const PLAYER_BIOS: Record<string, PlayerBio> = {
  "agustin-tapia": {
    source: R("agustin-tapia"),
    checked: CHECKED,
    country: "ARG",
    born: "1999-07-24",
    birthplace: { es: "San Fernando del Valle de Catamarca", en: "San Fernando del Valle de Catamarca" },
    heightCm: 179,
    hand: HAND_RIGHT,
    side: SIDE_LEFT,
    nickname: "El Mozart de Catamarca",
    proSince: 2018,
    coaches: ["Gustavo Pratto", "Martín Canali"],
    ranking: { position: 1, points: 19720, week: 51, season: 2026 },
    bestRank: 1,
    titlesPP: 45,
    titles2026: 14,
    record2026: "89-8",
    bio: {
      es: "Nació en San Fernando del Valle de Catamarca (Argentina) en 1999, se formó en Rosario y se instaló en España siendo adolescente. Es diestro y juega en el revés; desde 2023 forma con Arturo Coello la pareja dominante del circuito: cuatro temporadas seguidas como número 1 del ranking FIP y 14 títulos en 2026. Suma 67 trofeos en los circuitos mayores (22 del World Padel Tour y 45 de Premier Padel), dos Copas del Mundo con Argentina y un récord de 47 victorias consecutivas logrado en 2024.",
      en: "Born in San Fernando del Valle de Catamarca, Argentina, in 1999, he came up through Rosario and moved to Spain as a teenager. Right-handed and playing on the left, since 2023 he has partnered Arturo Coello as the circuit's dominant pair: four straight seasons as FIP world No. 1 and 14 titles in 2026. He has 67 titles on the major circuits (22 on the World Padel Tour, 45 on Premier Padel), two World Cups with Argentina and a 47-match winning streak set in 2024.",
    },
  },
  "arturo-coello": {
    source: R("arturo-coello"),
    checked: CHECKED,
    country: "ESP",
    born: "2002-03-08",
    birthplace: { es: "Valladolid", en: "Valladolid" },
    heightCm: 190,
    hand: HAND_LEFT,
    side: SIDE_RIGHT,
    nickname: "King Arthur",
    proSince: 2019,
    coaches: ["Gustavo Pratto", "Martín Canali"],
    ranking: { position: 1, points: 19720, week: 51, season: 2026 },
    bestRank: 1,
    titlesPP: 46,
    titles2026: 14,
    record2026: "89-8",
    bio: {
      es: "Nació en Valladolid en 2002 y empezó a jugar a los nueve años. Debutó en el World Padel Tour en 2019, con 17, y en 2022 se convirtió en el jugador más joven en ganar un torneo del circuito. Zurdo que ocupa el drive junto a Agustín Tapia, es el número 1 más joven de la historia del pádel: lidera el ranking FIP desde 2023. Acumula 60 títulos entre el World Padel Tour (14) y Premier Padel (46), dos Copas del Mundo con España (2021 y 2026) y el récord de 47 victorias seguidas en 2024.",
      en: "Born in Valladolid in 2002, he started playing at nine. He made his World Padel Tour debut in 2019 at 17 and in 2022 became the youngest player to win a tournament on the circuit. A left-hander playing the right side alongside Agustín Tapia, he is the youngest world No. 1 in padel history and has led the FIP ranking since 2023. He has 60 titles across the World Padel Tour (14) and Premier Padel (46), two World Cups with Spain (2021 and 2026) and the 47-match winning streak record set in 2024.",
    },
  },
  "ale-galan": {
    source: R("alejandro-galan"),
    checked: CHECKED,
    country: "ESP",
    born: "1996-05-15",
    birthplace: { es: "Madrid", en: "Madrid" },
    heightCm: 186,
    hand: HAND_RIGHT,
    side: SIDE_LEFT,
    nickname: "Galantico",
    proSince: 2016,
    coaches: ["Jorge Martínez"],
    ranking: { position: 3, points: 12580, week: 51, season: 2026 },
    bestRank: 1,
    titlesPP: 25,
    titles2026: 7,
    record2026: "72-14",
    bio: {
      es: "Madrileño de 1996, criado en Leganés, debutó en el World Padel Tour en 2016. Entre 2020 y 2022 formó con Juan Lebrón una de las parejas más dominantes del circuito y encadenó tres temporadas como número 1. Desde 2024 juega con Federico Chingotto: en 2025, juntos, se convirtieron en los primeros campeones del mundo de parejas de la FIP (Kuwait). Suma 60 títulos profesionales —34 del World Padel Tour, con tres Master Finals, y 25 de Premier Padel con cuatro Majors— y la Copa del Mundo de 2021 con España.",
      en: "Born in Madrid in 1996 and raised in Leganés, he made his World Padel Tour debut in 2016. Between 2020 and 2022 he paired with Juan Lebrón in one of the circuit's most dominant duos, finishing three straight seasons as No. 1. Since 2024 he has played with Federico Chingotto: in 2025 the pair became the first FIP world pair champions in Kuwait. He has 60 professional titles — 34 on the World Padel Tour, including three Master Finals, and 25 on Premier Padel with four Majors — plus the 2021 World Cup with Spain.",
    },
  },
  "paula-josemaria": {
    source: R("paula-josemaria"),
    checked: CHECKED,
    country: "ESP",
    born: "1996-10-31",
    birthplace: { es: "Moraleja", en: "Moraleja" },
    heightCm: 160,
    hand: HAND_LEFT,
    side: SIDE_RIGHT,
    nickname: "Paulita Dinamita",
    proSince: 2014,
    coaches: ["Claudio Gilardoni", "Juan Gutiérrez"],
    ranking: { position: 3, points: 14080, week: 51, season: 2026 },
    bestRank: 1,
    titlesPP: 25,
    titles2026: 8,
    record2026: "66-16",
    bio: {
      es: "Nacida en Moraleja (Cáceres) en 1996, pasó al pádel tras empezar en el tenis. Zurda que juega en el drive, destaca por su pegada y su capacidad para acelerar la bola. Tiene 28 títulos del World Padel Tour y 25 de Premier Padel, con cinco Majors y dos Finals; con España ha ganado cuatro Copas del Mundo (2021, 2022, 2024 y 2026) y en 2025 fue la primera campeona del mundo de parejas de la FIP en Kuwait. En 2026 firmó ocho títulos y cerró la temporada ganando las Finals de Barcelona con Bea González.",
      en: "Born in Moraleja, Cáceres, in 1996, she switched to padel after starting out in tennis. A left-hander playing the right side, she stands out for her power and her ability to accelerate the ball. She has 28 World Padel Tour titles and 25 on Premier Padel, including five Majors and two Finals; with Spain she has won four World Cups (2021, 2022, 2024 and 2026) and in 2025 became the first FIP world pair champion in Kuwait. In 2026 she won eight titles and closed the season by winning the Barcelona Finals with Bea González.",
    },
  },
  "bea-gonzalez": {
    source: R("beatriz-gonzalez"),
    checked: CHECKED,
    country: "ESP",
    born: "2001-11-23",
    birthplace: { es: "Málaga", en: "Málaga" },
    heightCm: 174,
    hand: HAND_RIGHT,
    side: SIDE_LEFT,
    nickname: "La Perla de El Palo",
    proSince: 2016,
    coaches: ["Pablo Herrera", "Claudio Gilardoni"],
    ranking: { position: 3, points: 14080, week: 51, season: 2026 },
    bestRank: 3,
    titlesPP: 21,
    titles2026: 8,
    record2026: "66-16",
    bio: {
      es: "Malagueña de El Palo (2001), fue campeona del mundo júnior por parejas sub-18 antes de dar el salto al profesionalismo en 2016. Diestra que juega en el revés, tiene 30 títulos en los circuitos mayores: 9 del World Padel Tour y 21 de Premier Padel, con dos Majors de Acapulco (2025 y 2026) y dos Finals. Con España ganó las Copas del Mundo de 2021, 2024 y 2026; en 2026 sumó ocho títulos junto a Paula Josemaría, rematando con las Finals de Barcelona.",
      en: "Born in El Palo, Málaga, in 2001, she was an under-18 world junior pairs champion before turning professional in 2016. Right-handed and playing on the left, she has 30 titles on the major circuits: 9 on the World Padel Tour and 21 on Premier Padel, including two Acapulco Majors (2025 and 2026) and two Finals. With Spain she won the 2021, 2024 and 2026 World Cups; in 2026 she took eight titles alongside Paula Josemaría, capping the year with the Barcelona Finals.",
    },
  },
  "franco-stupaczuk": {
    source: R("franco-stupaczuk"),
    checked: CHECKED,
    country: "ARG",
    born: "1996-03-25",
    birthplace: { es: "Castelli (Chaco)", en: "Castelli (Chaco)" },
    heightCm: 180,
    hand: HAND_RIGHT,
    side: SIDE_LEFT,
    nickname: "El Polaco",
    proSince: 2013,
    coaches: ["Cristian Arias"],
    ranking: { position: 7, points: 5800, week: 51, season: 2026 },
    bestRank: 5,
    titlesPP: 5,
    record2026: "45-24",
    bio: {
      es: "Nacido en Castelli (Chaco, Argentina) en 1996, fue campeón argentino sub-12 con ocho años y número 1 de su país con 16. Diestro que juega en el revés, con Martín Di Nenno formó de júnior los «Superpibes», campeones del World Open Trophy de Bilbao en 2013, y con Argentina ganó dos Copas del Mundo (Dubai 2022 y Doha 2024). Tiene 19 títulos profesionales: 14 del World Padel Tour y 5 de Premier Padel, con un Major en Qatar (2023). En 2026 ganó el FIP Platinum Albania y el FIP Gold de Belgrado, y compite junto a Jon Sanz.",
      en: "Born in Castelli, Chaco, Argentina, in 1996, he won the Argentine under-12 title at eight and became his country's No. 1 at 16. A right-hander playing on the left, he came up as one half of the “Superpibes” with Martín Di Nenno — World Open Trophy winners in Bilbao in 2013 — and has won two World Cups with Argentina (Dubai 2022 and Doha 2024). He has 19 professional titles: 14 on the World Padel Tour and 5 on Premier Padel, including a Major in Qatar (2023). In 2026 he won FIP Platinum Albania and FIP Gold Belgrade, and plays alongside Jon Sanz.",
    },
  },
  "jon-sanz": {
    source: R("jon-sanz"),
    checked: CHECKED,
    country: "ESP",
    born: "2000-09-25",
    birthplace: { es: "Pamplona", en: "Pamplona" },
    heightCm: 175,
    hand: HAND_LEFT,
    side: SIDE_RIGHT,
    nickname: "DJ",
    proSince: 2018,
    coaches: ["Carlos Pozzoni", "Cristian Arias"],
    ranking: { position: 9, points: 4780, week: 51, season: 2026 },
    bestRank: 8,
    titlesPP: 2,
    record2026: "42-25",
    bio: {
      es: "Pamplonés de 2000, se formó en el pádel español y es zurdo de drive. En 2024 formó pareja con Jorge «Coki» Nieto: ganaron el Burdeos P2 y las Finals de Barcelona, donde cortaron la racha de 47 victorias seguidas de Coello y Tapia. Fue campeón del mundo con España en Doha 2026 y suma dos títulos de Premier Padel y dos del CUPRA FIP Tour (Ceuta 2022 y Belgrado 2026). En 2026 compitió junto a Franco Stupaczuk.",
      en: "Born in Pamplona in 2000, he came up through the Spanish game and is a left-hander playing the right side. In 2024 he paired with Jorge “Coki” Nieto: they won Bordeaux P2 and the Barcelona Finals, where they ended Coello and Tapia's 47-match winning streak. He became a world champion with Spain in Doha 2026 and has two Premier Padel titles plus two on the CUPRA FIP Tour (Ceuta 2022 and Belgrade 2026). In 2026 he played alongside Franco Stupaczuk.",
    },
  },
  "martin-di-nenno": {
    source: R("martin-di-nenno"),
    checked: CHECKED,
    country: "ARG",
    born: "1997-03-18",
    birthplace: { es: "José María Ezeiza (Buenos Aires)", en: "José María Ezeiza (Buenos Aires)" },
    heightCm: 175,
    hand: HAND_RIGHT,
    side: SIDE_RIGHT,
    nickname: "El Turquito",
    proSince: 2013,
    coaches: ["Juan José Mieres"],
    ranking: { position: 11, points: 4520, week: 51, season: 2026 },
    bestRank: 3,
    titlesPP: 4,
    record2026: "37-24",
    bio: {
      es: "Argentino de José María Ezeiza (Buenos Aires, 1997), es diestro y juega en el drive. Con Franco Stupaczuk formó de júnior los «Superpibes» y fue campeón del mundo sub-14, sub-16 y sub-18. Ha ganado tres Copas del Mundo con Argentina (Riviera Maya 2012, Dubái 2022 y Doha 2024) y tiene 16 títulos profesionales: 12 del World Padel Tour y 4 de Premier Padel, dos de ellos Majors. En 2026 juega con Francisco Navarro y ganó el FIP Gold de Almaty.",
      en: "An Argentine from José María Ezeiza, Buenos Aires (1997), he is right-handed and plays the right side. With Franco Stupaczuk he formed the junior “Superpibes” and won under-14, under-16 and under-18 world titles. He has won three World Cups with Argentina (Riviera Maya 2012, Dubai 2022 and Doha 2024) and has 16 professional titles: 12 on the World Padel Tour and 4 on Premier Padel, two of them Majors. In 2026 he plays with Francisco Navarro and won the Almaty FIP Gold.",
    },
  },
};

export function getPlayerBio(slug: string): PlayerBio | undefined {
  return PLAYER_BIOS[slug];
}
