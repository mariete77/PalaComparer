// Índice de noticias y guías.
//
// Cada artículo vive en src/content/noticias/<slug>.mdx y exporta su propio
// `metadata`. Este fichero solo los registra: para publicar uno nuevo basta con
// crear el .mdx y añadir una línea en ARTICLES.
//
// El contenido es bilingüe (ES/EN). Los MDX en español siguen siendo la fuente
// para el cuerpo ES; el cuerpo EN vive en src/content/noticias/en/<slug>.mdx.
// Los metadatos EN (title/excerpt/tags) se mantienen aquí, junto al registro,
// para no duplicarlos dentro de cada .mdx.

import type { Sport } from "./products";
import type { Locale, LocalizedText } from "@/i18n/locales";
import { localePath } from "@/i18n/locales";

export type ArticleKind = "guia" | "analisis" | "novedad";

export interface ArticleMeta {
  /** Título localizado. */
  title: LocalizedText;
  /** Entradilla para el listado y la meta description. */
  excerpt: LocalizedText;
  /** ISO YYYY-MM-DD */
  date: string;
  author: string;
  kind: ArticleKind;
  /** A qué catálogo pertenece. `ambos` aparece en los dos filtros. */
  sport: Sport | "ambos";
  /** Etiquetas localizadas. */
  tags: LocalizedText[];
  /** Minutos de lectura estimados. */
  readingMinutes: number;
  /** Ids de productos tratados en el artículo (enlaces cruzados). */
  relatedProducts?: string[];
}

export interface Article extends ArticleMeta {
  slug: string;
}

import { metadata as formasDePala } from "@/content/noticias/formas-de-pala-cual-te-toca.mdx";
import { metadata as carbono } from "@/content/noticias/carbono-3k-12k-18k-diferencias.mdx";
import { metadata as iniciacion } from "@/content/noticias/palas-iniciacion-que-mirar.mdx";
import { metadata as tamis } from "@/content/noticias/tamis-y-patron-de-cuerdas.mdx";
import { metadata as gamaAlta } from "@/content/noticias/gama-alta-2025-2026-tendencias.mdx";
import { metadata as calidadPrecio } from "@/content/noticias/mejores-palas-calidad-precio-2026.mdx";
import { metadata as sudafrica } from "@/content/noticias/triay-brea-chingalan-campeones-sudafrica.mdx";
import { metadata as london } from "@/content/noticias/london-p1-primer-torneo-londres.mdx";
import { metadata as malaga } from "@/content/noticias/malaga-p1-numeros-1-martin-carpena.mdx";
import { metadata as fanatics } from "@/content/noticias/premier-padel-fanatics-acuerdo-licencias.mdx";
import { metadata as londonCampeones } from "@/content/noticias/london-p1-2026-campeones-calvo-coello.mdx";
import { metadata as stupaczukSanz } from "@/content/noticias/stupaczuk-jon-sanz-nueva-pareja-p1-madrid.mdx";
import { metadata as alexRuizCristal } from "@/content/noticias/alex-ruiz-ileso-rotura-cristal-fip-gold-san-luis.mdx";
import { metadata as madridP1 } from "@/content/noticias/madrid-p1-2026-lucha-por-el-numero-uno.mdx";
import { metadata as madridP1Palas } from "@/content/noticias/madrid-p1-2026-palas-cuartos-final.mdx";
import { metadata as usOpenRaquetas } from "@/content/noticias/us-open-2026-raquetas-cuartos-final.mdx";
import { metadata as parisMajorPrevia } from "@/content/noticias/paris-major-2026-previa-roland-garros.mdx";
import { metadata as parisMajorDieciseisavos } from "@/content/noticias/paris-major-2026-dieciseisavos-revancha-chatrier.mdx";
import { metadata as madridP1Campeones } from "@/content/noticias/madrid-p1-2026-campeones-chingalan-triay-brea.mdx";
import { metadata as aleSalazarDespedida } from "@/content/noticias/alejandra-salazar-despide-madrid-p1.mdx";
import { metadata as parisMajorCuartos } from "@/content/noticias/paris-major-2026-cuartos-goni-alonso.mdx";
import { metadata as usOpenMartesYonex } from "@/content/noticias/us-open-2026-martes-cuartos-yonex.mdx";
import { metadata as usOpenSemifinalesYonex } from "@/content/noticias/us-open-2026-semifinales-tiafoe-shelton-yonex.mdx";
import { metadata as usOpenFinalFemenina } from "@/content/noticias/us-open-2026-final-femenina-blade-vcore.mdx";
import { metadata as usOpenFinalMasculina } from "@/content/noticias/us-open-2026-final-zverev-gravity-tour.mdx";
import { metadata as parisMajorFinales } from "@/content/noticias/paris-major-2026-dia-de-finales-coello-tapia-galan-chingotto.mdx";
import { metadata as parisMajorCampeones } from "@/content/noticias/paris-major-2026-campeones-coello-tapia-tetra-sanchez-ustero.mdx";
import { metadata as davisCupEliminatorias } from "@/content/noticias/davis-cup-2026-eliminatorias-raquetas.mdx";
import { metadata as davisCupSabado } from "@/content/noticias/davis-cup-2026-sabado-decisivo.mdx";
import { metadata as laverCupLondres } from "@/content/noticias/laver-cup-2026-londres-raquetas.mdx";
import { metadata as laverCupDia1 } from "@/content/noticias/laver-cup-2026-dia-1-jodar-europa-3-1.mdx";
import { metadata as laverCupDomingo } from "@/content/noticias/laver-cup-2026-domingo-decisivo-europa-7-5.mdx";
import { metadata as espanaPrelistaMundial } from "@/content/noticias/espana-prelista-mundial-qatar-2026.mdx";
import { metadata as espanaConvocatoriaMundial } from "@/content/noticias/espana-convocatoria-mundial-qatar-2026-palas.mdx";
import { metadata as davisCupFinal8 } from "@/content/noticias/davis-cup-2026-final-8-bolonia-clasificados.mdx";
import { metadata as davisCupSemisBolonia } from "@/content/noticias/davis-cup-2026-italia-chequia-semis-bolonia.mdx";
import { metadata as fipPlatinumLyon } from "@/content/noticias/fip-platinum-lyon-2026-palas-favoritos.mdx";
import { metadata as fipPlatinumLyonOctavos } from "@/content/noticias/fip-platinum-lyon-2026-octavos-garrido-sanyo-fuera.mdx";
import { metadata as rotterdamP2Race } from "@/content/noticias/rotterdam-p2-2026-race-numero-uno-palas.mdx";
import { metadata as rotterdamP2Jornada1 } from "@/content/noticias/rotterdam-p2-2026-cuadro-final-jornada-1.mdx";
import { metadata as rotterdamP2Sorpresa } from "@/content/noticias/rotterdam-p2-2026-primera-sorpresa-goni-alonso.mdx";
import { metadata as chinaOpenDjokovic } from "@/content/noticias/china-open-2026-djokovic-beijing-raquetas.mdx";
import { metadata as juegosSudamericanos } from "@/content/noticias/juegos-sudamericanos-2026-primeros-oros-padel.mdx";
import { metadata as rotterdamP2Cuartos } from "@/content/noticias/rotterdam-p2-2026-cuartos-libaak-alfonso-premio-envenenado.mdx";
import { metadata as rotterdamP2Semis } from "@/content/noticias/rotterdam-p2-2026-semifinales-revolucion.mdx";
import { metadata as rotterdamP2Finales } from "@/content/noticias/rotterdam-p2-2026-dia-de-finales.mdx";
import { metadata as rotterdamP2Campeones } from "@/content/noticias/rotterdam-p2-2026-campeones-coello-tapia-sanchez-ustero.mdx";
import { metadata as chinaOpenSemis } from "@/content/noticias/china-open-2026-semifinales-djokovic-record-nadal.mdx";
import { metadata as chinaOpenFinal } from "@/content/noticias/china-open-2026-final-djokovic-de-minaur.mdx";
import { metadata as chinaOpenCampeon } from "@/content/noticias/china-open-2026-djokovic-campeon-102-titulos.mdx";
import { metadata as germanyP2Octavos } from "@/content/noticias/germany-p2-2026-octavos-libaak-alfonso-mundial.mdx";
import { metadata as shanghaiSegundaRonda } from "@/content/noticias/shanghai-masters-2026-segunda-ronda-djokovic-hurkacz.mdx";
import { metadata as shanghaiHurkaczDjokovic } from "@/content/noticias/shanghai-masters-2026-hurkacz-elimina-djokovic.mdx";
import { metadata as shanghaiGeaEliminaShelton } from "@/content/noticias/shanghai-masters-2026-gea-elimina-shelton.mdx";
import { metadata as germanyP2Finales } from "@/content/noticias/germany-p2-2026-dia-de-finales.mdx";
import { metadata as germanyP2Campeones } from "@/content/noticias/germany-p2-2026-campeones-coello-tapia-calvo-fernandez.mdx";
import { metadata as shanghaiOctavosFavoritosFuera } from "@/content/noticias/shanghai-masters-2026-octavos-favoritos-fuera.mdx";
import { metadata as milanoP1Cabezas } from "@/content/noticias/milano-p1-2026-palas-cabezas-de-serie.mdx";
import { metadata as milanoP1Octavos } from "@/content/noticias/milano-p1-2026-octavos-fortin-galan.mdx";
import { metadata as shanghaiCuartosJodar } from "@/content/noticias/shanghai-masters-2026-zverev-semis-jodar-medvedev.mdx";
import { metadata as shanghaiDavidovichCampeon } from "@/content/noticias/shanghai-masters-2026-davidovich-fokina-campeon.mdx";
import { metadata as milanoP1Cuartos } from "@/content/noticias/milano-p1-2026-cuartos-galan-lebron.mdx";
import { metadata as milanoP1Finales } from "@/content/noticias/milano-p1-2026-dia-de-finales.mdx";
import { metadata as milanoP1Campeones } from "@/content/noticias/milano-p1-2026-campeones-tapia-coello-sanchez-ustero.mdx";
import { metadata as nox2027Coleccion } from "@/content/noticias/nox-2027-coleccion-17-palas-precios.mdx";
import { metadata as worldPadelDay } from "@/content/noticias/world-padel-day-2026-fip-brisbane-2032.mdx";
import { metadata as kuwaitMajorPalas } from "@/content/noticias/kuwait-major-2026-palas-favoritos.mdx";
import { metadata as atp500ViennaBasel } from "@/content/noticias/atp-500-viena-basilea-2026-alcaraz-djokovic.mdx";
import { metadata as kuwaitJornada1 } from "@/content/noticias/kuwait-major-2026-jornada-1-resultados.mdx";
import { metadata as kuwaitSintesZamora } from "@/content/noticias/kuwait-major-2026-sintes-zamora-sorpresa.mdx";
import { metadata as kuwaitOctavosFavoritas } from "@/content/noticias/kuwait-major-2026-bidahorria-riera-favoritas-octavos.mdx";
import { metadata as kuwaitCuartos } from "@/content/noticias/kuwait-major-2026-cuartos-libaak-alfonso-reyes.mdx";
import { metadata as kuwaitSemis } from "@/content/noticias/kuwait-major-2026-semifinales-libaak-alfonso-coello-tapia.mdx";
import { metadata as mundialDohaDia1 } from "@/content/noticias/mundial-padel-doha-2026-jornada-1-espana-suecia.mdx";
import { metadata as mundialDohaDia2 } from "@/content/noticias/mundial-padel-doha-2026-jornada-2-liderato-brasil-emiratos.mdx";
import { metadata as mundialDohaCuartos } from "@/content/noticias/mundial-padel-doha-2026-cuartos-cruces-y-palas.mdx";
import { metadata as mundialDohaSemis } from "@/content/noticias/mundial-padel-doha-2026-semifinales-parejas.mdx";
import { metadata as mundialDohaFinal } from "@/content/noticias/mundial-padel-doha-2026-final-espana-campeona.mdx";
import { metadata as dubaiP1Cuadro } from "@/content/noticias/dubai-p1-2026-cuadro-sin-galan-chingotto.mdx";
import { metadata as galanChingalan2027 } from "@/content/noticias/galan-chingalan-2027-equipo-nuevo-lesion-mano.mdx";
import { metadata as dubaiP1Duenos } from "@/content/noticias/dubai-p1-2026-duenos-del-torneo.mdx";
import { metadata as dubaiP1TapiaBaja } from "@/content/noticias/dubai-p1-2026-tapia-coello-baja-cuadro-abierto.mdx";
import { metadata as dubaiP1Octavos } from "@/content/noticias/dubai-p1-2026-paquito-di-nenno-fuera-octavos.mdx";
import { metadata as dubaiP1Cuartos } from "@/content/noticias/dubai-p1-2026-cuartos-sin-dueno.mdx";
import { metadata as dubaiP1Semis } from "@/content/noticias/dubai-p1-2026-semifinales-previa-y-numero-uno.mdx";
import { metadata as dubaiP1Finales } from "@/content/noticias/dubai-p1-2026-finales-ineditas-libaak-lebron.mdx";
import { metadata as dubaiP1Campeones } from "@/content/noticias/dubai-p1-2026-campeones-calvo-fernandez-lebron-augsburger.mdx";
import { metadata as mexicoMajorPrevia } from "@/content/noticias/mexico-major-2026-acapulco-previa.mdx";
import { metadata as mexicoMajorSinChingalan } from "@/content/noticias/mexico-major-2026-sin-chingalan-cuadro-acapulco.mdx";
import { metadata as atpFinalsDia3 } from "@/content/noticias/atp-finals-2026-turin-zverev-shelton-raquetas.mdx";
import { metadata as atpFinalsDia4 } from "@/content/noticias/atp-finals-2026-turin-dia-4-alcaraz-medvedev.mdx";
import { metadata as atpFinalsDia5 } from "@/content/noticias/atp-finals-2026-turin-dia-5-aritmetica-semifinales.mdx";
import { metadata as atpFinalsShelton } from "@/content/noticias/atp-finals-2026-turin-shelton-semifinales-alcaraz-resonancia.mdx";
import { metadata as atpFinalsSemis } from "@/content/noticias/atp-finals-2026-semifinales-alcaraz-shelton-zverev-medvedev.mdx";
import { metadata as mexicoMajorRace } from "@/content/noticias/mexico-major-2026-race-ultimas-plazas-acapulco.mdx";
import { metadata as mexicoMajorCuna } from "@/content/noticias/mexico-major-2026-acapulco-cuna-del-padel.mdx";
import { metadata as finalsBarcelonaRecord } from "@/content/noticias/premier-padel-finals-barcelona-record-asistencia.mdx";
import { metadata as lampertiUltimoBaile } from "@/content/noticias/lamperti-ultimo-baile-acapulco-lucky-loser.mdx";
import { metadata as salazarFinalsBarcelona } from "@/content/noticias/alejandra-salazar-finals-barcelona-despedida.mdx";
import { metadata as mexicoMajorBilletes } from "@/content/noticias/mexico-major-2026-cuatro-billetes-finals-acapulco.mdx";
import { metadata as mexicoMajorOctavos } from "@/content/noticias/mexico-major-2026-octavos-coki-nieto-fuera-finals.mdx";
import { metadata as mexicoMajorLluviaSemis } from "@/content/noticias/mexico-major-2026-lluvia-semis-final-lunes.mdx";
import { metadata as mexicoMajorJofreEsbriFinal } from "@/content/noticias/mexico-major-2026-jofre-esbri-final-historica.mdx";
import { metadata as davisCupFinalItalia } from "@/content/noticias/davis-cup-2026-final-italia-espana-dobles.mdx";
import { metadata as mexicoMajorFinalesPleno } from "@/content/noticias/mexico-major-2026-finales-pleno-majors-josemaria-bea.mdx";
import { metadata as finalsCuadros } from "@/content/noticias/premier-padel-finals-2026-cuadros-cuartos.mdx";
import { metadata as finalsGuiaSesiones } from "@/content/noticias/premier-padel-finals-2026-guia-sesiones-horarios.mdx";
import { metadata as rccPadelLebron } from "@/content/noticias/rcc-padel-league-lebron-augsburger-150000-euros.mdx";
import { metadata as finalsDespedidas } from "@/content/noticias/finals-barcelona-2026-despedidas-brea-tello-arce.mdx";
import { metadata as triayAquiles } from "@/content/noticias/triay-rotura-tendon-aquiles-finals-barcelona-2026.mdx";
import { metadata as finalsSemifinales } from "@/content/noticias/premier-padel-finals-2026-semifinales-sabado.mdx";
import { metadata as finalsFinalDomingo } from "@/content/noticias/premier-padel-finals-2026-final-domingo-record-17448.mdx";
import { metadata as finalsCampeonesLebron } from "@/content/noticias/premier-padel-finals-2026-lebron-augsburger-campeones.mdx";
import { metadata as ariJosemariaReunion } from "@/content/noticias/ari-sanchez-josemaria-vuelven-juntas-2027.mdx";
import { metadata as reglasRanking2027 } from "@/content/noticias/premier-padel-2027-reglas-ranking-21-torneos.mdx";
import { metadata as padelBrisbane2032 } from "@/content/noticias/padel-brisbane-2032-coi-fuera-listas-abril-2027.mdx";
import { metadata as calendario2027 } from "@/content/noticias/premier-padel-2027-calendario-25-torneos.mdx";
import { metadata as encordadoGrips } from "@/content/noticias/encordado-y-grips-pala-de-padel.mdx";
import { metadata as nivelesEstilos } from "@/content/noticias/niveles-y-estilos-pala-de-padel.mdx";
import { metadata as sixKingsSlam } from "@/content/noticias/six-kings-slam-2026-riad-alcaraz-djokovic-semifinales.mdx";
import { metadata as sixKingsSlamFinal } from "@/content/noticias/six-kings-slam-2026-musetti-djokovic-final-riad.mdx";
import { metadata as sixKingsSlamCaraACara } from "@/content/noticias/six-kings-slam-2026-final-musetti-djokovic-cara-a-cara.mdx";
import { metadata as ginobiliBuenosAires } from "@/content/noticias/ginobili-promotor-buenos-aires-p1-2027.mdx";

/**
 * Traducciones EN de los metadatos de cada artículo. Las ES vienen del propio
 * .mdx (su `metadata`); las EN se mantienen aquí para no tocar el frontmatter
 * original y centralizar el trabajo de traducción.
 */
const EN_META: Record<string, { title: string; excerpt: string; tags: string[] }> = {
  "premier-padel-finals-2026-lebron-augsburger-campeones": {
    title:
      "Lebrón and Augsburger dethrone the Golden Boys on the last point of the year",
    excerpt:
      "Lebrón and Augsburger win the Finals (7-5, 6-7, 7-6 in 2h45) and leave Coello and Tapia on 14 titles, short of the record they were chasing. Josemaría and Bea close with their eighth trophy of the year, more than any women's pair.",
    tags: [
      "Premier Padel Finals",
      "Barcelona",
      "Lebrón",
      "Augsburger",
      "Coello",
      "Tapia",
      "Josemaría",
      "Bea González",
      "Record",
      "Palau Sant Jordi",
    ],
  },
  "premier-padel-finals-2026-final-domingo-record-17448": {
    title:
      "Barcelona finals: 17,448 fans, three match points and eight rackets",
    excerpt:
      "Coello and Tapia saved three match points against Stupaczuk and Sanz, and Lebrón and Augsburger came back again against Galán and Chingotto. This Sunday brings two finals: Perlamita against Calvo and Fernández for the third time in a row, and the Golden Boys against Leburger for the 11th time this year.",
    tags: [
      "Premier Padel Finals",
      "Barcelona",
      "Final",
      "Palau Sant Jordi",
      "Coello",
      "Tapia",
      "Lebrón",
      "Josemaría",
      "Calvo",
      "Record",
    ],
  },
  "premier-padel-finals-2026-semifinales-sabado": {
    title:
      "Finals semi-finals: a 12-1, Galán's comeback and seven brands on court",
    excerpt:
      "Four semi-finals this Saturday at the Palau Sant Jordi. Calvo and Fernández arrive off a 12-1 in the quarters, Coello and Tapia have not dropped a set, Galán is back after two months with a 6-0 6-2 in 61 minutes, and the men's draw puts seven different brands on court.",
    tags: [
      "Premier Padel Finals",
      "Barcelona",
      "Semi-finals",
      "Palau Sant Jordi",
      "Coello",
      "Tapia",
      "Galán",
      "Lebrón",
      "Calvo",
      "Icardo",
    ],
  },
  "triay-rotura-tendon-aquiles-finals-barcelona-2026": {
    title:
      "Triay ruptures her Achilles: both world number ones go under the knife and 2027 starts without a date",
    excerpt:
      "Scans confirm a rupture of Gemma Triay's right Achilles tendon after she went down at 3-2 against Araújo and Ortega in Salazar's final match. Brea has already had ankle surgery: the pair that finished 2026 as world number one starts the year in hospital.",
    tags: [
      "Premier Padel Finals",
      "Barcelona",
      "Gemma Triay",
      "Alejandra Salazar",
      "Injuries",
      "Bullpadel",
      "Siux",
    ],
  },
  "finals-barcelona-2026-despedidas-brea-tello-arce": {
    title:
      "The Finals of goodbyes: Brea goes under the knife and Tello and Arce play together one last time",
    excerpt:
      "World number one Delfi Brea confirms surgery on her right ankle after returning from the Mexico Major, while Maxi Arce announces the Finals will be his last tournament with Juan Tello. Two cycles closing at the Palau, with Salazar retiring on Sunday.",
    tags: [
      "Premier Padel Finals",
      "Barcelona",
      "Delfi Brea",
      "Tello",
      "Arce",
      "Salazar",
      "Bullpadel",
    ],
  },
  "rcc-padel-league-lebron-augsburger-150000-euros": {
    title:
      "Lebrón and Augsburger take €150,000 and two Porsches in the Russian league the FIP does not recognise",
    excerpt:
      "The RCC Padel League closed its first season in Yekaterinburg with the biggest payout in padel history: €150,000 and a sports car each after coming back against Chingotto and Stupaczuk. Five days later they play the Finals quarter-finals in Barcelona.",
    tags: [
      "RCC Padel League",
      "Lebrón",
      "Augsburger",
      "Yekaterinburg",
      "Premier Padel",
      "FIP",
    ],
  },
  "premier-padel-finals-2026-guia-sesiones-horarios": {
    title:
      "The Finals, session by session: Spanish times, where to watch and the match to catch each day",
    excerpt:
      "Seven sessions across four days at the Palau Sant Jordi, with the quarter-finals split between Thursday and Friday. The times, the eight ties ordered by session, the 1,500 points and €600,000 at stake, and one match to circle in each slot.",
    tags: [
      "Premier Padel Finals",
      "Barcelona",
      "Schedule",
      "Red Bull TV",
      "Coello",
      "Tapia",
      "Salazar",
    ],
  },
  "premier-padel-finals-2026-cuadros-cuartos": {
    title:
      "The Finals draw: Triazar is back, Yanguas has a new partner and Galán makes it in time",
    excerpt:
      "Brea is out injured and Osoro steps in, Triay and Salazar reunite for the Madrid native's final tournament, and Galán returns after two months sidelined. The eight quarter-finals, plus the 22 catalogued rackets set to appear at the Palau.",
    tags: [
      "Premier Padel Finals",
      "Barcelona",
      "Palau Sant Jordi",
      "Triay",
      "Salazar",
      "Yanguas",
      "Galán",
      "Tapia",
      "Coello",
    ],
  },
  "formas-de-pala-cual-te-toca": {
    title: "Round, teardrop or diamond: which paddle shape is for you",
    excerpt:
      "The shape decides where the sweet spot sits and how much it forgives your mishits. It's the first decision — and the one most people skip.",
    tags: ["Shapes", "Beginners", "Buying guide"],
  },
  "carbono-3k-12k-18k-diferencias": {
    title: "Carbon 3K, 12K and 18K: what actually changes",
    excerpt:
      "The number doesn't measure quality, it measures the weave. And it affects feel more than power. What each figure means and when you'll notice the difference.",
    tags: ["Materials", "Carbon", "Buying guide"],
  },
  "palas-iniciacion-que-mirar": {
    title: "Your first paddle: the four numbers that matter",
    excerpt:
      "Weight, balance, hardness and shape. With those you'll choose well without overspending — and without ending up with a pro paddle you can't use.",
    tags: ["Beginners", "Buying guide", "Budget"],
  },
  "tamis-y-patron-de-cuerdas": {
    title: "Head size, string pattern and swingweight: reading a racket's spec sheet",
    excerpt:
      "Seven numbers almost nobody checks — and they explain why one racket suits you and another doesn't. With examples from the catalog.",
    tags: ["Specs", "Buying guide", "Stringing"],
  },
  "gama-alta-2025-2026-tendencias": {
    title: "What our catalog says about the 2025-2026 premium segment",
    excerpt:
      "We analyze the 48 models in the catalog: 18K has taken over the padel premium, diamond dominates signature paddles, and tennis has standardized on 100 in².",
    tags: ["Analysis", "Trends", "Catalog"],
  },
  "mejores-palas-calidad-precio-2026": {
    title: "Best value padel paddles of 2026 (real price data)",
    excerpt:
      "We cross the catalog's specs with real scraped Amazon prices: these are the paddles that offer the most paddle per euro in 2026.",
    tags: ["Value for money", "Analysis", "Deals", "2026"],
  },
  "triay-brea-chingalan-campeones-sudafrica": {
    title: "Triay-Brea and Chingalán win South Africa's first Premier Padel crown",
    excerpt:
      "Gemma Triay and Delfi Brea on one side, Galán and Chingotto on the other: the two favourites lift the title in Pretoria after two finals decided in third-set tie-breaks.",
    tags: ["Premier Padel", "Pretoria", "Triay", "Chingotto", "Galán"],
  },
  "london-p1-primer-torneo-londres": {
    title: "Pro padel lands in London: London P1 kicks off at Olympia",
    excerpt:
      "For the first time ever, a Premier Padel tournament is held in the British capital. The main draw starts this week at Olympia London in Kensington.",
    tags: ["Premier Padel", "London P1", "Calendar"],
  },
  "malaga-p1-numeros-1-martin-carpena": {
    title: "Málaga P1: world No.1s reign at Martín Carpena in front of 44,000 fans",
    excerpt:
      "Triay and Brea battle for over three hours to beat Josemaría-González; Coello and Tapia crush Lebrón-Augsburger in 53 minutes. Attendance record in Málaga.",
    tags: ["Premier Padel", "Málaga P1", "Coello", "Tapia", "Triay"],
  },
  "premier-padel-fanatics-acuerdo-licencias": {
    title: "Premier Padel signs historic licensing deal with Fanatics",
    excerpt:
      "The sports merchandising giant becomes Master Licensee of the tour: official online store already live, with in-venue retail coming in December.",
    tags: ["Premier Padel", "Fanatics", "Merchandising"],
  },
  "london-p1-2026-campeones-calvo-coello": {
    title: "London P1: Calvo-Fernández make history as Coello-Tapia reclaim the throne at Olympia",
    excerpt:
      "Martina Calvo, aged 18, becomes the youngest champion in Premier Padel history alongside Claudia Fernández. Coello and Tapia claim their eighth title of the season in a near two-hour final against Chingalán.",
    tags: ["Premier Padel", "London P1", "Coello", "Tapia", "Calvo"],
  },
  "stupaczuk-jon-sanz-nueva-pareja-p1-madrid": {
    title: "Stupaczuk and Jon Sanz to team up from the Madrid P1",
    excerpt:
      "The partner shuffle shakes up the top of the rankings: Franco Stupaczuk will play with Jon Sanz from the Madrid P1, while Coki Nieto and Mike Yanguas reunite at the Movistar Arena.",
    tags: ["Premier Padel", "Madrid P1", "Stupaczuk", "Jon Sanz", "Signings"],
  },
  "alex-ruiz-ileso-rotura-cristal-fip-gold-san-luis": {
    title: "Álex Ruiz unharmed after glass pane shatters at FIP Gold San Luis",
    excerpt:
      "A glass wall exploded mid-semi-final at the FIP Gold San Luis (Mexico) when Álex Ruiz leaned into it. The Spaniard dodged the fragments by centimetres and reopened the debate over court safety.",
    tags: ["Álex Ruiz", "CUPRA FIP Tour", "FIP Gold", "Safety", "San Luis"],
  },
  "madrid-p1-2026-lucha-por-el-numero-uno": {
    title: "Madrid P1 2026: the race for No.1 and the new pairs take over the Movistar Arena",
    excerpt:
      "Premier Padel is back from the break with the Comunidad de Madrid P1: €479,068 in prize money, Coello-Tapia and Galán-Chingotto separated by 1,290 points in the Race, debuts for Stupa-Sanz and Nieto-Yanguas and a tribute to Alejandra Salazar.",
    tags: ["Premier Padel", "Madrid P1", "Coello", "Tapia", "Galán", "Chingotto"],
  },
  "madrid-p1-2026-palas-cuartos-final": {
    title: "Madrid P1 2026: the rackets of the quarter-finals at the Movistar Arena",
    excerpt:
      "Coello-Tapia defend No.1 with NOX and Head, Galán-Chingotto arrive with the Metalbone and the Neuron 02, and Libaak-Alfonso, the pair that knocked out Lebrón, play with the Siux Diablo Pro. A look at the material in the quarter-final matchups, with the catalog specs.",
    tags: ["Premier Padel", "Madrid P1", "Coello", "Tapia", "Galán", "Chingotto", "Libaak"],
  },
  "us-open-2026-raquetas-cuartos-final": {
    title: "US Open 2026: the rackets on the road to the quarter-finals",
    excerpt:
      "Alcaraz is already in the fourth round with his Pure Aero 98, top seed Zverev leads the draw with the Speed MP, and Sabalenka, Pegula and Gauff rule the women's side with Blade, EZONE and Boom. The catalog models being played in New York.",
    tags: ["US Open", "Grand Slam", "Alcaraz", "Zverev", "Sabalenka", "Gauff", "Rybakina"],
  },
  "paris-major-2026-previa-roland-garros": {
    title: "Paris Major 2026: padel lands at Roland-Garros with the Race wide open",
    excerpt:
      "The Alpine Paris Major takes Premier Padel to the Stade Roland-Garros from September 6 to 13: €1,044,849 in prize money, 2,000 FIP points and a Race blown wide open after Coello-Tapia's fall in Madrid. Preview, draw and the catalog rackets.",
    tags: ["Premier Padel", "Paris Major", "Roland-Garros", "Coello", "Tapia", "Galán", "Chingotto"],
  },
  "paris-major-2026-dieciseisavos-revancha-chatrier": {
    title: "Paris Major 2026: seeds' debut day — Coello-Tapia open Chatrier against Lebrón's slayers",
    excerpt:
      "Two days of round-of-64 action proved the Paris Major gives nothing away: Libaak-Alfonso booked a Philippe Chatrier date with Coello-Tapia, Collombon and the wild cards fell at home and the women's favourites start on Thursday straight in the round of 16. Recap and the catalog rackets on court this Wednesday.",
    tags: ["Premier Padel", "Paris Major", "Roland-Garros", "Coello", "Tapia", "Libaak", "Lebrón", "Galán"],
  },
  "paris-major-2026-dia-de-finales-coello-tapia-galan-chingotto": {
    title: "Paris Major 2026: finals day at Roland-Garros — Coello-Tapia chase four in a row, Galán-Chingotto chase revenge",
    excerpt:
      "Saturday's semi-finals set the dream card: Coello-Tapia, three-time champions in Paris, replay the 2025 final against the Galán-Chingotto pair that just won the Madrid P1; and an unexpected women's final between the Sánchez-Ustero duo that came back from a set down and the Fernández-Calvo pair that has now beaten the world No. 1s three times in a row. Schedule, the finalists' rackets and the story lines closing out the Major.",
    tags: ["Premier Padel", "Paris Major", "Roland-Garros", "Coello", "Tapia", "Galán", "Chingotto", "Ari Sánchez"],
  },
  "paris-major-2026-campeones-coello-tapia-tetra-sanchez-ustero": {
    title: "Paris Major 2026: Coello and Tapia complete the four-peat as Sánchez-Ustero lift their first Major",
    excerpt:
      "The Golden Boys came back from 5-2 down in the third to beat Galán-Chingotto (6-3, 4-6, 7-6) and win their fourth straight Paris Major; Ari Sánchez and Andrea Ustero crushed Calvo-Fernández (6-2, 6-0) in 71 minutes for their first Major together. A record 81,000 spectators over the week.",
    tags: ["Premier Padel", "Paris Major", "Roland-Garros", "Coello", "Tapia", "Ari Sánchez", "Ustero", "Galán", "Chingotto"],
  },
  "paris-major-2026-cuartos-goni-alonso": {
    title: "Paris Major 2026: Goñi and Alonso knock out the Madrid runners-up — quarter-finals day",
    excerpt:
      "The round of 16 delivered the statement win of the tournament: Edu Alonso and Aimar Goñi eliminated Yanguas-Nieto, the Madrid P1 finalists, 6-4 6-3. Recap of a round that also ended the Moya-Leygue run, Friday's order of play at Roland-Garros and the catalog rackets on court, from Paquito's Hack 05 to Momo's Endure.",
    tags: ["Premier Padel", "Paris Major", "Roland-Garros", "Edu Alonso", "Goñi", "Stupaczuk", "Lebrón", "Paquito Navarro"],
  },
  "madrid-p1-2026-campeones-chingalan-triay-brea": {
    title: "Chingalán and Triay-Brea conquer the Madrid P1: the rackets behind the double",
    excerpt:
      "Galán-Chingotto lift their seventh title of the season after a near three-hour battle with Nieto-Yanguas (6-4, 5-7, 6-4), and Triay-Brea come from behind to beat Josemaría-González (6(5)-7, 6-3, 6-3). The rackets that won at the Movistar Arena, and what it means for the Race.",
    tags: ["Premier Padel", "Madrid P1", "Chingalán", "Galán", "Chingotto", "Triay", "Brea"],
  },
  "alejandra-salazar-despide-madrid-p1": {
    title:
      "Alejandra Salazar bids farewell at home: Movistar Arena pays tribute to the most decorated player in padel history",
    excerpt:
      "The Madrid-born player, 40 and with 58 titles to her name, played her last tournament in her home city: she fell to Triay-Brea (6-3, 6-3) in the Madrid P1 quarter-finals amid tears and tributes. Her career goes on with one last goal: the Premier Padel Finals in Barcelona.",
    tags: ["Premier Padel", "Madrid P1", "Alejandra Salazar", "Retirement", "Movistar Arena"],
  },
  "us-open-2026-martes-cuartos-yonex": {
    title: "US Open 2026: Tuesday's quarterfinals belong to Yonex (plus Alcaraz–Shelton, the main course)",
    excerpt:
      "Five of Tuesday's eight quarterfinalists play Yonex: the EZONE of Shelton, Pegula and Noskova, Navarro's VCORE and Tiafoe's Percept 97. With Alcaraz–Shelton as an early final, we break down the day's rackets — and the ones already in our catalog.",
    tags: ["US Open", "Grand Slam", "Alcaraz", "Shelton", "Yonex", "Sabalenka", "Noskova"],
  },
  "us-open-2026-semifinales-tiafoe-shelton-yonex": {
    title: "US Open 2026: the Tiafoe–Shelton semifinal will be 100% American, 100% Yonex",
    excerpt:
      "Shelton ended Alcaraz's reign in the latest-finishing match in US Open history, setting up an all-American — and all-Yonex — Friday semifinal against Tiafoe. With Rybakina already the new world No. 1 and Gauff saving two match points, a look at dream semifinals and the rackets from our catalog playing them.",
    tags: ["US Open", "Grand Slam", "Ben Shelton", "Frances Tiafoe", "Yonex", "Rybakina", "Gauff"],
  },
  "us-open-2026-final-femenina-blade-vcore": {
    title: "US Open 2026: women's final today — Blade vs VCORE",
    excerpt:
      "Sabalenka chases the three-peat in New York and Rybakina her first US Open title, and today's final at Arthur Ashe Stadium is also a clash of racket philosophies: Wilson Blade 98 vs Yonex VCORE 100. The technical keys to Saturday's match.",
    tags: ["US Open", "Grand Slam", "Sabalenka", "Rybakina", "Wilson", "Yonex"],
  },
  "us-open-2026-final-zverev-gravity-tour": {
    title:
      "US Open 2026: Zverev champion with the Gravity — the double-Slam racquet is now in the catalog",
    excerpt:
      "Zverev beat Shelton 6-3, 7-6(2), 5-7, 6-2 to claim his second Grand Slam of the year, powered by the Head Gravity Tour. The gold-and-purple limited edition HEAD launched after Roland Garros, the keys to the match, and the clash of styles against Shelton's EZONE 98.",
    tags: ["US Open", "Grand Slam", "Zverev", "Shelton", "Head", "Yonex"],
  },
  "davis-cup-2026-eliminatorias-raquetas": {
    title:
      "Davis Cup 2026: qualifiers kick off — the racquets of Prague, Quebec City and Halle",
    excerpt:
      "The Davis Cup Qualifiers start Friday: seven ties to decide who joins Italy in Bologna's Final 8. Shelton, Auger-Aliassime, Machac and Zverev in action with racquets that are already in our catalog.",
    tags: ["Davis Cup", "Zverev", "Shelton", "Auger-Aliassime", "Bologna", "Tennis"],
  },
  "davis-cup-2026-sabado-decisivo": {
    title:
      "Davis Cup: tickets to Bologna up for grabs — Prague and Quebec City get decided, Zverev lands in Halle",
    excerpt:
      "Friday left Prague 1-1 (Tien beat Mensik, Lehecka stopped Shelton) and Canada 1-0 up in Quebec City, thanks to Draxl. Today the first Final 8 tickets are handed out, and Germany-Croatia opens with Zverev.",
    tags: ["Davis Cup", "Zverev", "Shelton", "Lehecka", "Auger-Aliassime", "Bologna", "Tennis"],
  },
  "laver-cup-2026-londres-raquetas": {
    title: "Laver Cup 2026 in London: the racquets of the two teams",
    excerpt:
      "The O2 hosts the ninth Laver Cup from September 25 to 27: 12 players, 5 racquet brands and a Diadem as the only 'independent' frame on the roster. We break down the arsenal of Team Europe and Team World with the racquets in our catalog.",
    tags: ["Laver Cup", "Alcaraz", "Zverev", "Fritz", "Jodar", "London", "Tennis"],
  },
  "laver-cup-2026-dia-1-jodar-europa-3-1": {
    title: "Laver Cup 2026, Day 1: Jódar crushes Bublik, Alcaraz & Menšík seal the doubles and Europe lead 3-1",
    excerpt:
      "The Madrid man debuted at The O2 with a 6-2 6-3 over the Kazakh, Ruud came from a set down to beat Cerúndolo in the Laver Breaker, and Alcaraz and Menšík won the doubles to close Friday: Europe lead 3-1 before a Saturday worth two points per win.",
    tags: ["Laver Cup", "Alcaraz", "Jodar", "Ruud", "London", "Tennis"],
  },
  "laver-cup-2026-domingo-decisivo-europa-7-5": {
    title: "Europe lead 7-5 into the decisive Sunday: De Minaur topples Zverev and Alcaraz exacts his revenge",
    excerpt:
      "The Australian came from behind to beat the US Open champion saving a match point (2-6, 7-6(5), 11-9), Alcaraz paid back San Francisco against Fritz in a 13-11 Laver Breaker, and Ruud-Zverev sealed Saturday with the doubles: Europe take a 7-5 lead into a Sunday worth three points per win, with the trophy on the line at The O2.",
    tags: ["Laver Cup", "Alcaraz", "De Minaur", "Zverev", "London", "Tennis"],
  },
  "espana-prelista-mundial-qatar-2026": {
    title: "Spain unveils its 24-player preliminary squad for the 2026 Qatar World Cup",
    excerpt:
      "Spain's federation named 12 men and 12 women on September 16 for the World Championships in Doha (November 2-7). Selectors Juanjo Gutiérrez and Carolina Navarro will trim the list to 16 at an event in Madrid on September 24, with notable absences already making headlines.",
    tags: ["Spain national team", "World Cup", "FIP World Cup", "Doha"],
  },
  "espana-convocatoria-mundial-qatar-2026-palas": {
    title: "Spain's squad for Doha is set: the rackets of the 16 World Cup picks",
    excerpt:
      "Spain's federation confirmed the definitive squad for the World Cup in Qatar (Doha, November 2-7) on Thursday: Goñi and Marta Ortega make the cut, Salazar misses out in her final year. We break down the catalog rackets of Gutiérrez's eight and Navarro's eight.",
    tags: ["Spain national team", "World Cup", "FIP World Cup", "Squad", "Doha"],
  },
  "davis-cup-2026-final-8-bolonia-clasificados": {
    title: "Davis Cup: the Bologna Final 8 field is set — Czechia knock out the USA and Spain cruise without Alcaraz",
    excerpt:
      "Czechia come from behind to beat the United States in Prague, Auger-Aliassime seals Canada's place at home and Spain sweep Chile without dropping a rubber. The Bologna Final 8 (November 24-29) has its eight teams.",
    tags: ["Davis Cup", "Final 8", "Bologna", "Spain", "Zverev", "Tennis"],
  },
  "davis-cup-2026-italia-chequia-semis-bolonia": {
    title: "Italy survive Korea in the doubles and set up a semi-final with Czechia",
    excerpt:
      "Kwon, the world No. 139, beat Cobolli to force a deciding doubles, where Berrettini and Vavassori saved four set points to send Italy into a fifth straight semi-final. Czechia await on Friday. Today: Germany v Great Britain and Spain v Austria, with Alcaraz in doubt.",
    tags: ["Davis Cup", "Final 8", "Bologna", "Italy", "Czechia", "Spain", "Tennis"],
  },
  "fip-platinum-lyon-2026-palas-favoritos": {
    title: "FIP Platinum Lyon 2026: 300 points that could earn a Finals spot — the rackets of the favourites",
    excerpt:
      "The fourth FIP Platinum of the year starts its main draw in Lyon with 300 Race points on the line toward the Premier Padel Finals in Barcelona. Stupaczuk-Sanz, Di Nenno-Tello and Momo-Campagnolo lead the draw, and Alejandra Salazar defends her title in her final year as a pro.",
    tags: ["FIP Platinum", "Lyon", "Premier Padel Finals", "Stupaczuk", "Salazar", "Padel"],
  },
  "fip-platinum-lyon-2026-octavos-garrido-sanyo-fuera": {
    title:
      "FIP Platinum Lyon 2026: the favourites hit the court in the round of 16 as Garrido-Sanyo fall on their debut",
    excerpt:
      "The first round produced the upset of the tournament: Axelsson-Guichard came from behind to beat Garrido-Sanyo 3-6 6-4 6-4. On Thursday the top four seeds —Stupaczuk-Sanz, Di Nenno-Tello, Momo-Campagnolo and Salazar-Osoro— make their debut in a round of 16 featuring 16 matches from 11:00 at the Palais des Sports de Gerland.",
    tags: ["FIP Platinum", "Lyon", "Round of 16", "Garrido", "Salazar", "Padel"],
  },
  "rotterdam-p2-2026-race-numero-uno-palas": {
    title:
      "Rotterdam P2: the double race for world No. 1 resumes in the Netherlands — the aspirants' rackets",
    excerpt:
      "The CUPRA Rotterdam P2 (September 28 – October 4) restarts Premier Padel with both world No. 1 races at stake: Coello-Tapia (9 titles) against Galán-Chingotto (7) on the men's side, and six titles apiece for Triay-Brea and Josemaría-González on the women's, with Leal-Guerrero arriving fresh off their FIP Platinum Lyon title. Official draw with the top four seeds in each bracket and their rackets in our catalog.",
    tags: ["Premier Padel", "Rotterdam P2", "Tapia", "Coello", "Galán", "Chingotto", "Ranking"],
  },
  "rotterdam-p2-2026-cuadro-final-jornada-1": {
    title:
      "Rotterdam P2: the main draw gets underway — Day 1 matchups and Lamperti one win away",
    excerpt:
      "The CUPRA Rotterdam P2 (Sep 27 – Oct 4, Rotterdam Ahoy) opens its main draw on Tuesday at 18:30: Goñi-Alonso, Tello-Arce and Libaak-Alfonso headline the round of 32, the morning qualifying leaves Lamperti (47) one match from the draw, and Di Nenno-Paquito Navarro debut their partnership with a bye straight to the last 16. The catalog's rackets, inside.",
    tags: ["Premier Padel", "Rotterdam P2", "Lamperti", "Tello", "Libaak", "Goñi"],
  },
  "rotterdam-p2-2026-primera-sorpresa-goni-alonso": {
    title:
      "Rotterdam P2: Montiel-Santigosa pull off the first upset and knock out Goñi-Alonso",
    excerpt:
      "The CUPRA Rotterdam P2 main draw opened with a bang: Montiel-Santigosa eliminated Goñi-Alonso (7-6(9) 6-3) on their debut, while Tello-Arce, Libaak-Alfonso and Lijó-Gil delivered. Today (12:00) the first round wraps up with the debuts of Stupaczuk-Sanz, Leal-Guerrero, Yanguas-Nieto and Momo-Campagnolo, and the women's draw joining in.",
    tags: ["Premier Padel", "Rotterdam P2", "Goñi", "Montiel", "Santigosa", "Stupaczuk", "Leal"],
  },
  "china-open-2026-djokovic-beijing-raquetas": {
    title:
      "Djokovic returns to Beijing after 11 years: a 30-0 fortress record and the racquets of the 2026 China Open",
    excerpt:
      "Novak Djokovic is back at the ATP 500 in Beijing — a city where he has never lost (30-0, six titles in six visits) — and opened his return by beating Borges (6-3, 7-6(2)) in his first match since Wimbledon. Second seed Auger-Aliassime is already out: here are the racquets of the favourites still alive.",
    tags: ["ATP", "China Open", "Djokovic", "Zverev", "Medvedev", "Menšík"],
  },
  "rotterdam-p2-2026-cuartos-libaak-alfonso-premio-envenenado": {
    title:
      "Rotterdam P2: Libaak-Alfonso knock out Leal-Guerrero and earn a quarterfinal date with Tapia-Coello",
    excerpt:
      "Libaak-Alfonso (7-5 3-6 6-4) are the only pair outside the top eight seeds in the Rotterdam P2 quarterfinals, where Tapia-Coello await. All 8 matches today from 10:30 (Red Bull TV and Movistar+): full schedule, round-of-16 results and the catalog rackets of the last eight.",
    tags: ["Premier Padel", "Rotterdam P2", "Libaak", "Alfonso", "Leal", "Guerrero", "Tapia", "Coello"],
  },
  "rotterdam-p2-2026-semifinales-revolucion": {
    title:
      "Rotterdam P2: seeds 2, 3 and 4 fall in the quarters — the semi-finals line-up and the rackets",
    excerpt:
      "Stupa-Sanz beat Galán-Chingotto (6-4 6-4), Yanguas-Nieto beat Augsburger-Lebrón (7-6(0) 6-3) and Momo-Campagnolo came from behind to beat Di Nenno-Navarro (2-6 7-6(1) 7-5): the Rotterdam P2 quarter-finals knocked out three of the top four men's seeds. Today, four semi-finals at the Ahoy from 12:00 on Red Bull TV, with the catalog rackets of the 10 semi-finalists.",
    tags: ["Premier Padel", "Rotterdam P2", "Stupaczuk", "Sanz", "Galán", "Chingotto", "Tapia", "Coello"],
  },
  "rotterdam-p2-2026-dia-de-finales": {
    title:
      "Rotterdam P2 finals day: Ari Sánchez hits 100 career finals and Stupa-Sanz play their first final as a pair",
    excerpt:
      "Sánchez-Ustero beat top seeds Triay-Brea (6-2 6-3) and Ari reached her 100th professional final, the youngest player ever to do it; Josemaría-González chase a seventh title of the year. In the men's draw, Tapia-Coello face Stupa-Sanz, who play their first Premier Padel final together after winning the battle for the top 4 (6-0 6-4 over Yanguas-Nieto). Finals today at the Ahoy from 16:00, with the catalog rackets of the finalists.",
    tags: ["Premier Padel", "Rotterdam P2", "Ari Sánchez", "Andrea Ustero", "Stupaczuk", "Jon Sanz", "Tapia", "Coello"],
  },
  "rotterdam-p2-2026-campeones-coello-tapia-sanchez-ustero": {
    title:
      "Rotterdam P2: Coello-Tapia defend the crown and Ari Sánchez's 100th final ends in victory",
    excerpt:
      "Ari Sánchez and Andrea Ustero beat Josemaría-González 6-4 6-4 for their second consecutive title: Magic Ari won her 100th career final, the youngest player ever to reach that mark. In the men's draw, world No. 1s Tapia-Coello beat Stupa-Sanz 6-3 6-2 to defend their Rotterdam crown and claim a tenth title in 2026.",
    tags: ["Premier Padel", "Rotterdam P2", "Ari Sánchez", "Andrea Ustero", "Tapia", "Coello", "Stupaczuk", "Jon Sanz"],
  },
  "china-open-2026-semifinales-djokovic-record-nadal": {
    title:
      "Djokovic goes 32-0 in Beijing: Nadal's record falls and the semi-finals arrive — the racquets of the 2026 China Open",
    excerpt:
      "The 39-year-old Serb fought past Zverev 4-6, 6-4, 6-4 and now owns the best start to a single event in Open Era men's tennis (leaving Nadal's 31-0 at Roland Garros behind). Today, the semi-finals: Djokovic-Medvedev and De Minaur-Hurkacz, with the catalog racquets of all four.",
    tags: ["ATP", "China Open", "Djokovic", "Medvedev", "Hurkacz", "De Minaur"],
  },
  "china-open-2026-final-djokovic-de-minaur": {
    title:
      "Djokovic-De Minaur: Beijing's 34-0 on the line in the China Open final — Medvedev defaulted and the racquets",
    excerpt:
      "Both of Monday's semi-finals ended early: Medvedev was defaulted for hitting a spectator with a ball while Djokovic led 7-5, 5-3, and Hurkacz retired injured (6-4, 3-2). Today (7 p.m. local, 1 p.m. CEST) the final is played: a seventh Beijing crown, Djokovic's 102nd title and the Race to Turin on the line.",
    tags: ["ATP", "China Open", "Djokovic", "De Minaur", "Medvedev", "Hurkacz"],
  },
  "china-open-2026-djokovic-campeon-102-titulos": {
    title:
      "Djokovic wins his seventh China Open: 102 titles, an eternal 34-0 and De Minaur's retirement",
    excerpt:
      "The Serb takes the Beijing title (7-6[3], 0-1 ret.) after De Minaur retired with an adductor injury following a 67-minute first set without a single break. His first title of 2026, one shy of Federer and unbeaten in Beijing: 34-0. Shanghai starts today without Sinner, who has ended his season.",
    tags: ["ATP", "China Open", "Djokovic", "De Minaur", "Sinner", "Shanghai"],
  },
  "juegos-sudamericanos-2026-primeros-oros-padel": {
    title: "History made: Abud-Dehnike and Vilchez-Mosca win padel's first-ever South American Games gold medals",
    excerpt:
      "Padel debuts as an official sport at the XIII South American Games in Santa Fe 2026 with a sold-out Estadio Invencible in Rafaela: gold for Abud-Dehnike (Paraguay) and Vilchez-Mosca (Argentina) in the discipline's first finals at the event.",
    tags: ["South American Games", "Santa Fe 2026", "Argentina", "Paraguay", "FIP"],
  },
  "germany-p2-2026-octavos-libaak-alfonso-mundial": {
    title:
      "Germany P2: Libaak-Alfonso's World Cup comeback and the top seeds' round-of-16 debuts",
    excerpt:
      "Libaak-Alfonso came from a set down against Leal-Guerrero (3-6, 7-6(2), 7-5) on the same day Argentina announced their Doha World Cup squad, and today they chase the quarterfinals against Solano-Pereyra. All 16 round-of-16 matches (8 men's, 8 women's) start at 09:00 with the debuts of Tapia-Coello, Galán-Chingotto, Lebrón-Augsburger, Stupa-Sanz, Triay-Brea and Sánchez-Ustero, among others: every pairing, the first-round results and the catalog rackets.",
    tags: ["Premier Padel", "Germany P2", "Libaak", "Alfonso", "Tapia", "Coello", "Doha World Cup", "Düsseldorf"],
  },
  "shanghai-masters-2026-segunda-ronda-djokovic-hurkacz": {
    title:
      "Shanghai Masters: Djokovic-Hurkacz, a champions' duel as the second round begins",
    excerpt:
      "Fresh from his 102nd title in Beijing, the Serb faces fellow former champion Hubert Hurkacz (0-8 down in their head-to-head) in Friday's night session. Zverev and Shelton also start their campaigns on a 16-match day; Alcaraz, Medvedev and Fritz wait until Saturday. Plus: Rune fell in the first round and the catalog rackets of the favourites.",
    tags: ["Shanghai Masters", "ATP", "Djokovic", "Hurkacz", "Zverev", "Shelton", "Alcaraz", "Rackets"],
  },
  "shanghai-masters-2026-hurkacz-elimina-djokovic": {
    title: "Hurkacz breaks the 0-8 hoodoo and knocks Djokovic out of the Shanghai Masters",
    excerpt:
      "The Pole, champion in 2023, claimed his first win in nine meetings against the Serb (6-4, 6-3) with 13 aces. Zverev and Shelton also advance on a Friday of upsets —Rublev, Cobolli and Musetti out— while Alcaraz, Medvedev, Fritz and Tsitsipas make their debuts on Saturday.",
    tags: ["Shanghai Masters", "ATP", "Hurkacz", "Djokovic", "Zverev", "Shelton", "Alcaraz", "Rackets"],
  },
  "shanghai-masters-2026-gea-elimina-shelton": {
    title: "Gea knocks out Shelton and Davidovich Fokina ousts Tiafoe: Shanghai loses two American stars",
    excerpt:
      "The 21-year-old Frenchman, ranked 56th, claims his first Top 10 win (7-6(5), 7-6(3)) and will face Mensik in the round of 16; 'Foki' battles past Tiafoe 7-6(4), 4-6, 7-6(6) with match points against him. Zverev, with 19 aces, reaches 60 wins for the season and will play Bublik.",
    tags: ["Shanghai Masters", "ATP", "Gea", "Shelton", "Davidovich Fokina", "Tiafoe", "Zverev", "Rackets"],
  },
  "germany-p2-2026-dia-de-finales": {
    title: "Germany P2 finals day: the Rotterdam rematch and a three-peat on the line",
    excerpt:
      "Tapia-Coello (6-2 6-3 over Lebrón-Augsburger) and Stupa-Sanz (7-6(3) 6-4 over Galán-Chingotto) replay last week's Rotterdam final; in the women's draw, Sánchez-Ustero beat No. 1s Triay-Brea 7-5 3-6 7-5 and meet Calvo-Fernández, who came back from two match points down to beat Josemaría-González (6-4 5-7 7-6(5), 3h07). Finals today at the Castello Düsseldorf from 14:00, with the catalog rackets of the finalists.",
    tags: ["Premier Padel", "Germany P2", "Tapia", "Coello", "Stupaczuk", "Jon Sanz", "Sánchez", "Ustero"],
  },
  "germany-p2-2026-campeones-coello-tapia-calvo-fernandez": {
    title:
      "Germany P2: Coello-Tapia complete the Paris-Rotterdam-Düsseldorf treble and Calvo-Fernández take their revenge",
    excerpt:
      "The world No. 1s beat Stupa-Sanz 6-2 7-6(5) for their 11th title of 2026, a third consecutive one after the Paris Major and Rotterdam; in the women's draw, Calvo-Fernández (6-3 6-0 in 1h08) avenge their Paris Major final loss to Sánchez-Ustero and claim their second title as a pair.",
    tags: ["Premier Padel", "Germany P2", "Tapia", "Coello", "Calvo", "Fernández", "Stupaczuk", "Jon Sanz"],
  },
  "milano-p1-2026-palas-cabezas-de-serie": {
    title:
      "Milano P1 2026: the top seeds debut at the Allianz Cloud and these are their rackets",
    excerpt:
      "The Oysho Milano P1 (October 12-18, Allianz Cloud, €479,068) completes its round of 32 today with the debuts of the top four men's seeds — Tapia-Coello, Galán-Chingotto, Augsburger-Lebrón and Stupa-Sanz. A look at the draw after Tuesday's early scare, and the real rackets of the favourites, all listed in our catalog.",
    tags: ["Premier Padel", "Milano P1", "Tapia", "Coello", "Galán", "Chingotto", "Triay", "Ari Sánchez"],
  },
  "milano-p1-2026-octavos-fortin-galan": {
    title:
      "Milano P1 2026: Galán's fortress and the six champions on round-of-16 day at the Allianz Cloud",
    excerpt:
      "Thursday brings all 15 round-of-16 matches at the Oysho Milano P1 from 9:30, with the women's top four pairs debuting: all six past champions in Milan play on the same day. Galán, with three titles from four finals, defends his court against the breakthrough pair, Gil-Valenzuela.",
    tags: ["Premier Padel", "Milano P1", "Galán", "Chingotto", "Tapia", "Coello", "Triay", "Brea", "Ari Sánchez"],
  },
  "shanghai-masters-2026-octavos-favoritos-fuera": {
    title:
      "Bergs stuns Alcaraz and Shanghai's round of 16 opens without its big favourite: rackets of the survivors as Tsitsipas awaits Medvedev",
    excerpt:
      "The No. 39-ranked Belgian wins 7-5, 7-6(4) against the second seed in the tournament's biggest upset, on a Monday that also took out Fritz, Fils, Lehecka, Tien and defending champion Vacherot. Today: De Minaur–Khachanov, Gea–Mensik, Zverev–Bublik and Davidovich Fokina–Hurkacz; tomorrow: the Tsitsipas–Medvedev meeting.",
    tags: ["Shanghai Masters", "ATP", "Alcaraz", "Bergs", "Zverev", "Tsitsipas", "Round of 16", "Rackets"],
  },
  "shanghai-masters-2026-zverev-semis-jodar-medvedev": {
    title:
      "Shanghai Masters: Zverev reaches the semi-finals; on Friday, Jodar and Medvedev chase the other two",
    excerpt:
      "The German books his third Shanghai semi-final (6-4, 6-4 over De Minaur, with 10 aces) and will face Davidovich Fokina, who advanced after Gea retired injured. Two quarter-finals remain on Friday: Jodar, aged 20, chases the youngest semi-final spot in tournament history; Medvedev, the only former champion left, leads his head-to-head with Paul 4-1.",
    tags: ["Shanghai Masters", "ATP", "Zverev", "Davidovich Fokina", "Jodar", "Medvedev", "Tommy Paul", "Rackets"],
  },
  "shanghai-masters-2026-davidovich-fokina-campeon": {
    title:
      "Shanghai Masters: Davidovich Fokina comes back on Jodar to crown his first Masters 1000",
    excerpt:
      "The Spaniard trailed by a set and a break (1-6, 2-3) but won 1-6, 7-6(5), 6-4 in 2:28 to lift the biggest trophy of his career, his third of the year after Mallorca and Chengdu. A week of escapes: a match point saved against Tiafoe and comebacks against Hurkacz and Zverev. Jodar, 20, narrowly misses the Top 10 and leaves China ninth in the Race to Turin.",
    tags: ["Shanghai Masters", "ATP", "Davidovich Fokina", "Jodar", "Zverev", "Medvedev", "Masters 1000", "Rackets"],
  },
  "world-padel-day-2026-fip-brisbane-2032": {
    title: "World Padel Day: padel gets its own day and sets its sights on Brisbane 2032",
    excerpt:
      "FIP and Premier Padel have officially recognised 20 October as World Padel Day, launching a campaign for padel's inclusion in the Brisbane 2032 Olympics. We break down the numbers behind a sport of 40 million players — and how to pick your first paddle if you're one of the newcomers.",
    tags: ["World Padel Day", "FIP", "Brisbane 2032", "Premier Padel"],
  },
  "kuwait-major-2026-palas-favoritos": {
    title:
      "Kuwait Major 2026: Galán-Chingotto out, Coello-Tapia clear favourites — the contenders' rackets",
    excerpt:
      "The Kuwait Major (October 25-31, Rafa Nadal Academy Kuwait) hands out 2,000 points and €1,044,849 in its first edition as a Major, promoted from P1 after Doha's postponement — and it starts without the injured Galán-Chingotto. Coello-Tapia arrive on a four-title streak, with Lebrón-Augsburger and Stupa-Sanz chasing. All their rackets, in the catalog.",
    tags: ["Premier Padel", "Kuwait Major", "Tapia", "Coello", "Lebrón", "Stupaczuk", "Triay", "Brea", "Ari Sánchez"],
  },
  "atp-500-viena-basilea-2026-alcaraz-djokovic": {
    title:
      "Double ATP 500 week: Alcaraz returns in Vienna, Djokovic chases title No. 103 in Basel — and Wawrinka says goodbye",
    excerpt:
      "Vienna and Basel begin Monday, October 26 with two luxury wild cards: Alcaraz opens against Khachanov (6-0 head-to-head) chasing his fourth title of the year, while Djokovic returns to the event he won in 2009 to pursue the 103rd title that would tie Federer. At home, Stan Wawrinka plays the final tournament of his career. The rackets of all of them, catalogued with real specs.",
    tags: ["ATP 500", "Vienna", "Basel", "Alcaraz", "Djokovic", "Wawrinka", "Zverev", "Shelton"],
  },
  "kuwait-major-2026-jornada-1-resultados": {
    title:
      "Kuwait Major, day 1: comebacks, wild cards on the canvas and the seeds still waiting",
    excerpt:
      "The Kuwait Major men's draw opened with 16 first-round matches and no seeded casualties — the top pairs are still unbeaten until Monday. Rubini-Chozas and Ortega-Axelsson pulled off the comebacks of the day, Kuwait's three wild cards fell heavily and Ruiz-López took out Aguirre-Lijó. Monday brings Stupaczuk-Sanz's debut and the start of the women's draw.",
    tags: ["Premier Padel", "Kuwait Major", "Stupaczuk", "Jon Sanz", "Di Nenno", "Paquito Navarro", "Results"],
  },
  "kuwait-major-2026-sintes-zamora-sorpresa": {
    title:
      "Kuwait Major: Sintes and Zamora take out Momo-Campagnolo and break the draw open — Coello-Tapia and Lebrón-Augsburger debut this Tuesday",
    excerpt:
      "The Kuwait Major's second day delivered its first big casualty: Marc Sintes and Coquito Zamora knocked out eighth seeds Momo González-Campagnolo in three sets. Stupaczuk-Sanz, Di Nenno-Paquito and Guerrero-Leal all won their openers, and the women's draw began with Collombon's exit. Tuesday raises the stakes: Coello-Tapia and Lebrón-Augsburger make their debuts on centre court.",
    tags: ["Premier Padel", "Kuwait Major", "Coello", "Tapia", "Lebrón", "Momo González", "Sintes", "Results"],
  },
  "kuwait-major-2026-bidahorria-riera-favoritas-octavos": {
    title:
      "Kuwait Major: Bidahorria and Riera take out Salazar-Osoro, Coello-Tapia wrap in 54 minutes — the favourites debut today",
    excerpt:
      "The Kuwait Major's third day landed its biggest blow on the women's draw: Julieta Bidahorria and Virginia Riera ousted eighth seeds Salazar-Osoro in over two hours. In the men's debuts, Coello-Tapia signed a 6-3 6-0 in 54 minutes and Lebrón-Augsburger handled comeback artists Belluati-Abud. Wednesday brings the round of 16 with the world's four best women's pairs making their first appearance.",
    tags: ["Premier Padel", "Kuwait Major", "Coello", "Tapia", "Lebrón", "Bidahorria", "Riera", "Round of 16"],
  },
  "kuwait-major-2026-cuartos-libaak-alfonso-reyes": {
    title:
      "Kuwait Major quarter-finals: Libaak and Alfonso do it to Lebrón-Augsburger again, Sintes-Zamora keep dreaming",
    excerpt:
      "The Kuwait Major round of 16 delivered the bomb: Tino Libaak and Gonzalo Alfonso came back on Lebrón-Augsburger (4-6, 7-5, 6-1), the second time this season they knock them out after the Madrid P1. Sintes and Zamora reached a Major quarter-final for the first time. Thursday decides the semi-finalists: the rackets of the eight survivors, catalogued.",
    tags: ["Premier Padel", "Kuwait Major", "Libaak", "Alfonso", "Lebrón", "Coello", "Tapia", "Stupaczuk", "Sintes", "Quarter-finals"],
  },
  "kuwait-major-2026-semifinales-libaak-alfonso-coello-tapia": {
    title:
      "Kuwait Major semi-finals: Libaak and Alfonso, from two upsets to a date with Coello-Tapia",
    excerpt:
      "The Kuwait Major quarter-finals confirmed the revolution: Tino Libaak and Gonzalo Alfonso took down their second big-name victims in 48 hours (Di Nenno-Paquito, 7-6, 6-1) and today they face Coello-Tapia. Three pairs reach a Major semi-final for the first time while the women's top four repeat for the fourth straight tournament: schedule and rackets of the survivors.",
    tags: ["Premier Padel", "Kuwait Major", "Semi-finals", "Libaak", "Alfonso", "Coello", "Tapia", "Tello", "Goñi", "Triay", "Ari Sánchez"],
  },
  "milano-p1-2026-cuartos-galan-lebron": {
    title:
      "Milano P1: quarter-finals without upsets, and a Galán-Lebrón clash of champions in the semis",
    excerpt:
      "The top eight seeds all made it through at the Allianz Cloud. Tapia-Coello took their Pretoria revenge in 59 minutes (6-2 6-2) and chase a fourth straight title against Stupa-Sanz; defending champions Galán and Chingotto face Lebrón and Augsburger. In the women's draw, Triay-Brea meet Sánchez-Ustero again and Calvo-Fernández take on Josemaría-Bea.",
    tags: ["Premier Padel", "Milano P1", "Galán", "Lebrón", "Tapia", "Coello", "Triay", "Brea", "Calvo", "Fernández"],
  },
  "milano-p1-2026-dia-de-finales": {
    title:
      "Milano P1: finals day with a Brussels rematch and the women's No. 1 spot up in the air",
    excerpt:
      "Lebrón and Augsburger came back from 0-6 against Galán-Chingotto (0-6 6-2 6-2) and today meet Tapia-Coello, who chase a fourth straight title after Coello's historic 300th win. In the women's draw, Ari-Ustero's fourth consecutive final against Josemaría-Bea, a rematch of the Rotterdam final, with the ranking lead on the line. Finals today from 15:00 at the Allianz Cloud.",
    tags: ["Premier Padel", "Milano P1", "Tapia", "Coello", "Lebrón", "Augsburger", "Ari Sánchez", "Josemaría", "Bea González"],
  },
  "milano-p1-2026-campeones-tapia-coello-sanchez-ustero": {
    title:
      "Milano P1: Tapia-Coello complete the poker, Ari Sánchez joins the greatest winners of all time",
    excerpt:
      "The world No. 1s came back against Lebrón-Augsburger (4-6 6-3 6-2) to close the European swing with a fourth straight title, their twelfth of 2026. In the women's draw, Ari Sánchez and Andrea Ustero rallied from 2-5 down against Josemaría-Bea (7-6 6-3) for their fifth title of the season: with 58 trophies, Ari now stands alongside Gemma Triay and Alejandra Salazar as the most decorated player in professional women's padel.",
    tags: ["Premier Padel", "Milano P1", "Tapia", "Coello", "Lebrón", "Augsburger", "Ari Sánchez", "Josemaría", "Bea González"],
  },
  "nox-2027-coleccion-17-palas-precios": {
    title:
      "NOX unveils its 2027 collection: 17 rackets, from Tapia's €389.99 Genius to the €124.99 Equation",
    excerpt:
      "The Spanish brand rolls out its '100% Pure Padel' range with five Agustín Tapia Genius models at the top, five Ventus, three Lamperti ML10 Pro Cups and two Equation Advanced rackets. Teardrop, diamond and round shapes; aluminised fibreglass, 12K, 18K Alum faces and HR3/MLD Black EVA cores. A full breakdown of all 17 rackets, their prices and who each one is for.",
    tags: ["NOX", "2027 Rackets", "Agustín Tapia", "Miguel Lamperti", "Launches"],
  },
  "mundial-padel-doha-2026-jornada-1-espana-suecia": {
    title:
      "Doha World Cup, day 1: Spain win 3-0 and 3-0 — but Goñi and Yanguas sound a warning",
    excerpt:
      "Spain opened the World Championships with a perfect day: 3-0 over Sweden in the men's draw and 3-0 over Germany in the women's, where the defending champions dropped only two games. Aimar Goñi's World Cup debut needed a comeback from a set down, while Argentina swept Australia without losing a set. Full results, analysis and the squad's rackets.",
    tags: ["World Cup", "FIP World Cup", "Doha", "Spain", "Argentina", "Coello", "Goñi", "Triay"],
  },
  "mundial-padel-doha-2026-jornada-2-liderato-brasil-emiratos": {
    title:
      "Doha World Cup, day 2: Spain are into the quarter-finals — and today decides who tops the women's group",
    excerpt:
      "Spain made it two clean sweeps in Doha (3-0 over Paraguay and 3-0 over Great Britain) and have their quarter-final place. The defending champions have dropped five games in twelve sets; the men, a single set. Javi Leal, Galán's replacement, won his first point and Germany blew Group A open by beating Brazil. Today: Spain v Brazil (12:00) and Spain v UAE (16:00).",
    tags: ["World Cup", "FIP World Cup", "Doha", "Spain", "Brazil", "Javi Leal", "Tapia", "Argentina"],
  },
  "mundial-padel-doha-2026-cuartos-cruces-y-palas": {
    title:
      "Doha World Cup quarter-finals: the eight ties, Spain's numbers and the rackets that actually win",
    excerpt:
      "The group stage closed with Spain and Argentina unbeaten in both draws and the knockout rounds start today: Sweden and Brazil await the Spanish teams, Germany and Portugal the Argentinians. A breakdown of all eight ties, the numbers behind the two powers, and one equipment detail almost nobody looks at — both world No. 1s play with a teardrop.",
    tags: ["World Cup", "FIP World Cup", "Doha", "Spain", "Argentina", "Tapia", "Coello", "Lebrón"],
  },
  "mundial-padel-doha-2026-semifinales-parejas": {
    title: "Doha semi-finals: the pairings that only exist at a World Cup",
    excerpt:
      "Spain v Portugal and Argentina v Italy in the men's draw, Spain v France and Argentina v Italy in the women's. The quarter-finals gave us Jon Sanz back alongside Coki Nieto, Coello playing next to a debutant and Josemaría finally partnering Bea: the World Cup takes the tour's pairings apart and puts them back together differently.",
    tags: ["World Cup", "FIP World Cup", "Doha", "Spain", "Argentina", "Jon Sanz", "Coello", "Bea González"],
  },
  "mundial-padel-doha-2026-final-espana-campeona": {
    title:
      "Doha 2026: Spain reclaim the world throne against Argentina and complete the double",
    excerpt:
      "Lebrón and Goñi came back, Coello and Coki Nieto closed it out and Spain won their fifth men's World Championship (2-1) four years on. The women won too (2-0) for a seventh straight title. Both finals, and the rackets on court.",
    tags: ["World Cup", "FIP World Cup", "Doha", "Spain", "Argentina", "Coello", "Lebrón", "Goñi", "Triay"],
  },
  "dubai-p1-2026-cuadro-sin-galan-chingotto": {
    title:
      "Dubai P1 2026: the draw opens up without Galán and Chingotto, with Tapia-Coello already crowned No. 1",
    excerpt:
      "The last P1 of the season (November 8-15, Hamdan Sports Complex) starts without the world No. 2 pair: Galán is still recovering and Chingotto is left without a tournament. Tapia-Coello, who sealed the year-end No. 1 in Kuwait with their fifth straight title, lead a draw where the 16 seeds do not debut until Wednesday. In the women's event, Triay-Brea have the throne within reach.",
    tags: ["Premier Padel", "Dubai P1", "Tapia", "Coello", "Galán", "Chingotto", "Lebrón", "Triay", "Brea", "Ari Sánchez"],
  },
  "dubai-p1-2026-duenos-del-torneo": {
    title:
      "Dubai P1 2026: Tapia-Coello chase the treble, Bea González a third title with a third partner",
    excerpt:
      "The last P1 of the season (November 8-15, €479,068) belongs to one pair on the men's side: Coello and Tapia have won both editions played so far. In the women's draw, Bea González has won both too — with Delfi Brea in 2024 and Claudia Fernández in 2025. This year she defends the streak with Paula Josemaría, while Brea-Triay arrive as world No. 1 with a 2,780-point lead in the Race.",
    tags: ["Premier Padel", "Dubai P1", "Tapia", "Coello", "Bea González", "Josemaría", "Triay", "Brea", "Ari Sánchez"],
  },
  "dubai-p1-2026-tapia-coello-baja-cuadro-abierto": {
    title:
      "Dubai P1 2026: Tapia and Coello pull out and the draw loses its top two pairs",
    excerpt:
      "Agustín Tapia is injured and Coello-Tapia have withdrawn from the Dubai P1 before playing a match, a day after Galán and Chingotto also pulled out. The last P1 of the season (€479,068, 1,000 points) is guaranteed a brand-new champion: Lebrón-Augsburger and Stupaczuk-Sanz take over the bill. Draw, Tuesday's results, Wednesday's order of play and the rackets of the new favourites.",
    tags: ["Premier Padel", "Dubai P1", "Tapia", "Coello", "Lebrón", "Stupaczuk", "Di Nenno", "Libaak"],
  },
  "dubai-p1-2026-cuartos-sin-dueno": {
    title:
      "Dubai P1: quarter-finals with no clear owner and only one pair who know how to win in 2026",
    excerpt:
      "The round of 16 took out Yanguas-Nieto and Leal-Guerrero. On Friday, from 09:00 Spanish time and for the first time on Red Bull TV, the quarter-finals of the last P1 of the year take place: of the eight pairs left, only Lebrón and Augsburger have won a Premier Padel event this season. Draw, schedule and rackets.",
    tags: ["Premier Padel", "Dubai P1", "Quarter-finals", "Lebrón", "Augsburger", "Stupaczuk", "Libaak", "Tello", "Triay", "Brea", "Icardo", "Ari Sánchez"],
  },
  "dubai-p1-2026-semifinales-previa-y-numero-uno": {
    title:
      "Dubai P1: a qualifying pair reach the semi-finals and Triay-Brea leave the No. 1 race open",
    excerpt:
      "Abbate and Dal Bianco (world No. 47 and 81, out of qualifying) knock out Momo and Campagnolo and will face Lebrón-Augsburger; De Pascual-Garrido upset Stupaczuk-Sanz. In the women's draw, Icardo and Jensen take out the world No. 1s and the race for the top spot is wide open again. Results, semi-final draw and the rackets of the eight survivors.",
    tags: ["Premier Padel", "Dubai P1", "Semi-finals", "Abbate", "Dal Bianco", "Lebrón", "Augsburger", "Libaak", "Icardo", "Jensen", "Triay", "Brea"],
  },
  "dubai-p1-2026-finales-ineditas-libaak-lebron": {
    title:
      "Dubai P1: two brand-new finals — Libaak-Alfonso take on Lebrón-Augsburger with both Bullpadel rackets in the women's final",
    excerpt:
      "All four semi-finals were done in barely an hour and the last P1 of the year will crown new champions in both draws. Libaak, 21, plays his first final on the tour; across the net, the pair who have already beaten Lebrón-Augsburger twice this season. In the women's draw, Josemaría-Bea defend the No. 2 spot against Calvo-Fernández. Results, schedule and the four finalists' rackets.",
    tags: ["Premier Padel", "Dubai P1", "Final", "Libaak", "Alfonso", "Lebrón", "Augsburger", "Josemaría", "Bea González", "Calvo", "Claudia Fernández"],
  },
  "dubai-p1-2026-campeones-calvo-fernandez-lebron-augsburger": {
    title:
      "Dubai P1: Calvo-Fernández and Lebrón-Augsburger crown the tournament of surprises and close the P1 year",
    excerpt:
      "The Niñas Prodigio won their third title in nine events (7-5, 6-1 over Josemaría-Bea) and Lebrón-Augsburger finally beat Libaak-Alfonso (7-6, 5-7, 6-3) in the last P1 of 2026. The race for No. 1, the calendar left, and the champions' rackets.",
    tags: ["Premier Padel", "Dubai P1", "Calvo", "Claudia Fernández", "Lebrón", "Augsburger", "Libaak", "Bea González", "Josemaría"],
  },
  "atp-finals-2026-turin-zverev-shelton-raquetas": {
    title:
      "ATP Finals 2026: Zverev is Year-End No. 1 and today he meets the one man he has never lost to",
    excerpt:
      "The German collected his Year-End No. 1 trophy on Monday after winning Roland Garros and the US Open, while Alcaraz and Medvedev opened with straight-set wins. Day 3 in Turin: Zverev-Shelton (6-0 in their head-to-head) and Fils-Jodar \u2014 plus the rackets of all eight players, brand by brand and tension by tension.",
    tags: ["ATP Finals", "Turin", "Zverev", "Shelton", "Alcaraz", "Medvedev", "Jodar", "Fils", "Racquets"],
  },
  "atp-finals-2026-turin-dia-4-alcaraz-medvedev": {
    title:
      "Day 4 in Turin: Zverev is into the semi-finals, Fils makes history and Medvedev has his best shot against Alcaraz today",
    excerpt:
      "The World No. 1 sealed his semi-final spot with a 6-2, 7-6(4) win over Shelton and Fils rallied past Jodar, whose body gave out. Today: Alcaraz-Medvedev (14:00) and Cobolli-Tiafoe (20:30), a 16x20 versus 18x19 puzzle on a court that rewards the serve.",
    tags: ["ATP Finals", "Turin", "Alcaraz", "Medvedev", "Zverev", "Shelton", "Fils", "Jodar", "Cobolli", "Tiafoe"],
  },
  "atp-finals-2026-turin-dia-5-aritmetica-semifinales": {
    title:
      "Turin, Day 5: the arithmetic of the semi-finals \u2014 ten scenarios, one spot and four rackets",
    excerpt:
      "Zverev and Alcaraz are already through. The last spot in the John McEnroe Group is decided today by Shelton, Fils and a Jodar who only qualifies by winning 2-0 with Zverev winning 2-0. The ten possible paths, the Shelton-Fils style clash and the verified specs of their rackets.",
    tags: ["ATP Finals", "Turin", "Shelton", "Fils", "Jodar", "Zverev", "Medvedev", "Tiafoe", "Racquets"],
  },
  "atp-finals-2026-turin-shelton-semifinales-alcaraz-resonancia": {
    title:
      "Turin, day 5: Shelton books a semi-final spot, Zverev goes unbeaten and Alcaraz heads for an MRI",
    excerpt:
      "Shelton beat Jodar 7-6(8) 7-5 and Zverev beat Fils 6-4 7-6(6) to close the round robin without dropping a set. The Alcaraz-Shelton semi-final rests on the Spaniard's leg: an MRI on Thursday, a cancelled practice session and a rule that forces him to play Cobolli on Friday.",
    tags: ["ATP Finals", "Turin", "Shelton", "Zverev", "Alcaraz", "Jodar", "Medvedev", "Tiafoe", "Racquets"],
  },
  "atp-finals-2026-semifinales-alcaraz-shelton-zverev-medvedev": {
    title:
      "ATP Finals 2026: Alcaraz-Shelton and Zverev-Medvedev, two semi-finals with the same script",
    excerpt:
      "Alcaraz closed the round robin 3-0 without dropping a set and Medvedev grabbed the last spot with a 6-3 6-4 win over Tiafoe. Saturday's semi-finals in Turin pair the two unbeaten 6-0-in-sets group winners with the two runners-up who already know how to beat them.",
    tags: ["ATP Finals", "Turin", "Alcaraz", "Shelton", "Zverev", "Medvedev", "Semi-finals", "Racquets"],
  },
  "mexico-major-2026-sin-chingalan-cuadro-acapulco": {
    title:
      "No Chingalán in Acapulco: Galán confirms he is out and the Mexico Major draw changes hands",
    excerpt:
      "Galán announced on Saturday that his right hand will not let him play the last Major of the year, so Lebrón-Augsburger move up to second seeds and the top four places change pairs. Four of Acapulco's eight favourites fell before the Aguascalientes Platinum final, and Triay-Brea will settle No. 1 here.",
    tags: ["Premier Padel", "Mexico Major", "Acapulco", "Galán", "Chingotto", "Lebrón", "Augsburger", "Triay", "Premier Padel Finals"],
  },
  "mexico-major-2026-race-ultimas-plazas-acapulco": {
    title:
      "Mexico Major opens with the Race on fire: 50 points and a No. 1 spot on the line in Acapulco",
    excerpt:
      "The GNP Mexico Major (November 23-29, Arena GNP Seguros) starts its main draw today with five men separated by 50 points in the fight for the last Barcelona places, Triay-Brea one final away from the women's No. 1 and Salazar chasing a farewell with no room for error.",
    tags: ["Premier Padel", "Mexico Major", "Acapulco", "Race", "Premier Padel Finals", "Triay", "Delfi Brea", "Alejandra Salazar", "Coki Nieto", "Campagnolo"],
  },
  "mexico-major-2026-acapulco-cuna-del-padel": {
    title:
      "Acapulco, 1969: the Major returns to padel's birthplace with Tapia and Coello chasing all four Majors",
    excerpt:
      "The GNP Mexico Major (23-29 November, Arena GNP Seguros) is played in the same city where Enrique Corcuera built the first padel court in 1969. Tapia and Coello defend the title that sealed their No. 1 in 2024 and 2025, this time with a clean sweep of the Majors on the line, while champion Claudia Fernández defends with a new partner.",
    tags: ["Premier Padel", "Mexico Major", "Acapulco", "Tapia", "Coello", "Claudia Fernández", "Triay", "Padel history"],
  },
  "lamperti-ultimo-baile-acapulco-lucky-loser": {
    title:
      "Lamperti's last dance: from losing in qualifying on two tie-breaks to playing the Acapulco main draw",
    excerpt:
      "Miguel Lamperti, 48, had said 2026 would be his final season. He lost the last qualifying round of the Mexico Major 7-6, 7-6 — then a withdrawal handed him the spot back as a lucky loser. It is his last Premier Padel event.",
    tags: ["Premier Padel", "Mexico Major", "Acapulco", "Miguel Lamperti", "Nox", "ML10"],
  },
  "alejandra-salazar-finals-barcelona-despedida": {
    title:
      "Salazar gets her Barcelona farewell: the legend qualifies for the Finals in her final season",
    excerpt:
      "Caldera and Goenaga's defeat in the Mexico Major quarter-finals mathematically sealed places for Alejandra Salazar and Vero Virseda at the Premier Padel Finals (10-13 December, Palau Sant Jordi). The Madrid native, who announced 2026 would be her last season, will play her final event in Barcelona.",
    tags: ["Premier Padel", "Premier Padel Finals", "Alejandra Salazar", "Barcelona", "Mexico Major", "Bullpadel"],
  },
  "mexico-major-2026-cuatro-billetes-finals-acapulco": {
    title:
      "Four tickets to Barcelona: Sanz, Navarro, Di Nenno and Guerrero are into the Finals",
    excerpt:
      "The Mexico Major round of 32 settled the first half of the Race: Jon Sanz, Paquito Navarro, Martín Di Nenno and Fran Guerrero booked their Premier Padel Finals places (10-13 December, Palau Sant Jordi). Four spots remain, and Javi Leal (73 points out) and Tino Libaak (75) must win their round of 16 in Acapulco.",
    tags: ["Premier Padel", "Mexico Major", "Acapulco", "Premier Padel Finals", "Race", "Jon Sanz", "Paquito Navarro", "Di Nenno"],
  },
  "mexico-major-2026-octavos-coki-nieto-fuera-finals": {
    title:
      "Acapulco shuts the door: Coki Nieto misses the Finals and Leal vs Libaak decides the last ticket",
    excerpt:
      "The Mexico Major round of 16 knocked Coki Nieto, Momo González, Edu Alonso and Aimar Goñi out of the Premier Padel Finals race. In the quarter-finals, Javi Leal and Tino Libaak face each other for the last spot still open, while Ale Salazar needs Triay and Brea to win.",
    tags: ["Premier Padel", "Mexico Major", "Acapulco", "Premier Padel Finals", "Race", "Coki Nieto", "Tino Libaak", "Javi Leal"],
  },
  "mexico-major-2026-lluvia-semis-final-lunes": {
    title:
      "Rain rearranges the Major: semi-finals on Sunday, final on Monday in Acapulco",
    excerpt:
      "Rain forced Premier Padel to move the Mexico Major semi-finals from Saturday to Sunday 29 and push the final to Monday 30. Four matches will settle Libaak's Finals ticket, Triay and Brea's year-end No.1 and Tapia and Coello's Major sweep.",
    tags: ["Premier Padel", "Mexico Major", "Acapulco", "Premier Padel Finals", "Tapia Coello", "Triay Brea", "Tino Libaak"],
  },
  "mexico-major-2026-finales-pleno-majors-josemaria-bea": {
    title:
      "Tapia and Coello complete the Major sweep; Josemaría and Bea land their first Major together",
    excerpt:
      "Coello and Tapia beat Jofre and Esbrí 6-2, 4-6, 6-3 to win the Mexico Major and take all four Majors of 2026: Rome, Paris, Kuwait and Acapulco. Josemaría and Bea González end a 163-day wait (6-4, 6-3 over Calvo and Fernández), while Tello and Arce inherit the last two Barcelona Finals spots.",
    tags: ["Premier Padel", "Mexico Major", "Acapulco", "Tapia Coello", "Josemaría Bea", "Tello Arce", "Premier Padel Finals"],
  },
  "mexico-major-2026-jofre-esbri-final-historica": {
    title:
      "Jofre and Esbrí make history: the 12th seeds reach the Mexico Major final",
    excerpt:
      "Íñigo Jofre and Juanlu Esbrí came back from a set down to beat Alfonso and Libaak (3-6, 7-6, 6-2) and became the lowest-ranked pair ever to reach a Major final. Tapia and Coello chase the sweep; Triay and Brea have already sealed the No. 1 spot.",
    tags: ["Premier Padel", "Mexico Major", "Acapulco", "Jofre Esbri", "Tapia Coello", "Triay Brea", "Premier Padel Finals"],
  },
  "davis-cup-2026-final-italia-espana-dobles": {
    title:
      "Italy win a fourth straight Davis Cup: Alcaraz played twice and the doubles stayed in Bologna",
    excerpt:
      "Musetti came back against Jodar, Alcaraz levelled with his 16th straight win and the doubles decided it: Musetti and Vavassori beat Alcaraz and Granollers 6-2, 7-5. Italy claim a fourth consecutive trophy and Spain are still waiting since 2019.",
    tags: ["Davis Cup", "Final 8", "Bologna", "Italy", "Spain", "Alcaraz", "Musetti", "Jodar", "Tennis"],
  },
  "premier-padel-finals-barcelona-record-asistencia": {
    title:
      "Barcelona's Finals chase the world record: 17,000 fans and an expanded Palau Sant Jordi",
    excerpt:
      "Organisers presented the Qatar Airways Premier Padel Finals (December 10-13) with a stated goal: beating Buenos Aires' 16,920 spectators with an expanded stand at the Palau. Very few tickets remain for the semi-finals and finals.",
    tags: ["Premier Padel", "Premier Padel Finals", "Barcelona", "Palau Sant Jordi", "Tapia", "Coello", "Ari Sánchez", "Carraro"],
  },
  "mexico-major-2026-acapulco-previa": {
    title:
      "Mexico Major 2026 in Acapulco: the year's last Major decides No. 1 and the Barcelona places",
    excerpt:
      "From 23 to 29 November, the Arena GNP Seguros hosts the third GNP Mexico Major with the world's top 100 players. Tapia and Coello are back, Galán's return is uncertain, and Triay-Brea need a semi-final to seal No. 1.",
    tags: ["Premier Padel", "Mexico Major", "Acapulco", "Tapia", "Coello", "Galán", "Triay", "Delfi Brea", "Premier Padel Finals"],
  },
  "dubai-p1-2026-paquito-di-nenno-fuera-octavos": {
    title:
      "Dubai P1 2026: Paquito and Di Nenno fall after a 6-0 first set and the draw loses two of its top four seeds",
    excerpt:
      "Manuel Aragón and Albert Roglán, out of qualifying and ranked 93 and 88 in the world, knocked out the fourth seeds 6-0 4-6 2-6 after an immaculate opening set from the Spaniards. Lebrón and Augsburger survived, Stupaczuk and Sanz went through on a retirement, and Thursday's round of 16 debuts the women's top four: Triay-Brea face their first match point for world No. 1. Results, order of play and rackets.",
    tags: ["Premier Padel", "Dubai P1", "Paquito Navarro", "Di Nenno", "Lebrón", "Stupaczuk", "Triay", "Brea", "Libaak"],
  },
  "galan-chingalan-2027-equipo-nuevo-lesion-mano": {
    title:
      "Galán confirms Chingalán stays together for 2027: a new team and an injury with no return date",
    excerpt:
      "Out of the Kuwait Major, the World Cup and the Dubai P1 with a ligament tear in the fourth finger of his right hand, the Madrid native tells MARCA he will stay with Fede Chingotto in 2027 and that they are building a new structure. Surgery is still on the table and there is no timeline for his return.",
    tags: ["Premier Padel", "Ale Galán", "Chingotto", "Chingalán", "Injury", "World Cup", "Paris Major", "Barcelona Finals"],
  },
  "ari-sanchez-josemaria-vuelven-juntas-2027": {
    title: "Ari Sánchez and Paula Josemaría will play together again in 2027",
    excerpt:
      "MARCA reports the return of the most decorated pair in women's padel (44 titles, 74 finals, 334 wins) a year after their farewell at the Palau. Triay's Achilles rupture triggers four moves in five days: Ari leaves Ustero, Bea signs the Barcelona youngster and Josemaría is left without a partner.",
    tags: [
      "Premier Padel",
      "Transfer market",
      "Ari Sánchez",
      "Paula Josemaría",
      "Andrea Ustero",
      "Bea González",
      "Gemma Triay",
      "2027",
    ],
  },
  "premier-padel-2027-reglas-ranking-21-torneos": {
    title:
      "The FIP ranking will count 21 tournaments in 2027: five new rules and a season of 788 players",
    excerpt:
      "Premier Padel and the FIP have ratified in Barcelona the 2027 rule package — from 22 to 21 counting tournaments, more points in the early rounds and limits on the CUPRA FIP Tour — and wrapped 2026 with 25 tournaments, 788 players from 50 countries and 3 billion views.",
    tags: [
      "Premier Padel",
      "FIP",
      "FIP Ranking",
      "2027 Season",
      "Rules",
    ],
  },
  "padel-brisbane-2032-coi-fuera-listas-abril-2027": {
    title:
      "The IOC leaves padel off its Brisbane 2032 lists, but one door stays open: April 2027",
    excerpt:
      "The IOC Executive Board recommends 38 disciplines and sends 18 more to a comparison for nine places; padel is on neither list. The FIP responds that its route is the four extra sports the Australian organisers can propose, to be decided at the 147th IOC Session (28 April–1 May 2027).",
    tags: [
      "Brisbane 2032",
      "IOC",
      "FIP",
      "Olympic Games",
      "Olympic padel",
    ],
  },
  "premier-padel-2027-calendario-25-torneos": {
    title:
      "Premier Padel 2027 calendar: 25 tournaments, six in Spain and debuts in Abu Dhabi, Munich and Durban",
    excerpt:
      "Premier Padel and the FIP publish the 2027 season: from 15 February in Abu Dhabi to 12 December in Barcelona, with Munich and Durban as new host cities, Ginóbili as Buenos Aires promoter and the Qatar Major back.",
    tags: [
      "Premier Padel",
      "2027 Calendar",
      "FIP",
      "2027 Season",
      "Abu Dhabi",
    ],
  },
  "encordado-y-grips-pala-de-padel": {
    title: "Strings and grips: what you actually replace on a padel racket",
    excerpt:
      "The holes on a padel racket are for air, not strings: the face isn't strung. The three parts that do wear out — safety cord, base grip and overgrip — and how often to touch them.",
    tags: ["Grips", "Stringing", "Maintenance"],
  },
  "niveles-y-estilos-pala-de-padel": {
    title: "Level and style: the two boxes that decide your paddle",
    excerpt:
      "All 154 paddles in the catalogue sorted into four levels and three styles: what each box asks of the spec sheet, which one is empty and how to tell where you fit.",
    tags: ["Levels", "Styles", "Buying guide"],
  },
  "six-kings-slam-2026-riad-alcaraz-djokovic-semifinales": {
    title:
      "Six Kings Slam 2026: Alcaraz, Djokovic, Zverev and Musetti chase the crown in Riyadh",
    excerpt:
      "Musetti came back against Medvedev (7-5, 6-3) and Zverev beat Ruud in a tie-break (7-6(5), 6-3). Alcaraz and Djokovic, exempt from the quarters, arrive fresh for Monday's semi-finals. The six rackets, with specs and prices from the catalogue.",
    tags: [
      "Six Kings Slam",
      "Riyadh",
      "Alcaraz",
      "Djokovic",
      "Zverev",
      "Musetti",
      "Medvedev",
      "Ruud",
      "Tennis",
    ],
  },
  "six-kings-slam-2026-musetti-djokovic-final-riad": {
    title:
      "Six Kings Slam 2026: Musetti and Djokovic concede no break points and reach the final",
    excerpt:
      "Musetti beat Alcaraz 6-4, 7-5 without conceding a single break point; Djokovic did the same to Zverev (6-3, 6-4) in 91 minutes. Wednesday brings an unexpected final in Riyadh and Alcaraz-Zverev for third place.",
    tags: [
      "Six Kings Slam",
      "Riyadh",
      "Musetti",
      "Djokovic",
      "Alcaraz",
      "Zverev",
      "Tennis",
    ],
  },
  "six-kings-slam-2026-final-musetti-djokovic-cara-a-cara": {
    title:
      "Six Kings Slam 2026: Musetti–Djokovic, a 10-1 head-to-head and two HEAD rackets",
    excerpt:
      "The Riyadh final (Wednesday, not before 19:00 CET, Netflix) pits world No. 12 against No. 27. Djokovic has not played since 2 November and leads their head-to-head 10-1; Musetti arrives on five straight singles wins.",
    tags: [
      "Six Kings Slam",
      "Riyadh",
      "Musetti",
      "Djokovic",
      "Netflix",
      "Alcaraz",
      "Tennis",
    ],
  },
  "ginobili-promotor-buenos-aires-p1-2027": {
    title:
      "Manu Ginóbili will promote the Buenos Aires P1: the NBA legend steps into padel",
    excerpt:
      "The four-time NBA champion and Hall of Famer will lead the organisation of the Argentine tournament alongside businessman Gastón Remy on a multi-year deal. Martín Jaite will run production and the Buenos Aires P1 will be played from 10 to 16 May 2027 at Parque Roca.",
    tags: [
      "Premier Padel",
      "Buenos Aires P1",
      "Manu Ginóbili",
      "Argentina",
      "2027 Season",
    ],
  },
};

/**
 * Combina la metadata ES del .mdx con su traducción EN, produciendo un Article
 * bilingüe. Si falta la traducción EN, cae al texto ES (mejor que romper).
 */
function localize(raw: { slug: string } & Record<string, unknown>): Article {
  const slug = raw.slug;
  const en = EN_META[slug];
  return {
    slug,
    title: { es: raw.title as string, en: en?.title ?? (raw.title as string) },
    excerpt: { es: raw.excerpt as string, en: en?.excerpt ?? (raw.excerpt as string) },
    date: raw.date as string,
    author: raw.author as string,
    kind: raw.kind as ArticleKind,
    sport: raw.sport as Sport | "ambos",
    tags: (raw.tags as string[]).map((es, i) => ({ es, en: en?.tags[i] ?? es })),
    readingMinutes: raw.readingMinutes as number,
    relatedProducts: raw.relatedProducts as string[] | undefined,
  };
}

export const ARTICLES: Article[] = [
  localize({ slug: "formas-de-pala-cual-te-toca", ...formasDePala }),
  localize({ slug: "carbono-3k-12k-18k-diferencias", ...carbono }),
  localize({ slug: "palas-iniciacion-que-mirar", ...iniciacion }),
  localize({ slug: "tamis-y-patron-de-cuerdas", ...tamis }),
  localize({ slug: "gama-alta-2025-2026-tendencias", ...gamaAlta }),
  localize({ slug: "mejores-palas-calidad-precio-2026", ...calidadPrecio }),
  localize({ slug: "triay-brea-chingalan-campeones-sudafrica", ...sudafrica }),
  localize({ slug: "london-p1-primer-torneo-londres", ...london }),
  localize({ slug: "malaga-p1-numeros-1-martin-carpena", ...malaga }),
  localize({ slug: "premier-padel-fanatics-acuerdo-licencias", ...fanatics }),
  localize({ slug: "london-p1-2026-campeones-calvo-coello", ...londonCampeones }),
  localize({ slug: "stupaczuk-jon-sanz-nueva-pareja-p1-madrid", ...stupaczukSanz }),
  localize({ slug: "alex-ruiz-ileso-rotura-cristal-fip-gold-san-luis", ...alexRuizCristal }),
  localize({ slug: "madrid-p1-2026-lucha-por-el-numero-uno", ...madridP1 }),
  localize({ slug: "madrid-p1-2026-palas-cuartos-final", ...madridP1Palas }),
  localize({ slug: "us-open-2026-raquetas-cuartos-final", ...usOpenRaquetas }),
  localize({ slug: "paris-major-2026-previa-roland-garros", ...parisMajorPrevia }),
  localize({ slug: "paris-major-2026-dieciseisavos-revancha-chatrier", ...parisMajorDieciseisavos }),
  localize({ slug: "madrid-p1-2026-campeones-chingalan-triay-brea", ...madridP1Campeones }),
  localize({ slug: "alejandra-salazar-despide-madrid-p1", ...aleSalazarDespedida }),
  localize({ slug: "us-open-2026-martes-cuartos-yonex", ...usOpenMartesYonex }),
  localize({ slug: "us-open-2026-semifinales-tiafoe-shelton-yonex", ...usOpenSemifinalesYonex }),
  localize({ slug: "paris-major-2026-cuartos-goni-alonso", ...parisMajorCuartos }),
  localize({ slug: "us-open-2026-final-femenina-blade-vcore", ...usOpenFinalFemenina }),
  localize({ slug: "us-open-2026-final-zverev-gravity-tour", ...usOpenFinalMasculina }),
  localize({ slug: "paris-major-2026-dia-de-finales-coello-tapia-galan-chingotto", ...parisMajorFinales }),
  localize({ slug: "paris-major-2026-campeones-coello-tapia-tetra-sanchez-ustero", ...parisMajorCampeones }),
  localize({ slug: "davis-cup-2026-eliminatorias-raquetas", ...davisCupEliminatorias }),
  localize({ slug: "davis-cup-2026-sabado-decisivo", ...davisCupSabado }),
  localize({ slug: "laver-cup-2026-londres-raquetas", ...laverCupLondres }),
  localize({ slug: "laver-cup-2026-dia-1-jodar-europa-3-1", ...laverCupDia1 }),
  localize({ slug: "laver-cup-2026-domingo-decisivo-europa-7-5", ...laverCupDomingo }),
  localize({ slug: "espana-prelista-mundial-qatar-2026", ...espanaPrelistaMundial }),
  localize({ slug: "espana-convocatoria-mundial-qatar-2026-palas", ...espanaConvocatoriaMundial }),
  localize({ slug: "davis-cup-2026-final-8-bolonia-clasificados", ...davisCupFinal8 }),
  localize({ slug: "davis-cup-2026-italia-chequia-semis-bolonia", ...davisCupSemisBolonia }),
  localize({ slug: "fip-platinum-lyon-2026-palas-favoritos", ...fipPlatinumLyon }),
  localize({ slug: "fip-platinum-lyon-2026-octavos-garrido-sanyo-fuera", ...fipPlatinumLyonOctavos }),
  localize({ slug: "rotterdam-p2-2026-race-numero-uno-palas", ...rotterdamP2Race }),
  localize({ slug: "rotterdam-p2-2026-cuadro-final-jornada-1", ...rotterdamP2Jornada1 }),
  localize({ slug: "juegos-sudamericanos-2026-primeros-oros-padel", ...juegosSudamericanos }),
  localize({ slug: "rotterdam-p2-2026-primera-sorpresa-goni-alonso", ...rotterdamP2Sorpresa }),
  localize({ slug: "china-open-2026-djokovic-beijing-raquetas", ...chinaOpenDjokovic }),
  localize({ slug: "rotterdam-p2-2026-cuartos-libaak-alfonso-premio-envenenado", ...rotterdamP2Cuartos }),
  localize({ slug: "rotterdam-p2-2026-semifinales-revolucion", ...rotterdamP2Semis }),
  localize({ slug: "rotterdam-p2-2026-dia-de-finales", ...rotterdamP2Finales }),
  localize({ slug: "rotterdam-p2-2026-campeones-coello-tapia-sanchez-ustero", ...rotterdamP2Campeones }),
  localize({ slug: "china-open-2026-semifinales-djokovic-record-nadal", ...chinaOpenSemis }),
  localize({ slug: "china-open-2026-final-djokovic-de-minaur", ...chinaOpenFinal }),
  localize({ slug: "china-open-2026-djokovic-campeon-102-titulos", ...chinaOpenCampeon }),
  localize({ slug: "germany-p2-2026-octavos-libaak-alfonso-mundial", ...germanyP2Octavos }),
  localize({ slug: "shanghai-masters-2026-segunda-ronda-djokovic-hurkacz", ...shanghaiSegundaRonda }),
  localize({ slug: "shanghai-masters-2026-hurkacz-elimina-djokovic", ...shanghaiHurkaczDjokovic }),
  localize({ slug: "shanghai-masters-2026-gea-elimina-shelton", ...shanghaiGeaEliminaShelton }),
  localize({ slug: "germany-p2-2026-dia-de-finales", ...germanyP2Finales }),
  localize({ slug: "germany-p2-2026-campeones-coello-tapia-calvo-fernandez", ...germanyP2Campeones }),
  localize({ slug: "shanghai-masters-2026-octavos-favoritos-fuera", ...shanghaiOctavosFavoritosFuera }),
  localize({ slug: "milano-p1-2026-palas-cabezas-de-serie", ...milanoP1Cabezas }),
  localize({ slug: "milano-p1-2026-octavos-fortin-galan", ...milanoP1Octavos }),
  localize({ slug: "shanghai-masters-2026-zverev-semis-jodar-medvedev", ...shanghaiCuartosJodar }),
  localize({ slug: "shanghai-masters-2026-davidovich-fokina-campeon", ...shanghaiDavidovichCampeon }),
  localize({ slug: "milano-p1-2026-cuartos-galan-lebron", ...milanoP1Cuartos }),
  localize({ slug: "milano-p1-2026-dia-de-finales", ...milanoP1Finales }),
  localize({ slug: "milano-p1-2026-campeones-tapia-coello-sanchez-ustero", ...milanoP1Campeones }),
  localize({ slug: "nox-2027-coleccion-17-palas-precios", ...nox2027Coleccion }),
  localize({ slug: "world-padel-day-2026-fip-brisbane-2032", ...worldPadelDay }),
  localize({ slug: "kuwait-major-2026-palas-favoritos", ...kuwaitMajorPalas }),
  localize({ slug: "atp-500-viena-basilea-2026-alcaraz-djokovic", ...atp500ViennaBasel }),
  localize({ slug: "kuwait-major-2026-jornada-1-resultados", ...kuwaitJornada1 }),
  localize({ slug: "kuwait-major-2026-sintes-zamora-sorpresa", ...kuwaitSintesZamora }),
  localize({ slug: "kuwait-major-2026-bidahorria-riera-favoritas-octavos", ...kuwaitOctavosFavoritas }),
  localize({ slug: "kuwait-major-2026-cuartos-libaak-alfonso-reyes", ...kuwaitCuartos }),
  localize({ slug: "kuwait-major-2026-semifinales-libaak-alfonso-coello-tapia", ...kuwaitSemis }),
  localize({ slug: "mundial-padel-doha-2026-jornada-1-espana-suecia", ...mundialDohaDia1 }),
  localize({ slug: "mundial-padel-doha-2026-jornada-2-liderato-brasil-emiratos", ...mundialDohaDia2 }),
  localize({ slug: "mundial-padel-doha-2026-cuartos-cruces-y-palas", ...mundialDohaCuartos }),
  localize({ slug: "mundial-padel-doha-2026-semifinales-parejas", ...mundialDohaSemis }),
  localize({ slug: "mundial-padel-doha-2026-final-espana-campeona", ...mundialDohaFinal }),
  localize({ slug: "dubai-p1-2026-cuadro-sin-galan-chingotto", ...dubaiP1Cuadro }),
  localize({ slug: "galan-chingalan-2027-equipo-nuevo-lesion-mano", ...galanChingalan2027 }),
  localize({ slug: "dubai-p1-2026-duenos-del-torneo", ...dubaiP1Duenos }),
  localize({ slug: "dubai-p1-2026-tapia-coello-baja-cuadro-abierto", ...dubaiP1TapiaBaja }),
  localize({ slug: "dubai-p1-2026-paquito-di-nenno-fuera-octavos", ...dubaiP1Octavos }),
  localize({ slug: "dubai-p1-2026-cuartos-sin-dueno", ...dubaiP1Cuartos }),
  localize({ slug: "dubai-p1-2026-semifinales-previa-y-numero-uno", ...dubaiP1Semis }),
  localize({ slug: "dubai-p1-2026-finales-ineditas-libaak-lebron", ...dubaiP1Finales }),
  localize({ slug: "dubai-p1-2026-campeones-calvo-fernandez-lebron-augsburger", ...dubaiP1Campeones }),
  localize({ slug: "mexico-major-2026-acapulco-previa", ...mexicoMajorPrevia }),
  localize({ slug: "atp-finals-2026-turin-zverev-shelton-raquetas", ...atpFinalsDia3 }),
  localize({ slug: "atp-finals-2026-turin-dia-4-alcaraz-medvedev", ...atpFinalsDia4 }),
  localize({ slug: "atp-finals-2026-turin-dia-5-aritmetica-semifinales", ...atpFinalsDia5 }),
  localize({ slug: "atp-finals-2026-turin-shelton-semifinales-alcaraz-resonancia", ...atpFinalsShelton }),
  localize({ slug: "atp-finals-2026-semifinales-alcaraz-shelton-zverev-medvedev", ...atpFinalsSemis }),
  localize({ slug: "mexico-major-2026-sin-chingalan-cuadro-acapulco", ...mexicoMajorSinChingalan }),
  localize({ slug: "mexico-major-2026-race-ultimas-plazas-acapulco", ...mexicoMajorRace }),
  localize({ slug: "mexico-major-2026-acapulco-cuna-del-padel", ...mexicoMajorCuna }),
  localize({ slug: "premier-padel-finals-barcelona-record-asistencia", ...finalsBarcelonaRecord }),
  localize({ slug: "lamperti-ultimo-baile-acapulco-lucky-loser", ...lampertiUltimoBaile }),
  localize({ slug: "alejandra-salazar-finals-barcelona-despedida", ...salazarFinalsBarcelona }),
  localize({ slug: "mexico-major-2026-cuatro-billetes-finals-acapulco", ...mexicoMajorBilletes }),
  localize({ slug: "mexico-major-2026-octavos-coki-nieto-fuera-finals", ...mexicoMajorOctavos }),
  localize({ slug: "mexico-major-2026-lluvia-semis-final-lunes", ...mexicoMajorLluviaSemis }),
  localize({ slug: "mexico-major-2026-jofre-esbri-final-historica", ...mexicoMajorJofreEsbriFinal }),
  localize({ slug: "davis-cup-2026-final-italia-espana-dobles", ...davisCupFinalItalia }),
  localize({ slug: "mexico-major-2026-finales-pleno-majors-josemaria-bea", ...mexicoMajorFinalesPleno }),
  localize({ slug: "premier-padel-finals-2026-cuadros-cuartos", ...finalsCuadros }),
  localize({ slug: "premier-padel-finals-2026-guia-sesiones-horarios", ...finalsGuiaSesiones }),
  localize({ slug: "rcc-padel-league-lebron-augsburger-150000-euros", ...rccPadelLebron }),
  localize({ slug: "finals-barcelona-2026-despedidas-brea-tello-arce", ...finalsDespedidas }),
  localize({ slug: "triay-rotura-tendon-aquiles-finals-barcelona-2026", ...triayAquiles }),
  localize({ slug: "premier-padel-finals-2026-semifinales-sabado", ...finalsSemifinales }),
  localize({ slug: "premier-padel-finals-2026-final-domingo-record-17448", ...finalsFinalDomingo }),
  localize({ slug: "premier-padel-finals-2026-lebron-augsburger-campeones", ...finalsCampeonesLebron }),
  localize({ slug: "ari-sanchez-josemaria-vuelven-juntas-2027", ...ariJosemariaReunion }),
  localize({ slug: "premier-padel-2027-reglas-ranking-21-torneos", ...reglasRanking2027 }),
  localize({ slug: "padel-brisbane-2032-coi-fuera-listas-abril-2027", ...padelBrisbane2032 }),
  localize({ slug: "premier-padel-2027-calendario-25-torneos", ...calendario2027 }),
  localize({ slug: "encordado-y-grips-pala-de-padel", ...encordadoGrips }),
  localize({ slug: "niveles-y-estilos-pala-de-padel", ...nivelesEstilos }),
  localize({ slug: "six-kings-slam-2026-riad-alcaraz-djokovic-semifinales", ...sixKingsSlam }),
  localize({ slug: "ginobili-promotor-buenos-aires-p1-2027", ...ginobiliBuenosAires }),
  localize({ slug: "six-kings-slam-2026-musetti-djokovic-final-riad", ...sixKingsSlamFinal }),
  localize({ slug: "six-kings-slam-2026-final-musetti-djokovic-cara-a-cara", ...sixKingsSlamCaraACara }),
].sort((a, b) => b.date.localeCompare(a.date));

export function getArticle(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}

/** Artículos que mencionan un producto concreto. */
export function getArticlesForProduct(productId: string): Article[] {
  return ARTICLES.filter((a) => a.relatedProducts?.includes(productId));
}

export function getArticlesBySport(sport: Sport): Article[] {
  return ARTICLES.filter((a) => a.sport === sport || a.sport === "ambos");
}

/**
 * Guías y noticias viven en secciones distintas.
 *
 * Guías = contenido perenne de ayuda a la compra. Los análisis entran aquí
 * porque un análisis de material sigue sirviendo meses después, a diferencia de
 * una novedad, que caduca.
 */
export const GUIDE_KINDS: ArticleKind[] = ["guia", "analisis"];

export function isGuide(article: Article): boolean {
  return GUIDE_KINDS.includes(article.kind);
}

/** Artículos de la sección /guias, del más reciente al más antiguo. */
export function getGuides(): Article[] {
  return ARTICLES.filter(isGuide);
}

/** Artículos de la sección /noticias (novedades de actualidad). */
export function getNews(): Article[] {
  return ARTICLES.filter((a) => !isGuide(a));
}

/**
 * URL de un artículo según su sección y locale. Centralizado aquí para que
 * ningún enlace del sitio pueda apuntar a la sección equivocada.
 */
export function articleHref(article: Article, locale: Locale): string {
  const base = isGuide(article) ? `/guias/${article.slug}` : `/noticias/${article.slug}`;
  return localePath(locale, base);
}

/** Ruta interna (sin locale) de un artículo, según su sección. */
export function articleBasePath(article: Article): string {
  return isGuide(article) ? `/guias/${article.slug}` : `/noticias/${article.slug}`;
}

const KIND_LABEL: Record<Locale, Record<ArticleKind, string>> = {
  es: { guia: "Guía", analisis: "Análisis", novedad: "Novedad" },
  en: { guia: "Guide", analisis: "Review", novedad: "News" },
};

/** Etiqueta humana del tipo de artículo, en el locale dado. */
export function kindLabel(kind: ArticleKind, locale: Locale): string {
  return KIND_LABEL[locale][kind];
}

const MESES: Record<Locale, string[]> = {
  es: [
    "enero", "febrero", "marzo", "abril", "mayo", "junio",
    "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre",
  ],
  en: [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ],
};

/**
 * Formato manual: `toLocaleDateString` puede diferir entre Node y el navegador.
 * ES: «22 de julio de 2026». EN: «July 22, 2026».
 */
export function formatArticleDate(iso: string, locale: Locale): string {
  const [y, m, d] = iso.split("-");
  if (locale === "en") {
    return `${MESES.en[Number(m) - 1]} ${Number(d)}, ${y}`;
  }
  return `${Number(d)} de ${MESES.es[Number(m) - 1]} de ${y}`;
}
