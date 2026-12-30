# PalaComparer — Backlog de mejoras nocturnas

> Este documento es el contrato del cron **"PalaComparer — Mejora nocturna diaria"** (01:00 UTC).
> Cada noche se implementa UNA tarea, se verifica, se marca y se pushea. Mario revisa los
> cambios en GitHub y en producción (Vercel hace deploy automático al hacer push).

## Protocolo (para el agente nocturno)

0. **Actualidad primero** — ANTES del backlog, buscar qué hay EN CURSO: torneos de tenis y
   pádel (Grand Slams, Premier Padel, FIP, ATP) y grandes historias de menos de una semana.
   Si hay un torneo importante en marcha → la tarea de esa noche es contenido ORIGINAL y
   ACTUAL sobre él (ver sección 📰 Actualidad abajo). Si no hay nada relevante → ir al paso 1.
1. `git pull` antes de tocar nada.
2. Leer este archivo y elegir la **PRIMERA tarea sin marcar** (checkbox sin `[x]`). Los
   items etiquetados `🔝 PRIORIDAD ESTA SEMANA` van antes que el resto de la lista.
3. Si no queda ninguna → proponer e implementar una mejora nueva, añadiéndola al backlog
   (y esa es la de esa noche).
4. Verificación SIEMPRE obligatoria:
   - `npm run build` debe pasar sin errores.
   - `npm run check:translations` debe pasar (textos nuevos → ES + EN).
   - Cambio visual → screenshot en `docs/screenshots/<fecha-YYYY-MM-DD>-<slug>.png`,
     commiteado con la mejora (se ve desde GitHub web).
5. Datos reales o nada: sin precios, modelos, jugadores ni noticias inventados. Si un dato
   no se puede verificar, no se pone. (Norma de oro de Mario.)
6. Marcar `[x]` con la fecha y un resumen de una línea. Commit + push enfocado
   (`feat(ui): ...`, `feat(jugadores): ...`, `feat(data): ...`, `feat(seo): ...`, `fix: ...`).
7. Si no se puede terminar → REVERTIR (`git checkout -- .`) y reportar qué falló y por qué.
   Nunca commitear código roto.

## Notas permanentes

- Las palas las añade el **cron de palas** (cada 2 noches a las 03:00) y las noticias de
  agenda el **cron de noticias** (lunes a las 04:00). El cron nocturno NO las crea, salvo
  contenido de **actualidad por Regla 0** (torneo grande en curso). Si se detecta un hueco,
  añadir nota al final del backlog, no implementarlo.
- **Cron de palas — palas de convocados al Mundial sin ficha (2026-09-25)**: Yanguas (LÕK
  Maxx Hype Gen 2 2026), Coki Nieto (Kuikma PR Hybrid Carbon 12K, su primera firma tras
  dejar Babolat en ene-2026) y Aimar Goñi (Nox; modelo propio AG10 apunta a 2027). Sin
  verificar todavía: Josemaría, Ustero, Martina Calvo, Claudia Fernández y Marta Ortega.
- Las páginas de jugador se generan solas desde el campo `player` de los productos
  (`src/data/players.ts`, soporta nombres compartidos "A / B" o "A, B, C" desde
  2026-09-04). El catálogo tiene ~122 productos.
- El repo usa **Next.js con breaking changes**: leer `node_modules/next/dist/docs/`
  antes de escribir código si hay dudas (aviso en `AGENTS.md`).
- Repo: github.com/mariete77/palacomparer · Dominio: www.palacomparer.com
- El modelo del agente no tiene visión: verificar lo visual con píxeles/DOM/estilos
  (skills de verificación sin visión), no con screenshots oculares.

---

## Backlog

### 📰 Actualidad (contenido original y actual)

Hechos verificados a 2026-12-10 (para la noche del 10 → 11 dic): **Delfi Brea pasó por quirófano**.
La nº1 del mundo confirmó en sus redes la operación de su **tobillo derecho**, decidida con su equipo
médico al volver del México Major de Acapulco, tras meses de lesiones «cíclicas y crónicas», dolor,
consultas, infiltraciones y desgaste mental; frase suya: «El dolor, a días, era demasiado» (Padel
Addict, 9-dic, citando sus redes). Con Triay cerró 2026 como **número uno por segundo año consecutivo**
y con **siete títulos** (redbull.com). **Maxi Arce confirmó la separación de Juan Tello**: «El Máster
Final será nuestro último torneo juntos», con agradecimiento público a Tello (Padel Addict, 9-dic).
su mejor resultado de 2026 juntos: **final del Major de Kuwait**, perdida ante Coello y Tapia, tras
sus primeras semifinales de la temporada. Escenario 2027 **sin anuncio oficial**: Arce apunta a Javi
Leal y Tello a Fran Guerrero — no darlo por hecho. **Resultados del jueves 10, verificados**: Coello/
Tapia 6-1, 6-2 a Paquito/Di Nenno en 64 min; Stupaczuk/Sanz 6-2, 6-4 a Yanguas/Guerrero (1h48);
Josemaría/Bea remontaron a Alonso/Guinart (6-0 y 6-2 tras ceder el primer set); Triay/Salazar se
retiraron con 3-2 y **Triay, rotura del tendón de Aquiles derecho** (ver noche del 11 → 12).

Hechos verificados a 2026-12-11 (para la noche del 11 → 12): **Gemma Triay rompió el tendón de Aquiles
de la pierna derecha** en el partido de cuartos del jueves ante Araújo/Ortega, con **3-2** en el primer
set y ~25 minutos jugados, al fallar el apoyo en una bandeja. Salió ayudada, volvió **con muletas** al
homenaje de Salazar. Las pruebas (ecografía + resonancia) confirman la rotura —adelantado por
@veintediezpadel y publicado por Padel Addict el 11-dic—; **operación en los próximos días y sin plazo
oficial de recuperación**. Con Brea ya operada del tobillo derecho (9-dic), **las dos integrantes de la
pareja número uno pasan por quirófano con días de diferencia**. Semifinales ya fijadas para el sábado
12: Josemaría/Bea – Ortega/Araújo (F) y Coello/Tapia – Stupaczuk/Sanz (M). Cuartos del viernes 11:
13:00 Icardo/Jensen – Sánchez/Ustero y Lebrón/Augsburger – Arce/Tello; 17:00 Calvo/Fernández –
Osoro/Virseda y Alfonso/Libaak – Galán/Chingotto (vuelta de Galán tras la lesión de mano).
**Hecho en la noche del 12 → 13**: resultados verificados de los cuatro cuartos del viernes (Lebrón/
Augsburger 6-4 7-6 a Arce/Tello en 1h39; Galán/Chingotto 6-0 6-2 a Alfonso/Libaak en 1h01; Icardo/
Jensen 6-4 3-6 6-4 a Ari Sánchez/Ustero en 2h27; Calvo/Fernández 6-1 6-0 a Osoro/Virseda en 1h08) y
previa de las cuatro semifinales con el orden de juego oficial → `premier-padel-finals-2026-semifinales-sabado`.
**Pendiente para la noche del 14 (01:00 UTC)**: campeones de las dos finales del domingo 13 (Perlamita –
Calvo/Fernández, 16:15; Coello/Tapia – Lebrón/Augsburger, después) y si Coello/Tapia cierran con 15 títulos.
**No publicar rumores de parejas 2027** (hay piezas de «nuevas parejas» circulando): sin anuncio
oficial, no entra.

Hechos verificados a 2026-12-13 (finales del domingo, para la noche del 14 → 15 dic): **Lebrón/Augsburger
ganan las Finals 7-5, 6-7 y 7-6 a Coello/Tapia en 2h45** (2h46 en La Vanguardia y El Nacional; sets 2 y 3
sin breaks; Coello/Tapia salvaron bola de partido en el TB del segundo, que ganaron 8-6 —detalle de
Flashscore—). **Josemaría/Bea 6-4 y 6-2 a Calvo/Fernández en 1h37**: octavo título del año, uno más que
los siete de Triay/Brea, y cierran como segunda pareja del Tour. Bronce: **Galán/Chingotto 7-5 6-4 a
Stupaczuk/Sanz** (despedida con victoria de su entrenador Jorge Martínez, Galán con molestias en el brazo
derecho) e **Icardo/Jensen 6-3 6-1 a Ortega/Araújo**; los dos partidos, 91 min, y 600 puntos FIP para el
tercero. **Augsburger, 22, el campeón más joven de unas Finals**; Lebrón, primer título de Finals de la
era Tour y **43 títulos** (Bola Pádel; igualó los 42 de Sanyo tres semanas antes). **Coello/Tapia se quedan
en 14 títulos** (no baten su récord de 2024) y reciben el **trofeo de nº1 del ranking FIP**. **56.000
espectadores** en la semana (17.448 el sábado). Homenaje a Salazar. **Ojo**: la ficha «Campeones» de
premierpadel.com/tournaments-detail/premier-padel-finals-3 muestra a Galán/Chingotto e Icardo/Jensen
(terceros) — no usarla como marcador de campeones.

Hechos verificados a 2026-12-17 (para la noche del 17 → 18 dic): **Premier Padel y la FIP ratificaron
el 11 de diciembre en Torre Melina (Barcelona)** el paquete de reglas para 2027 acordado en Roma en
junio, que entra en vigor el **1 de enero de 2027** (nota oficial padelfip.com, 11-dic): el FIP Ranking
pasa de **22 a 21 torneos computables**; **suben los puntos FIP en las primeras rondas** de Major, P1 y
P2; los **cuadros de clasificación masculinos se igualan a los femeninos**; nuevos **límites en el CUPRA
FIP Tour** (Gold: top 4 fuera y del 5.º al 16.º solo con wild card; Silver: top 24 masc. / top 20 fem.;
Bronze: top 50 masc. / top 40 fem.) y solo se podrán jugar **dos torneos FIP la misma semana con la misma
pareja** (puntos = media). Temporada 2026: **25 torneos, más de 2.300 partidos, 788 jugadores de 50
países**, >3.000 M de visualizaciones en redes, >4 M de seguidores, 26 M de visitas web, primeros torneos
en Londres, Pretoria y Valencia, exhibiciones en Singapur y la Ópera de Sídney, **~1,7 M € a jugadoras**;
2027: **derechos audiovisuales propios**, Red Bull TV a Francia/Bélgica/Países Bajos/Polonia,
**calendario sin publicar** («próximamente»), 115 federaciones y grupo de trabajo FIP-jugadores (premios,
calendario, logotipos). Sin torneo en curso: la temporada Premier Padel cerró el 13-dic y el Next Gen ATP
Finals el mismo día (Landaluce campeón).

- [x] **Actualidad Six Kings Slam 2026 — la final: Musetti–Djokovic, un 10-1 en el cara a cara y dos raquetas HEAD (2026-12-30)**: artículo ES+EN `six-kings-slam-2026-final-musetti-djokovic-cara-a-cara` (kind novedad, 6 min, 4 relatedProducts: head-speed-mp-2026, head-boom-mp-2026, head-gravity-tour-zverev-2026, head-radical-mp-auxetic). Regla 0: el **Six Kings Slam** sigue en curso (final el miércoles 30, no antes de 19:00 CET, ANB Arena, solo Netflix) y la noche del 29 publicó la crónica de las semifinales, así que la tarea era la previa de la final. Ángulo propio: **los dos finalistas son los dos peor clasificados del cuadro (12.º y 27.º)**, después de que Musetti eliminase al campeón de las ATP Finals y Djokovic al nº1 del año —los dos se juegan el bronce a las 17:30—; **el cara a cara completo (11 partidos, 10-1)** con tabla de los 11 cruces y los dos últimos muy apretados (Atenas 2025, 4-6 6-3 7-5 tras ir Musetti un set arriba; AO 2026, dos sets arriba 6-4 6-3 y retirada en el 1-3 por el aductor); **el 2026 de Djokovic** (21-10, único título el China Open 102 ante De Miñaur, derrotas ante Hurkacz en Shanghái 4-6 3-6, Struff en Basilea 6-7(4) 7-5 7-6(5) e Hijikata —desde la previa, 83.º— en París 6-2 3-6 3-6; sin clasificarse para las ATP Finals, primer año en 21 sin cuartos de un Masters 1000, 12.º con 2.940 pts, 56 días sin competir desde el 2-nov); **la racha de Musetti** (33-15, nº5 el 12-ene, 27.º al cierre con 1.785 pts; Lyon a finales de octubre salvando 4 puntos de partido en la semi ante Cobolli y ganando la final a Fritz; 7-6(5) 6-2 al nº1 Zverev en París, su 2ª victoria ante un nº1; última derrota el 13-nov con Fritz en Estocolmo 6-4 6-2 en 63 min; cinco individuales seguidos: Hong, Menšík y Jódar en la Davis + Medvedev 7-5 6-3 y Alcaraz 6-4 7-5 en Riad; abre 2027 en Hong Kong); **la final 100 % HEAD con dos moldes** (Speed MP 2026: 100 in², 315 g, 16x19, RA 60, balance 330, SW 329, 279,95 € vs Boom MP 2026: 100 in², 312 g, 16x19, RA 61, balance 325, SW 316, 259,95 €, con las notas honestas de que ninguno juega la de tienda —Speed pro stock y Extreme Tour PT 348.1 pintada de Boom Pro— y de que la Boom figura con Coco Gauff; la Speed, «con especificaciones distintas» según él) y el premio (1,5 M$ por jugar + 4,5 M$ al campeón, raqueta de oro, sin puntos ATP; Sinner 2024 y 2025, las dos a Alcaraz). Callout con horarios. Bronce: Alcaraz **8-6** con Zverev tras la final de Turín (6-2 7-6(7), 22-nov) y la molestia en la rodilla derecha de Alcaraz. Verificación: `npm run build` OK, `check:translations` OK (179 productos), /es y /en a 200, 1 H1 + 6 H2 de contenido, tablas de 720 px en escritorio y **342 px** en móvil (11 y 2 filas), `scrollWidth = clientWidth` a 390 y 1440 en ES y EN con 0 elementos desbordados, 6 enlaces a `/producto/` y 3 a `/jugadores/` por locale, 5/5 imágenes con naturalWidth > 0 tras scroll completo, único 404 el `_vercel/insights` local, artículo primero en `/es/noticias`. Screenshots `docs/screenshots/2026-12-30-six-kings-final-es.png` (1080×1462) y `-movil.png` (390×3200). Fuentes: Tennishead/Yahoo (cara a cara completo 10-1, racha de Musetti, 3-3 de Djokovic), Wikipedia «2026 Novak Djokovic tennis season» (21-10, 102 títulos, 12.º), Yahoo «Every player Djokovic has lost to in 2026» (10 derrotas ante 10 jugadores, 21 años sin cuartos de M1000), ESPN/ATPTour (China Open a De Miñaur, final de las ATP Finals Alcaraz 6-2 7-6(7) a Zverev y 7-6 en el cara a cara antes de la final → 8-6), statsnext/tennistonic (Musetti 33-15, nº5 el 12-ene, resultados de la Davis), repubblica/ilmattino (Musetti-Medvedev 7-5 6-3 salvando un punto de set), ATP Tour (Musetti baja en Roland Garros y Wimbledon por el recto femoral; derrota con Van Assche 5-7 6-3 4-6; Estocolmo 6-4 6-2 en 63 min), Netflix Tudum (horarios y «sin coste extra» para suscriptores), OA Sport/tennistonic (Musetti abre 2027 en Hong Kong), tenniswatcher (rodilla de Alcaraz). **Pendiente para la noche del 31 → 1 ene (01:00 UTC)**: la final se juega hoy a las 19:00 CET, después de este cron; toca la crónica del campeón y del bronce con dos fuentes (si los marcadores no cuadran, sin el set dudoso). Y el 1 de enero arranca la United Cup en Perth y Sídney, primer torneo de 2027 (España, en el grupo F en Sídney, con Argentina; comprobar el tercer rival antes de publicar).

- [x] **Actualidad Six Kings Slam 2026 — Musetti y Djokovic no ceden ni una bola de break: final inédita en Riad (2026-12-29)**: artículo ES+EN `six-kings-slam-2026-musetti-djokovic-final-riad` (kind novedad, 5 min, 5 relatedProducts: babolat-pure-aero-98-2026, head-speed-mp-2026, head-gravity-tour-zverev-2026, head-boom-mp-2026, babolat-pure-aero-2026). Regla 0: el **Six Kings Slam** sigue en curso (final el miércoles 30 en el ANB Arena, solo Netflix) y la noche del 28 publicó la previa de semifinales, así que la tarea era la crónica de las semis del lunes 28. Ángulo propio: **los dos ganadores no concedieron ni una bola de break** — Musetti a Alcaraz (6-4, 7-5; 11 juegos al saque, 10 de 54 puntos perdidos con el servicio, 4 aces, 0 dobles faltas, 80 % con el segundo saque vs 48 % de Alcaraz y solo 3 de 15 puntos del español con la segunda bola; breaks en el 1-1 y en el 5-5 del segundo) y Djokovic a Zverev (6-3, 6-4 en 91 min; break en el 2-1 tras dos ventajas y en el primer juego del segundo tras un 40-15 del alemán) — más el cambio de material que desveló Djokovic («la raqueta es la misma, pero las especificaciones son distintas; quiero que me ayude un poco más»), su defensa del nº1 («es número uno por algo; ganó dos Grand Slam»), la previa del miércoles (17:30 Alcaraz-Zverev por el tercer puesto; no antes de 19:00 la final) y el recuerdo del cuarto del Open de Australia 2026, donde Musetti se retiró con dos sets a favor (6-4, 6-3 y 1-3, aductor). Callout con la aritmética del premio de Musetti (2.047.889 $ en premios del Tour en 2026; 1,5 M$ ya garantizados; 6 M$ si gana, casi el triple de su temporada) y tabla de las tres raquetas de los semifinalistas con ficha (Alcaraz Pure Aero 98, Djokovic Speed MP 2026, Zverev Gravity Tour Zverev 2026) más la nota honesta de que Musetti (Boom Pro pintada sobre Extreme Tour PT 348.1 pro stock) no tiene ficha. Verificación: `npm run build` OK, `check:translations` OK, /es y /en a 200, 1 H1 + 4 H2 de contenido, 2 tablas de 720 px en escritorio y **342 px** en móvil, `scrollWidth = clientWidth` a 390 y 1440 en ES y EN, 10 enlaces a `/producto/` (3 a `/jugadores/`) por locale, 6/6 imágenes con naturalWidth > 0 tras scroll completo, 0 errores de consola salvo `_vercel/insights` local, artículo primero en `/es/noticias`. Screenshots `docs/screenshots/2026-12-29-six-kings-final-es.png` (1080×1950) y `-movil.png` (390×3200). Fuentes: Tennis Majors (dos crónicas del 28-dic con estadísticas, citas de Musetti y Djokovic y el dato del equipo), Sky Sports (primera victoria en individuales de Musetti ante Alcaraz desde 2022, 91 min, cita «It's great to be back…»), atptour.com y ausopen.com (cuarto del AO 2026: 6-4, 6-3, 1-3 y retirada), sport.es y puntodebreak (horarios del miércoles). **Pendiente para la noche del 30 → 31 (01:00 UTC)**: la final se juega el miércoles 30 a las 19:00 CET, después del arranque del cron → esa noche toca previa de la final (o backlog) y el resultado queda para la noche del 31.

- [x] **Actualidad Six Kings Slam 2026 — Riad ya tiene semifinales: Musetti remonta y Zverev pasa en el desempate (2026-12-28)**: artículo ES+EN `six-kings-slam-2026-riad-alcaraz-djokovic-semifinales` (kind novedad, 5 min, 6 relatedProducts: babolat-pure-aero-98-2026, babolat-pure-aero-2026, head-speed-mp-2026, head-gravity-tour-zverev-2026, tecnifibre-tfight-305s-2025, head-boom-mp-2026). Regla 0: el **Six Kings Slam** está en curso (27-30 dic, ANB Arena de Riad, solo por Netflix) y es la última cita del calendario 2026; la temporada de pádel cerró el 13-dic y el calendario 2027 ya tiene pieza (25-dic). Ángulo propio: la jornada de cuartos contada por lo que deja el cuadro — byes de Alcaraz y Djokovic (los dos con más Grand Slam), las dos bajas de última hora (Fritz y De Miñaur → Musetti y Ruud), la remontada de Musetti ante Medvedev (iba 4-1, cedió el 5-4 y cerró 7-5; Medvedev no le gana desde Cincinnati 2023, ESPN), el desempate de Zverev (7-6(5) y 6-3), el formato y el dinero (6 M$ y raqueta de oro de 250.000 $, 1,5 M$ garantizados, sin puntos ATP) y **tabla de las cuatro raquetas del catálogo** con specs y PVP (Alcaraz Pure Aero 98, Djokovic Speed MP 2026, Zverev Gravity Tour Zverev 2026, Medvedev TFight 305S) más la nota honesta de que Musetti (Boom Pro pintada sobre Extreme Tour PT 348.1 pro stock) y Ruud no tienen ficha. Semifinales del lunes 28: 17:30 Alcaraz-Musetti (7-1 ATP), no antes de 19:00 Djokovic-Zverev (Djokovic no pierde desde las semis del AO 2025, cuando se retiró). Verificación: `npm run build` OK, `check:translations` OK, /es y /en a 200, 1 H1 + 5 H2 de contenido, 2 tablas (720 px escritorio / **342 px** móvil), `scrollWidth = clientWidth` a 390 y 1440 en ES y EN, 12 enlaces a `/producto/`, 7/7 imágenes cargadas, 0 errores de consola salvo `_vercel/insights` local, /es/noticias a 200. Screenshots `docs/screenshots/2026-12-28-six-kings-es.png` (1080×1950) y `-movil.png` (390×3200). Fuentes: MARCA (14-oct aplazamiento por los ataques hutíes; 24-nov Sinner operado; 22-dic Musetti y Ruud; calendario y Netflix), ESPN (marcadores, minuto a minuto de Musetti-Medvedev, H2H Djokovic-Zverev, byes), ATP (cara a cara 7-1 Alcaraz-Musetti), Sofascore (ranking ATP: Alcaraz 3º, Musetti 27º), Wikipedia (ANB Arena 8.000 asientos, 1,5 M$ garantizado, sin puntos ATP), Skysports/ESPN 2024 y 2025 (finales Sinner-Alcaraz 6-7(5) 6-3 6-3 y 6-2 6-4).

- [x] **Actualidad pádel 2027 — el calendario ya está publicado: 25 torneos, seis en España y estreno en Abu Dabi, Múnich y Durban (2026-12-25)**: artículo ES+EN `premier-padel-2027-calendario-25-torneos` (kind novedad, 6 min, 8 relatedProducts: bullpadel-hack-05-2027, bullpadel-xplo-02-2027, nox-at10-pro-cup-hard-2027, bullpadel-elite-02-2027, bullpadel-pearl-2027, bullpadel-flow-2027, bullpadel-wonder-2027, siux-diablo-elite-2027). Regla 0: el 22-dic Premier Padel y la FIP publicaron el calendario 2027 (historia de 3 días, sin torneo en curso). Ángulo propio y distinto de la pieza del 17-dic (las cinco reglas del ranking, que decía «calendario sin publicar»): **el mapa completo de la temporada** — tabla de las 24 pruebas del gráfico oficial con fechas, país y categoría; los cinco cambios respecto a 2026 (Abu Dabi abre y cae Riad, vuelve el Qatar Major, Múnich hereda el P2 alemán en el SAP Garden con el aforo de 3.000 a 11.000, Durban sustituye a Pretoria, Málaga pasa a septiembre); los seis torneos de España; **análisis propio: 21 resultados computables sobre 24 pruebas → solo se pueden descartar tres**, con los tramos comprimidos (Málaga-Róterdam-Milán seguidos del 20 sep al 10 oct; Durban–FIP World Cup Pairs–Dubái del 25 oct al 14 nov); las otras tres citas internacionales (FIP Intercontinental Cup en Portugal, Juegos Europeos de Estambul y FIP World Cup Pairs en Kuwait); y tabla de 8 palas 2027 con jugador y PVP. Transparencia: el comunicado dice 25 torneos en 16 países pero el gráfico lista 24 del tour (10 P1, 9 P2, 4 Major + Finals) y Premier Padel no explica la cuenta → dicho en el artículo. **Corrección en la pieza del 17-dic (ES+EN)**: el callout «Lo que queda por confirmar» pasa a «Actualización: el calendario ya está publicado» con enlace a la nueva, y la frase «no es el calendario, que sigue sin publicarse» se matiza. Verificación: `npm run build` OK, `check:translations` OK (176 productos), /es y /en a 200, 1 H1 + 6 H2 de contenido, 2 tablas de 720 px en escritorio y **342 px en móvil con scrollWidth = clientWidth** en ES y EN, `scrollWidth = clientWidth` a 390 y 1440, 22 enlaces a `/producto/` por locale, 15/15 imágenes con naturalWidth > 0 tras scroll completo, 0 errores de consola propios, artículo primero en `/es/noticias`. Screenshots `docs/screenshots/2026-12-25-calendario-2027-{es-desk,en-desk,es-movil}.png`. Fuentes: nota oficial Premier Padel/FIP del 22-dic (vía miamipremierpadel.com, comunicado íntegro con citas de Sugden y Carraro), premierpadel.com/es/tournaments (ficha Abu Dhabi P1 15–21 feb 2027), actupadel.com 22-dic (tabla de las 24 pruebas con fechas y recuento 10 P1 / 9 P2 / 4 Major / Finals, aviso de que la cuenta de 25 no se explica), estadodeportivo.com 23-dic (lista con fechas, Málaga 20–26 sep, Intercontinental Cup 24–30 may, World Cup Pairs Kuwait 1–7 nov), sport.es y cope.es 22–23 dic. **Conflictos de fuentes no resueltos y por eso omitidos**: año de la última edición de la FIP World Cup Pairs en Kuwait (el comunicado dice 2024, Actu Padel dice noviembre 2025) → el artículo no cita año; ciudad de las Finals (Estadio Deportivo dice Palau Sant Jordi, el comunicado no lo dice) → solo «Barcelona»; Gastón Remy como copromotor del Buenos Aires P1 (solo Actu Padel) → solo se cita a Ginóbili.

- [x] **Actualidad pádel 2027 — las cinco reglas que estrena el ranking FIP (2026-12-17)**: artículo
  ES+EN `premier-padel-2027-reglas-ranking-21-torneos` (kind novedad, 6 min, 8 relatedProducts:
  babolat-viper-3-1-2027-juan-lebron, siux-fenix-pro-black-2027, bullpadel-neuron-02-edge-2027,
  bullpadel-vertex-05-2027, head-speed-pro-x-2027-fran-guerrero, head-gravity-pro-2027-andrea-ustero,
  nox-ventus-attack-12k-xtrem-aimar-goni-2027, adidas-arrow-hit-2027). Ángulo propio: la ratificación de
  Barcelona contada como **aritmética del ranking y puertas de acceso** — las cinco medidas (21 torneos,
  puntos en primeras rondas, cuadros previos igualados, tabla de límites del CUPRA FIP Tour, doble
  inscripción solo con la misma pareja) + la temporada 2026 en cifras + 2027 (derechos audiovisuales
  propios, Red Bull TV, calendario aún sin publicar) + camino olímpico + sección de catálogo con las
  **36 palas 2027 del catálogo (20 con jugador, de 124,90 € a 399,90 €)** y ocho modelos con precio real.
  Sin cifras de puntos detalladas: la tabla oficial de puntos 2027 no se pudo leer limpia → no se cita.
  Verificación: `npm run build` OK, `check:translations` OK (172 productos), /es y /en a 200, 1 H1 + 6 H2
  de contenido, 3 tablas de 720 px en escritorio y 342 px en móvil, `scrollWidth = clientWidth` a 390 y
  1440 en ES y EN, 22 enlaces a `/producto/`, 15/15 imágenes con naturalWidth > 0 tras scroll completo,
  0 errores de consola, JSON-LD Article + BreadcrumbList. Screenshots
  `docs/screenshots/2026-12-17-reglas-2027-{es,en,movil}.png`. Fuentes: padelfip.com nota del 11-dic
  (ratificación, cifras 2026, 2027, citas de Maxi Sánchez Agüero, Morel y Gruber-Gil Lopez),
  premierpadel.com nota de Roma (10-jun, detalle de límites FIP Tour y regla de doble inscripción).

- [x] **Actualidad Premier Padel Finals — la crónica de las finales: Lebrón y Augsburger destronan a los
  número uno (2026-12-14)**: artículo ES+EN `premier-padel-finals-2026-lebron-augsburger-campeones` (kind
  novedad, 6 min, 8 relatedProducts: babolat-viper-3-1-2027-juan-lebron, siux-fenix-pro-black-2027,
  head-extreme-motion-2026, bullpadel-pearl-2027, head-coello-pro-2026, nox-at10-genius-18k-2026,
  bullpadel-wonder-2027, babolat-air-viper-2026). Ángulo propio y distinto de las siete piezas previas de
  Barcelona (23-nov presentación/récord; 5-dic cuadros; 9-dic guía; 10-dic despedidas; 11-dic Aquiles de
  Triay; 12-dic previa de semifinales; 13-dic jornada de finales): **el cierre del curso contado por lo que
  cambia en el palmarés** — los cuatro resultados del domingo con minutos, los dos desempates y los cero
  breaks de los sets 2 y 3, el primer título de Finals de Lebrón (43 títulos, Bola Pádel), Augsburger como
  campeón más joven con 22 y el cruce del Mundial de Doha cinco semanas antes, Coello/Tapia en 14 (sin
  batir su récord) y con el trofeo de nº1 de la FIP, el octavo título de Perlamita por delante de
  Triay/Brea, el bronce y la despedida de Jorge Martínez, y una tabla con **las cuatro palas de los
  campeones** (cuatro marcas, 240-389,95 €). Verificación: `npm run build` OK, `check:translations` OK
  (171 productos), /es y /en a 200, 1 H1 + 8 H2 de contenido, 2 tablas de 342 px, `scrollWidth =
  clientWidth` a 390 px en ES y EN, 18 enlaces a `/producto/` por locale, 15/15 imágenes con
  naturalWidth > 0 tras scroll completo, artículo primero en `/es/noticias`. Screenshots
  `docs/screenshots/2026-12-14-campeones-finals.png` (1440×7259) y `-movil.png` (390×3200). Fuentes:
  premierpadel.com (nota del 13-dic: marcadores, 2h45, citas de Lebrón y Augsburger, 14 títulos, 600
  puntos, 56.000), Bola Pádel (43 títulos, las cinco finales del año y el cruce del Mundial), Flashscore
  (TB del segundo set 8-6 y los 91 min de los dos bronces), La Vanguardia / El Nacional / Estadio Deportivo
  (2h46, sin breaks en el segundo set y el detalle del brazo de Galán).

- [x] **Actualidad Premier Padel Finals — la jornada de las finales: récord de 17.448, tres bolas de
  partido y las ocho palas (2026-12-13)**: artículo ES+EN
  `premier-padel-finals-2026-final-domingo-record-17448` (kind novedad, 6 min, 8 relatedProducts:
  head-coello-pro-2026, nox-at10-genius-18k-2026, babolat-viper-3-1-2027-juan-lebron,
  siux-fenix-pro-black-2027, head-extreme-motion-2026, bullpadel-pearl-2027, babolat-air-viper-2026,
  bullpadel-wonder-2027). Ángulo propio y distinto de las seis piezas previas de Barcelona (23-nov
  presentación/récord; 5-dic cuadros; 9-dic guía; 10-dic despedidas; 11-dic Aquiles de Triay; 12-dic
  previa de semifinales): **el cierre del torneo contado desde el material de los ocho finalistas** —
  resultados verificados de las cuatro semifinales (Coello/Tapia 7-5 3-6 7-5 con **tres bolas de partido
  salvadas**; Lebrón/Augsburger 4-6 6-4 6-2 en 2h18, segunda remontada seguida a los nº2 tras el 0-6 de
  Milán; Josemaría/Bea 7-5 6-1 en 1h38; Calvo/Fernández 6-3 6-3 en 1h40), el **récord de 17.448
  espectadores en una jornada** (superaba los 16.920 de Buenos Aires), las dos finales con su contexto
  (tercera final seguida Perlamita–Calvo/Fernández, 4-4 en el cara a cara 2026, 14.ª final del año y
  empatadas a 7 títulos con Triay/Brea; Golden Boys–Leburger por 11.ª vez con 9-2 y 15 títulos si ganan)
  y **cinco marcas y cuatro modelos 2027 entre los ocho finalistas**, con precios reales del catálogo
  (240 € la Extreme Motion de Josemaría → 389,99 € el AT10 de Tapia). Además se añadió el campo `player`
  a `head-extreme-motion-2026` (**Paula Josemaría**) y `babolat-air-viper-2026` (**Martina Calvo**): sus
  páginas `/jugadores/paula-josemaria` y `/jugadores/martina-calvo` ya devuelven 200 (no existían y las
  dos juegan la final). Palas asignadas con tres seguimientos independientes de material (StudyPadel,
  Padel Addict, RankingPalas). Verificación: `npm run build` OK (728 páginas), `check:translations` OK
  (170 productos), /es y /en a 200, 1 H1 + 7 H2 de contenido en los dos idiomas, 3 tablas (720 px en
  escritorio, **342 px en móvil con scrollWidth = clientWidth** en ES y EN), 22 enlaces a `/producto/`,
  15/15 imágenes con naturalWidth > 0 tras scroll completo, sin fugas de español en /en. Screenshots
  `docs/screenshots/2026-12-13-final-domingo-finals.png` (1440×7011 → 1080×1950, 624 KB) y
  `-movil.png` (540×1168, 276 KB). Fuentes: premierpadel.com (nota del 12-dic con los cuatro marcadores,
  duraciones, 17.448 y el orden de juego del domingo), MARCA/Mundo Deportivo (7-5 3-6 7-5 y las tres
  bolas de partido), actu-padel (cara a cara y contexto de las parejas).

- [x] **Actualidad Premier Padel Finals — semifinales del sábado: el 12-1 de Calvo/Fernández, la vuelta
  de Galán y siete marcas en pista (2026-12-12)**: artículo ES+EN
  `premier-padel-finals-2026-semifinales-sabado` (kind novedad, 6 min, 8 relatedProducts: head-coello-pro-2026,
  nox-at10-genius-18k-2026, siux-electra-pro-it-26-2026, drop-shot-axion-attack-2-0-2026,
  babolat-viper-3-1-2027-juan-lebron, siux-fenix-pro-black-2027, adidas-metalbone-2026,
  bullpadel-neuron-02-edge-2027). Ángulo propio y distinto de las cinco piezas previas de Barcelona
  (23-nov presentación/récord; 5-dic cuadros/palas; 9-dic guía; 10-dic despedidas; 11-dic Aquiles de
  Triay): **la jornada de semifinales contada por el desgaste y el material** — los ocho cuartos con
  marcador y minutos (64 / 1h48 / 1h39 / 1h01 y 2h27 / 1h08 / 「casi dos horas」 / 5 juegos), el 12-1 de
  Calvo y Fernández frente al 147-68 de minutos con Icardo/Jensen, los dos sets sin ceder de Coello/Tapia
  (12-3) y Galán/Chingotto (12-2), la vuelta de Galán a los dos meses con 6-0 6-2 en 61 min y racha de
  siete puntos, y una tabla con las ocho palas de los semifinalistas (**siete marcas**: Head, Nox, Siux
  ×2, Drop Shot, Babolat, Adidas, Bullpadel; **tres ya con colección 2027**). Verificación: `npm run build`
  OK, `check:translations` OK (170 productos), /es y /en a 200, 1 H1 + 5 H2 de contenido, 4 tablas
  (342 px, todas scrollWidth = clientWidth), `scrollWidth = clientWidth` a 390 px en ES y EN, 27 enlaces
  a `/producto/`, 15/15 imágenes con naturalWidth > 0 tras scroll completo, artículo primero en
  `/es/noticias`. Screenshot `docs/screenshots/2026-12-12-semifinales-finals.png` (1440×2600 → 1080 px,
  614 KB). Fuentes: **orden de juego oficial FIP del sábado 12** (PDF, publicado 11-dic 21:00), AS
  11-dic 18:07 (marcadores del viernes, 61 min de Galán, 2h27 de Icardo/Jensen, 1h08 de Calvo/Fernández,
  16.920 → 17.000 espectadores), VibrandoPadel 11-dic (remontada de Josemaría/Bea, entrenamiento del
  miércoles con Salazar/Triay, 64 min de Coello/Tapia vía nota del 10-dic).

- [x] **Actualidad Premier Padel Finals — Triay rompe el Aquiles: las dos número uno, al quirófano
  (2026-12-11)**: artículo ES+EN `triay-rotura-tendon-aquiles-finals-barcelona-2026` (kind novedad,
  5 min, 4 relatedProducts: bullpadel-elite-02-2027, bullpadel-flow-2027, siux-valkiria-pro-2027,
  adidas-crossit-light-2026). Ángulo propio y distinto de las cuatro piezas previas de Barcelona
  (23-nov presentación/récord; 5-dic cuadros/palas; 9-dic guía de sesiones; 10-dic despedidas): el
  **parte médico confirmado** y lo que significa —cómo se rompió (3-2, bandeja, muletas en el homenaje
  de Salazar), las dos número uno operadas en la misma semana, los resultados verificados del jueves,
  las dos semifinales ya fijadas, los cuatro cuartos del viernes y una tabla de las seis palas de los
  que siguen. Verificación: `npm run build` OK; /es y /en a 200; 1 H1 + 6 H2 de contenido; 3 tablas de
  342 px; `scrollWidth = clientWidth` a 390 px en ES y EN; 8 enlaces a `/producto/` (4 únicos) por
  locale; 4/4 fotos de producto con 200 + image/png; sin componentes en crudo; /en sin fugas de texto
  ES; artículo primero en `/es/noticias`. Screenshot `docs/screenshots/2026-12-11-triay-aquiles.png`
  (1440×1000, 516 colores en muestra 80×60, 186 KB, fondo rgb(242,244,247)). Fuentes: Padel Addict
  11-dic (diagnóstico y crónica), Analistas Padel 10-dic 21:39 (marcadores y semifinales), Sport
  10-dic 21:37 (6-1/6-2 de Coello-Tapia en 64 min; 6-2/6-4 de Stupa-Sanz), Actu Padel 10-dic (horarios
  y bajas). Ojo: **no citar el marcador exacto del primer set de Josemaría/Bea** — Actu Padel publica
  «3-6» y Analistas «6-7» (desempate); en el artículo se cuenta solo la remontada con 6-0 y 6-2.

- [x] **Actualidad Premier Padel Finals — las despedidas: Brea pasa por quirófano y Tello y Arce se
  separan (2026-12-10)**: artículo ES+EN `finals-barcelona-2026-despedidas-brea-tello-arce` (kind
  novedad, 5 min, 4 relatedProducts: bullpadel-vertex-05-woman-2026, bullpadel-vertex-05-2027,
  bullpadel-flow-2027, bullpadel-elite-02-2027). Ángulo propio y distinto de las tres piezas previas
  de Barcelona (23-nov presentación/récord; 5-dic cuadros/palas; 9-dic guía de sesiones): **las tres
  despedidas de la semana** — la operación de Brea y lo que movió en el cuadro (entra Osoro, vuelve
  Triazar), el último torneo de Tello y Arce con su cuarto de final del viernes ante Lebrón/Augsburger
  y la retirada de Salazar el jueves — más una sección de material con las **cuatro palas de las
  protagonistas** (Vertex 05 Woman 350-360 g, Vertex 05 2027 365-375 g, Flow 2027, Elite 02 2027), las
  cuatro Bullpadel, y la mención honesta de que Arce sigue sin ficha en el catálogo. Verificación:
  `npm run build` OK, `check:translations` OK (169 productos), /es y /en a 200, 1 H1 + 5 H2 de
  contenido, 8 enlaces a `/producto/` por locale, 1 tabla a 342 px, `scrollWidth = clientWidth` a 390
  px en ES y EN, /es/jugadores/delfi-brea a 200, artículo primero en `/es/noticias`. Screenshot
  `docs/screenshots/2026-12-10-finals-despedidas.png` (1440×1000, 518 colores en muestra 80×60, 177 KB,
  fondo claro rgb(242,244,247) y titular legible). Fuentes: padeladdict 9-dic (operación de Brea y
  separación de Tello/Arce), redbull.com preview 7-dic (siete títulos de Triay/Brea, número uno),
  premierpadel.com (fechas y sede). Ojo: **no repetir** la frase del artículo del 5-dic sobre las «dos
  Finals ganadas por Salazar en el Palau» sin re-verificar — el palmarés de las Finals Premier Padel
  (2024 Josemaría/Ari, 2025 Bea/Claudia) no lo respalda.

Hechos verificados a 2026-12-09 (para la noche del 9 → 10 dic): las **Premier Padel Finals arrancan el
jueves 10** en el Palau Sant Jordi (10-13 dic, tercera edición seguida). **Horarios de sesión (CET)**:
jue 10 a las 13:00 y 17:00 (cuartos, dos partidos por turno), vie 11 a las 13:00 y 17:00 (cuartos),
sáb 12 a las 11:00 (las cuatro semifinales), dom 13 a las 11:00 el tercer puesto y a las 13:00 las
finales (Red Bull / FIP). **Cuartos con turno** (cuadro oficial FIP del 3-dic, vía scud.life):
masculino — Coello/Tapia (1)-Paquito/Di Nenno (6) jue 17:00; Stupaczuk/Sanz (4)-Guerrero/Yanguas (5)
jue 13:00; Lebrón/Augsburger (3)-Arce/Tello (8) vie 13:00; Galán/Chingotto (2)-Alfonso/Libaak (7) vie
17:00. Femenino — Josemaría/Bea (1)-Alonso/Guinart (7) jue 13:00; Triay/Salazar (4)-Araújo/Ortega (5)
jue 17:00; Fernández/Calvo (3)-Osoro/Virseda (8) vie 17:00; Ari/Ustero (2)-Icardo/Jensen (6) vie
13:00. **Puntos FIP**: 1.500 / 900 / 600 / 400 / 270 (el tercero suma 200 más que el cuarto). **Bolsa**:
600.000 € confirmados por la FIP (300.000 por cuadro, igual que 2025); reparto de 2025 por jugador:
campeón 52.500 €, finalista 30.000, semifinalista 13.500. **TV**: Red Bull TV gratis desde cuartos en
244 países; socio en España, Movistar Plus+ (web oficial de Premier Padel). **Datos**: Coello/Tapia
18.820 puntos de Race, 14 títulos de 19 finales y los cuatro Majors; Galán 11.980 y sin competir desde
el Milano P1; Paquito 4.522 y Di Nenno 4.295. Nadie ha ganado dos veces las Finals (2024 Nieto/Sanz,
2025 Coello/Tapia). **Pendiente para la noche del 10 → 11**: resultados de los cuatro cuartos del
jueves (Coello/Tapia-Paquito/Di Nenno y Triay/Salazar-Araújo/Ortega en el turno de 17:00) — crónica
con marcadores verificados en premierpadel.com / padelscore / puntazospadel, nunca de memoria.

- [x] **Actualidad Premier Padel Finals — guía turno a turno: horarios en España, dónde verlas y el
  partido de cada sesión (2026-12-09)**: artículo ES+EN
  `premier-padel-finals-2026-guia-sesiones-horarios` (kind novedad, 6 min, 6 relatedProducts:
  nox-at10-genius-18k-2026, head-coello-pro-2026, adidas-metalbone-2026, bullpadel-elite-02-2027,
  bullpadel-flow-2027, bullpadel-pearl-2027). Ángulo propio y distinto de las dos piezas previas de
  Barcelona (23-nov: presentación y récord de asistencia; 5-dic: cuadros y palas de los clasificados):
  **la guía de consumo del torneo** — las siete sesiones con hora peninsular, los ocho cuartos
  ordenados por turno, un partido señalado en cada sesión, la tabla de puntos FIP con el tercer
  puesto, la bolsa de 600.000 € con el reparto de 2025 como referencia, dónde verlo (Red Bull TV
  gratis + Movistar Plus+) y las seis palas de los favoritos. Verificación: `npm run build` OK,
  /es y /en a 200, 1 H1 + 6 H2 de contenido, 4 tablas de 342 px, `scrollWidth = clientWidth` a 390 px
  en ES y EN, 0 componentes en crudo, 0 dobles prefijos, 12 enlaces a `/producto/` por locale,
  6/6 fotos de producto sirviendo 200 con content-type de imagen, artículo primero en `/es/noticias`.
  Screenshot `docs/screenshots/2026-12-09-finals-guia-sesiones.png` (1280×900, 1.783 colores únicos,
  154 KB, texto oscuro sobre fondo claro y píxeles oscuros en todas las bandas). Fuentes: padelfip.com
  (nota oficial del 2-dic: horarios, 1.500 puntos, 244 países, Red Bull TV), redbull.com (preview
  7-dic: sesiones con hora, star point, 15.200 espectadores, 14 títulos de 19 finales), scud.life
  (cuadro oficial con día y turno de cada cuarto, entradas), padelspeak (tabla FIP 1500/900/600/400/270
  y puntos de Race), sport.es 8-dic (bolsa 600.000 € y reparto de 2025), premierpadel.com/wheretowatch
  (Movistar Plus+ como socio en España).

Hechos verificados a 2026-12-05 (para la noche del 4 → 5 dic): **sorteo de las Premier Padel Finals**
(Barcelona, Palau Sant Jordi, 10-13 dic; arranca en cuartos, 8 parejas por cuadro; campeones 1.500
puntos FIP; Major 2.000, P1 1.000). **Cuadros publicados** (FIP/Premier Padel, crónicas de Padel
Addict 3-dic y El Neverazo): masculino — Coello/Tapia vs Paquito/Di Nenno; Stupaczuk/Sanz vs
Guerrero/Yanguas; Lebrón/Augsburger vs Arce/Tello; Galán/Chingotto vs Alfonso/Libaak. Femenino —
Josemaría/Bea vs Ale Alonso/Guinart; Triay/Salazar vs Araújo/Ortega; Fernández/Calvo vs Virseda/
Osoro; Ari/Ustero vs Icardo/Jensen. **Bajas y ajustes**: Delfi Brea (nº1 del año) causa baja por
lesión y no fuerza; entra Aranza Osoro (17.ª de la Race), que deja a Salazar y pasa a jugar con
Virseda; **Triay y Salazar vuelven a jugar juntas** (último torneo de Salazar; frase suya:
«Triazar is back»). Galán, que no compite desde el Milano P1 (rotura ligamentosa del 4.º dedo,
mano derecha), aparece en el cuadro. Yanguas y Guerrero se clasificaron individualmente; sus parejas
habituales (Coki Nieto, Javi Leal) quedaron fuera del top 16. **Trampa detectada y corregida**: el
callout del artículo del 23-nov (`premier-padel-finals-barcelona-record-asistencia`) afirmaba que las
Finals «no reparten puntos», y es falso: los campeones suman 1.500. Ojo con reutilizar datos de
artículos propios sin re-verificar.

- [x] **Actualidad Premier Padel Finals — los cuadros de Barcelona: Triazar vuelve, Yanguas estrena
  pareja y Galán llega a tiempo (2026-12-05)**: artículo ES+EN
  `premier-padel-finals-2026-cuadros-cuartos` (kind novedad, 6 min, 6 relatedProducts:
  head-coello-pro-2026, nox-at10-genius-18k-2026, bullpadel-elite-02-2027, bullpadel-flow-2027,
  adidas-metalbone-2026, bullpadel-neuron-02-edge-2027). Ángulo propio y distinto del artículo del
  23-nov (que iba de la presentación y el récord de asistencia): **los ocho cruces con las palas del
  catálogo** — tablas de cuartos masculino y femenino, los tres movimientos del sorteo (baja de Brea
  y entrada de Osoro, reencuentro Triay-Salazar, vuelta de Galán) y dos tablas de material con las
  **22 fichas verificadas de los 32 clasificados** (peso, precio y lectura de marcas: 8 Bullpadel, 4
  Siux, 3 adidas, 3 NOX), más los 10 nombres sin ficha anotados para el cron de palas. **Corrección
  incluida**: el callout del artículo del 23-nov decía que las Finals no reparten puntos; ahora dice
  1.500 para el ranking FIP (ES y EN). Verificación: `npm run build` OK, `check:translations` OK (166
  productos), /es y /en a 200, 1 H1 + 5 H2 de contenido, 12 enlaces a `/producto/` por locale (6
  únicos), 0 componentes en crudo, 0 dobles prefijos, `scrollWidth = clientWidth` a 390 px en ES y
  EN, las 4 tablas a 342 px (sin desbordar), 6/6 fotos de producto sirviendo 200 con content-type de
  imagen (en headless las lazy no se piden: pasa igual en artículos ya publicados, no es del
  contenido). Screenshot `docs/screenshots/2026-12-05-finals-cuadros-barcelona.png` (1280×900, 6.229
  colores únicos, 153 KB, 5,67 % de píxeles oscuros en la zona del titular). Fuentes: padeladdict
  (cuadros y clasificados), elneverazo (baja de Brea, frase de Salazar), espn/radiomitre (lesión de
  Brea), studypadel y tennistonic (1.500 puntos), premierpadel.com (fechas y sede).

Hechos verificados a 2026-12-02 (para la noche del 2 → 3 dic): **finales del México Major jugadas en
la noche del lunes 30 en Acapulco**. Masculina: **Coello/Tapia 6-2 4-6 6-3 a Jofre/Esbrí** (segundo
set perdido con break en el 7.º juego; en el tercero los 12.ª cabezas de serie llegaron a ir 2-1 con
break; 57 golpes ganadores por 50 y 27 errores no forzados por 31 según la nota oficial de la FIP).
Es el **cuarto Major de 2026** (Roma 7-5 7-6(4) a Galán/Chingotto, París 6-3 4-6 7-6 a Galán/Chingotto,
Kuwait 6-1 6-1 a Tello/Arce, México), el **14.º título del año** y el **67.º de Tapia**, que supera a
Pablo Lima como tercero histórico tras Bela y Juan Martín Díaz. Femenina: **Josemaría/Bea González
6-4 6-3 a Calvo/Fernández en 1h45** (break en el 5.º juego del primero, 5-1 en el segundo), primer
Major juntas, séptimo título de 2026 y fin de 163 días sin ganar (Valladolid, junio) tras cinco
finales perdidas; Calvo/Fernández suman seis finales en diez torneos. **Race**: la derrota de
Jofre/Esbrí (llegaron 25.º y 26.º; el subcampeonato daba 1.200 puntos) clasifica a **Tello (15.º,
3.760) y Arce (16.º, 3.600)** para las **Premier Padel Finals** (Palau Sant Jordi, 10-13 dic, 16+16;
despedida de Ale Salazar). Si la noche siguiente el torneo está en curso, esa es la pieza; si no,
toca backlog. Fuentes: padelfip.com (nota oficial de las finales), redbull.com (recap), megapadel
(crónica con estadísticas), vibrandopadel (lista de clasificados y Race), puntazospadel y
mundodeportivo.

- [x] **Actualidad México Major — el pleno de Tapia y Coello y el primer Major de Josemaría y Bea
  (2026-12-02)**: artículo ES+EN `mexico-major-2026-finales-pleno-majors-josemaria-bea` (kind novedad,
  5 min, 4 relatedProducts: head-coello-pro-2026, nox-at10-genius-18k-2026, bullpadel-pearl-2027,
  bullpadel-wonder-2027). Ángulo propio, distinto de las ocho piezas previas de Acapulco: las **dos
  finales como cierre de temporada** — el pleno de Majors con tabla de las cuatro finales del año
  (rivales y marcadores), el **billete de Tello y Arce ganado sin jugar** (con la ironía de que
  perdieron la final de Kuwait contra los mismos Coello/Tapia) y la **sequía de 163 días** de
  Josemaría/Bea con las cinco finales perdidas antes. Incluye los 67 títulos de Tapia y la sección de
  material con las cuatro palas del catálogo, más el aviso de que la HEAD Extreme Pro 2026 de Jofre y
  la Joma Blast Pro HRD de Esbrí siguen fuera. Verificación: `npm run build` OK, `check:translations`
  OK (165 productos), /es y /en a 200, 1 H1 + 4 H2 de contenido, 12 enlaces a `/producto/` por locale
  (4 únicos), 0 componentes en crudo, 0 dobles prefijos, `scrollWidth = clientWidth` a 390 px en ES y
  EN, tablas de 342 px, 9/9 imágenes cargadas tras scroll completo, artículo primero en `/es/noticias`.
  Screenshot `docs/screenshots/2026-12-02-mexico-major-pleno.png` (1280×900, 6.465 colores únicos,
  147 KB).

Hechos verificados a 2026-12-01 (para la noche del 1 → 2 dic): **finales del México Major**. A las
01:00 UTC del martes 1 **ninguna de las dos finales se había jugado**: la femenina estaba programada
a las 01:00 de Madrid (00:00 UTC) y la masculina a las 03:00 de Madrid (02:00 UTC), según el cuadro
de puntazospadel.com y el order of play de la FIP. Por eso la pieza de la noche es la **crónica de
las semifinales**, con resultados ya cerrados del domingo 29: Coello/Tapia 7-6 6-2 a
Bautista/Bergamini; **Jofre/Esbrí (12) 3-6 7-6(9-7) 6-2 a Alfonso/Libaak (9)** —primera final de su
carrera en el Tour y **pareja de menor ranking que alcanza una final de Major**, con 1.200 puntos de
Race—; **Calvo/Fernández 6-2 6-2 a Triay/Brea en 1h21** (las número uno sellaron el año en lo más
alto antes de jugar, por la victoria de Josemaría/Bea 6-2 6-7 6-4 sobre Sánchez/Ustero); y
**Tello/Arce 15-16 de la Race**, con Jofre/Esbrí entrando en esas dos plazas si ganan el Major.
Pendiente 1→2: **resultado de las dos finales** (masculina Coello/Tapia–Jofre/Esbrí; femenina
Calvo/Fernández–Josemaría/Bea) y arranque de la previa de las **Premier Padel Finals (Barcelona,
10-13 dic, Palau Sant Jordi)**. Ojo: los dos primeros resultados de búsqueda sobre «final del México
Major» eran artículos de **2025** (Tapia/Coello vs Galán/Chingotto); no reutilizar sus marcadores.

- [x] **Actualidad México Major — Jofre y Esbrí rompen el Major: la pareja 12 jugará la final
  (2026-12-01)**: artículo ES+EN `mexico-major-2026-jofre-esbri-final-historica` (kind novedad, 5 min,
  6 relatedProducts: head-coello-pro-2026, nox-at10-genius-18k-2026, bullpadel-elite-02-2027,
  bullpadel-vertex-05-woman-2026, bullpadel-wonder-2027, bullpadel-pearl-2027). Ángulo propio y
  distinto de las siete piezas previas de Acapulco: **la pareja de menor ranking de la historia en una
  final de Major** (3-6, 7-6(9-7), 6-2 a Alfonso/Libaak, 1.200 puntos de Race y las plazas 15-16 de
  Tello/Arce en juego), el pleno de Majors de Tapia/Coello (Roma, París y Kuwait; 14.º título
  igualando 2024), el nº1 de Triay/Brea sellado sin jugar y la final femenina
  Calvo/Fernández–Josemaría/Bea (octava vez, segunda final tras el Dubai P1). Incluye sección de
  material con las palas de los seis finalistas y el aviso honesto de que **la HEAD Extreme Pro 2026
  de Jofre y la Joma Blast Pro HRD de Esbrí no están en el catálogo**. Verificación: `npm run build`
  OK, `check:translations` OK (164 productos), /es y /en a 200, 1 H1 + 5 H2 de contenido, 18 enlaces a
  `/producto/` por locale (6 únicos), 0 componentes en crudo, 0 dobles prefijos, `scrollWidth =
  clientWidth` a 390 px en ES y EN, tabla de 342 px, 13/13 imágenes cargadas, artículo primero en
  `/es/noticias`, páginas de jugador (Coello, Tapia, Triay, Brea, Bea González, Claudia Fernández) y
  guía de tamiz a 200. Screenshot `docs/screenshots/2026-12-01-mexico-major-jofre-esbri.png`
  (1280×900, 6.394 colores únicos, 134 KB). Fuentes: premierpadel.com (recap oficial de semifinales),
  puntazospadel.com (cuadro con marcadores y horarios), padeladdict (Race de las Finals), HEAD y
  Mundo Deportivo (material de Jofre y Esbrí).

Hechos verificados a 2026-11-30 (para la noche del 30 nov → 1 dic): **México Major**. A las 01:00 UTC
del lunes 30 **las semifinales seguían sin jugar**. La lluvia obligó a un tercer retraso: Premier Padel
las movió a las 18:00 locales del domingo 29 (01:00 del lunes en España) y, a la hora de escribir,
puntazospadel las situaba entre las 23:00 del domingo y las 04:30 del lunes (hora peninsular). Por eso
**no se publicó crónica de semifinales**: no había ni un resultado verificable. La **final se juega el
lunes 30 a las 18:00 locales** (01:00 del martes en la Península), así que el resultado es la tarea de
la noche del 1 de diciembre: cruzarlo con `puntazospadel.com/resultados/mexico-major-2026/`,
`premierpadel.com` y `canaltenis.com` antes de escribir.

- [x] **Actualidad Copa Davis — Italia 2-1 España: cuarta Ensaladera seguida y el dobles como
  sentencia (2026-11-30)**: artículo ES+EN `davis-cup-2026-final-italia-espana-dobles` (kind novedad,
  5 min, 5 relatedProducts: babolat-pure-aero-98-2026, babolat-pure-aero-2026, head-speed-mp-2026,
  head-radical-mp-auxetic, head-boom-mp-2026). Ángulo propio, distinto de las tres piezas previas de
  Bolonia (eliminatorias, sábado decisivo y semis Italia-Chequia): **el dobles volvió a decidir**
  (Musetti/Vavassori 6-2 7-5 a Alcaraz/Granollers en 99 min, con bola de set de España en el segundo
  set que Granollers no pudo devolver y ace abierto de Vavassori en el primer punto de partido), la
  remontada de Musetti ante Jódar (6-7(4) 6-2 6-1 en 3h02, tobillo derecho vendado tras el 5-6 y nueve
  juegos seguidos) y las **raquetas de los seis protagonistas**, con el matiz honesto de que Cobolli y
  Musetti juegan pro stock (Radical y Extreme Tour PT 348.1) cuyos modelos de tienda no están en el
  catálogo. Verificación: `npm run build` OK, `check:translations` OK (164 productos), /es y /en a 200,
  1 H1 + 5 H2 de contenido, 10 enlaces a `/producto/` por locale (5 únicos), 0 componentes en crudo,
  0 dobles prefijos /es/es ni /en/en, `scrollWidth = clientWidth` a 390 px en ES y EN, 6/6 imágenes
  cargadas (0 rotas), artículo primero en `/es/noticias`, páginas de jugador (Alcaraz, Jódar) y guía
  de tamiz a 200 en los dos idiomas. Screenshot `docs/screenshots/2026-11-30-davis-cup-final-italia.png`
  (1280×900, 6.398 colores únicos, 168 KB). Fuentes: daviscup.com (recap oficial + tie info del
  BolognaFiere), olympics.com, AP/SFGate, Reuters y Channel NewsAsia; raquetas: tennisnerd (Musetti
  PT 348.1), iq.tennis y tennis-point (Cobolli, molde Radical pro stock) y tennis-express (Jódar,
  Speed MP TGT/PT 339).

Hechos verificados a 2026-11-29 (para la noche del 29→30): **México Major (Acapulco)**. **La lluvia
del sábado 28 obligó a Premier Padel a aplazar la jornada**: semifinales al **domingo 29** (16:00
Acapulco / 19:00 Argentina / 23:00 España, mismo orden de juego) y **final al lunes 30 a las 18:00
locales** (21:00 ARG, 01:00 del martes en la Península). **Cuartos** (vie. 27): Alfonso-Libaak (9)
7-6(1) 7-5 a Leal-Guerrero (6); Jofre-Esbrí (12) 6-2 6-7 7-6(4) a Lebrón-Augsburger (2);
Bautista-Bergamini (11) 5-7 6-4 6-3 a Paquito-Di Nenno (4) en 2h30; Tapia-Coello (1) 6-4 6-2 a
Valenzuela-Gil en 57 min. Mujeres: **las cuatro primeras cabezas de serie en semis**;
Josemaría-Bea 6-1 6-0 a Icardo-Jensen; Ari-Ustero 6-3 6-2 a Guinart-Ale Alonso; Triay-Brea 6-2 4-6
7-5 a Caldera-Goenaga (eso clasificó matemáticamente a **Ale Salazar**, despedida en Barcelona);
Calvo-Fernández eliminaron a Ortega-Araújo (campeonas del Dubai P1). **Semis**: Ari/Ustero vs
Josemaría/Bea (cuarto torneo seguido, se juega el 2.º puesto); Alfonso/Libaak vs Jofre/Esbrí;
Brea/Triay vs Calvo/Fernández; Tapia/Coello vs Bautista/Bergamini. **Libaak entra en las Finals si
gana la semi**; si pierde, solo se queda fuera si Jofre-Esbrí ganan el título en una final contra
Bautista-Bergamini. **Triay-Brea certifican el nº1 del año si llegan a la final**. **Tapia-Coello**
buscan el 4.º Major del año (Roma, París, Kuwait) y el tercer México Major consecutivo. **Copa
Davis (Bolonia)**: la final España/semis del sábado 28 siguen **sin verificar** — no publicar.
Pendiente 29→30: **crónica de las semifinales (madrugada del 29 al 30)** y, sobre todo, **final del
lunes 30** con el posible pleno de Tapia-Coello y el nº1 de Triay-Brea.

- [x] **Actualidad México Major — la lluvia descoloca el Major: semifinales el domingo y final el
  lunes (2026-11-29)**: artículo ES+EN `mexico-major-2026-lluvia-semis-final-lunes` (kind novedad,
  5 min, 9 relatedProducts: nox-at10-genius-18k-2026, head-coello-pro-2026, siux-diablo-pro-2026,
  adidas-arrow-hit-light-2026, bullpadel-pearl-2027, bullpadel-elite-02-2027,
  bullpadel-vertex-05-woman-2026, bullpadel-wonder-2027, bullpadel-flow-2027). Ángulo propio y
  distinto de las seis piezas previas de Acapulco: **el cambio de calendario por la lluvia**
  (corrige el «semis sábado / final domingo 17:00» de la crónica de octavos) + **las cuatro
  semifinales que quedan**, con tabla de cuartos, la calculadora de Libaak, el nº1 de Triay-Brea,
  el pleno de Tapia-Coello, el cuarto Ari-Ustero vs Josemaría-Bea seguido y las **palas de las
  ocho semifinalistas con specs del catálogo**. Verificación: `npm run build` OK,
  `check:translations` OK (163 productos), /es y /en a 200, 1 H1 + 6 H2 de contenido, 27 enlaces a
  `/producto/` por locale, 0 componentes en crudo, 0 dobles prefijos /es/es ni /en/en,
  `scrollWidth = clientWidth` a 390 px en ES y EN, tablas de 342 px, 19/19 imágenes cargadas (0
  rotas), artículo primero en `/es/noticias`. Screenshot
  `docs/screenshots/2026-11-29-mexico-major-lluvia-semis.png` (1280×900, 6.361 colores únicos).
  Fuentes: Padel Addict (crónica de cuartos con marcadores y horarios reajustados, FAQ de
  aplazamiento, reparto por plataformas), AS y Mundo Deportivo (confirmación del traslado al
  domingo 29), El Neverazo (final del lunes 30 a las 18:00 locales).

Hechos verificados a 2026-11-28 (para la noche del 28→29): **México Major (Acapulco, 23-29 nov)**.
**Octavos cerrados** (jue. 26, madrugada del vie. 27 en España): Tapia-Coello 6-1 6-7 6-0 a
Ruiz/Javi García; Valenzuela-Gil 3-6 7-6(9-7) 6-2 a Sintes-Zamora; Bautista-Bergamini (11) 7-5 6-1
a **Momo-Campagnolo (8)**; Di Nenno-Paquito 6-3 6-4 a Jiménez-Chozas; **Libaak-Alfonso 7-6 4-6 6-4 a
Stupaczuk-Sanz (3)**; Leal-Guerrero 7-6 6-7 6-2 a Edu Alonso-Goñi (2h40); **Jofre-Esbrí a
Nieto-Yanguas (5)** en tres sets (Coki ganó el 1.º 6-3); Lebrón-Augsburger 7-6 6-4 a Maxi
Sánchez-Sanyo. **Fuera de las Finals**: Coki Nieto, Momo González, Edu Alonso y Aimar Goñi (hombres);
Aranza Osoro, Nuria Rodríguez y Dal Pozzo (mujeres). **Ale Salazar entra si Triay-Brea ganan a
Caldera-Goenaga** (su último torneo como profesional). **Cuartos** vie. 27 desde 16:00 México /
23:00 España: a las 01:00 UTC del 28 solo había 2 resultados femeninos (Josemaría-Bea 6-1 6-0 a
Icardo-Jensen; Ari-Ustero 6-3 6-2 a Guinart-Ale Alonso), el resto en juego o por jugar — NO
publicar marcadores de cuartos sin verificar. Clave del viernes: **Leal-Guerrero vs Libaak-Alfonso**
se juega una plaza de Finals (corte 3.310 de Momo; Leal 3.237, Libaak 3.235 antes del torneo).
**Semis sáb. 28 desde las 16:00 locales (23:00 España)** y **final dom. 29 a las 17:00 locales**
(00:00 del lunes en la Península). **Copa Davis (Bolonia)**: Chequia-Italia el vie. 27 a las 16:00
CET y **semifinal España-GB el sábado 28 a las 12:00** — resultado del Chequia-Italia sin verificar.
Pendiente 28→29: cuartos completos del Major + previa de semis, y/o crónica de la semi de la Davis.

- [x] **Actualidad México Major — Acapulco cierra la puerta: Coki Nieto fuera de las Finals y el
  billete Leal-Libaak (2026-11-28)**: artículo ES+EN
  `mexico-major-2026-octavos-coki-nieto-fuera-finals` (kind novedad, 5 min, 8 relatedProducts:
  siux-diablo-pro-2026, nox-at10-genius-18k-2026, head-coello-pro-2026,
  babolat-viper-3-1-2027-juan-lebron, bullpadel-xplo-02-2027, bullpadel-hack-05-2027,
  bullpadel-elite-02-2027, bullpadel-flow-2027). Ángulo propio y distinto de las cinco piezas
  previas de Acapulco (previa, baja de Galán, Race, cuna del pádel, Lamperti, cuatro clasificados):
  **quién se queda FUERA de las Finals** tras los octavos y el duelo directo que decide la última
  plaza. Contenido: tabla de los 8 octavos con marcadores; las cuatro eliminaciones matemáticas
  masculinas (Coki, Momo, Edu Alonso, Goñi) y las tres femeninas (Osoro, N. Rodríguez, Dal Pozzo);
  el corte en 3.310 puntos de Momo con Leal a 73 y Libaak a 75 y el detalle de que sus compañeros
  (Guerrero y Gonza Alfonso) ya tienen billete; los siete torneos seguidos de Libaak-Alfonso sin
  bajar de cuartos desde julio; Valenzuela-Gil y sus primeros cuartos de Major (verdugos de
  Tello-Arce en R32); Salazar dependiendo de Triay-Brea y el nº1 que se certifica con la final; y
  las palas de todos los protagonistas con specs del catálogo. Verificación: `npm run build` OK,
  `check:translations` OK (163 productos), /es y /en a 200, 1 H1 + 6 H2 de contenido, 26 enlaces a
  `/producto/` por locale, 0 componentes en crudo, 0 dobles prefijos /es/es ni /en/en,
  `scrollWidth = clientWidth` a 390 px, tabla de 342 px, 17/17 imágenes cargadas (0 rotas),
  artículo primero en `/es/noticias`. Screenshot `docs/screenshots/2026-11-28-mexico-major-octavos-coki.png`
  (1080×843, 58.672 colores únicos). Fuentes: padeladdict (crónica de octavos con marcadores y OOP,
  artículo de Coki fuera de las Finals con la lista de eliminados y la dependencia de Salazar,
  horarios de cuartos), Canal Tenis (resultados completos de las tres jornadas), padelfip.com
  (ficha y horarios oficiales: cuartos vie. 16:00, semis sáb. 16:00, final dom. 17:00) y Red Bull
  TV (emisión desde cuartos).

Hechos verificados a 2026-11-27 (para la noche del 27→28): **México Major (Acapulco, 23-29 nov)**.
A las 01:00 UTC del 27 los **octavos estaban en juego** (scud.life marcaba 2 partidos «En juego»
y 6 «Por jugar»): **no había crónica de octavos publicable**. Lo cerrado era la **Race**: tras los
dieciseisavos del 25, **Jon Sanz, Paquito Navarro, Martín Di Nenno y Fran Guerrero** aseguraron su
plaza en las Finals (Sanz-Stupa 7-5 6-2 a Aguirre-Lijó; Di Nenno-Navarro 6-4 6-3 a Montiel-Santigosa;
Leal-Guerrero 6-4 6-2 a Castaño-Pol Hernández). Corte en 3.310 puntos (Momo González, 16.º): **Leal
3.237 (a 73)** y **Libaak 3.235 (a 75)** necesitaban ganar los octavos; **Edu Alonso 3.225 (a 85)**,
rival directo de Leal; **Gonza Alfonso 3.325 (15.º)** dentro con Libaak fuera. **Arce-Tello (7)**
cayeron 6(5)-7 5-7 ante **Valenzuela-Gil** y ya no dependen de sí mismos; Sintes-Zamora ganaron
6-2 6(4)-7 6-3 a Garrido-De Pascual. **Pendiente para 28→29: resultados reales de octavos y cruces
de cuartos** (vie. 27 desde las 14:00 PST / 23:00 CET), semis sáb. 28 y final dom. 29.
**Copa Davis (Bolonia, 24-29 nov)**: España **2-0 Austria sin necesidad de Alcaraz** (Mérida 6-4 6-4
a Schwaerzler; Jódar 2-6 6-0 6-1 a Rodionov) y **GB 2-1 Alemania** (Norrie 6-3 3-6 6-2 a Struff);
**semifinal España-GB el sábado 28 a las 12:00** y **Chequia-Italia el viernes 27 a las 16:00 CET**.
**Premier Padel Finals**: 10-13 dic, Palau Sant Jordi.

Hechos verificados a 2026-11-26 (para la noche del 26→27): **Copa Davis Final 8 (Bolonia,
SuperTennis Arena, 24-29 nov) — primera semifinal cerrada**. Mar. 24: **Chequia 2-0 Canadá**
(Macháč d. Draxl 6-2 3-6 6-2; Lehečka d. Auger-Aliassime 7-6(4) 6-2, salvando las 9 bolas de
break que afrontó; primera semi checa desde 2014; capitán Berdych). Mié. 25: **Italia 2-1 Corea
del Sur** (Musetti d. Hong 6-0 7-6(5); Kwon, nº139, d. Cobolli 3-6 7-6(3) 7-6(5); dobles
Berrettini/Vavassori d. Chung/Kwon 7-6(2) 7-6(11) en 1h54 salvando 4 set points; quinta semi
seguida de Italia y 15 series ganadas al hilo, última derrota Canadá-2023 fase de grupos).
**Vie. 27, 16:00 CET: Chequia-Italia.** Jue. 26: **Alemania-GB (10:00)** y **España-Austria**
(no antes de 17:00) → el ganador de cada uno se cruza el sábado 28 a las 12:00 y la final es el
domingo 29 a las 15:00. España: Alcaraz, Jódar, Mérida, P. Martínez y Granollers (Mérida entró
por el lesionado Davidovich); Alcaraz ganó las ATP Finals el domingo, no entrenó el martes y
arrastra molestias en muslo izquierdo y rodilla derecha; Austria manda 3-2 el cara a cara.
**México Major (Acapulco)**: a las 01:00 UTC del 26 solo había 2 partidos masculinos de
dieciseisavos terminados (Leal-Guerrero y Jofre-Esbri) y 4 en juego — **no había material para
una crónica**. Pendiente para 27→28: resultados reales de dieciseisavos y octavos (jue. 26 desde
las 16:00 locales, 22:00 UTC) y si **Tapia-Coello** y **Lebrón-Augsburger** siguen vivos.
**Premier Padel Finals de Barcelona**: 10-13 dic (la previa ya existe).

- [x] **Actualidad México Major — cuatro billetes para las Finals en Acapulco (2026-11-27)**:
  artículo ES+EN `mexico-major-2026-cuatro-billetes-finals-acapulco` (kind novedad, 4 min, 6
  relatedProducts: drop-shot-axion-attack-1-0-2025, bullpadel-hack-05-2027,
  bullpadel-xplo-02-2027, siux-diablo-pro-2026, nox-ea10-ventus-attack-12k-2026,
  bullpadel-vertex-05-2027). Ángulo propio: en vez de una previa más (ya había 4 piezas del
  Major), la **resolución de la Race** — los cuatro clasificados tras los dieciseisavos, la
  calculadora de Leal (73) y Libaak (75) y el duelo directo Leal-Edu Alonso, Arce-Tello a la
  espera, tabla de los 8 cruces de octavos con lo que se juega cada uno, y las palas de los
  clasificados (Sanz la única lágrima; Paquito diamante 26,5 cm; Di Nenno XPLO 38 mm). Archivos:
  2 MDX nuevos (ES + EN) y `src/data/news.ts` (import + EN_META + ARTICLES). Verificación:
  `npm run build` OK, `check:translations` OK (162 productos), /es y /en a 200, 1 H1 + 5 H2 de
  contenido, 18 enlaces a `/producto/`, tabla de 342 px sin desbordar a 390 px (scrollWidth =
  clientWidth en ES y EN), screenshot `docs/screenshots/2026-11-27-mexico-major-cuatro-billetes.png`
  (1280×1000). Fuentes: Premier Padel (previa oficial con los puntos de la Race y el pleno de
  Majors), El Neverazo (los cuatro clasificados y las distancias de Leal/Libaak), Canal Tenis y
  scud.life (marcadores de dieciseisavos y estado de los octavos), AnalistasPadel (programación
  de octavos).

- [x] **Actualidad Copa Davis — Italia sobrevive a Corea y Chequia espera en semifinales
  (2026-11-26)**: artículo ES+EN `davis-cup-2026-italia-chequia-semis-bolonia` (kind novedad, 4
  min, 4 relatedProducts: yonex-vcore-100-2026, babolat-pure-aero-98-2026,
  babolat-pure-aero-2026, head-speed-mp-2026). Motivo del cambio de foco: en el México Major la
  sesión de dieciseisavos acababa de empezar y la mayoría de cabezas de serie estaban «Later»,
  así que la noticia con datos cerrados era la Davis. Contenido: Kwon (nº139, temporada 2025
  perdida por el servicio militar) tumbando a Cobolli; el dobles que salva a Italia (4 set points
  y desempate 13-11); las 15 series seguidas y la quinta semi consecutiva; Chequia 12 años
  después con Berdych de capitán y la apuesta por Macháč por delante de Menšík; el cara a cara
  Lehečka-FAA (3-1 → 3-2, 9 bolas de break salvadas); la previa del viernes y el España-Austria
  de hoy con la duda de Alcaraz; y las raquetas verificadas (VCORE 100 de Macháč con PolyTour
  Fire según Yonex; Pure Aero 98 de FAA; Pure Aero de Alcaraz; Speed MP 2026 de Jódar, código
  pro TGT/PT 339 según Tennisnerd). Verificación: `npm run build` OK, `check:translations` OK
  (162 productos), /es y /en a 200, 1 H1 + 7 H2 de contenido, 8 enlaces a `/producto/` (4
  fichas, todas 200), 0 componentes en crudo, artículo primero en `/es/noticias`, 0 imágenes
  rotas tras scroll completo, `scrollWidth = clientWidth` a 390 px en ES y EN. Screenshot:
  `docs/screenshots/2026-11-26-davis-cup-italia-chequia.png` (1440×900). Fuentes: ATP Tour
  (resultados oficiales de los dos días, 9 bolas de break, 15 series, quinta semi), daviscup.com
  y Europa Press/AFP (crónicas y horarios), tennisuptodate/Tennis TourTalk (Berdych, Menšík,
  bajas canadienses, 1h54), RFET (convocatoria, Mérida por Davidovich, horarios), Eurosport
  (3-2 histórico de Austria), Yonex (VCORE 100 de Macháč) y Tennisnerd (Speed MP pro de Jódar).

Hechos verificados a 2026-11-25 (para la noche del 25→26): **México Major en marcha** (Acapulco,
23-29 nov). A las 01:00 UTC del 25 los **resultados del martes (2.ª jornada de R64: 12 partidos
masculinos + 8 femeninos) todavía no estaban publicados** — el orden de juego oficial marcaba la
sesión a las 16:00 locales (22:00 UTC), así que a esa hora se estaba jugando. **Siguiente pieza
natural (26→27)**: resultados reales de los dieciseisavos con el debut de **Tapia-Coello ante
Mouriño-Quílez** (miércoles 25). Otras citas de la semana: **Copa Davis Final 8 (Bolonia, 24-29
nov)** — el calendario de daviscup.com da Chequia-Canadá (mar. 24), Italia-Corea (mié. 25) y
GB-Alemania + Austria-España (jue. 26), con la discrepancia de la RFET ya anotada abajo.
**Premier Padel Finals de Barcelona**: 7-13 dic (la pieza de la previa ya existe).

- [x] **Actualidad México Major — el último baile de Lamperti: de perder la previa a jugar como
  lucky loser (2026-11-25)**: artículo ES+EN `lamperti-ultimo-baile-acapulco-lucky-loser` (kind
  novedad, 4 min, 5 relatedProducts). Ángulo propio y distinto de las cuatro piezas previas de
  Acapulco (previa 16-nov, baja de Galán 22-nov, Race 23-nov, cuna del pádel 24-nov): **la
  despedida de Miguel Lamperti**, que a los 48 años (cumplidos el 11-nov) disputa en Acapulco su
  último Premier Padel. Contenido: la derrota 7-6 y 7-6 ante Patiniotis-Roper en la última ronda
  de la previa (casi 2 h); la baja en el cuadro que le devuelve la plaza como **[LL]** con Octavio
  Álvarez (el orden de juego oficial lo lista en la 2.ª rotación de la Cancha Mifel, con cierre de
  firma de lucky losers a las 15:30 locales); su reacción («Me tocó lucky loser por una vez…»,
  Mundo Deportivo); qué es exactamente un lucky loser; el rival (Goenaga-Collado, 24 y 21 años;
  Collado nº39 con 1.600 pts) y el premio (Libaak-Alfonso, cabezas de serie 9, en dieciseisavos);
  la pareja con Álvarez desde septiembre y los octavos del Major de Kuwait; **la pala**: por qué
  un jugador de 48 años compite con una redonda de control, con las specs oficiales de Nox de la
  ML10 Ventus Control 3K 2026 (redonda, 360-375 g, carbono 3K, HR3 Color EVA, Dual Spin, mejor
  pala de control para Testea dos años seguidos) frente a la ML10 Pro Cup Luxury 2023; tabla de
  seis hitos de su carrera (2006 nº1 de Argentina, 2008 primer título en Salamanca con Matías
  Díaz, 2012 Valencia con Grabiel, 2016 campeón del mundo en Portugal cerrando el punto ante
  Cepero-Lebrón, 2021 pareja de Coello, 2026 última temporada); y la guía práctica de horarios
  (7 h de diferencia, YouTube gratis hasta octavos, Red Bull TV desde cuartos, finales el 29 a
  las 17:00 locales). Nota de datos: el nº118 FIP con 498 puntos es la lista del 19-oct (Padeltics);
  el resultado del partido no estaba publicado al cierre y NO se inventó. Verificación:
  `npm run build` OK, `check:translations` OK (161 productos), /es y /en a 200, 1 H1 + 7 H2 de
  contenido, 12 enlaces a `/producto/`, 0 componentes en crudo, artículo primero en `/es/noticias`,
  tabla de 342 px y `scrollWidth = clientWidth` a 390 px en ES y EN, 0 imágenes rotas tras scroll
  completo. Screenshot: `docs/screenshots/2026-11-25-lamperti-ultimo-baile.png` (1440×900).
  Fuentes: Mundo Deportivo (reacción y retirada del circuito, 24-nov), Bola Pádel (lucky loser,
  rival, Libaak-Alfonso, pareja desde septiembre, Kuwait), padelfip.com (orden de juego oficial del
  24-nov con «[LL] Lamperti/Álvarez» y la hora límite de firma), Nox (specs y premio Testea),
  Wikipedia (carrera, 2016 y 2021), Padeltics (nº118 FIP y resultados 2025) y Padel Magazine
  (favoritismo de Goenaga-Collado).

Hechos verificados a 2026-11-24 (para la noche del 24→25): **México Major en marcha en la Arena GNP
Seguros (Acapulco)**. A las 01:00 UTC del 24 la 1.ª ronda masculina **seguía sin resultados
publicados** en StudyPadel/Premier Padel (todos los partidos en «Programado»), así que NO hay
marcadores que publicar todavía. Calendario: **mar. 24 = 1.ª ronda femenina + 2.ª masculina**;
octavos jue. 26, cuartos vie. 27, semis sáb. 28, finales dom. 29. **Tapia-Coello buscan el pleno de
los cuatro Majors** (ya ganaron Roma, París y Kuwait); el nº1 ya está asegurado, y un título más
igualaría sus 14 de 2024 (Mundo Deportivo). Primeros rivales de los nº1: **Mouriño-Quilez o
López-Ruiz**; Lebrón-Augsburger (2) debutan ante **Javi Ruiz-José Luis González o Gala-Rubini** (MD,
22-nov). **Final femenina de 2025 ya no se puede repetir**: Bea González y Claudia Fernández se
separaron; Fernández juega con **Martina Calvo** (campeonas en Dubái) y Bea con **Josemaría**.
**Copa Davis Final 8 (Bolonia, 24-29 nov)**: daviscup.com dice **Chequia-Canadá el mar. 24**,
**Italia-Corea el mié. 25** y **GB-Alemania + Austria-España el jue. 26**; la RFET publica
**España-Austria el mar. 24 (17:00)** — discrepancia sin resolver, verificar antes de escribir.
**Siguiente pieza natural (25→26)**: resultados de la 1.ª ronda masculina y femenina con marcadores
reales, y/o la Final 8 de Bolonia. Ojo: los resultados de la jornada mexicana llegan de madrugada
en España.

- [x] **Actualidad México Major — Acapulco, la cuna del pádel y el pleno de Majors (2026-11-24)**:
  artículo ES+EN `mexico-major-2026-acapulco-cuna-del-padel` (kind novedad, 4 min, 6
  relatedProducts). Ángulo propio y distinto de las tres piezas previas de Acapulco (previa del 16,
  baja de Galán del 22 y cuenta de la Race del 23): **el torneo vuelve al lugar donde se inventó el
  pádel**. Contenido: la pista de **Enrique Corcuera en Las Brisas (1969)** —20×10 m, muros de 3 m,
  red de tenis— y el reglamento que escribió su mujer **Viviana** (FIP); el salto a Marbella con
  **Hohenlohe**; tabla de campeones 2024/2025 (Tapia-Coello a Stupaczuk-Yanguas 4-6/6-1/6-2 y a
  Galán-Chingotto 6-4/7-6(5); Triay-Fernández en 2024 y González-Fernández 6-2/6-4 en 2025); el
  pleno de cuatro Majors que persiguen los nº1 con el nº1 ya cerrado; **la pista lenta y al aire
  libre** según la prensa tras la final de 2025, enlazada con las formas reales de las palas
  (Tapia AT10 18K y Coello Pro, lágrimas; Wonder y Elite 02, híbridas; Pearl y Vertex 05 Woman,
  diamantes); la final femenina que no se repite porque **Fernández-Calvo y Josemaría-Bea**; y la
  guía práctica (7 h de diferencia, YouTube gratis hasta cuartos, Red Bull TV, abono desde 3.600
  MXN, 35.000 asistentes previstos, 247 países). Verificación: `npm run build` OK,
  `check:translations` OK (161 productos), /es y /en a 200, 1 H1 + 6 H2 de contenido, 18 enlaces a
  `/producto/`, sin componentes en crudo, artículo primero en `/es/noticias`, tabla de 342 px y
  `scrollWidth = clientWidth` a 390 px en ES y EN, 0 imágenes rotas tras scroll completo.
  Screenshot: `docs/screenshots/2026-11-24-mexico-major-cuna.png` (1080×675).
  Fuentes: padelfip.com (historia del pádel y origen en Acapulco), Relevo (final 2024 y nº1 cerrado
  en 2024/2025, pleno de Majors), padel.com y ESPN (final de 2025, 6-4 y 7-6(5), pista lenta y al
  aire libre), Mundo Deportivo (rivales de debut y 14 títulos de 2024), StudyPadel (palmarés 2024),
  padelspeak y Gobierno de Guerrero (premios, entradas, 35.000 asistentes, 247 países).

Hechos verificados a 2026-11-23 (para la noche del 23→24): **México Major (Acapulco), EN MARCHA y ya
con el cuadro final en pista** (21-29 nov; clasificación 21-22, primera ronda masculina el lunes 23,
femenino el martes 24; Arena GNP Seguros; 2.000 puntos al campeón y bolsa de 1.044.849 €). **Lo
nuevo: las finales del FIP Platinum de Aguascalientes del sábado 21** — **Bergamini-Gala (7) 6-4 6-2
a Edu Alonso-Aimar Goñi (5)**; **Osoro-Jensen (1) 1-6 7-5 7-5 a Castelló-Laia Rodríguez (6)**; 300
puntos FIP a cada campeón, 180 a los finalistas. **Race publicada por Premier Padel el 20-nov (antes
de esas finales)**: hombres 15 Momo 3.305 · 16 Gonza Alfonso 3.300 · 17 Campagnolo 3.250 · 18 Coki
Nieto 3.234 (solo 21 torneos, la Race cuenta 22) · 19 Libaak 3.230 · 20 Leal 3.169 · 21 Edu Alonso
3.090; mujeres 14 Alonso 3.155 · 15 Salazar (se retira a final de temporada y NO jugó Aguascalientes)
· 16 Virseda 2.810 · 17 N. Rodríguez 2.760 · 18 Dal Pozzo 2.730. **Nº1 femenino**: Triay-Brea 14.200
vs Sánchez-Ustero 11.600 (2.600 de ventaja); Premier Padel dice que **una final en Acapulco** se lo
da, parte de la prensa lo rebaja a **semifinales** — discrepancia sin resolver, publicada tal cual.
**Zona horaria**: Acapulco UTC-6, **7 h menos que España** (una final a las 17:00 locales = 00:00 del
lunes en la Península). **Siguiente pieza natural (24→25)**: primera ronda femenina + segundos de
los hombres, con resultados verificados en premierpadel.com/padelfip.com; y la Final 8 de la Copa
Davis en Bolonia (24-29 nov).

- [x] **Actualidad México Major — arranque del cuadro final y la Race al rojo (2026-11-23)**:
  artículo ES+EN `mexico-major-2026-race-ultimas-plazas-acapulco` (kind novedad, 5 min, 12
  relatedProducts). Ángulo propio y distinto de las dos piezas previas de Acapulco (previa del 16 y
  baja de Galán del 22): **la cuenta de la Race tras las finales de Aguascalientes**. Contenido: las
  dos finales del Platinum con marcadores y los 300 puntos; tabla de 3 columnas de la zona caliente
  masculina (15-21) con la nota de que los datos son del 20-nov; el detalle de que **Momo defiende la
  15ª por 5 puntos sobre Alfonso y Campagnolo no puede adelantarle** porque sus resultados serán
  idénticos; **Coki Nieto como mejor colocado de fuera** (21 torneos, la Race cuenta 22); el nº1
  femenino con la discrepancia final/semis declarada; **Salazar como única sin red** (no jugó
  Aguascalientes y se retira este año); **las palas de los implicados** con ficha real; y el aviso
  horario (7 h de diferencia, finales de madrugada en España). Verificación: `npm run build` OK
  (prebuild `check:translations` incluido), /es y /en a 200, 1 H1 + 7 H2 de contenido (más los
  bloques del template), 30 enlaces a `/producto/` y 3 a `/jugadores/`, tabla de 342 px, sin
  desbordamiento a 390 px en ES y EN (scrollWidth = clientWidth), 0 imágenes rotas tras scroll
  completo. Screenshot: `docs/screenshots/2026-11-23-mexico-major-race.png` (1440×900).
  Fuentes: premierpadel.com (noviembre de la Race, listado de clasificados y cuentas del nº1),
  padelfip.com (sistema de puntos y defensa 2026), Mundo Deportivo (16-nov, Race al detalle),
  PadelHoy, TiebreakNews y Padel Magazine UK (finales de Aguascalientes), actu-padel.com y
  padelspeak.com (fechas, premios y husos horarios).

Hechos verificados a 2026-11-22 (para la noche del 22→23): **México Major (Acapulco), EN MARCHA**
(21-29 nov: clasificación el fin de semana, cuadro final desde el lunes 23, Arena GNP Seguros).
**La noticia del día: Galán y Chingotto NO juegan** — Galán lo anunció el sábado 21 en Instagram
(«no podré jugar tampoco el Major de Acapulco… objetivo, las Finals»); lesión de la **mano derecha**
(ligamento de un dedo con desplazamiento de tendón, desde el Milano P1 de octubre), cuarta cita
seguida de baja tras Kuwait, el Mundial de Doha y Dubái; cirugía sobre la mesa sin decisión. Nuevo
reparto de cabezas de serie (Mundo Deportivo + Sport): **1 Tapia-Coello, 2 Augsburger-Lebrón,
3 Stupaczuk-Sanz, 4 Di Nenno-Navarro, 5 Nieto-Yanguas, 6 Leal-Guerrero, 7 Arce-Tello,
8 González-Campagnolo** (Galán-Chingotto eran segundos con 28.152 puntos el 19-nov; Lebrón-
Augsburger, terceros con 17.056). Di Nenno-Navarro no juegan primera ronda (Sport). **Platinum de
Aguascalientes (15-21, último del año)**: ninguna de las cuatro primeras parejas del cuadro llegó a
la final; Nieto-Yanguas (1) fuera en cuartos ante Sanyo-Maxi Sánchez 6-2/7-6; Leal-Guerrero (2)
perdieron la semi con Bergamini-Gala 1-6/7-6/6-4 tras ganar a Libaak-Alfonso; Momo González-
Campagnolo (3) cayeron en cuartos con Bergamini-Gala 6-3/7-5; Tello-Arce (4) en cuartos con
Alonso-Goñi 5-7/6-3/6-2. **Finales del sábado por la noche** (resultados NO verificados a la hora
de escribir): Alonso-Goñi vs Bergamini-Gala y Osoro-Jensen vs Castelló-Rodríguez. **Femenino**:
a Triay-Brea les basta con **semifinales** en Acapulco para el nº1; Sánchez-Ustero y Josemaría-Bea,
fuera matemáticamente. **ATP Finals Turín**: final el domingo 22 (semifinales del sábado Alcaraz-
Shelton y Zverev-Medvedev; resultados sin verificar aquí). **Copa Davis Final 8, Bolonia: 24-29
nov** (Italia 1, España 2, Alemania 3, Chequia 4). **Siguiente pieza natural (22→23)**: primera
ronda del Major con el cuadro ya publicado (verificar en premierpadel.com/padelfip.com) y/o la
final de Turín + la Final 8 de Bolonia.
[x] 2026-11-22 — Publicada la pieza de actualidad del México Major tras la baja confirmada de
Galán y Chingotto (`mexico-major-2026-sin-chingalan-cuadro-acapulco`, ES+EN, kind novedad, 4 min,
6 relatedProducts). Ángulo propio: la mano derecha que no cura y las cuatro ausencias seguidas,
el reparto nuevo de los ocho cabezas de serie en **tabla de dos columnas** (cabe a 390 px) y por
qué el salto de Lebrón-Augsburger al nº2 los manda a la **mitad opuesta a Tapia-Coello** (solo se
cruzan en la final, antes era semifinal); el aviso de Aguascalientes con los cuatro tropiezos del
top-8 verificados uno a uno y los marcadores; el nº1 femenino que se firma con semifinales; y
**las palas de los ocho cabezas de serie**, con 11 de 16 jugadores con ficha en el catálogo
(Tapia Nox AT10 18K, Coello Head Coello Pro las dos lágrimas del nº1; Augsburger Siux Fenix Pro
Black y Lebrón Babolat Viper 3.1 los dos diamantes del nº2; Stupaczuk Siux Electra Pro IT 26
lágrima frente a Jon Sanz Drop Shot Axion Attack 2.0; Di Nenno Bullpadel XPLO 02 y Paquito Hack
05; Tello Vertex 05; y **Momo González como única redonda del top-8**, Wilson Endure Pro V1).
Verificación: build OK, check:translations OK (160 productos), /es y /en a 200 con 1 H1 + 5 H2 de
contenido (7 con los bloques del template), 22 enlaces a `/producto/`, sin componentes en crudo,
artículo primero en `/es/noticias`, sin desbordamiento horizontal a 390 px en ES y EN
(scrollWidth = clientWidth, tabla 342 px). Screenshot:
`docs/screenshots/2026-11-22-mexico-major-sin-chingalan.png` (1440×1100, recortado a 1080).
Fuentes: Mundo Deportivo y Sport (baja, nuevo reparto de cabezas de serie, 28.152/17.056 puntos),
Padel Magazine UK y TiebreakNews (lesión y cronología), VibrandoPadel, AnalistasPadel, Padel
Spain y StudyPadel (Aguascalientes: marcadores y cabezas de serie), Padel Magazine (cuentas del
nº1 femenino), padelfip.com y premierpadel.com (fechas de Acapulco).
HUECO para el cron de palas (no lo toco yo): **Nieto, Yanguas, Leal, Guerrero y Campagnolo** no
tienen ficha en el catálogo, y son cinco de los dieciséis jugadores del top-8 del Major.

Hechos verificados a 2026-11-21 (para la noche del 21→22): **ATP Finals Turín, EN MARCHA (15-22
nov, Inalpi Arena)**. *Viernes 20 — liguilla cerrada*: **Alcaraz (2) 6-4 6-1 Cobolli (5) en 65 min**
(3-0 en el grupo Lendl, sin ceder un set; dijo «the way I felt on court today was incredible» tras
la resonancia del jueves; **40 victorias en pista dura en 2026**, solo por detrás de las 42 de
Medvedev) y **Medvedev (4) 6-3 6-4 Tiafoe (7)** en el duelo a vida o muerte («I love to win»; 4ª
semifinal en las Finals y primera desde 2023). **Semifinales del sábado 21**: dobles 12:00
(Arevalo-Pavic vs Harrison-Skupski), **Alcaraz-Shelton no antes de 14:30**, dobles 18:00
(Krawietz-Puetz vs Arribage-Olivetti) y **Zverev-Medvedev no antes de 20:30**; final el domingo 22.
**Cara a cara (atptour.com)**: **Alcaraz 4-1 Shelton** (única derrota, cuartos del US Open 2026
6-7(5) 6-1 6-3 1-6 7-6(10-7), 4h28, final a las 3:33, primera victoria del estadounidense sobre un
top-3; último precedente, final de París 2026 7-6(5) 7-5 Alcaraz en indoor) y **Medvedev 14-8
Zverev** en 22 duelos. Las dos liguillas salieron calcadas: los primeros de grupo 3-0 y 6-0 en
sets, los segundos 2-1 y 4-3. **Pádel**: el **México Major (Acapulco)** arranca el 23 (previa ya
publicada el 16-nov); la Final 8 de la **Copa Davis en Bolonia** es del **24 al 29 de noviembre**
(no del 17-22: cuidado con las fechas), con Italia 1, España 2, Alemania 3 y Chequia 4 de cabeza de
serie. **Siguiente pieza natural (21→22)**: final del domingo 22 con los dos ganadores de las
semifinales del sábado — verificar marcadores en atptour.com/nittoatpfinals.com y las raquetas del
campeón; y previa de la Final 8 de Bolonia (cuadro ya sorteado) para el 23-24.
[x] 2026-11-21 — Publicada la previa de las dos semifinales de Turín: liguillas calcadas (3-0 y 6-0
en sets frente a 2-1 y 4-3), el 4-1 Alcaraz-Shelton con el 3:33 de la madrugada del US Open como
única derrota y la final de París como último precedente, el 14-8 de Medvedev sobre Zverev y una
tabla comparativa de los cuatro marcos de 98″ con patrón, peso, RA y precio del catálogo
(`atp-finals-2026-semifinales-alcaraz-shelton-zverev-medvedev`, ES+EN). Tablas acortadas para que
no desborden a 390 px (scrollWidth = clientWidth en ES y EN). Screenshot en
`docs/screenshots/2026-11-21-atp-finals-semis.png`.

Hechos verificados a 2026-11-19 (para la noche del 19→20): **ATP Finals Turín, EN MARCHA (15-22
nov, Inalpi Arena)**. *Día 5, jueves 19 — grupo John McEnroe cerrado*: **Shelton (3) 7-6(8) 7-5
Jódar (8)** en 2h07 (salvó 2 bolas de set en el TB del primer set y rompió en el 5-5 del segundo;
escribió en la cámara «I'll be watching Arthur»; 24 años, el estadounidense más joven en unas
semifinales del Finals desde Roddick (22) en 2004) y **Zverev (1) 6-4 7-6(6) Fils (6)** (iba 6-1
en el TB del segundo y Fils **salvó cinco bolas de partido consecutivas**). Zverev acaba **3-0 con
seis sets ganados y ninguno perdido**; Shelton entra segundo; **Fils eliminado** (su victoria del
martes sobre Jódar fue la primera de un francés en el torneo desde Tsonga 2011) y **Jódar 0-3** en
su debut (jugará la Final 8 de la Davis con España en Bolonia). **La noticia del día: Alcaraz**,
ya primero del grupo Lendl desde el miércoles, pasó el jueves por el Istituto di Medicina dello
Sport para una **resonancia del isquio izquierdo y de la rodilla derecha**, anuló su entrenamiento
de la 13:00 con el júnior Guto Miguel y **COPE informó de que «las pruebas médicas han ido bien y
el murciano seguirá en el torneo»**, con previsión de jugar el viernes (14:00) contra Cobolli; no
hay parte oficial. Frase del miércoles: «I feel it a little bit. I'm not gonna lie». **La regla
que decide**: retirarse de un partido de liguilla después de la primera ronda impide jugar la
fase eliminatoria — si no juega el viernes, está fuera y no hay semifinal contra Shelton.
**Viernes 20**: Alcaraz-Cobolli (14:00) y **Medvedev-Tiafoe (20:30), que decide el segundo del
grupo Lendl gane quien gane**. **Semifinales del sábado 21**: Alcaraz-Shelton y Zverev vs
Medvedev/Tiafoe. Premios: 15,75 M$ (máximo 5.171.000 $ para un campeón invicto). En dobles,
Arevalo-Pavic y Arribage-Olivetti ya están en semifinales desde el martes. **Pádel**: el
**México Major (Acapulco, Arena GNP Seguros)** es del 21 al 29 de noviembre —clasificación el 21-22
y cuadro final del 23 al 29, así que las fechas de la previa del 16-nov son correctas—; 1.044.849 €
en premios y 2.000 puntos, y decide las últimas plazas de las Finals de Barcelona (10-13 dic).
**Siguiente pieza natural (20→21)**: semifinales del sábado (Alcaraz-Shelton y Zverev-M/T) con el
parte médico de Alcaraz ya publicado y, si se confirma, las raquetas de los cuatro semifinalistas.
[x] 2026-11-20 — Publicado el día 5 del ATP Finals +
el cruce de semifinales: victorias de Shelton (7-6(8) 7-5 a Jódar) y Zverev (6-4 7-6(6) a Fils,
con cinco bolas de partido salvadas por el francés), la **resonancia de Alcaraz** y la regla que le
obliga a jugar el viernes, el Medvedev-Tiafoe que decide la otra plaza y una tabla con las **cinco
raquetas que siguen vivas** (todas de 97-98 pulgadas) con specs del catálogo
(`atp-finals-2026-turin-shelton-semifinales-alcaraz-resonancia`, ES+EN). Screenshot en
`docs/screenshots/2026-11-20-atp-finals-shelton-alcaraz.png`.

Hechos verificados a 2026-11-17 (para la noche del 17→18): **ATP Finals Turín, EN MARCHA (15-22
nov, Inalpi Arena)**. *Día 3 (hoy, martes 17)*: 11:30 dobles Heliovaara-Patten (1) vs Arevalo-Pavic
(4); **14:00 Fils (6) vs Jódar (8)**; 18:00 Arribage-Olivetti vs Luz-Matos; **20:30 Zverev (1) vs
Shelton (3)** (atptour daily-schedule). *Día 2 (lunes 16)*: **Alcaraz (2) 6-2 6-2 Tiafoe (7) en
69 min** (4-0 de salida, 3 bolas de break salvadas en el 3-2 del 2º set; H2H 3-1; Alcaraz llegaba
con títulos consecutivos París+Viena y 20-2 desde el US Open; Tiafoe debutaba a los 28, el más
veterano desde Anderson/Isner 2018, 44 victorias en 2026 y título en Halle) y **Medvedev (4)
7-6(4) 6-3 Cobolli (5)** (6 bolas de break salvadas por Cobolli en el 1er set; Medvedev 83% de
puntos con 1er saque, «es una pista cubierta muy rápida, así que el saque es importante»; H2H 3-1;
7ª participación tras perderse 2025; 4 títulos y 53 triunfos en 2026). Dobles: Krawietz-Puetz (7)
6-1 6-3 a Harrison-Skupski (2); Granollers-Zeballos (3) 6-4 6-4 Bolelli-Vavassori. **Heliovaara-
Patten, nº1 del año en dobles** (trofeo el lunes). **Zverev recibió el lunes el trofeo de nº1 del
año** (atptour): RG + US Open 2026, semis en Australia, 1ª final en Wimbledon, **66 victorias**
(líder), jugador nº30 en llegar al nº1, **primer alemán que acaba el año arriba**, **más veterano
en estrenarse (29a217d** > Agassi 29a214d en 1999 y Murray 29a197d en 2016); 4º activo tras
Djokovic (8), Alcaraz (2) y Sinner (1). Frase: «ser el número uno del año es lo más especial que
hay… el mayor logro de mi carrera». **H2H Zverev-Shelton 6-0** (final del US Open 2026 en 4 sets y
Finals 2025 en 2). **H2H Fils-Jódar 2-1 Jódar** (Fils ganó Barcelona; Jódar Washington y Montreal
7-6(5) 6-3). Jódar: 20 años, primer jugador que se clasifica para las Finals en la misma temporada
de su debut en el circuito (Sky). **Sinner, baja por lesión de rodilla** (dos veces defensor).
*Raquetas (tennisnerd, gear preview)*: HEAD 3, Babolat 2, Yonex 2, Tecnifibre 1 y **ninguna
Wilson**; Zverev Gravity Tour 100 molde (Hawk Touch/VS Touch), Alcaraz Pure Aero 98 RPM Team 1.30
25/23 kg, **Fils Pure Aero 98** RPM Blast 24/22, Shelton EZONE 98 (PT Rev/PT Pro 54/57 lbs),
Medvedev TFight 305S Razor Soft 1.25 21 kg, Cobolli Radical Pro Firestorm 25 kg, Tiafoe Percept 97
PolyTour Pro 1.20 **19 kg** (el más flojo), Jódar Speed MP pro stock TGT339 Lynx Tour 1.30 23 kg.
**Siguiente pieza natural (17→18)**: día 3 resuelto (¿Zverev 7-0 vs Shelton?, ¿Jódar-Fils?) y
previa del Alcaraz-Medvedev del miércoles.
[x] 2026-11-17 — Publicado el día 3 del ATP Finals: Zverev nº1 del año, Alcaraz/Medvedev del lunes,
Zverev-Shelton y Fils-Jódar + **las raquetas de los ocho** (tabla con 7 fichas del catálogo)
(`atp-finals-2026-turin-zverev-shelton-raquetas`, ES+EN) y **Arthur Fils añadido al campo
`player` de `babolat-pure-aero-98-2026`** (página `/jugadores/arthur-fils` creada; fuente
babolat.com). **Hueco sigue abierto: la Radical Pro de Cobolli no está en el catálogo.**

Hechos verificados a 2026-11-16 (para la noche del 16→17): **Dubai P1, FINALES del domingo 15
ya jugadas** (premierpadel.com, crónica del 15-nov) — **femenina: Calvo-Fernández (4) 7-5 6-1
Josemaría-Bea (2) en 1h57**; las *Niñas Prodigio* suman su **tercer título en nueve torneos**,
una semana después de ganar el Mundial con España en Qatar; **Claudia Fernández defendió el
título que ganó en 2026 junto a Bea González**, su rival de esta final; Josemaría-Bea quedan
**fuera de forma matemática del nº1** y sin su séptimo título del año, pero mantienen el nº2 del
ranking FIP y en el Mexico Major. **Masculina: Lebrón-Augsburger (2) 7-6 5-7 6-3
Libaak-Alfonso (10) en 2h22** (el 1er set cayó en tie-break y el 3º con un break temprano):
**segundo título como pareja** tras el P2 de Bruselas y **tercera vez que se enfrentaban este
año** (Libaak-Alfonso habían ganado Madrid P1 y Kuwait Major). Frases verificadas: Lebrón «en el
segundo set nos despistamos… yo tuve una desconexión»; Augsburger «me criticaron mucho tras la
derrota en la final de la FIP World Cup». Después: **Mexico Major en Acapulco 23-29 nov** —
**Triay-Brea certifican el nº1 si alcanzan las SEMIFINALES** (ojo: la nota del 15-nov decía
cuartos)— y **Finals 10-13 dic en el Palau Sant Jordi** con los 16 mejores. **Alfonso entra en
el top-16 de la Race; Libaak se queda a 70 puntos**.
[x] 2026-11-16 — Publicada la crónica de las finales del Dubai P1 con las palas de los
campeones (`dubai-p1-2026-campeones-calvo-fernandez-lebron-augsburger`, ES+EN).
**Pendiente/incompleto:** Gonzalo **Alfonso no tiene ficha** en el catálogo y **Martina Calvo
tampoco**; la crónica cierra la serie del P1.

Hechos verificados a 2026-11-16 para la pieza de **ATP Finals Turín** (atptour.com + tennisnerd
gear preview 12-nov + iq.tennis): **en marcha del 15 al 22-nov (Inalpi Arena)**. **Día 1,
domingo 15**: **Zverev (1) 6-4 6-4 Jódar (8)** (1h27) y **Shelton (3) 6-2 3-6 6-3 Fils (6)**
(1h58). **Día 2, lunes 16**: **Alcaraz (2) vs Tiafoe (7)** no antes de **14:00 CET** (H2H 2-1
Alcaraz: US Open 2022 semis y Wimbledon 2024 3ª ronda en cinco sets, Tiafoe ganó Barcelona 2021;
Alcaraz llega con **9 victorias seguidas indoor**, títulos en Viena y París, finalista en 2025 y
4ª participación con 7-5) y **Cobolli vs Medvedev** no antes de **20:30 CET** (Grupo Ivan Lendl;
Medvedev campeón en 2020). **Tiafoe debuta en las Finals** a los 28. **Raquetas (tennisnerd,
12-nov)**: HEAD 3 (Zverev **Gravity Tour 100 molde pro stock** —la de tienda es la Gravity Tour
98—, Cobolli **Radical Pro**, Jódar **Speed MP pro stock**), Babolat 2 (Alcaraz y Fils **Pure
Aero 98**, 16x20), Yonex 2 (Shelton **EZONE 98**, Tiafoe **Percept 97**), Tecnifibre 1
(Medvedev **T-Fight 305S**); **ningún Wilson en el cuadro individual**. Cuerdas verificadas:
Alcaraz RPM Team 1.30 25/23 kg, Fils RPM Blast 24/22, Medvedev Razor Soft 1.25 a 21, Tiafoe
PolyTour Pro 1.20 a 19 (el más flojo), Jódar Lynx Tour 1.30 a 23, Cobolli Firestorm a 25.
**Hueco de catálogo: la Radical Pro 2025 de Cobolli no está** (tenemos Radical MP Auxetic 2023,
otro modelo) — no dar de alta sin foto real verificada.

Hechos verificados a 2026-11-15 (para la noche del 15→16): **Dubai P1, FINALES este domingo
15** — 15:00 ES femenina **Calvo-Fernández (4) vs Josemaría-Bea (2)** y no antes de 17:00 ES
masculina **Libaak-Alfonso (10) vs Lebrón-Augsburger (2)** (18:00 y 20:00 locales Dubái,
UTC+4). Semifinales del sábado 14 (widget oficial FIP/matchscorerlive FIP-2026-4501, día 7):
**Lebrón-Augsburger 6-4 6-2 Abbate-Dal Bianco (1h04)**; **Libaak-Alfonso 6-1 6-4
De Pascual-Garrido (1h02)**; **Josemaría-Bea 6-4 7-5 Ari Sánchez-Ustero (1h38)**;
**Fernández-Calvo 6-3 6-1 Icardo-Jensen (1h16)**. **Ninguna de las dos finales se ha jugado
nunca** (Premier Padel). **Lebrón: 71ª final, supera a Juani Mieres y es 9º histórico;
Augsburger: 9ª final, 2ª de la temporada en Premier; quinta final del año para la pareja
(Cancún, Bruselas, Málaga, Milán, Dubái) con un solo título (Bruselas)**. **Libaak (21) juega
su primera final en el circuito; Alfonso la tercera** (Gijón y Cancún 2025 con Tolito
Aguirre, perdió las dos). **H2H 2-0 para Libaak-Alfonso en 2026, ambos en octavos: Madrid P1
7-6 7-5 y Kuwait Major 4-6 7-5 6-1**. **Race Barcelona: Alfonso entra en el top-16; Libaak a
70 puntos** (premierpadel.com). **Triay-Brea certifican el nº1 mundial si alcanzan los cuartos
del Mexico Major (23-29 nov)**. **Abbate es el primer italiano en unas semifinales de P1**; la
pareja era la 30 y llevaba dos torneos juntos. Datos del catálogo para reutilizar: la final
femenina es **Bullpadel contra Bullpadel** (`bullpadel-pearl-2027` de Bea, 294,90 €, diamante
535 cm²; `bullpadel-wonder-2027` de Claudia, 284,99 €, híbrida 517 cm²), y en la masculina
**Libaak es el único de los tres finalistas con ficha que NO juega un diamante**
(`siux-diablo-pro-2026`, híbrida, 350 €) — juega en la derecha. **Gonzalo Alfonso y Martina
Calvo no tienen ficha**. Calendario después: **Mexico Major 23-29 nov**, **Finals Barcelona
9-12 dic según premierpadel.com (10-13 dic según otras fuentes: verificar)**. En tenis, **ATP
Finals Turín arranca el domingo 15 nov**: pieza natural de la próxima noche (verificar cuadro
y horarios en atptour.com; Sinner baja por lesión).

Hechos verificados a 2026-11-14 (para la noche del 14→15): **Dubai P1, semifinales este
sábado 14 y finales el domingo 15**. Cuadro que queda — masculino: **Libaak-Alfonso vs
De Pascual-Garrido** y **Lebrón-Augsburger (2) vs Abbate-Dal Bianco** (pareja de la previa,
nº 47 y 81 del mundo, verdugos de Momo-Campagnolo 7-6 3-6 6-2); femenino:
**Fernández-Calvo vs Icardo-Jensen** y **Josemaría-Bea vs Ari-Ustero**. Las nº 1
**Triay-Brea cayeron en cuartos con Icardo-Jensen (6-3 3-6 6-1)** y el nº 1 del año vuelve a
estar en juego (llegaban con +2.780 sobre Ari-Ustero). La crónica de semifinales (y la
previa de la final del domingo, con las palas de los cuatro finalistas) es la pieza natural
de la noche del 14→15: verificar marcadores en studypadel.com y premierpadel.com antes de
escribir. Después del P1, el calendario queda: **Mexico Major 23-29 nov** y **Finals de
Barcelona 10-13 dic**. En tenis, **ATP Finals Turín 15-22 nov** arranca el domingo 15: pieza
posible para el fin de semana, con sorteo ya publicado (campo: Zverev, Alcaraz, Shelton,
Medvedev, Cobolli, Fils, Tiafoe, Jódar; Sinner baja por lesión) — verificar cuadro y horarios
en atptour.com.

Hechos verificados a 2026-11-13 (para la noche del 13→14): **Dubai P1, cuartos jugados el
viernes 13** (primera jornada en Red Bull TV; el día arranca a las 09:00 ES / 12:00 Dubái).
Los cuartos, según el orden publicado (hora española, hora local −3): Pista 1 ~14:00
**Momo-Campagnolo vs Abbate-Dal Bianco**; central ~17:30 **Arce-Tello vs Lebrón-Augsburger (2)**;
central no antes de 19:00 **Libaak-Alfonso vs Bautista-Bergamini**; central ~20:30
**Stupaczuk-Sanz (3) vs De Pascual-Garrido**. Mujeres: **Triay-Brea (1) vs Jensen-Icardo**,
**Ari-Ustero (3) vs Velasco-Eugenio**, **Josemaría-Bea (2) vs Guinart-Ale Alonso** y
**Fernández-Calvo (4) vs Rufo-Iglesias**. **NO usar fantasypadeltour como fuente de horarios
absolutos** (los da ya convertidos a hora española en la ficha de partido, pero son estimaciones).
Pieza natural próxima noche (14→15): **semifinales del sábado 14** con los resultados de los
cuartos, el cuadro que queda y quién se juega el nº 1 femenino; verificar marcadores en
studypadel.com/tournaments/2026/dubai-p1-2026 y premierpadel.com. Datos ya confirmados y
reutilizables: **479.068 € y 1.000 puntos** al campeón (26.000 €/jugador masc, 17.000 € fem);
es el **último P1 de la temporada** (después, Mexico Major 23-29 nov y Finals de Barcelona 10-13
dic); **Triay-Brea +2.780** sobre Ari-Ustero en la Race; **Bordeaux P2: Icardo-Jensen ganaron la
final a Triay-Brea 3-6 6-1 6-1** tras eliminar a Josemaría-Bea en semifinales (6-4 6-3). En
tenis, **ATP Finals Turín 15-22 nov** (arranca el domingo): pieza posible para el fin de semana,
verificar sorteo y horarios en atptour.com antes de escribir.

Hechos verificados a 2026-11-12 (para la noche del 12→13): **Dubai P1 EN MARCHA (8-15 nov,
Hamdan Sports Complex)**. Publicada la pieza de los octavos (ver item marcado). **Miércoles 11
(dieciseisavos masc + octavos fem)**: batacazo — **Aragón Herrera/Roglán Pons** (previa, nº 93 y
88) a **Di Nenno-Paquito** (TS4) 6-0 4-6 2-6; **Lebrón-Augsburger** 4-6 6-3 6-3 a Castaño-Pol
Hernández; **Stupaczuk-Sanz** 6-3 5-1 y retirada de Emilio Sánchez Chamero (55 min); Libaak-Alfonso
6-3 6-4 a Aguirre-Lijó; Tello-Arce 6-4 6-4; Yanguas-Coki 6-7 6-3 6-4 a Sintes-Zamora; Momo-Campagnolo
6-3 7-5; Guerrero-Leal 6-3 6-4; Bautista-Bergamini 7-5 2-6 6-3; De Pascual-Garrido 6-3 7-6; Jofre-Esbrí
6-4 7-6; Edu Alonso-Goñi 6-3 6-4; Abbate-Dal Bianco 4-6 6-1 6-4 a Álex Ruiz-Javi García (TS13);
Víctor Ruiz-Facundo López 4-6 6-3 6-4 a Barahona-Piotto (TS16); lucky losers Marcos González-Diego
García 6-4 3-6 7-6 a Rubini-Chozas. Mujeres: **Cánovas-Lobo 6-3 6-0 a Caldera-Goenaga** (mayor
sorpresa). **Octavos jueves 12** (09:00 ES / 12:00 Dubái, horarios estimados del cuadro): masc
Abbate/Dal Bianco-Aragón/Roglán 10:30; Momo/Campagnolo-Jofre/Esbrí 12:00; Lebrón/Augsburger-Víctor
Ruiz/Facundo López 13:30; Tello/Arce-Edu Alonso/Goñi 13:30; Guerrero/Leal-Bautista/Bergamini 15:00;
Libaak/Alfonso-González Blanco/García 15:00; Yanguas/Nieto-De Pascual/Garrido 16:00; Stupaczuk/Sanz-Maxi
Sánchez/Sanyo 17:30. Fem: Triay/Brea-Talaván/Saiz; Josemaría/Bea-Fassio/Virseda; Ari/Ustero-Manquillo/
Lucía Sainz; Fernández/Calvo-Castelló/Rodríguez; Araújo/Ortega-Velasco/Eugenio; Guinart/Ale
Alonso-Cánovas/Lobo; Rufo/Iglesias-López Moral/Camila Fassio; Jensen/Icardo-Arellano/Kurz. **Race
femenina: Triay-Brea +2.780 sobre Ari-Ustero, primer match ball por el nº 1** (Mundo Deportivo 9-nov).
Pieza natural próxima noche (13→14): **cuartos del viernes 13** (desde cuartos, Red Bull TV) con
resultados de los octavos y el cuadro que queda; verificar en premierpadel.com / StudyPadel antes
de escribir. OJO: la home de premierpadel.com arrastra titulares viejos de Kuwait — no usarla como
resultados. En tenis, **ATP Finals Turín 15-22 nov**: campo cerrado (Zverev, Alcaraz, Shelton,
Medvedev, Cobolli, Fils, Tiafoe, Jódar; Sinner baja por lesión) y sorteo oficial el jueves 12 a las
12:45 CET; pieza posible para el fin de semana.

Hechos verificados a 2026-11-11 (para la noche del 11→12): **Dubai P1 EN MARCHA (8-15 nov,
Hamdan Sports Complex)**. **BOMBAZO: Coello-Tapia se retiran antes de su primer partido por la
lesión de Tapia** — anuncio del martes 10, «por recomendación de su equipo médico», sin alcance
ni plazos; su plaza la ocupa una pareja lucky loser de la previa, que se mide a Chozas-Rubini no
antes de las 16:00 ES del miércoles (padeladdict, artículo propio 10-nov; padelearnings lo
confirma en su FAQ: «withdrew before their first match because Tapia is injured»). Con
Galán-Chingotto ya fuera (mano de Galán; Chingotto no quiso jugar con suplente: Mundo Deportivo
6-nov, Tennis Tonic), **el Dubái P1 tendrá campeón inédito por primera vez en sus tres ediciones**
(padelearnings). Nuevo orden de cabezas: 2 Lebrón-Augsburger, 3 Stupaczuk-Sanz, 4 Di
Nenno-Paquito (Mundo Deportivo 9-nov). **Martes 10 (treintaidosavos masculinos + 1ª jornada de
dieciseisavos femeninos)**: Rufo-Iglesias 6-3 2-6 6-2 a Salazar-Osoro (8ªs), primer golpe del
torneo; Chozas-Rubini 6-2 6-4 a Pincho-Cepero y esperan al lucky loser; Sintes-Zamora siguen de
dulce y ya esperan a Coki-Yanguas (padeladdict, resultados 11-nov). **OJO con elneverazo**: su
crónica de «treintaidosavos del Dubai P1» es de **2024** (enlaces al Mundial 2024, Bela, Chingotto
con Galán) — no usar. **Miércoles 11**: 22 partidos (16 masc + 6 fem) desde las 12:00 Dubái /
09:00 ES; debuts de Di Nenno-Paquito (vs Aragón-Roglán), Lebrón-Augsburger (vs Castaño-Pol
Hernández), Stupa-Sanz (vs Ayats-Emilio Sánchez), Coki-Yanguas (vs Sintes-Zamora),
Libaak-Alfonso (vs Aguirre-Lijó) y Guerrero-Leal (vs Calleja-Romera) (padeladdict OOP 11-nov).
Premios: 479.068 €, 1.000 pts, 26.000 €/jugador masc y 17.000 €/jugador fem (padelearnings).
Pieza natural próxima noche (12→13): octavos del jueves 12, con el debut del top-4 femenino
(Brea-Triay, Josemaría-Bea, Ari-Ustero, Fernández-Calvo) y los resultados de los debuts
masculinos del miércoles.

Hechos verificados a 2026-11-10 (para la noche del 10→11): **Dubai P1 EN MARCHA (8-15 nov)**.
Hoy martes 10 se juegan las primeras rondas con las parejas que no son cabezas de serie
(studypadel: ronda de 64 y de 32 programadas); los 16 cabezas de serie masculinos debutan el
miércoles 11 en dieciseisavos y el top-4 femenino entra directo en octavos. Publicada la pieza
de autor de hoy (ver item marcado). Datos verificados: **palmarés de Dubái** — Coello-Tapia
2024 y 2025 (final 2025 6-3 6-4 a Galán-Chingotto, 11º título de su temporada: padeladdict),
Fernández-González 2025 (6-1 7-5 a Brea-Triay: padeladdict) y Brea-González 2024 (studypadel +
padelfip); **ficha del torneo**: 479.068 € en premios, 1.000 pts al campeón, último P1 de la
temporada (studypadel); **premios por edición**: 470.000 € (2024), 474.500 € (2025), 479.068 €
(2026) (studypadel); **Kuwait** — 7º título de Triay-Brea en 2026, 59º de Triay (la más
laureada), 13º de Coello-Tapia en 2026, ventaja de 2.780 puntos en la FIP Race con 4.500 aún
en juego (redbull.com); **Bea-Josemaría**: 6 títulos en 2026, último el P2 de Valladolid del
28-jun, racha de 5 trofeos seguidos (la más larga del femenino), cruces de octavos
Collombon-Sharifova / Fassio-Virseda, y Brea-Triay vs Saiz-Talavan o dos clasificadas, con los
cuartos teóricos 1-6, 8-4, 3-5 y 7-2 (padel-magazine + padelfip).
Pieza natural próxima noche (11→12): debuts de los cabezas de serie masculinos del miércoles 11
—verificar OOP y resultados en premierpadel.com / studypadel antes de escribir.

Hechos verificados a 2026-11-09 (para la noche del 9→10): **Dubai P1 EN MARCHA (8-15 nov,
Hamdan Sports Complex)**. Fuentes: premierpadel.com (ficha del torneo y calendario de días
8→15 nov), FIP (calendario: 08-15 nov), Instagram/Facebook oficiales de Emaar Dubai Premier
Padel P1 (sede y fechas) y elneverazo (crónica del sorteo, 8-nov). **La contradicción de
fechas queda resuelta: 8-15 de noviembre** (la home de premierpadel.com mostraba 7-14 y la
ficha de la FIP 08-15; los días de juego publicados van del 8 al 15). Sorteo del cuadro
final el domingo 8. **Bajas: Ale Galán (sigue sin recuperarse; tampoco jugó el Mundial, entró
Javi Leal) y Fede Chingotto** — la pareja dos del ranking se pierde el torneo, como ya pasó
en Kuwait. **Masculino, cabezas de serie: 1 Tapia-Coello (ya son número uno del año,
asegurado en Kuwait con su 5º título seguido: París, Róterdam, Düsseldorf, Milán y Kuwait),
2 Lebrón-Augsburger, 3 Stupaczuk-Jon Sanz, 4 Paquito Navarro-Di Nenno**. Las 16 parejas
cabezas de serie están exentas de los treintaidosavos y debutan el **miércoles 11** en
dieciseisavos. Mitad de Tapia-Coello: Yanguas-Coki Nieto, Guerrero-Leal, Libaak-Alfonso,
Bautista-Bergamini, De Pascual-Garrido, Maxi Sánchez-Sanyo. Mitad de Lebrón-Augsburger:
Momo-Campagnolo, Tello-Arce, Alonso-Goñi, Jofre-Esbrí, Álex Ruiz-Javi García,
Barahona-Piotto. **Femenino: 1 Brea-Triay (cerca de asegurar el nº1 del año; ganaron Kuwait
remontando), 2 Bea-Josemaría, 3 Ari Sánchez-Ustero (3 de los últimos 4: París, Róterdam y
Milán), 4 Claudia Fernández-Martina Calvo**; las cuatro exentas de dieciseisavos y debutan
el **jueves 12** en octavos. TV: **Red Bull TV desde cuartos hasta la final; previos en
YouTube de Premier Padel**. Es el **último P1 de la temporada**: después, Mexico Major
(23-29 nov) y Finals Barcelona (10-13 dic). Publicada la previa de hoy (ver item marcado).
Pieza natural próxima noche (10→11): jornada de treintaidosavos del martes 10 con las
parejas no cabezas de serie, o previa de los debuts del miércoles.

Hechos verificados a 2026-11-08 (para la noche del 7→8): **Mundial de Pádel de Doha — FINALES
DEL SÁBADO 7 COMPLETADAS**. Fuentes: bolapadel (crónica de las dos finales con marcadores,
tiempos y datos de contexto), beIN Sports ES (crónica + palmarés), Padel Magazine (análisis
del partido decisivo), MARCA (directo), studypadel (cuadro). **Final masculina: España 2-1
Argentina** → 5º Mundial masculino (1998, 2008, 2010, 2021 y 2026), primero desde 2021 —
también en Doha —; Argentina buscaba el tercero seguido y suma 12 títulos. P1: Lebrón-Goñi
5-7 7-5 6-2 a Di Nenno-Augsburger en 1h59 (4-2 abajo en el 2º set; tercera remontada de Goñi
tras Suecia y Portugal, las tres perdiendo el primer set; Lebrón y Augsburger son pareja en
el circuito). P2: Tapia-Chingotto 6-1 6-2 a Paquito-Sanz en 54' (primera derrota de España en
todo el torneo). P3: Coello-Coki Nieto 6-3 6-2 a Libaak-Alfonso en 1h19 (en 2024 esa misma
pareja ganó 6-1 6-2 su partido y Argentina se llevó la serie). Galán, baja por lesión tres
días antes; entró Javi Leal. Seleccionador: Juanjo Gutiérrez. Coello venía de ganar el Major
de Kuwait con Tapia. **Final femenina: España 2-0 Argentina** → 10º Mundial, 7º consecutivo,
primero de Carolina Navarro como seleccionadora: Ari Sánchez-Ustero 6-3 6-3 a Osoro-Fassio;
Josemaría-Triay 6-2 6-7 6-3 a Brea-Jensen en 2h23 (único set que cedió España en el torneo;
Triay ganó a Brea, su pareja, una semana después de ganar Kuwait juntas); Bea González y
Claudia Fernández no jugaron. Calendario: el **Dubai P1** va esta semana, pero las fuentes
oficiales se contradicen (FIP y studypadel: 8-15 nov; premierpadel.com muestra 7-14 en la home
y 8-15 en la ficha) → no publicar fechas cerradas. **Hueco de catálogo**: Coki Nieto, Aimar
Goñi, Paula Josemaría y Andrea Ustero siguen sin ficha de producto (página de jugador sin
pala asociada).

Hechos verificados a 2026-11-06 (para la noche del 6→7): **Mundial de Pádel de Doha — cuartos
resueltos el jueves 5, semifinales HOY viernes 6**. Fuentes: padeladdict (resultados cuartos
05-nov + semis 06-nov), sport.es (04/05-nov). **Cuartos masculinos:** España 2-0 Brasil sin
jugar el tercer punto (Coki Nieto/Jon Sanz 6-2 6-2; Javi Leal/Arturo Coello 6-2 6-1; Lebrón y
Goñi no jugaron); Argentina 3-0 Alemania sin ceder set (Chingotto/Alfonso 6-1 6-1;
Augsburger/Di Nenno 6-0 6-4; Stupaczuk/Arce 6-3 6-0); Italia 2-0 Suecia remontando sus dos
primeros partidos; Portugal 2-0 Países Bajos. **Cuartos femeninos:** España 3-0 Suecia
(Josemaría/Bea 6-0 6-1 — primera vez juntas en el torneo; Ortega/Calvo 6-0 6-2; Ustero/Ari
6-1 6-2), sin ceder un set en todo el torneo; Argentina 3-0 Portugal (Brea/Jensen doble 6-0;
Osoro/Fassio 6-1 6-3; Riera/Bidahorria 6-2 6-0); Francia 2-0 Países Bajos (sorpresa: las
neerlandesas habían ganado su grupo con pleno) e Italia 2-0 Brasil. **Semifinales hoy:** fem
12:00 ES (España-Francia pista central; Argentina-Italia Grand Stand 1) · masc no antes 16:00
ES (Argentina-Italia central; España-Portugal Grand Stand 1). Finales sábado 7: tercer puesto
por la mañana, femenina 12:00, masculina 16:00; 1,2 M€; Movistar Plus+ en España, Red Bull TV
y YouTube FIP fuera. España defiende corona femenina (2024) y Argentina es la vigente campeona
masculina. Galán causó baja por lesión (30-oct) y entró Javi Leal. Sanz dejó a Coki en agosto
para jugar con Stupaczuk desde el P1 de Madrid; en Doha Sanz vuelve con Coki y Stupa juega con
Arce — pueden cruzarse solo en la final (Sanz lo dijo esta semana). Chingotto-Galán son la 3ª
pareja del ranking y ganaron el P1 de Madrid 2026, pero no pueden jugar juntos en el Mundial.
Pieza natural próxima noche (7→8): finales del sábado (resultados) o previa del Dubai P1
(7-14 nov, primer día de cuadro).

Hechos verificados a 2026-11-05 (para la noche del 5→6): **Mundial de Pádel de Doha — fase de
grupos cerrada, cuartos HOY jueves 5**. Fuentes: mundo deportivo (04-nov 22:36), sport.es,
padelblue (grupos), red bull. Cuadros: Mujeres A España/Brasil/Alemania/GB · B Argentina/
Francia/Chile/Bélgica · C Italia/Suecia/Egipto/Indonesia · D Portugal/Países Bajos/EEUU/
Paraguay. Hombres A Argentina/Francia/Australia/Países Bajos · B España/EAU/Suecia/Paraguay ·
C Portugal/Chile/Catar/Alemania · D Italia/Brasil/EEUU/México. **Cruces de cuartos (MD):**
fem España-Suecia (12:00 ES, Grand Stand 1), Argentina-Portugal, Países Bajos-Francia,
Italia-Brasil; masc España-Brasil (desde 16:00 ES), Argentina-Alemania, Portugal-Países Bajos,
Italia-Suecia. Jornada 3 (mié 4): España 3-0 Brasil fem (Ari-Ortega 6-1 6-1 a Piltcher-Giusti;
Triay-Fernández 6-0 6-0 a Hossen-Acunha; Calvo-Ustero 6-2 6-0 a Cirne-Abbud; los tres partidos
en menos de una hora) y 3-0 EAU masc (Lebrón-Leal 6-0 6-1; Paquito-Sanz 6-0 6-2; Yanguas-Coki
6-1 6-1, debut de Coki). Argentina 3-0 Francia fem (Brea-Jensen 6-0 6-0; Osoro-Fassio 6-2 6-2;
Riera-Bidahorria 6-1 6-1) y 3-0 masc con susto: Tapia-Libaak 5-7 6-3 6-4 a Fonteny-Joris en
1h46; Stupa-Chingotto 6-2 6-1; Alfonso-Di Nenno cerraron. España: 9 partidos y 9 sets... en
femenino 18 sets ganados y solo 9 juegos cedidos; masculino 9 partidos y 1 set cedido.
Países Bajos tumbó a Portugal en el grupo femenino (sorpresa de la jornada). Semis viernes 6
(12:00/16:00), finales sábado 7 (tercer puesto mañana, finales 12:00 y 16:00); 1,2 M€;
Movistar Plus+ desde cuartos, Red Bull TV y YouTube FIP. Récord del torneo: Ornella Beltramino
(EEUU, Miami), 13 años 1 mes 27 días, debutante más joven en un Mundial absoluto. España y
Argentina en mitades distintas del cuadro → solo pueden cruzarse en la final. Pieza natural
próxima noche (6→7): semis del viernes + previa de las dos finales del sábado.

Hechos verificados a 2026-11-04 (para la noche del 4→5): **Mundial de Pádel de Doha EN MARCHA
(2-7 nov, Khalifa International Tennis & Squash Complex)** — fase de grupos cerrada hoy
miércoles con los 8 partidos de cada cuadro a la misma hora (mujeres 12:00 ES / hombres
16:00 ES; OOP elneverazo). Estado tras la jornada 2 (martes 3), artículo publicado (ver item
marcado): **España 3-0 Paraguay** (Yanguas-Leal 6-4 6-3 —debut mundialista de Leal, entró por
la lesión de Galán—, Paquito-Lebrón 6-0 6-2 a Petit-Popovich, Goñi-Coello 6-1 6-3 a
Miranda-Rodríguez) y **España 3-0 Gran Bretaña** (Ustero-Calvo 6-0 6-0 a Norton-Jackson,
Ortega-Bea 6-1 6-1 a Gibson-Nicholas, Josemaría-Ari 6-0 6-1 a Phillips-Tordoff; 5 juegos
cedidos en 12 sets en dos eliminatorias). Clasificación oficial (studypadel): Masc B España
2-0 (12-1 sets), Suecia 1-1 (7-6), Paraguay 1-1 (6-7), EAU 0-2 (1-12) → **España ya es
matemáticamente primera**; Fem A España 2-0 (12-0), Brasil 1-1 (8-5), Alemania 1-1 (4-8), GB
0-2 (1-12) → el liderato se decide hoy vs Brasil (solo un 0-3 dejaría a España segunda).
**Alemania remontó a Brasil 2-1** (Brasil ganó el 1º 6-1 6-0 y perdió los dos siguientes 6-2
6-2 y 6-1 6-1: 24-6 en juegos). Argentina 3-0 Países Bajos (Tapia-Libaak 6-4 6-2 —debut de
Tapia en el torneo—, Stupa-Arce 6-1 6-3, Augsburger-Chingotto 6-3 6-4); Francia 3-0 Australia;
Chile 2-1 Catar; Portugal 3-0 Alemania; Italia 3-0 México; Brasil 3-0 EEUU; Suecia 3-0 EAU.
Hoy: España-Brasil (12:00, Grand Stand 1, Red Bull TV), España-EAU (16:00, GS2), Argentina-
Francia (GS2 12:00 fem / P5 16:00 masc), Suecia-Paraguay (central 16:00, decide el 2º billete
del B), Italia-Brasil (P6) y Portugal-Chile (P7). Cuartos jueves 5, semis viernes 6, finales
sábado 7; 1,2 M€; Movistar Plus+ desde cuartos, Red Bull TV (central + pista 1) y YouTube FIP.
Pieza natural próxima noche (5→6): cuartos con los cruces ya definidos. Tabla de demanda
real: todo ✓.

Hechos verificados a 2026-10-30 (para la noche del 30→31): **Kuwait Major EN MARCHA
(25-31 oct)** — cuartos del jueves 29 completados (artículo publicado, ver item
marcado): **Libaak-Alfonso (12) tumban a Di Nenno-Paquito (5) 7-6(5) 6-1** remontando
un 2-5 en el tie-break del 1er set (nota oficial premierpadel): primera semi de Major
de la pareja (2ª juntos tras Madrid P1), ≥780 pts FIP Race asegurados, primera
victoria de Alfonso sobre Navarro (0-3 previo); Libaak y Arce juegan el Mundial FIP
con Argentina la semana que viene. Alonso-Goñi (11) aplastan a Stupa-Sanz (4) 6-1 6-2
en 54' (partido más corto del día, 1ª semi desde Asunción en mayo); Tello-Arce (9)
cierran el sueño de Sintes-Zamora —pareja de ranking más baja en unos cuartos de
Major— 6-4 6-2 en 1h07 (Tello vuelve a una semi de Major 4 años después: París 2022,
final con Chingotto); Coello-Tapia (1) 6-1 6-4 a Bautista-Bergamini (11) — si llegan
a la final, nº1 de fin de año 4ª temporada seguida casi asegurado. Femenino: top-4
entero en semis por 4º torneo seguido — Ari-Ustero (3) sufre casi 3h vs Icardo-Jensen
(campeonas Bordeaux P2): 1-3 y 4 bolas de rotura salvadas en el 3er set, 3-6 6-4 7-5;
Josemaría-Bea (2) 6-2 6-4 a Rufo-Iglesias (13); Triay-Brea (1) 6-1 6-0 a Dal Pozzo-
Rodríguez (12); Calvo-Fernández (4) 6-1 6-0 a Ortega-Araújo (5), semis en los 8
torneos que llevan juntas. Semis HOY viernes 30 (OOP premierpadel, GMT+3): 14:00
local (12:00 ES) Sánchez-Ustero vs Josemaría-Bea; nb 16:00 (14:00 ES) Alonso-Goñi vs
Tello-Arce —finalista debutante garantizada—; nb 18:00 (16:00 ES) Triay-Brea vs
Calvo-Fernández; nb 20:00 (18:00 ES) Coello-Tapia vs Libaak-Alfonso (5º duelo entre
ambos). Final sábado 31 a las 16:00 ES, Red Bull TV, 2.000 pts y 1.044.849 €. Pieza
natural próxima noche: resultados de las semis del viernes + previa de la final del
sábado. Viena/Basilea 500 cierran este fin de semana — verificar si Alcaraz (Viena)
o Djokovic (Basilea) llegan a final → posible pieza tenis del sábado. Tabla de
demanda real: todo ✓.

Hechos verificados a 2026-10-29 (para la noche del 29→30): **Kuwait Major EN MARCHA
(25-31 oct)** — octavos del miércoles 28 completados (artículo publicado, ver item
marcado): BOMBA masculina Libaak-Alfonso (nº30) remontan a Lebrón-Augsburger (3)
4-6 7-5 6-1 — segunda vez esta temporada que les eliminan (ya en octavos del Madrid
P1 7-6 7-5, verificado elneverazo); Sintes-Zamora barren a Javi García-Álex Ruiz
6-3 7-5 y estrenan casillero de cuartos de Major; Coello-Tapia 6-2 6-1 a
Goenaga-Collado; Bautista-Bergamini (10) remonta a Coki-Yanguas (6) 1-6 6-4 6-2;
Di Nenno-Paquito 6-3 6-0; Stupa-Sanz 6-2 7-5 a Jofre-Esbrí; Edu Alonso-Aimar Goñi
tumban a Guerrero-Leal 6-4 6-4; Tello-Arce 6-3 3-6 6-1 a Perino-Domínguez.
Femenino: top-4 entero en cuartos — Triay-Brea 6-0 6-1, Josemaría-Bea 6-1 6-0,
Ari-Ustero 6-2 6-1, Calvo-Fernández remonta a Velasco-Eugenio; Rufo-Iglesias
apaga el sueño de Bidahorria-Riera 6-2 6-2; Nuria Rodríguez-Dal Pozzo y Ortega-
Araújo también dentro. HOY jueves 29 CUARTOS (OOP elneverazo/studypadel): Tello-
Arce (9) vs Sintes-Zamora (07:00 ES), Josemaría-Bea vs Rufo-Iglesias, Stupa-Sanz
(4) vs Alonso-Goñi, Triay-Brea vs Rodríguez-Dal Pozzo, Fernández-Calvo vs Ortega-
Araújo, Di Nenno-Paquito (5) vs Libaak-Alfonso (~12:30 ES), Ari-Ustero vs Icardo-
Jensen, Coello-Tapia (1) vs Bautista-Bergamini (~14:00 ES). Viernes 30 semis,
sábado 31 final 16:00, todo en Red Bull TV (YouTube ya cerrado). Pieza natural
próxima noche: semifinales del viernes con los cuartos de hoy resueltos. Viena/
Basilea 500 terminan viernes/domingo — si Alcaraz o Djokovic llegan a final,
candidato a pieza del sábado. Tabla de demanda real: todo ✓.

_Por la Regla 0 del protocolo, si un torneo está en curso este item va primero. Hechos
verificados a 2026-10-13: **Rolex Shanghai Masters EN MARCHA (7-18 oct), hoy jornada de
octavos (R16) de la mitad alta** — lunes 12 completó el cuadro con la BOMBA: Bergs d.
Alcaraz (2) 7-5 7-6(4) (nº39, 9º ace en la 1ª bola de partido, mayor triunfo de su
carrera; ABC/AP/enca), Tsitsipas d. Fritz (11) 3-6 7-5 6-3, Paul (15) d. Vacherot (17)
6-4 6-2 (el campeón defensor de 2025, que entró como nº204, fuera), vdZ d. Fils (8)
7-5 6-4, Ruud (20) d. Tien (14) 6-4 7-6(3), FAA (4) d. Carreño 6-3 4-6 6-1, Jodar (12)
d. Lehecka (22) 4-6 7-6(2) 6-4 (40-16, 11º live Race), Medvedev (5) d. Svrcina 6-2 6-3.
Octavos HOY martes 13: De Miñaur (9)-Khachanov (26), Gea-Menšík (13), noche Zverev
(1)-Bublik (19) y Davidovich-Hurkacz (puntodebreak OOP); MAÑANA miércoles 14:
Bergs-Paul (15), Jodar-vdZ, Ruud (20)-FAA (4) y Tsitsipas-Medvedev (5) (gazzetta).
Cuartos jueves 15, final domingo 18. **Zverev ya es matemáticamente nº1 mundial del
año 2026** (atptour 11 oct: 1er alemán + más veterano en estrenarse, 29a11m). Sinner:
temporada cerrada (rodilla derecha). Pádel: **Milano P1 EN MARCHA (12-18 oct, Allianz
Cloud; oficial milanopremierpadel.com + FIP + Red Bull TV desde cuartos — OJO:
premierpadel.com homepage muestra fechas 22-30 oct, verificar antes de escribir pieza
de Milán)** y **Wuhan Open (WTA 1000, 12-18 oct)** en marcha. Raquetas verificadas hoy:
Khachanov juega **Wilson Defyer 98** (iq.tennis 2026) y Davidovich **Head Extreme MP**
con Lynx Tour (iq.tennis 2026) — ningún molde en catálogo. Antes de escribir, comprobar
`src/content/noticias/` para no duplicar temas._

Hechos verificados a 2026-10-15 (para la noche del 15→16): **Milano P1 EN MARCHA hasta
el 18** — los octavos son hoy jueves 15 (artículo hecho, ver item siguiente); el viernes
16 se juegan los cuartos y el sábado 17 las semifinales, con el posible Galán-Chingotto
vs Lebrón-Augsburger (misma mitad del cuadro) en el horizonte — la noche del 16→17 debería
escribir cuartos/semis. **Shanghai Masters EN MARCHA (7-18 oct)**: cuartos hoy jueves 15,
semis el viernes 16 y final el domingo 18 — verificar resultados en atptour.com /
puntodebreak antes de escribir. Tabla de demanda real: todo ✓.

Hechos verificados a 2026-10-16 (para la noche del 16→17): **Shanghai Masters (7-18 oct)** —
los cuartos van repartidos: el jueves jugó la mitad alta (Zverev d. De Miñaur 6-4 6-4 en 78
min; Davidovich d. Gea 4-1 RET por lesión en el psoas) y HOY viernes se juegan los otros dos
(Jodar–Ruud no antes de 14:30 local / 08:30 España; Medvedev–Paul no antes de 18:00 / 12:00 —
OOP oficial rolexshanghaimasters.com). **Primera semifinal ya firme: Zverev–Davidovich, sábado
17; final domingo 18.** La pieza de mañana = previa de las semis con los resultados de hoy
(verificar en atptour.com antes de escribir). **Milano P1 (12-18 oct)**: ayer se completaron los
octavos (Tapia-Coello, Galán-Chingotto —dobles 6-1—, Lebrón-Augsburger, Stupa-Sanz,
Alfonso-Libaak, Guerrero-Leal, Garrido-De Pascual y Momo-Campagnolo, a cuartos; fuera
Di Nenno-Paquito y Yanguas-Lijó; resultados completos en elneverazo) y hoy viernes se juegan
los cuartos — candidata natural de Regla 0 para la noche del 16→17 (cuartos/semis; semis sábado
17, final domingo 18). Tabla de demanda real: todo ✓; Tommy Paul estrena página.

Hechos verificados a 2026-10-17 (para la noche del 17→18): **Milano P1 (12-18 oct)** — cuartos
del viernes 16 sin sorpresas (las 8 primeras cabezas de serie a semis: Tapia-Coello 6-2 6-2 a
Guerrero-Leal en 59′, Stupa-Sanz 6-3 6-4 a Momo-Campagnolo, Galán-Chingotto 6-3 7-6(4) a
Alfonso-Libaak, Lebrón-Augsburger 7-6(1) 6-3 a Garrido-De Pascual; Triay-Brea 6-2 7-6(4) a
Velasco-Eugenio, Sánchez-Ustero 6-4 6-3 a Salazar-Osoro [despedida de Salazar en Italia],
Calvo-Fernández 6-1 6-2 a Ortega-Araújo, Josemaría-Bea 6-1 RET por lesión de Icardo).
Semifinales HOY sábado 17 desde las 14:00 (Triay-Brea–Sánchez/Ustero; Tapia-Coello–Stupa/Sanz;
no antes de 18:00 Fernández-Calvo–Josemaría/Bea; Augsburger-Lebrón–Galán/Chingotto); final
domingo 18 a las 15:00 — la noche del 17→18 debe cerrar el torneo (previa de finales con las
semis del sábado ya resueltas). **Shanghai Masters** — semis HOY sábado 17: Zverev–Davidovich
Fokina y Medvedev–Jodar (el español batió a Ruud 4-6 6-4 6-3 y el ruso a Paul 6-3 1-6 6-3;
final domingo 18) — verificar en atptour.com antes de escribir. Tabla de demanda real: todo ✓.

Hechos verificados a 2026-10-18 (para la noche del 18→19): **Milano P1 CERRADO HOY domingo 18**
(previa de finales publicada; ver item marcado abajo). Las finales se juegan hoy 15:00 CEST:
femenina primero (Sánchez-Ustero vs Josemaría-Bea) y masculina después (Tapia-Coello vs
Augsburger-Lebrón). Semis del sábado 17 verificadas: Lebrón-Augsburger d. Galán-Chingotto
**0-6 6-2 6-2** (74% puntos de los nº2 en el 1er set, luego 72%/67% para Lebrón-Augsburger;
padel-magazine), Tapia-Coello d. Stupa-Sanz **6-4 6-3** (1h18; 17 victorias seguidas y **300
victorias de Coello en Premier Padel, primero de la historia**; padel-magazine), Ari-Ustero d.
Triay-Brea **6-1 6-4** (1h15; 3ª seguida ante las nº1; marca), Josemaría-Bea d. Fernández-Calvo
**6-2 7-6** con match point de +2 minutos cerrado con remate de Paula (padel-magazine). Extra:
Lebrón-Augsburger solo tienen 1 título juntos (Brussels P2, abril, remontando la final a
Tapia-Coello 2-6 6-3 6-3 — única pareja que les ha ganado una final); Milán = 2 títulos de
Lebrón (2022, 2023 con Galán). Próximo torneo: **Kuwait Major 23-31 oct** — la noche del 19→20
puede cubrir los campeones de Milán (verificar en premierpadel.com) o seguir backlog si aún no
hay resultados. **Shanghai Masters final HOY domingo 18** (Zverev–Davidovich vs
Medvedev–Jodar; verificar ganador para posible pieza tenis). Tabla de demanda real: todo ✓.

Hechos verificados a 2026-10-19 (para la noche del 19→20): **Milano P1 CERRADO — campeones
publicados (ver item marcado abajo)**. Finales del domingo 18: Tapia-Coello d. Lebrón-Augsburger
**4-6 6-3 6-2** (4º título seguido, 12º de 2026, 18 victorias consecutivas; décimo duelo del año
entre ambas: 9-1; elneverazo/padel-magazine/tennistonic); Ari-Ustero d. Josemaría-Bea
**7-6(3) 6-3** en 1h49 remontando un 2-5 en el primer set (5º título del año, 3º en los últimos 4
torneos; recortan a 1.980 puntos el nº1 femenino; **Ari Sánchez = 58 títulos, iguala a Gemma Triay
y Alejandra Salazar como la más ganadora de la historia del pádel femenino**; padel-magazine).
**Shanghai Masters CERRADO**: Davidovich Fokina d. Jodar **1-6 7-6(5) 6-4** (primer Masters 1000
del malagueño, salvó bola de partido ante Tiafoe en 3R; Jodar se queda a las puertas del top-10,
11º; atptour.com). **Próximo: Kuwait Major 26-31 oct** (subido de P1 a Major solo 2026; arranca
lunes que viene — la noche del 20→21 puede cubrir previa/1ª jornada). Esta semana ATP: Almaty,
Bruselas y Lyon (250) + Viena 500. Tabla de demanda real: todo ✓.

Hechos verificados a 2026-10-20 (para la noche del 20→21): **Shanghai Masters CERRADO — pieza de
campeones publicada (ver item marcado abajo)**. La final del domingo 18: Davidovich Fokina d.
Jodar **1-6 7-6(5) 6-4 en 2h28** (atptour.com oficial: primer Masters 1000 del malagueño y título
más grande de su carrera; tercera remontada por set en contra de la semana tras Tiafoe —bola de
partido salvada en 3R—, Hurkacz en cuartos y Zverev en semis 5-7 6-4 6-3 con dos MPs salvadas por
el alemán; +13 puestos al nº13, mejor ranking de su carrera; 10 victorias seguidas en China tras
Chengdu; perdidas sus 5 primeras finales, ganadas las 3 últimas: Mallorca, Chengdu, Shanghái).
Jodar: primera final de Masters 1000 con 20 años (empezó 2026 en el nº168), tumbó a Medvedev en
semis 6-3 6-4 (3 MPs salvadas por el ruso al saque con 3-5), nº11 = mejor ranking, **9º de la
Race a Turín**, dentro de puestos de clasificación. Zverev ya nº1 de fin de año; Viena (500) desde
el 26 con Zverev y Alcaraz en cuadro. Dobles: Miedler-Oberleitner 6-3 6-4 a Cabral-Tracy.
**Pádel: SIN torneo en curso** (Kuwait Major 26-31 oct, arranca el lunes 26 — previa/registro
cerrado; pieza natural de la noche del 25→26 o 26→27 con el cuadro). Premier Padel homepage
muestra "MILANO P1 22-30 oct": es la edición de 2025 NO actualizada en portada; FIP/Kuwait =
fuente buena. Esta semana ATP: Almaty/Bruselas/Lyon (250, esta semana) y Viena/Basilea (500, desde
el 26); WTA: Ningbo 500 y Osaka 250. Tabla de demanda real: todo ✓.

Hechos verificados a 2026-10-22 (para la noche del 22→23): **SIN torneo EN MARCHA** (pádel:
Kuwait Major 26-31 oct, arranca el lunes — pieza natural de la noche del 25→26 o 26→27 con
el cuadro; ATP esta semana: Almaty/Bruselas/Lyon 250 con cuadros ya en cuartos, sin nombres
top cubribles con catálogo; Viena/Basilea 500 desde el lunes 26 — **Alcaraz WC en Viena y
Djokovic WC en Basilea, pieza fuerte para la noche del 25→26 o 26→27**). La historia grande
y fresca de HOY (Regla 0): **FIP + Premier Padel hacen oficial el 20 de octubre como World
Padel Day** con campaña para Brisbane 2032 (anuncio 20 oct desde Lausana, premierpadel.com
oficial): 40M jugadores amateur en 191 países, 47% mujeres, 91.000 pistas, FIP Tour en 59
países, Promises 36, retransmisión en 244 territorios, €8.600M al PIB mundial 2026 y 236.000
empleos (OpenEconomics); Padel Invitational UBS en la Ópera de Sídney 15-16 ago (pista
temporal con Pat Rafter); Olympic inclusion AÚN NO decidida (el COI decide; matiz cubierto en
la pieza). Tabla de demanda real: todo ✓.

Hechos verificados a 2026-10-25 (para la noche del 25→26): **Kuwait Major EN MARCHA
(25-31 oct, Rafa Nadal Academy Kuwait)** — pieza de previa+cuadro publicada (ver item
marcado abajo). Verificado en FIP oficial (padelfip.com/events/kuwait-major-2026: cuadro
principal 25-31 oct, hombres 1ª ronda HOY domingo 25 desde las 14:00, mujeres estreno
lunes 26 12:00; octavos miérc 28, cuartos juev 29, semis vier 30 14:00, final sáb 31
16:00; premio €1.044.849; 48 parejas masc + 40 fem; indoor, estructuras MejorSet, turf
MONDO, bolas Bullpadel Next Pro), EFE/diariosigloxxi (ascenso P1→Major por aplazamiento
de Doha; sede ya acogió Kuwait P1 2024 y FIP World Cup Pairs 2025), Premier Padel
premierpadel.com (nota oficial "The Battle for No. 1... Arrives in Kuwait": Galán-Chingotto
BAJA confirmada por lesión del madrileño; Coello-Tapia 4 títulos seguidos París-Róterdam-
Düsseldorf-Milán; féminas: Ari-Ustero 3 de los últimos 4 títulos, a 1.980 pts de Triay-Brea
con 6.500 aún en juego), tennistonic (cuadro: Tapia-Coello 1, Lebrón-Augsburger 3 MISMA
mitad → semis posibles; Stupa-Sanz 4 y Guerrero-Leal 7 en la baja; posibles cuartos
Paquito-Di Nenno 5 vs Lebrón-Augsburger; Coki-Yanguas 6 en zona Coello; en féminas Triay-
Brea 1, Josemaría-Bea 2, Ari-Ustero 3, Fernández-Calvo 4), redbull.com (Red Bull TV emite
el Kuwait Major 26-31 en directo). ATP esta semana: Viena 500 (Alcaraz debuta martes ante
Khachanov — as.com; Zverev en cuadro) y Basilea 500 desde el lunes (Wawrinka se retira
allí; Jódar y Davidovich en cuadro, podrían cruzarse en cuartos — as.com/marca). Piezas
naturales próximas noches: cuartos/semis Kuwait (29-30 oct), final Kuwait (31 oct), Viena/
Basilea con raquetas del catálogo si hay nombres cubribles. Tabla de demanda real: todo ✓.

Hechos verificados a 2026-10-27 (para la noche del 27→28): **Kuwait Major EN MARCHA
(25-31 oct)** — jornada 2 del lunes 26 completada (artículo publicado, ver item marcado):
primera víctima de peso Momo González-Campagnolo (CS8) ante Sintes-Zamora 4-6 3-6 5-7 en
dieciseisavos; debuts con victoria de Stupa-Sanz (6-2 7-6(3)), Di Nenno-Paquito (6-2 6-3)
y Guerrero-Leal (3 sets); Libaak-Alfonso 6-2 6-0; caen los verdugos de Aguirre-Lijó
(Ruiz-López ante Javi García-Álex Ruiz). Cuadro FEMENINO 1ª ronda: fuera Collombon-
Sharifova ante Aguilar-Escacena; Carrascosa-Fernández (previa) ganan de nuevo; wild cards
locales Al Qenaei-Guimet y Hasan-Atencia fuera; Manquillo-Lucía Sainz cómodas. HOY martes
27 (OOP elneverazo): 2ª jornada de dieciseisavos MASCULINOS — debuts Coello-Tapia (1) vs
Abbate-Dal Bianco (no antes 18:00 ES), Lebrón-Augsburger (3) vs Belluati-Abud (16:00 ES),
Coki Nieto-Yanguas (6) vs Solano-Pereyra (14:00 ES), Tello-Arce, Bautista-Bergamini,
Goenaga-Collado vs Garrido-De Pascual; FEMENINO dieciseisavos COMPLETOS hoy (Salazar-Osoro
vs Bidahorria-Riera, Ortega-Araújo, Icardo-Jensen, Castelló-Rodríguez, Llaguno, Virseda,
Godallier-Peralta, Jensen...; Triay-Brea, Josemaría-Bea, Ari-Ustero y Fernández-Calvo
exentas a octavos). Miércoles 28 = octavos completos (ambos cuadros), jueves 29 cuartos,
viernes 30 semis, sábado 31 final 16:00. Pieza natural de la próxima noche: octavos del
miércoles con las favoritas ya en pista. Viena 500 también en marcha (Alcaraz debuta
martes vs Khachanov) — verificar resultado antes de escribir; Basilea con Djokovic WC.
Tabla de demanda real: todo ✓.

Hechos verificados a 2026-10-28 (para la noche del 28→29): **Kuwait Major EN MARCHA
(25-31 oct)** — jornada 3 del martes 27 completada (artículo publicado, ver item
marcado): sorpresa femenina Bidahorria-Riera (nº21, 3 títulos FIP Tour juntos este
año: Nairobi/Sevilla/Ámsterdam; Riera 8 títulos en 2026) tumban a Salazar-Osoro (8)
6-2 2-6 6-1 en 2h05 — golpe duro a sus aspiraciones de Finals (les quedan Dubai P1
y Mexico Major); debuts masculinos sin sustos: Coello-Tapia 6-3 6-0 a Abbate-Dal
Bianco en 54′ (título = 4ª temporada seguida como nº1), Lebrón-Augsburger 6-4 6-3
a Belluati-Abud en 1h18, Coki-Yanguas sufre 3 sets (6-3 3-6 6-4) con Nieto de
vuelta tras lesión; caen Garrido-De Pascual (16) ante Goenaga-Collado 6-2 7-6(4);
Tello-Arce y Bautista-Bergamini pasan; Ortega-Araújo 6-1 6-0 en 42′, Virseda-Fassio
e Icardo-Jensen cómodas, fuera Castelló-Rodríguez (16). HOY miércoles 28 octavos
completos (OOP elneverazo): femenino debuta el top-4 (Triay-Brea 1 vs Talaván-Saiz;
Josemaría-Bea 2 vs Montes-Barrera; Ari-Ustero 3 vs Fassio-Virseda; Calvo-Fernández
4 vs Velasco-Eugenio) + masculinos Stupa-Sanz vs Jofre-Esbrí, Libaak-Alfonso vs
Lebrón-Augsburger (16:00 ES), Coello-Tapia vs Goenaga-Collado (18:00 ES), Sintes-
Zamora vs Javi García-Álex Ruiz, Bautista-Bergamini (10) vs Coki-Yanguas (6);
último día gratis en YouTube (desde cuartos → Red Bull TV). Jueves 29 cuartos,
viernes 30 semis, sábado 31 final 16:00. Viena 500: Alcaraz debuta martes vs
Khachanov — verificar resultado si se cubre. Pieza natural próxima noche: cuartos
del jueves con los octavos de hoy resueltos. Tabla de demanda real: todo ✓.

1. [x] **Mundial de Doha, las dos finales: España recupera el trono masculino y firma el
   doblete (2-1 y 2-0 a Argentina)** — pieza Regla 0 de HOY sábado 7, publicada el domingo 8.
   Ángulo propio: crónica partido a partido de las dos finales (la remontada de Lebrón-Goñi
   desde set y break abajo, el 6-1 6-2 de Tapia-Chingotto que igualó la serie y el 6-3 6-2 de
   Coello-Coki en el decisivo) más una sección de material «la final, pala a pala» con 9
   ProductRef del catálogo (Coello Pro 2026, Viper 3.0 FW, Hack 04, Axion Attack 2.0, AT10
   Genius 18K, Neuron 02, Diablo Pro, Arrow HIT Light y Pearl W 26) y un Callout que declara
   el hueco de Coki, Goñi, Josemaría y Ustero sin ficha. Cierre con «lo que deja Doha»
   (irrupción de Goñi, rotación de Gutiérrez sin Galán, dudas de Argentina con Stupaczuk y
   el Dubai P1 de esta semana, sin fechas cerradas por la contradicción de las fuentes).
   — **HECHO 2026-11-08**: artículo
   `mundial-padel-doha-2026-final-espana-campeona` (ES+EN, kind novedad, readingMinutes 6, 9
   relatedProducts). Datos verificados: bolapadel (marcadores, tiempos, el 4-2 del primer
   partido, las tres remontadas de Goñi, el único set cedido por España, Triay-Brea y Kuwait),
   beIN Sports ES (palmarés 1998/2008/2010/2021 y los 12 títulos argentinos), Padel Magazine
   (5-1 → 5-2 y cierre con break en el tercer partido), studypadel (cuadro). Se eliminaron dos
   afirmaciones no verificables antes de commitear («Tapia invicto en todo el torneo» y Sanz
   con Coki «como en 2024»). Enlaces internos sin prefijo de locale (ES). Archivos:
   src/content/noticias/mundial-padel-doha-2026-final-espana-campeona.mdx,
   src/content/noticias/en/mundial-padel-doha-2026-final-espana-campeona.mdx, src/data/news.ts,
   docs/MEJORAS.md. Build OK + check:translations OK (153 productos); /es y /en a 200 con H1 +
   6 H2 + 2 Callouts + 9 fichas de producto por locale; primera en /es/noticias; en sitemap;
   screenshot docs/screenshots/2026-11-08-mundial-doha-final-espana-campeona.png (1080×486,
   36.437 colores únicos — verificado por DOM/píxeles, sin visión).

1. [x] **Mundial de Doha, jornada 2: España ya está en cuartos y hoy se juega el liderato
   femenino contra Brasil** — pieza Regla 0 de HOY miércoles 4: resultados del martes 3 +
   previa de la jornada que cierra los grupos. Ángulo propio: el contraste de los dos
   equipos españoles (las campeonas han cedido 5 juegos en 12 sets y ya han rotado a las
   ocho; los hombres, un solo set y Coki Nieto como única pieza sin jugar), el estreno
   mundialista de Javi Leal como recambio de Galán abriendo eliminatoria con Yanguas, y la
   remontada de Alemania a Brasil (24-6 en juegos en los dos últimos partidos) que convierte
   el España-Brasil de hoy en la final del Grupo A. Cierre de material con las palas de
   Argentina (Tapia-Libaak debutaron juntos) como rival que espera en el cuadro alto. —
   **HECHO 2026-11-04**: artículo
   `mundial-padel-doha-2026-jornada-2-liderato-brasil-emiratos` (ES+EN, kind novedad, 6
   relatedProducts: Electra Pro IT 26, Neuron 02 2026, Fenix Pro Black 2027, AT10 Genius 18K
   2026, Diablo Pro 2026, XPLO 02 2027). Datos verificados: Europa Press (crónica 3-nov con
   los tres marcadores de cada eliminatoria y el 3-0 femenino), studypadel (clasificaciones
   oficiales de los 8 grupos, marcadores de Argentina-Países Bajos y EAU-Suecia, y páginas de
   los ties), elneverazo (OOP completo del miércoles 4 por pistas y TV), padelblue (grupos,
   formato y premios). Todos los precios y fotos de los 6 productos comprobados en
   products.ts y real-images.json. Enlaces internos sin prefijo de locale (ES) y con
   `/en/...` (EN), sin dobles prefijos verificados en el HTML servido. Archivos:
   src/content/noticias/{,en/}mundial-padel-doha-2026-jornada-2-liderato-brasil-emiratos.mdx,
   src/data/news.ts. Build OK + check:translations OK (151 productos); /es y /en a 200 con
   H1 + 5 H2 + Callout + 6 fichas de producto por locale; primera en /es/noticias;
   screenshot docs/screenshots/2026-11-04-mundial-doha-jornada-2.png (1080×486, 34.403
   colores únicos, H1 en y=230 verificado por DOM — sin visión: píxeles + DOM).

1. [x] **Kuwait Major, semifinales: Libaak y Alfonso, de dos bombas a la cita con
   Coello-Tapia (torneo EN MARCHA 25-31 oct)** — pieza Regla 0 de HOY viernes 30:
   resultados de los cuartos del jueves + previa de las semifinales de hoy. Ángulo
   propio: la semana de la vida de Libaak-Alfonso (Lebrón-Augsburger en octavos y
   Di Nenno-Paquito en cuartos, remontando un 2-5 en el tie-break) con la cita de
   hoy ante Coello-Tapia como eje, la semi Alonso-Goñi vs Tello-Arce con finalista
   debutante garantizada, y el top-4 femenino en semis por 4º torneo seguido.
   — **HECHO 2026-10-30**: artículo `kuwait-major-2026-semifinales-libaak-alfonso-
   coello-tapia` (ES+EN, kind novedad, 12 relatedProducts: Diablo Pro 2026 Libaak,
   AT10 Genius 18K Tapia, Coello Pro 2026, Vertex 05 Tello, EA10 Ventus Attack Edu
   Alonso, Electra Stupa Pro ST4, Elite 02 Triay, Vertex 05 Woman Brea, Arrow HIT
   Light Ari, Pearl 2027 Bea, Wonder 2027 Claudia, Tritón T-One Icardo). Datos
   verificados: premierpadel.com (nota oficial cuartos 29 oct: marcadores,
   duraciones, contexto Finals/Mundial FIP, OOP semis) + elneverazo (7-6(5) 6-1
   Di Nenno-Paquito). Enlaces internos: cuartos y sintes-zamora (ES+EN), 2 guías,
   13 fichas producto por locale. Archivos:
   src/content/noticias/{,en/}kuwait-major-2026-semifinales-libaak-alfonso-coello-tapia.mdx,
   src/data/news.ts. Build OK (588 páginas, +6) + check:translations OK (150
   productos); /es y /en a 200; screenshot
   docs/screenshots/2026-10-30-kuwait-major-2026-semifinales.png (1080×486, 2.694
   colores únicos, verificado por DOM: H1+4 H2, Callout, 12/24 fichas producto,
   0 dobles prefijos /en/en/, scrollH ~4.560).

1. [x] **Kuwait Major, cuartos: Libaak y Alfonso repiten la dosis a Lebrón-Augsburger
   (4-6 7-5 6-1) y Sintes-Zamora sigue soñando (torneo EN MARCHA 25-31 oct)** —
   pieza Regla 0 de HOY jueves 29: resultados de los octavos del miércoles +
   previa de los cuartos de hoy. Ángulo propio: la segunda eliminación de
   Lebrón-Augsburger a manos de Libaak-Alfonso en la temporada (Madrid P1 y
   Kuwait) como eje, los primeros cuartos de Major de Sintes-Zamora, y las palas
   de los 8 supervivientes masculinos + top-4 femenino fichadas en el catálogo. —
   **HECHO 2026-10-29**: artículo `kuwait-major-2026-cuartos-libaak-alfonso-reyes`
   (ES+EN, kind novedad, 12 relatedProducts: Diablo Pro 2026 Libaak, AT10 Genius
   18K Tapia, Coello Pro 2026, XPLO 02 Di Nenno, Hack 05 Paquito, Electra Stupa
   Pro ST4, Axion Attack 2.0 Sanz, Vertex 05 Tello, EA10 Ventus Attack Edu
   Alonso, Elite 02 Triay, Pearl 2027 Bea, Tritón T-One Icardo). Datos
   verificados: elneverazo (octavos completos masculino y femenino), studypadel
   (cuadro de cuartos con rankings), premierpadel.com home ("Libaak-Alfonso
   Defeat Lebrón-Augsburger Again"), elneverazo Madrid P1 (primer 7-6 7-5).
   Enlaces internos: bidahorria-riera y sintes-zamora (ES+EN), 2 guías, 13
   fichas producto por locale. Archivos:
   src/content/noticias/{,en/}kuwait-major-2026-cuartos-libaak-alfonso-reyes.mdx,
   src/data/news.ts. Build OK (582 páginas) + check:translations OK (149
   productos); /es y /en a 200; screenshot
   docs/screenshots/2026-10-29-kuwait-major-2026-cuartos.png (verificado por
   DOM: H1+4 H2, Callout final, 25 enlaces producto, scrollH 4523).

1. [x] **Kuwait Major, jornada 3: Bidahorria-Riera tumban a Salazar-Osoro y
   Coello-Tapia firma 54 minutos — hoy debutan las cuatro mejores parejas
   femeninas (torneo EN MARCHA 25-31 oct)** — pieza Regla 0 de HOY miércoles 28:
   resultados del martes 27 + previa de los octavos. Ángulo propio: el golpe
   argentino del FIP Tour al cuadro femenino (la pareja nº21 con 3 títulos en el
   circuito secundario que rompe la pelea por las Finals) + los debuts
   exprés de los favoritos (54′ de Coello-Tapia con el nº1 de fin de año a la
   vista) + el estreno del top-4 femenino hoy con 2.000 puntos en juego. —
   **HECHO 2026-10-28**: artículo `kuwait-major-2026-bidahorria-riera-favoritas-octavos`
   (ES+EN, kind novedad, 7 relatedProducts: AT10 Genius 18K, Coello Pro, Viper 3.1
   2027 Lebrón, Fenix Pro Black 2027, Diablo Pro 2026 Libaak, Arrow HIT Light, Pearl
   2027). Datos verificados: premierpadel.com (nota oficial del 27: Bidahorria-Riera
   6-2 2-6 6-1 2h05, contexto FIP Tour 3 títulos + 8 de Riera, Finals de Salazar-
   Osoro, 54′ Coello-Tapia con nº1 4 temporadas, 1h18 Lebrón-Augsburger, Nieto
   vuelve, cuadro top-4 femenino con 4 de 6 Majors de Triay-Brea), widget oficial
   matchscorerlive vía sport.es (marcadores y duraciones jornada completa: Solano-
   Pereyra 2h10, Goenaga-Collado 1h40, Tello-Arce 1h58, Bautista-Bergamini 1h28,
   Perino-Domínguez 2h27, Ortega-Araújo 42′, Castelló 2h34, Velasco-Eugenio 3h03),
   elneverazo (OOP octavos con horarios). Enlaces internos: sintes-zamora y
   jornada-1 (ES+EN), 2 guías, 7 fichas producto por locale. **Extra fix:
   bug /en/en/** en MdxLink detectado al verificar (los MDX EN escriben links
   `/en/...` y el componente re-prefijaba el locale → `/en/en/guias/...` en todos
   los artículos EN ya publicados); corregido con `stripLocale` antes de `lp()`,
   verificado 0 dobles prefijos en todo el site EN tras rebuild. Archivos:
   src/content/noticias/{,en/}kuwait-major-2026-bidahorria-riera-favoritas-octavos.mdx,
   src/data/news.ts, src/components/MdxLink.tsx. Build OK (582 páginas) +
   check:translations OK (149 productos); /es y /en a 200; 14 enlaces producto
   por locale; screenshot docs/screenshots/2026-10-28-kuwait-octavos-favoritas.png
   (1080×486, 2.439 colores únicos, H1 en y=246 verificado por DOM — sin visión:
   verificado por píxeles+DOM).

1. [x] **Kuwait Major, jornada 2: Sintes-Zamora tumban a Momo-Campagnolo (CS8) y rompen
   la parte baja del cuadro; este martes debutan Coello-Tapia y Lebrón-Augsburger (torneo
   EN MARCHA 25-31 oct)** — pieza Regla 0 de HOY martes 27: resultados del lunes 26 +
   previa del debut de los nº1. Ángulo propio: la primera víctima de privilegio del torneo
   (Sintes-Zamora ganan 6-4 3-6 7-5 — golpean primero y aguantan el tercero) abre el cuadro
   bajo sin el bloque CS8 + la tarde de los ilusionados (Hernández-Castaño tumban a los
   CS15) + cuadro femenino arrancado con la baja de Collombon y el desgaste
   de la previa (Dubins-Luttikhuis, del maratón de 3h27, sin fuerzas) + OOP del martes con
   Coello-Tapia/Lebrón-Augsburger/Coki-Yanguas y dieciseisavos femeninos completos. —
   **HECHO 2026-10-27**: artículo `kuwait-major-2026-sintes-zamora-sorpresa` (ES+EN, kind
   novedad, 5 relatedProducts: AT10 Genius 18K, Coello Pro, Viper 3.1 2027 Lebrón, Electra
   Pro IT 26, Hack 05 2027). Datos verificados: elneverazo (resultados completos jornada 2
   masculina y femenina + OOP del martes con horarios ES/AR + nota de la sorpresa Sintes-
   Zamora), padelfip.com (ficha oficial torneo), premierpadel.com (portada Kuwait).
   Enlaces internos: jornada-1 y palas-favoritos (ES+EN), 2 guías, 5 fichas producto por
   locale renderizadas en HTML prerendered sin dobles prefijos. Archivos:
   src/content/noticias/{,en/}kuwait-major-2026-sintes-zamora-sorpresa.mdx,
   src/data/news.ts. Build OK + check:translations OK (148 productos); /es y /en a 200;
   screenshot docs/screenshots/2026-10-27-kuwait-sintes-zamora.png (1080×486, 37.231
   colores únicos, H1 verificado por DOM — sin visión: píxeles+DOM).

1. [x] **Kuwait Major 2026: baja Galán-Chingotto, Coello-Tapia lanzados — y las palas de
   los favoritos (torneo EN MARCHA 25-31 oct)** — pieza Regla 0 de HOY domingo 25: primer
   día del cuadro masculino en la Rafa Nadal Academy Kuwait y la noticia fuerte es la baja
   de los nº2. Ángulo propio: el Major crecido a última hora (2.000 pts, €1.044.849,
   promovido de P1 por el aplazamiento de Doha) + el cuadro tras la baja (mitad caliente
   Tapia-Coello/Lebrón-Augsburger) + las palas reales de todos los favoritos, fichadas en
   el catálogo (8 relatedProducts, incluida la nueva Viper 3.1 2027 de Lebrón). —
   **HECHO 2026-10-25**: artículo `kuwait-major-2026-palas-favoritos` (ES+EN, kind novedad,
   8 relatedProducts: AT10 Genius 18K, Coello Pro, Viper 3.1 2027 Lebrón, Electra Pro IT 26,
   Axion Attack 2.0, Hack 05 2027, XPLO 02 2027, Elite 02 2027). Datos verificados: FIP
   oficial (fechas, premio, formato, sede, bolas, indoor), premierpadel.com (baja
   Galán-Chingotto, racha Coello-Tapia, batalla nº1 femenina con cifras exactas),
   tennistonic (cuadro y semillas), EFE (ascenso P1→Major), Red Bull TV (emisión).
   Todos los precios del catálogo verificados en products.ts. Archivos:
   src/content/noticias/{,en/}kuwait-major-2026-palas-favoritos.mdx, src/data/news.ts.
   Build OK (568 páginas) + check:translations OK; /es y /en a 200; 33 enlaces a fichas de
   producto renderizados por locale, 2 callouts, H1 en y=276 verificado por DOM; screenshot
   docs/screenshots/2026-10-25-kuwait-major.png (1080×486, 37.895 colores únicos, sin
   visión: verificado por píxeles+DOM).

1. [x] **World Padel Day: la FIP hace oficial el 20 de octubre y el pádel mira a Brisbane 2032
   (historia del 20 oct)** — pieza Regla 0 de HOY jueves 22: el deporte estrena día oficial con
   la campaña olímpica de la FIP. Ángulo propio: "de 40 millones de jugadores a tu primera
   pala" — los números del World Padel Report 2026 cruzados con el catálogo (la puerta de
   entrada más barata heredando el ADN de Tapia, palas de las jugadoras del 47%). —
   **HECHO 2026-10-22**: artículo `world-padel-day-2026-fip-brisbane-2032` (ES+EN, kind
   novedad, 6 relatedProducts: AT10 Genius Ultra Light, RX Series 2026, Bolt 2026, Metalbone
   Carbon 2026, Arrow HIT Light, Vertex 05 GEO Premier Pádel). Datos verificados: nota oficial
   premierpadel.com (cifras del informe, quote de Carraro, Padel Invitational en la Ópera de
   Sídney, €8.600M/236.000 empleos, "Padel is ready for Brisbane 2032") + contraste de fuentes
   (tiebreaknews, actu-padel, padelmesh) para el matiz de que la plaza olímpica NO está
   decidida. Todos los precios/cifras del catálogo verificados en products.ts; Kuwait Major
   26-31 oct y su ascenso P1→Major ya verificados en noches previas. Archivos:
   src/content/noticias/{,en/}world-padel-day-2026-fip-brisbane-2032.mdx, src/data/news.ts.
   Build + check:translations OK; /es y /en a 200 con 9 fichas de producto enlazadas por
   locale, guías y noticias internas verificadas en el HTML prerendered (sin dobles prefijos);
   screenshot docs/screenshots/2026-10-22-world-padel-day.png (1080×486, 61.613 colores
   únicos, h1 renderizado en y=193 verificado por DOM, sin visión: verificado por píxeles+DOM).

1. [x] **Shanghai Masters 2026 — Davidovich Fokina campeón: la remontada de su vida y Jodar a las
   puertas del top-10 (CERRADO 18 oct)** — pieza Regla 0 de HOY martes 20: la última historia
   grande sin cubrir del swing asiático. Ángulo: la final 100% española (1-6 7-6(5) 6-4) como
   colofón de la semana de fugas del malagueño (MP salvada ante Tiafoe, remontadas ante Hurkacz y
   Zverev) y el Jodar que se queda a un título del top-10 con 20 años y sale 9º de la Race a
   Turín. — **HECHO 2026-10-20**: artículo
   `shanghai-masters-2026-davidovich-fokina-campeon` (ES+EN, kind novedad, 5 relatedProducts:
   Speed MP 2026, Gravity Tour Zverev, TFight 305S, Percept 97, VCORE 98). Datos verificados:
   atptour.com (crónica oficial de la final con quotes de Davidovich/Fils/estadísticas; nota de
   resultados del 18 oct; resultados oficiales con duración 2:27:38 y TB 7-6(5); artículo previo
   de semis), rolexshanghaimasters.com (results oficiales), AP (dos crónicas), ABC/AP semis
   (Davidovich d. Zverev 5-7 6-4 6-3 con 2 MPs salvadas; Jodar d. Medvedev 6-3 6-4 con 3 MPs
   salvadas al saque 3-5), RTHK/AFP (quotes Medvedev "he's top 10", medical timeout Jodar,
   doble falta para el 4-3). Fuentes raquetas: catálogo (5 fichas con foto real verificadas en
   real-images.json); Extreme MP de Davidovich mencionada SIN enlace (no hay molde retail en
   catálogo, verificado grep — solo Extreme de pádel). Archivos:
   src/content/noticias/{,en/}shanghai-masters-2026-davidovich-fokina-campeon.mdx,
   src/data/news.ts. Build + check:translations OK; /es y /en a 200 con 5 fichas enlazadas
   por locale + 4 enlaces internos a artículos previos de Shanghái verificados a 200; sin
   dobles prefijos; screenshot docs/screenshots/2026-10-20-shanghai-davidovich-campeon.png
   (1280×577, 2.671 colores únicos en muestra, h1 renderizado en y=260 verificado por DOM,
   sin visión: verificado por píxeles + DOM).

1. [x] **Milano P1 2026 — campeones: póker de Tapia-Coello y Ari Sánchez iguala a las mayores
   ganadoras de la historia (CERRADO 18 oct)** — pieza Regla 0 de HOY lunes 19: resultados de las
   dos finales del Allianz Cloud. Ángulo: la remontada de los nº1 tras ceder el primer set contra
   Lebrón-Augsburger (33 winners de los nº3 en la 1ª manga, giro en el 3er juego de la 2ª con tres
   bolas de break salvadas) y el título histórico nº58 de Ari Sánchez que le iguala con Gemma Triay
   y Alejandra Salazar al frente del palmarés femenino, con la pelea por el nº1 recortada a 1.980
   puntos de cara a Kuwait Major. — **HECHO 2026-10-19**: artículo
   `milano-p1-2026-campeones-tapia-coello-sanchez-ustero` (ES+EN, kind novedad, 5 relatedProducts:
   AT10 Genius 18K, Coello Pro, Viper 3.0 Lebrón, Arrow HIT Light, Pearl 2026). Datos verificados:
   elneverazo (crónica completa de la final masculina: giro 180º tras salvar 3 bolas de break,
   4 EF de Tapia-Coello en la 2ª manga por 10, décimo duelo del año 9-1), padel-magazine (final
   femenina 7-6(3) 6-3 en 1h49, remontada del 2-5, quotes de Ari sobre el récord y sus padres,
   58 títulos = Triay y Salazar, gap 1.980 puntos), tennistonic (4º título seguido, 12º del año,
   75-7, marcadores), premierpadel.com/es (portada: "Coello-Tapia and Sánchez-Ustero End the
   European Swing Conquering the Milano P1"), padelfip.com (Kuwait P1→Major solo 2026, 2.000 pts).
   Archivos: src/content/noticias/{,en/}
   milano-p1-2026-campeones-tapia-coello-sanchez-ustero.mdx, src/data/news.ts. Build +
   check:translations OK; /es y /en generadas y verificadas (h1, 0 leaks MDX, enlaces internos
   sin doble prefijo /en/en, 15 enlaces de producto por locale); sin screenshot (pieza de texto
   sin cambios visuales en UI).

1. [x] **Milano P1 2026 — día de finales: revancha de Bruselas y corona femenina (CERRADO 18 oct)** —
   pieza Regla 0 de HOY domingo 18: previa de las dos finales del Allianz Cloud. Ángulo: la remontada
   0-6 6-2 6-2 de Lebrón-Augsburger sobre Galán-Chingotto con la revancha de la final de Bruselas
   ante Tapia-Coello (4º título seguido en juego, 12º del año, Coello recién estrenando las 300
   victorias en Premier Padel); en femenino, 4ª final consecutiva de Ari-Ustero vs Josemaría-Bea
   (revancha de Róterdam) con el nº1 de fin de año en juego entre tres parejas. —
   **HECHO 2026-10-18**: artículo `milano-p1-2026-dia-de-finales` (ES+EN, kind novedad, 5
   relatedProducts: AT10 Genius 18K, Coello Pro, Viper 3.0 Lebrón, Arrow HIT Light, Pearl 2026).
   Datos verificados: padel-magazine (semis + quotes + 300 de Coello), marca (Ari-Ustero 6-1 6-4,
   tres parejas con opciones de nº1), studypadel (marcadores), allianzcloud.it/ticketone (final
   femenina HOY 15:00, masculina después), padel.com (Brussels P2: único título juntos, remontada
   2-6 6-3 6-3 a Tapia-Coello). Archivos: src/content/noticias/{,en/}
   milano-p1-2026-dia-de-finales.mdx, src/data/news.ts. Build + check:translations OK; /es y /en a
   200; enlaces internos y productos verificados a 200; screenshot
   docs/screenshots/2026-10-18-milano-p1-dia-de-finales.png (1080×486, 33.819 colores únicos, sin
   visión: verificado por DOM + píxeles).

1. [x] **Milano P1 2026 — cuartos resueltos y semifinales de campeones (EN MARCHA 12-18 oct)** —
   pieza Regla 0 de HOY sábado 17: jornada de cuartos sin sobresaltos y semifinales 'perfectas'
   (las 8 primeras cabezas de serie), con el duelo Galán–Lebrón (los dos jugadores más laureados
   de Milán: 3 y 2 títulos) y Tapia-Coello persiguiendo el cuarto título seguido ante Stupa-Sanz. —
   **HECHO 2026-10-17**: artículo `milano-p1-2026-cuartos-galan-lebron` (ES+EN, kind novedad, 12
   relatedProducts: AT10 Genius 18K, Coello Pro, Electra Pro IT 26, Axion Attack 2.0, Metalbone
   2026, Neuron 02, Viper 3.0 Lebrón, Arrow HIT Light, Elite 02 2027, Vertex 05 Woman, Wonder 2027,
   Pearl 2026). Datos verificados: nota oficial premierpadel.com del 16 oct (Calvo-Fernández vs sus
   excompañeras, 6-1 6-2 en 1h07; Salazar, último partido como profesional en Italia + trofeo
   «gracias»; 59′ de Tapia-Coello; Sánchez-Ustero 2 títulos en los últimos 3 torneos), padeladdict
   (resultados de cuartos y «nuevo Lebrón vs Galán») y elneverazo (dígitos de tie-breaks + OOP de
   semis). Contexto interno ya verificado: Stupa-Sanz suman 3 finales seguidas perdidas
   (Lyon/Róterdam/Düsseldorf) y son los verdugos de Chingalán en cuartos de Róterdam y semis de
   Düsseldorf; Tapia-Coello llevan 11 títulos de 2026 y 70-7. Archivos: src/content/noticias/{,en/}
   milano-p1-2026-cuartos-galan-lebron.mdx, src/data/news.ts. Build + check:translations OK; /es y
   /en a 200; 12 páginas /jugadores y enlaces internos y de producto verificados a 200; screenshot
   docs/screenshots/2026-10-17-milano-p1-cuartos-galan-lebron.png (1080×486, 33.224 colores
   únicos, sin visión: verificado por DOM + píxeles).

1. [x] **Shanghai Masters 2026 — cuartos partidos: Zverev ya está en semis (EN MARCHA 7-18 oct)** —
   pieza Regla 0 de HOY viernes 16: el jueves se jugó la mitad alta (Zverev d. De Miñaur 6-4 6-4,
   78 min, 10 aces; Davidovich d. Gea por retirada a 4-1) y este viernes se deciden las otras dos
   plazas: Jodar busca con 20 años ser el semifinalista más joven de la historia del torneo ante
   Ruud, y Medvedev —único ex campeón vivo, H2H 4-1— mide a Paul. — **HECHO 2026-10-16**:
   artículo `shanghai-masters-2026-zverev-semis-jodar-medvedev` (ES+EN, kind novedad, 5
   relatedProducts: Gravity Tour Zverev, Speed MP 2026, TFight 305S, VCORE 98, EZONE 98) + alta
   verificada de **Tommy Paul** en el campo `player` de la VCORE 98 2026 (yonex.com «Equipment
   Used: VCORE 98» + tennisexpress, 8th gen) → nueva página /jugadores/tommy-paul. Datos:
   crónica oficial ATP (78 min, 10 aces, 80% de puntos con el primer saque 35/44, H2H 9-4,
   retirada de Gea por psoas a 4-1, 4ª semifinal de Masters 1000 de Foki), Talking Points ATP
   del viernes (Jodar: más joven de la historia con 20a1m si gana [récord de Tsitsipas, 21a2m];
   nº9 de la Race si gana; 41-16; 9-2 ante top-30 desde julio. Ruud: completa los cuartos en
   los 9 Masters 1000; primer escandinavo en semis de Shanghái si gana. Medvedev: 17-5 en
   Shanghái, 10-1 en China, 70ª semifinal ATP / 19ª de Masters 1000. Paul: tercer americano en
   semis de Shanghái si gana; 16-33 vs top-10 pero ganó a Zverev en Cincinnati) y calendario
   oficial (semis sábado 17; final domingo 18). Archivos: src/content/noticias/{,en/}
   shanghai-masters-2026-zverev-semis-jodar-medvedev.mdx, src/data/news.ts,
   src/data/products.ts. Build + check:translations OK; /es y /en 200 con enlaces verificados;
   screenshot docs/screenshots/2026-10-16-shanghai-cuartos.png.

1. [x] **Milano P1 2026 — jornada de octavos (EN MARCHA 12-18 oct, Allianz Cloud)** —
   pieza Regla 0 de HOY jueves 15: los 15 octavos entre central y pista 1 desde las 9:30
   (OOP oficial FIP), debut de las cuatro primeras parejas femeninas y ángulo de material
   doble: **el fortín de Galán** (4 ediciones, 4 finales y 3 títulos en Milán: 2022 y 2023
   con Lebrón, subcampeón en 2024, campeón en 2025 con Chingotto) ante la pareja
   revelación Gil-Valenzuela, y **las seis campeonas del torneo** (Brea/Bea González 2023,
   Triay/Claudia Fernández 2024, Ari Sánchez/Josemaría 2025) repartidas en las cuatro
   primeras parejas de hoy. — **HECHO 2026-10-15**: artículo
   `milano-p1-2026-octavos-fortin-galan` (ES+EN, kind novedad, 11 relatedProducts: AT10
   Genius 18K, Coello Pro, Metalbone 2026, Neuron 02, Viper 3.0, EA10 Ventus, Electra Pro
   IT 26, Elite 02 2027, Vertex 05 Woman, Arrow HIT Light, Wonder 2027). Datos verificados:
   nota oficial premierpadel.com del miércoles (los cuatro primeros seeds 2-0; Gil-Valenzuela
   d. Tello-Arce 2-6 6-3 7-6 en 2h18; Icardo vuelve tras París/Róterdam/Alemania;
   Borrero-Navarro fuera por lesión de Navarro → Ortega-Araújo (5) a cuartos), OOP oficial
   del jueves 15 (PDF FIP), artículo FIP "día 3" (horarios: Josemaría-Bea no antes de
   18:00; italianas Dal Pozzo y Orsi en liza) y padeladdict (historial de campeones
   2022-2025, Galán en las 4 finales, Lebrón 2 semis seguidas en Milán, 9:30 CEST / 04:30
   ARG, pista 1 no antes de 17:00). Archivos: src/content/noticias/{,en/}
   milano-p1-2026-octavos-fortin-galan.mdx, src/data/news.ts. Build +
   check:translations OK; /es y /en a 200 en local con 33 enlaces a producto y el listado
   verificados; screenshot docs/screenshots/2026-10-15-milano-p1-octavos-fortin-galan.png
   (1080×486, 5.498 colores únicos, sin visión: verificado por píxeles).

1. [x] **Milano P1 2026 (Premier Padel, EN MARCHA 12-18 oct, Allianz Cloud)** — pieza
   Regla 0 de HOY (miércoles 14 = 2ª jornada de dieciseisavos): ángulo de material "los
   cabezas de serie debutan en el Allianz Cloud" + repaso del cuadro. Datos verificados en
   el PDF oficial del cuadro (milanopremierpadel.com + padelfip.com): men 48 parejas /
   women 28, top-4 femeninas exentas (debutan en octavos del jueves), seeds y puntos FIP
   (Tapia-Coello 39.822 / Galán-Chingotto 35.446; top femenino Triay-Brea 31.902), premios
   479.068 €, 1.000 pts al campeón, martes: fuera Jofre-Esbrí (12) ante Diestro-Sintes,
   Salazar-Osoro 6-0 6-3 y Velasco-Eugenio eliminan a Guinart-Alonso (7). — **HECHO
   2026-10-14**: artículo `milano-p1-2026-palas-cabezas-de-serie` (ES+EN, kind novedad,
   8 relatedProducts: AT10 Genius 18K, Coello Pro, Metalbone, Neuron 02, Electra Pro IT 26,
   Viper 3.0, Arrow HIT Light, Elite 02). Archivos:
   src/content/noticias/{,en/}milano-p1-2026-palas-cabezas-de-serie.mdx, src/data/news.ts.
   Build + check:translations OK.

1. [x] **China Open 2026 (ATP 500, EN MARCHA 30 sep-6 oct)** — historia grande y fresca:
   Djokovic vuelve a Pekín 11 años después con 30-0 imbatido (6 títulos en 6 visitas),
   estrena su regreso ganando a Borges 6-3 7-6(2) (primer partido desde Wimbledon) y
   espera a Bu Yunchaokete (6-2 5-7 6-4 a Cerúndolo). Bomba del día 1: Khachanov
   eliminó a Auger-Aliassime (2) 6-3 6-3; Sinner, campeón 2025, baja por rodilla.
   — **HECHO 2026-10-01**: artículo `china-open-2026-djokovic-beijing-raquetas`
   (ES+EN, kind novedad, 4 relatedProducts: Speed MP 2026, Gravity Tour Zverev 2026,
   TFight 305S, Blade 98 v10) con las raquetas de Djokovic/Zverev/Medvedev/Menšík y
   resultados verificados (Wikipedia cuadro, atptour.com, ESPN, Yahoo, tennisnerd).
   Archivos: src/content/noticias/{,en/}china-open-2026-djokovic-beijing-raquetas.mdx,
   src/data/news.ts. Build + check:translations OK.
   2. [x] **Laver Cup 2026, día 1 en el O2 (25-27 sep)** — torneo EN CURSO: el viernes cerró con
      **3-1 para Europa** (Jódar 6-2 6-3 a Bublik en su debut; Ruud 6-7(4) 6-4 10-8 a Cerúndolo;
   Nakashima 1-6 6-3 10-7 a Menšík; Alcaraz-Menšík 6-4 6-4 a Fritz-Bublik en dobles). Pieza
   original con ángulo de material sobre los partidos del día 1 + previa del sábado
   (2 pts/partido; Alcaraz al individual; Zverev/Cobolli/De Minaur/Tien por estrenarse).
   Hechos verificados: lavercup.com, ABC, Mundo Deportivo, AS, Infobae, Eurosport.
   — **HECHO 2026-09-26**: artículo `laver-cup-2026-dia-1-jodar-europa-3-1` (ES+EN, kind
   novedad, 7 relatedProducts: Speed MP 2026, Pure Aero 98, Blade 98 v10, VCORE 98,
   EZONE 98, Radical MP, Gravity Tour Zverev). Archivos: src/content/noticias/{,en/}
   laver-cup-2026-dia-1-jodar-europa-3-1.mdx, src/data/news.ts. Build +
   check:translations OK; HTML prerendered ES/EN con metadata y ProductGrid verificados.
2. [x] **Madrid P1 2026 — las palas de los favoritos** — torneo en curso hasta el 6 de
   septiembre (Movistar Arena). Pieza original con ángulo propio: "Las palas del Madrid P1:
   qué juegan Tapia, Coello y Galán en el Movistar Arena", con los modelos reales presentes
   en el catálogo. Datos verificados en premierpadel.com / madridpremierpadel.com.
   Verificar: web_search + build + check:translations. — **HECHO 2026-09-04**: artículo
   `madrid-p1-2026-palas-cuartos-final` (ES+EN, kind novedad, 6 relatedProducts:
   AT10 18K, Coello Pro, Metalbone, Neuron 02, Hack 04, Diablo Pro) con resultados reales
   de octavos (Libaak-Alfonso eliminan a Lebrón-Augsburger; Stupa-Sanz fuera). Archivos:
   src/content/noticias/{,en/}madrid-p1-2026-palas-cuartos-final.mdx, src/data/news.ts.
   Build + check:translations OK, página 200 en ES/EN con enlaces a producto verificados.
2. [x] **US Open 2026 — las raquetas de los cuartos de final** — torneo hasta el 13 de
   septiembre. Pieza original de tenis con los modelos del catálogo (Wilson Blade 98 V10,
   Babolat Pure Aero, Head Speed MP, Yonex VCore...): qué raqueta usa cada favorito y por
   qué encaja con su juego. Datos reales (usopen.org, atptour.com). Verificar: web_search +
   build + check:translations. — **HECHO 2026-09-05**: artículo
   `us-open-2026-raquetas-cuartos-final` (ES+EN, kind novedad, 6 relatedProducts: Pure
   Aero 98, Speed MP, Blade 98 v10, EZONE 98, Boom MP, VCORE 98) con hechos verificados
   (ESPN 4 sep: Alcaraz a octavos 6-3 6-4 6-1 a Wu, 10º triunfo seguido; Zverev d. Halys en
   5 sets; Sabalenka y Pegula en segunda semana; fechas de octavos/cuartos según cuadro;
   raquetas por marcas: Alcaraz Aero 98, Zverev Speed MP, Sabalenka Blade 98 18x20, Gauff
   Boom MP, Pegula y Shelton EZONE 98 (kit oficial Yonex), Rybakina VCORE). Build +
   check:translations OK; /es y /en 200; enlaces a jugadores y fichas verificados.
3. [x] **Paris Major 2026 — previa** — del 7 al 13 de septiembre. Cuando se acerque (o
   termine el Madrid P1), pieza de previa con los protagonistas y sus palas del catálogo.
   Verificar: web_search + build + check:translations. — **HECHO 2026-09-06**: artículo
   `paris-major-2026-previa-roland-garros` (ES+EN, kind novedad, 7 relatedProducts: AT10
   18K, Coello Pro, Metalbone, Neuron 02, Hack 04, Diablo Pro, Vertex 05 Woman) con el
   ángulo Roland-Garros (1er Major en el recinto de la FFT, 1.044.849 €, 2.000 pts, 6
   pistas outdoor, final dom 13 a las 14:00), la Race abierta tras Nieto-Yanguas d.
   Coello-Tapia 7-5 7-6(5) en cuartos del Madrid P1 (1ª vez sin semis desde mayo 2025) y
   finales de hoy: Chingalán vs Nieto-Yanguas y Triay-Brea vs Josemaría-González.
   Fuentes: padelfip.com, premierpadel.com, elneverazo (cuartos+semis 4-5 sep),
   parisjetaime (FFT). Build + check:translations OK, /es y /en 200.
4. [x] **Madrid P1 2026 — campeones y sus palas** — finales jugadas el domingo 6 de
   septiembre; resultados ya públicos la noche del 6 al 7. Pieza original de
   resultados + material: "Chingalán y Triay-Brea conquistan el Madrid P1: las palas
   del doblete" (Chingalán d. Nieto-Yanguas 6-4 5-7 6-4, 7º título del año, ~2,5 h;
   Triay-Brea d. Josemaría-González 6(5)-7 6-3 6-3). — **HECHO 2026-09-07**: artículo
   `madrid-p1-2026-campeones-chingalan-triay-brea` (ES+EN, kind novedad, 4
   relatedProducts: Metalbone 2026, Neuron 02 2026, Vertex 05 Woman 2026, Metalbone
   HRD+). Fuentes: MARCA directo, Olé, EFE/unitel.bo, elneverazo, infoeme, lu32.com.ar.
   Build + check:translations OK, página 200 en /es y /en.
5. [x] **US Open 2026 — el martes de cuartos** — cuartos de la mitad alta el martes
   8 de septiembre. Pieza original con ángulo de gear: 5 de los 8 cuartofinalistas
   del día juegan Yonex (Shelton/Pegula EZONE 98, Navarro VCORE, Noskova EZONE,
   Tiafoe Percept 97), con Alcaraz–Shelton (H2H 3-0) como final anticipada.
   — **HECHO 2026-09-08**: artículo `us-open-2026-martes-cuartos-yonex` (ES+EN,
   kind novedad, 7 relatedProducts) + mejora de catálogo: campo `player` de la
   Yonex Percept 97 actualizado a "Hubert Hurkacz / Frances Tiafoe" (verificado en
   yonex.com), lo que genera automáticamente la página /jugadores/frances-tiafoe.
   Fuentes: usopen.org, USA Today (orden de juego + resultado Blockx d. Cerúndolo
   6-3 4-6 7-5 7-5), Olympics.com, Reuters/BBC (Zheng d. Swiatek 7-5 6-3 desde 0-5),
   tennis.com (H2H Alcaraz–Shelton 3-0), yonex.com (Tiafoe Percept 97), Tennisnerd
   (Noskova EZONE 98L, Navarro VCORE 98), Tecnifibre (Blockx T-Fight desde los 9
   años). Build + check:translations OK; artículo, 5 páginas de jugador y 7 fichas
   de producto verificadas a 200 en local.
6. [x] **Paris Major 2026 — la jornada de los dieciseisavos** — el torneo está en marcha
   (7-13 sep, Roland-Garros) y este miércoles 9 debutan los cabezas de serie: pieza con
   los resultados reales de los treintaidosavos (lunes 7 y martes 8), el orden de juego
   del día (Coello-Tapia vs Libaak-Alfonso abriendo la Philippe Chatrier) y las palas
   del catálogo de quienes juegan hoy, con la novedad de los widgets `<ProductRef>` /
   `<ProductGrid>` incrustados en el cuerpo. — **HECHO 2026-09-09**: artículo
   `paris-major-2026-dieciseisavos-revancha-chatrier` (ES+EN, kind novedad, 7
   relatedProducts) con resultados verificados de elneverazo (2 jornadas de
   treintaidosavos + orden de juego del miércoles), bye de Triay-Brea a octavos del
   jueves (StudyPadel) y tercer título consecutivo de Coello-Tapia en París (Olé/El
   Ancasti). Primera noticia que usa ProductRef/ProductGrid en el cuerpo (con precio
   "desde" en vivo). Fuentes: elneverazo.com, studypadel.com, ole.com.ar. Build +
   check:translations OK; /es y /en a 200, en listado y 7 fichas enlazadas.
7. [x] **US Open 2026 — la semifinal 100% americana y 100% Yonex** — la historia grande
   del día: Shelton apeó a Alcaraz en el partido más tardío de la historia del US Open
   (6-7(5) 6-1 6-3 1-6 7-6(10-7), 146 mph el último saque) y el viernes Tiafoe–Shelton
   garantiza un USA en la final (ninguno gana desde Roddick 2004). — **HECHO
   2026-09-10**: artículo `us-open-2026-semifinales-tiafoe-shelton-yonex` (ES+EN, kind
   novedad, 7 relatedProducts con ProductRef/ProductGrid en el cuerpo) + campo `player:
   "Coco Gauff"` en la Head Boom MP 2026 (genera /jugadores/coco-gauff). Incluye
   Rybakina nueva nº1 (30ª desde 1975), Gauff salvando 2 match points ante Andreeva,
   Blockx retirado por costilla (Khachanov a semis) y Zverev–BVDZ en sesión nocturna.
   Fuentes: ESPN (marcador+146 mph+vómito Alcaraz+quote "war"), USA Today (Khachanov
   walkover, Rybakina nº1 30ª, Gauff 2 MP salvados), Guardian/Sky live (Gauff 2-6 7-6(7)
   6-2), Yahoo/SBNation (bracket semis viernes). Build + check:translations OK.
8. [x] **Paris Major 2026 — la jornada de cuartos** — el Major sigue en marcha (7-13 sep)
   y este viernes 11 se juegan los cuartos con Red Bull TV estrenando emisión: pieza con
   los resultados reales de los octavos (upset de Goñi-Alonso sobre los subcampeones de
   Madrid Yanguas-Nieto 6-4 6-3), el orden de juego del viernes y las palas del catálogo
   de los 14 protagonistas. — **HECHO 2026-09-11**: artículo
   `paris-major-2026-cuartos-goni-alonso` (ES+EN, kind novedad, 13 relatedProducts con
   ProductRef/ProductGrid: EA10 Ventus de Edu Alonso, Endure Pro V1 de Momo, Viper 3.0
   de Lebrón, Electra Pro IT 26 de Stupa, Axion Attack 2.0 de Jon Sanz, Hack 05 2027 de
   Paquito, Metalbone, Neuron 02, Coello Pro, AT10 18K, Arrow HIT Light, Flow y Vertex
   05 Woman). Fuentes: elneverazo (octavos + orden de juego de cuartos), premierpadel.com
   (nota del 10 sep: Orsi-Llaguno a cuartos por primera vez este curso). Build +
   check:translations OK; /es y /en a 200 con 13 fichas enlazadas verificadas en local.
9. [x] **US Open 2026 — la final femenina, hoy: Blade contra VCORE** — la final
   Sabalenka–Rybakina se juega HOY sábado 12 en el Arthur Ashe: pieza publicada la
   mañana del partido con el ángulo de duelo de raquetas (Blade 98 v10 vs VCORE 100,
   ambas en catálogo), el triquete que nadie firma desde Serena 2012-2014, la nº1 que
   Rybakina estrena el lunes y la final del domingo (Zverev + ganador de Shelton–Tiafoe).
   — **HECHO 2026-09-12**: artículo `us-open-2026-final-femenina-blade-vcore` (ES+EN,
   kind novedad, 4 relatedProducts con ProductRef/ProductGrid) con specs contrastadas
   Blade (98 in², 323 g, 330 mm, 62 RA) vs VCORE (100 in², 300 g, 320 mm, 65 RA), H2H
   10-7 y la final de Melbourne 2026 que ganó Rybakina. Fuentes: usopen.org (previa y
   semifinales), Yahoo/CBS (Sabalenka d. Pegula 7-5 6-2, 29 winners/12, 7 aces),
   Sky Sports (Rybakina d. Gauff 3-6 6-4 6-4, nº1 el lunes tras 99 semanas, triplete
   solo Serena desde 2014), wilson.com (edición US Open de la Blade), yonex.com (VCORE
   100 + POLYTOUR FIRE). Build + check:translations OK.
10. [x] **Paris Major 2026 — día de finales: Coello-Tapia por el tetra** — las finales
   se juegan HOY domingo 13 (femenina 14:00, masculina ~16:30, Philippe Chatrier).
   Pieza matinal con los resultados verificados de las 4 semifinales del sábado y las
   palas de los finalistas del catálogo. — **HECHO 2026-09-13**: artículo
   `paris-major-2026-dia-de-finales-coello-tapia-galan-chingotto` (ES+EN, kind
   novedad, 8 relatedProducts: Coello Pro, AT10 18K, Metalbone, Neuron 02, Neuron 02
   Edge 2027, Arrow HIT Light, Vertex 05 Woman, Hack 05) con las 4 semis verificadas
   (Sánchez-Ustero d. Ortega-Araújo 5-7 6-4 6-1; Calvo-Fernández d. Triay-Brea 6-4
   6-2, 3ª seguida sobre las nº1; Tapia-Coello d. Lebrón-Augsburger 7-5 6-3 en 1h07;
   Galán-Chingotto d. Di Nenno-Paquito 7-5 6-2), el ángulo tetra 2023-2026 vs
   revancha de la final 2025 y el gancho de la Neuron 02 Edge 2027 recién llegada.
   Fuentes: elneverazo (resultados semis + horarios finales), padel-magazine (crónicas
   semi Tapia-Coello y programa), premierpadel.com, redbull.com (Red Bull TV).
   Build + check:translations OK; /es y /en 200 con ProductRef/ProductGrid;
   screenshot docs/screenshots/2026-09-13-paris-major-dia-de-finales.png (1280×5448,
   página completa renderizada, verificación de píxeles OK).
11. [x] **US Open 2026 — final masculina: Zverev campeón con la Gravity** — la final
   Zverev–Shelton se jugó el domingo 13 y cerró el torneo: pieza de resultados con el
   ángulo de material (Gravity Tour Zverev 2026, la edición limitada que HEAD lanzó
   tras Roland Garros) y alta de esa raqueta en el catálogo con specs oficiales
   verificadas. — **HECHO 2026-09-14**: artículo `us-open-2026-final-zverev-gravity-tour`
   (ES+EN, kind novedad, 4 relatedProducts con ProductRef/ProductGrid) + alta de la
   Head Gravity Tour Zverev 2026 en products.ts (98 in², 323 g, 16x19, 61 RA, 318 mm,
   SW 326, 280 €; foto real descargada y verificada en real-images.json según el gate
   del skill add-pala) → genera /es+en/jugadores/alexander-zverev. Corrige además en
   el propio artículo el error de la pieza de cuartos (Zverev juega Gravity, no Speed
   MP) con Callout transparente. Resultados verificados: Zverev d. Shelton 6-3 7-6(2)
   5-7 6-2, 2º Slam del año, H2H 5-0 previo, 44-1 vs zurdos desde RG 2023, 6ª final
   de GS (3ª en 2026), 1er alemán campeón desde Becker AO 1996; semis Zverev d.
   Khachanov 6-3 7-6(7) 7-6(6) y Shelton d. Tiafoe 4-6 6-3 6-3 7-5. Fuentes:
   usopen.org (crónica oficial de la final), Guardian live, Olympics.com, ESPN
   (semi Shelton-Tiafoe), tennisexpress.com (specs oficiales + lanzamiento 20 ago +
   precio), tenniswarehouse-europe.com (PVP 280 €, hoy 251,90 €), head.com (atleta
   con Gravity). Build + check:translations OK; /es y /en 200 (noticia, ficha
   producto, jugador); screenshots docs/screenshots/2026-09-14-{us-open-final-zverev-
   noticia,gravity-tour-zverev-ficha,jugador-alexander-zverev}.png (1280×800, no
   en blanco: 379/501/365 colores únicos).
12. [x] **Davis Cup Qualifiers 2026 — el fin de semana de las eliminatorias** —
   torneo EN MARCHA (18-20 sep): 7 ties deciden quién acompaña a Italia en el Final
   8 de Bolonia (24-29 nov). Pieza original de raquetas con las del catálogo: la
   EZONE 98 de Shelton y la familia VCORE de Macháč en Praga (USA sin Fritz y Paul:
   entran Tien nº13 y Damm; viernes Tien–Mensik, rematch del US Open, y
   Shelton–Lehecka), la Pure Aero 98 de Auger-Aliassime en Québec (FAA en singles y
   dobles, el sorteo del 17 sep dejó fuera de la hoja a Fils), la Gravity Tour de
   Zverev en Halle y la familia TFight de Blockx en Viena. — **HECHO 2026-09-18**:
   artículo `davis-cup-2026-eliminatorias-raquetas` (ES+EN, kind novedad, 5
   relatedProducts con ProductRef/ProductGrid) + campo `player` de la Babolat Pure
   Aero 98 2026 ampliado a "Carlos Alcaraz / Holger Rune / Félix Auger-Aliassime"
   (verificado en babolat.com: "used on tour by Carlos Alcaraz, Holger Rune and
   Felix Auger-Aliassime") → nueva página /jugadores/felix-auger-aliassime. Fuentes:
   daviscup.com (nominaciones + formato + Final 8 Bolonia), USTA (equipo USA,
   ranking Tien 13 / Damm 104), AFP/Dawn (bajas de Fritz y Paul; Zverev nº2),
   tenngrand (orden de juego viernes + rematch), Tennis Canada (sorteo Québec 17
   sep: FAA singles+dobles, Rinderknech–Halys individuales, Bonzi–Herbert dobles),
   babolat.com + tennisgearguide (Pure Aero 98 de FAA/Fils/Alcaraz/Rune), iq.tennis
   (FAA 98 retail frame; Macháč VCORE → SV; Lehecka Six.One 95; Mensik Blade),
   tennistemple (Blockx T-Fight desde los 17). Build + check:translations OK; /es
  y /en 200 (noticia, listado, ficha Pure Aero 98, jugador FAA, jugadores Shelton
  y Macháč preexistentes).
13. [x] **Davis Cup Qualifiers 2026 — el sábado decisivo** — el torneo sigue EN MARCHA
  (18-20 sep) y este sábado 19 se reparten los primeros billetes al Final 8: pieza
  de la jornada con los resultados reales del viernes (Praga 1-1: Tien d. Mensik
  6-2 6-4 en su debut, 15 UE vs 34; Lehecka d. Shelton 6-4 6-4, 1er partido del
  subcampeón del US Open), Québec 1-0 (Draxl d. Rinderknech 6-2 7-5, mejor victoria
  de su carrera) y lo que se juega HOY: en Praga dobles + Mensik-Shelton y
  Lehecka-Tien (Lehecka a 2 victorias de igualar a Rosol, 12 singles checos), en
  Québec dobles Chan-FAA vs Bonzi-Herbert y el arranque de Alemania-Croacia en
  Halle (14:00 local: Zverev-Dodig y Altmaier-Prizmic, 5 días después del US Open;
  Croacia sin Čilić con Pavic-Mektic). — **HECHO 2026-09-19**: artículo
  `davis-cup-2026-sabado-decisivo` (ES+EN, kind novedad, 3 relatedProducts con
  ProductRef/ProductGrid: EZONE 98, Pure Aero 98, Gravity Tour Zverev). Fuentes:
  daviscup.com (crónica Tien + dato Rosol), AP (Lehecka-Shelton), USTA (formato +
  Delray 2025), Tennis Canada/Canadian Press (Draxl + condición de 1 punto),
  TSN (dobles Chan-FAA vs Bonzi-Herbert), tennisuptodate (cruces del sábado),
  tenniswatcher (Halle: horarios + 5 días + Trier 2023 + Hanfmann/Altmaier +
  Croacia sin Čilić), tennistemple (orden de juego sábado 19), archysport
  (Krawietz-Pütz finalistas dobles US Open). Build + check:translations OK; /es
  y /en prerenderizados con 3 enlaces a ficha por producto y página de jugador.
14. [x] **Laver Cup Londres 2026 — las raquetas de las dos selecciones** — el torneo
  se juega del 25 al 27 de septiembre en The O2 (empieza el viernes); previa con
  ángulo de material: las 12 raquetas de los dos equipos (5 HEAD, 3 Wilson, 2
  Yonex, 1 Babolat, 1 Diadem), las plantillas oficiales de lavercup.com, el 15-9
  de San Francisco 2025 y el duelo de revancha Zverev-Fritz. — **HECHO 2026-09-21**:
  artículo `laver-cup-2026-londres-raquetas` (ES+EN, kind novedad, 7 relatedProducts
  con ProductRef/ProductGrid) + ampliación de 4 campos `player` verificados
  (Blade 98 v10 +Jakub Menšík — comunicado oficial Wilson; Speed MP +Rafael
  Jodar — tennisexpress; Radical MP +Taylor Fritz — Tennisnerd; VCORE 98
  +Brandon Nakashima — iq.tennis/Tennisnerd) → **4 páginas de jugador nuevas**
  (rafael-jodar, taylor-fritz, jakub-mensik, brandon-nakashima; 45 totales).
  Fuentes: lavercup.com (plantillas, formato 13 puntos, capitanes Noah/Agassi,
  historial SF 15-9 y Berlín 13-11, debut de Nakashima y Bublik), atptour.com
  (Jodar: Next Gen Race líder 2.509, Nº13, Marrakech, cuartos Madrid/Roma, RG
  27º cabo), Wikipedia (Jodar career-high nº11), Wilson (PR Blade v10),
  tennisexpress (Jodar Speed MP 2026), Tennisnerd (Fritz Radical MP/TGT 260.3,
  De Minaur Ultra Pro 99, Tien molde no retail, Nakashima VCORE 98, Cerúndolo
  PT57A 18x20), iq.tennis (Nakashima VCORE 98), head.com (Cerúndolo familia
  Prestige), diademsports.com (Bublik Project Bublik 98 "plays with"),
  yonex.com (Nakashima Next Gen 2022 + finalista National Bank Open 2026),
  tennis.com (Cobolli Radical Pro 2025), perfect-tennis (Ruud endosa EZONE 100),
  tennisuptodate (Fritz-Cerúndolo US Open 3R). Build + check:translations OK;
  15 URLs a 200 en local (noticia ES/EN, 4 jugadores ES (+2 EN), 7 fichas).
  Screenshot: docs/screenshots/2026-09-21-laver-cup-londres-raquetas.png
  (1280×577, 5.790 colores, título y hero renderizados).
15. [x] **Davis Cup Qualifiers 2026 — el Final 8 de Bolonia ya tiene dueños** —
   ronda cerrada el domingo 20 de septiembre; hoy (22 sep) la historia fresca es la
   foto completa del cuadro: Chequia 3-2 EE.UU. (remontada en reverse singles tras
   el 2-1 americano con dobles Harrison-Krajicek salvando 4 MPs), Canadá 3-1 Francia
   (FAA héroe en la 1ª Davis de Québec desde 1975), Alemania 3-2 Croacia (Zverev
   cierra el domingo d. Prizmic 6-2 6-4, una semana tras el US Open), España 4-0
   Chile sin ceder un partido (Jodar debut 6-0 6-2 a Garín; Mérida 5-7 6-3 6-3 a
   Tabilo; Martínez-Munar sentencian en el dobles), GB 4-0 Ecuador (1er Final 8
   desde 2023), Corea 3-1 India (Kwon d. Nagal 6-1 6-2), Austria 3-1 Bélgica
   (Rodionov d. Bergs 7-6(6) 6-3). Final 8 = Italia + esos 7 (Bolonia, 24-29 nov).
   — **HECHO 2026-09-22**: artículo `davis-cup-2026-final-8-bolonia-clasificados`
   (ES+EN, kind novedad, 5 relatedProducts con ProductRef/ProductGrid: Blade 98 v10,
   EZONE 98, Pure Aero 98, Gravity Tour Zverev, Speed MP) + nota Rune en Grupo
   Mundial I (d. Dimitrov 3-6 6-3 7-6(4), Pure Aero 98) + enlace a la previa de la
   Laver Cup. Fuentes: daviscup.com, AP/ajc, worldtennismagazine, Tennis Canada,
  tennistemple, RFI/ground.news, T13, Sunday Guardian. Build + check:translations
  OK; /es y /en 200 con contenido verificado en DOM; listado OK; screenshot
  docs/screenshots/2026-09-22-davis-cup-final-8.png (1280×577, 5.605 colores).
16. [x] **FIP Platinum Lyon 2026 — las palas de los favoritos** — cuadro principal
  EN MARCHA (23-27 sep, Palais des Sports de Gerland + All In Country Academy):
  pieza de la jornada inaugural con el ángulo de la Race hacia las Finals de
  Barcelona (300 pts en juego, 4º de los 5 FIP Platinum de 2026, solo Aguascalientes
  antes del Major de Acapulco) y las palas del catálogo de los favoritos.
  — **HECHO 2026-09-23**: artículo `fip-platinum-lyon-2026-palas-favoritos` (ES+EN,
  kind novedad, 7 relatedProducts con ProductRef/ProductGrid: Electra Pro IT 26,
  Axion Attack 2.0, Vertex 05 2026, Endure Pro V1, Flow Woman, Defy Pro V1,
  Eternal 2027). Seeds verificadas (studypadel/tennistonic): Stupa-Sanz nº1,
  Leal-Guerrero nº2, Di Nenno-Tello nº3, Momo-Campagnolo nº4 (byes a octavos);
  femenino Salazar-Osoro nº1, Salazar defendiendo el título de 2025 en su último
  año como profesional (58 títulos); R32 de hoy con Garrido-Sanyo vs Axelsson-
  Guichard y Esbrí-Jofre. Fuentes: padelfip.com (estructura/premios), studypadel.com
  (order de juego R32), tennis-tonic (22 sep, seeds + presencia francesa),
  padel-magazine.it (Salazar última temporada). Build + check:translations OK;
  12 URLs a 200 en local (noticia ES/EN, listado, jugadores stupaczuk/jon-sanz/
  momo-gonzalez/sanyo-gutierrez/javi-garrido/juan-tello/alejandra-salazar,
  fichas Electra Pro IT 26 y Eternal 2027). Screenshot:
  docs/screenshots/2026-09-23-fip-platinum-lyon-palas-favoritos.png (1280×577,
  5.446 colores, título y hero renderizados, verificación por píxeles sin visión).
17. [x] **FIP Platinum Lyon 2026 — la jornada de octavos** — torneo EN MARCHA
  (23-27 sep, 4º de los 5 Platinum): hoy jueves 24 se juegan los 16 octavos y
  debutan los 4 primeros cabezas de serie de cada cuadro. Pieza de jornada con
  los RESULTADOS REALES de la primera ronda del miércoles y el orden de juego
  oficial del jueves, con el ángulo de la sorpresa: Garrido-Sanyo (nº5)
  eliminados en su estreno. — **HECHO 2026-09-24**: artículo
  `fip-platinum-lyon-2026-octavos-garrido-sanyo-fuera` (ES+EN, kind novedad, 7
  relatedProducts con ProductRef/ProductGrid: Electra Pro IT 26, Axion Attack
  2.0, Vertex 05 2026, Endure Pro V1, Flow Woman, Defy Pro V1, Eternal 2027).
  Resultados R32 verificados (studypadel + cuadros oficiales padelfip/
  padelmagazine v4): **Axelsson-Guichard d. Garrido-Sanyo 3-6 6-4 6-4**
  (confirmado por el OOP del jueves, donde la pareja francesa sale en octavos
  vs Montiel-Santigosa), Esbrí-Jofre 6-3 6-1, Abbate-Rodríguez 6-4 6-4,
  Rubini-Chozas 6-3 7-6, Ruiz-González Blanco 6-2 7-5, Hernández-Castaño
  6-4 6-7 6-3, Goenaga-Collado 6-3 6-4, Moya-Leygue 6-7 7-6 6-2 a
  Lamperti-Álvarez (remontada que cerró la jornada; por eso el OOP v4 aún
  ponía "OR"), Montiel-Santigosa 6-2 6-3; mujeres Mansart-Dardaine (WC)
  7-6(5) 6-4 (crónica padel-magazine.es), Collombon-Sharifova 2-6 6-1 6-3,
  Marchetti-Arruabarrena 6-1 6-0, Fassio-Pérez 6-1 6-1, Sainz-Manquillo 6-1
  6-1, Valenzuela-Godallier 6-2 6-3, Vano-Castillón 6-2 6-4, Guimet-Ryzhova
  6-3 6-1, Aguilar-Escacena 6-3 6-2, Rosi-Delgado 6-3 6-3, Val López-Bahurel
  6-4 6-3, Moriñigo-Martín 6-4 6-0. Octavos de hoy con el detalle de horarios
  por pista del OOP oficial (Pista Central Ville de Lyon, P2 Auvergne Rhône
  Alpes, P3 Inelys; desde las 11:00 h francesa). 16 URLs a 200 en local
  (noticia ES/EN, listado, 7 jugadores, 7 fichas, guía formas, artículo previo).
  Fuentes: padelmagazine.fr (OOP jueves v4 + cuadros MD/WD con marcadores),
  studypadel.com (resultados + cruces R16), padel-magazine.es (crónica
  Mansart-Dardaine), padelfip.com (evento/seeds). Build + check:translations OK.
18. [x] **Mundial de Qatar 2026 — la convocatoria definitiva y las palas de los 16** —
  la FEP anunció AYER (jueves 24 sep, CUPRA City Garage, 13:00) la lista final
  (8+8) para el FIP World Cup de Doha (2-7 nov, Khalifa International Tennis &
  Squash Complex): Goñi y Marta Ortega entran, Salazar fuera en su último año.
  Pieza de continuación de la prelista (16 sep) con el ángulo de material: las
  8 palas del catálogo de los convocados + material verificado fuera de
  catálogo (Yanguas LÕK Maxx Hype Gen 2, Coki Kuikma PR Hybrid, Goñi Nox).
  — **HECHO 2026-09-25**: artículo
  `espana-convocatoria-mundial-qatar-2026-palas` (ES+EN, kind novedad, 8
  relatedProducts con ProductRef/ProductGrid: Coello Pro 2026, Metalbone 2026,
  Technical Viper 3.0, Hack 05 2027, Axion Attack 2.0, Elite 02 2027, Arrow Hit
  Light, Pearl 2026). Lista verificada en FEP (nota oficial + 25 medios),
  elneverazo, padeladdict y El Periódico (citas de Gutiérrez, drives/reveses,
  padrinos Ferran Torres y Fabián Ruiz, equipación, camiseta a Ceuta); Goñi nº32
  y 6-4 6-3 a Nieto-Yanguas en París (padel-magazine), Kuikma-Nieto (Mundo
  Deportivo 26 ene), LÕK-Yanguas (PadelPROShop/zonadepadel), Nox-Goñi (video
  oficial Nox). Build + check:translations OK; /es y /en 200 + 8 fichas a 200.
19. [x] **Laver Cup 2026 — el domingo decisivo: Europa 7-5** — el torneo se decide HOY
   domingo 27 (primero a 13; partidos 9-13 a 3 puntos): pieza matinal con los resultados
   verificados de la jornada del sábado (Tien d. Cobolli 6-3 2-6 10-7 en su debut y el
   empate global 3-3; De Minaur d. Zverev 2-6 7-6(5) 11-9 salvando un MP, el Mundo mandó
   5-3 por primera vez; Alcaraz d. Fritz 6-3 4-6 13-11 salvándolos él, revancha de San
   Francisco 2025; Ruud-Zverev d. Bublik-Nakashima 6-4 7-6(9) → 7-5) y la foto del
   desenlace (Europa a 2 victorias del título, Mundo a 3; apertura con dobles 12:00
   Londres / 13:00 España; dobles extra solo con 12-12; exhibición si solo hace falta
   un partido). — **HECHO 2026-09-27**: artículo `laver-cup-2026-domingo-decisivo-europa-7-5`
   (ES+EN, kind novedad, 8 relatedProducts con ProductRef/ProductGrid: Radical Pro 2026
   [familia Cobolli], Pure Aero 98, Gravity Tour Zverev, Radical MP, VCORE 98, Blade 98
   v10, Speed MP, EZONE 98). Fuentes: lavercup.com (scores oficiales día 2 + crónicas
   "De Minaur stages extraordinary comeback", "Saving Match Points, Alcaraz Exacts
   Revenge", "Tien Ties It Up" + notas del schedule: orden de partidos, regla del 13 y
   exhibición), atptour.com, canales oficiales Laver Cup (alineaciones del domingo
   cerradas tras el cierre del sábado). Build + check:translations OK; ES/EN
   prerenderizados con 24 enlaces de producto cada uno y ProductGrid de 8 fichas
   (patrón idéntico al día 1).
20. [x] **Rotterdam P2 2026 — la doble carrera por el nº1 se reanuda en Holanda** —
   torneo EN MARCHA (28 sep – 4 oct; previa estos días, cuartos el viernes 2 con Red Bull
   TV): pieza de reanudación de temporada con ángulo de Race + material, cuadros
   oficiales verificados en la web del torneo (Tapia-Coello 01, Galán-Chingotto 02,
   Augsburger-Lebrón 03, Leal-Guerrero 07; mujeres Triay-Brea 01, Josemaría-González
   02, Sánchez-Ustero 03, Fernández-Calvo 04) y el gancho fresco de los campeones del
   FIP Platinum Lyon de ayer (Leal-Guerrero d. Stupa-Sanz 4-6 6-4 6-1; Fassio-Pérez
   campeonas). — **HECHO 2026-09-28**: artículo `rotterdam-p2-2026-race-numero-uno-palas`
   (ES+EN, kind novedad, 12 relatedProducts con ProductRef/ProductGrid: Coello Pro 2026,
   AT10 Genius 18K, Metalbone 2026, Neuron 02 Edge 2027, Technical Viper 3.0, Electra
   Pro IT 26, Axion Attack 2.0, Elite 02 2027, Vertex 05 Woman, Pearl 2026, Arrow Hit
   Light, Wonder 2027). Datos de la Race verificados en Red Bull (rankings FIP 20.454 vs
   18.289; Race 12.620 vs 11.350; gap 1.270 pts a caducar; 11 finales 7-4; 6 seguidas
   desde Roma; Chingalán 64-10; París 5-3 y 7-1 en el TB; Tapia invicto en RG; mujeres
   16.974 vs 14.017/13.889; 8 finales 5-3; récord 200 victorias de Triay; Calvo 18 años)
   + calendario restante (Kuwait ascendido a Major, Doha sin puntos, Finals Barcelona
   10-13 dic 1.500 pts). Fuentes: premierpadel.com (web torneo + lista oficial de
   jugadores M/F vía browser), redbull.com (temporada hasta ahora), padelfip.com
   (final Lyon), wikipedia (resultados 2026). Build + check:translations OK (135
   productos); /es y /en prerenderizados con 12 fichas en ProductGrid y ProductRefs
   + Callouts verificados en el HTML de salida.
21. [x] **Rotterdam P2 2026 — arranca el cuadro final** — torneo EN MARCHA (28 sep – 4
   oct): el martes 29 a las 18:30 arranca la primera ronda masculina en el Ahoy. Pieza
   de la jornada con los cruces verificados del cuadro oficial (draw PDF liberado el 27
   sep): Goñi-Alonso vs Montiel-Santigosa (Goñi, recién convocado para el Mundial de
   Doha, con su pareja del Paris Major), Rodríguez Martínez-Abbate vs Libaak-Alfonso,
   Aguirre-García Rodrigo vs Tello-Arce y Lijó-Gil vs Quilez-Mouriño; la previa de la
   mañana con **Lamperti (47 años, gira de despedida, nº111) a un partido del cuadro** y
   la pareja local Roper-Släryd en liza; Q2 femenina con dos parejas neerlandesas a un
   paso; el estreno de la sociedad **Di Nenno-Paquito Navarro (4º cabeza, bye a
   octavos)** y el resto de cruces del miércoles (Stupa-Sanz, Yanguas-Nieto,
   Leal-Guerrero frente a Goenaga-Collado, González-Campagnolo...). — **HECHO
   2026-09-29**: artículo `rotterdam-p2-2026-cuadro-final-jornada-1` (ES+EN, kind
   novedad, 7 relatedProducts con ProductRef/ProductGrid: EA10 Ventus [Edu Alonso],
   Diablo Pro [Libaak], Vertex 05 [Tello], ML10 Ventus Control 3K [Lamperti], Hack 05
   [Paquito], Electra Pro IT 26 + Axion Attack 2.0 [Stupa-Sanz]). Fuentes: cuadro
   oficial PDF (padelspeak, release 27 sep; seeds y puntos FIP), premierpadel.com
   (OOP en vivo + resultados Q2 del lunes: Insa-Miñano 6-4 6-1 y Moragues Moltó-Fonteny
   6-4 7-6), studypadel.com (horarios), padelspeak (premio 264.534 €, TV, horario
   previas 12:00 / R32 18:30), padelfip (Lamperti n. 11/11/1978), padeladdict (gira de
   despedida). Build + check:translations OK; /es y /en prerenderizados a 200 con 24
   enlaces de producto, los 7 ProductRefs y el ProductGrid verificados en DOM; listado
   /es/noticias 200.
22. [x] **Rotterdam P2 2026 — la primera sorpresa del cuadro: Goñi-Alonso fuera** —
   torneo EN MARCHA (28 sep – 4 oct): el miércoles 30 se completa la primera ronda y la
   historia fresca de la mañana es el resultado del martes: **Montiel-Santigosa d.
   Goñi-Alonso 7-6(9) 6-3** en su debut (primera sorpresa del cuadro; Goñi nº32, recién
   convocado para el Mundial de Doha, segunda eliminación seguida tras Lyon). Pieza de
   jornada con los 4 resultados verificados del martes (Libaak-Alfonso 6-3 7-5,
   Arce-Tello 7-6(3) 7-5, Lijó-Gil 7-5 6-3), el desenlace de la Q3 (clasificados
   Ortega-Axelsson 6-3 7-6 y Zapata-Naranjo 5-7 6-2 6-2 a Álvarez-Lamperti; Lamperti
   fuera a un partido del cuadro en su gira de despedida), el OOP completo del miércoles
   por pistas (debuts de Stupa-Sanz, Leal-Guerrero —campeones de Lyon—, Yanguas-Nieto y
   Momo-Campagnolo; femenino en escena con Fassio y Pérez separadas tras su título en
   Lyon) y que los 4 primeros cabezas de serie masculinos y femeninos debutan el jueves
   en octavos (FAQ padeladdict confirma los byes; Di Nenno-Paquito no juega hoy).
   — **HECHO 2026-09-30**: artículo `rotterdam-p2-2026-primera-sorpresa-goni-alonso`
   (ES+EN, kind novedad, 6 relatedProducts con ProductRef/ProductGrid: Electra Pro IT
   26 [Stupa], Axion Attack 2.0 [Jon Sanz], Endure V1 [Momo], Vertex 05 [Tello],
   Diablo Pro [Libaak], ML10 Ventus Control 3K [Lamperti]). Fuentes: elneverazo
   (resultados jornada 1 con TB + OOP jornada 2), padeladdict (crónica sorpresa +
   FAQ byes + contexto Goñi/Lyon), StudyPadel (resultados + páginas de match Q3 con
   marcadores y clasificados). Build + check:translations OK; /es y /en prerenderizados
   con ProductRefs, ProductGrid y Callouts verificados; screenshot
   docs/screenshots/2026-09-30-rotterdam-p2-primera-sorpresa.png.
23. [x] **Rotterdam P2 2026 — la jornada de cuartos: Libaak-Alfonso, el único invitado
   fuera del Top 8** — torneo EN MARCHA (28 sep-4 oct) y este viernes 2 se juegan los
   cuartos: Red Bull TV estrena emisión en esta ronda y hay 8 partidos (4+4) desde las
   10:30 en el Ahoy. Pieza de jornada con los RESULTADOS REALES de los octavos del
   jueves (la sorpresa: Libaak-Alfonso d. Leal-Guerrero (7) 7-5 3-6 6-4 en +2h, única
   pareja fuera de las 8 cabezas de serie; Tapia-Coello d. Montiel-Santigosa 6-3 6-2 en
   su estreno como vigentes campeones; Di Nenno-Paquito 6-0 6-3 en <1h; Galán-Chingotto
   6-0 6-2; Augsburger-Lebrón 6-1 7-6(7); Stupa-Sanz con su 2º doble 6-2 seguido;
   Yanguas-Nieto 7-6(3) 6-4; Momo-Campagnolo 6-4 7-5; femenino: Triay-Brea 6-1 6-3,
   Josemaría-González 6-4 6-2, Fernández-Calvo con retirada de Goenaga (cadera, 0-3),
   Sánchez-Ustero por W.O. (baja Sainz-Saiz), Salazar-Osoro 7-5 5-7 6-1, Ortega-Araújo
   6-3 7-5, sorpresa Riera-Bidahorria d. Guinart-Alonso (6) 6-3 6(3)-7 6-3, Jensen-Escacena
   6-4 7-5) + el OOP de hoy por pistas y las palas del catálogo de la jornada.
   — **HECHO 2026-10-02**: artículo `rotterdam-p2-2026-cuartos-libaak-alfonso-premio-envenenado`
   (ES+EN, kind novedad, 10 relatedProducts con ProductRef/ProductGrid: Diablo Pro,
   Coello Pro 2026, AT10 Genius 18K, Metalbone 2026, Neuron 02 Edge 2027, Hack 05 2027,
   Endure V1, Electra Pro IT 26, Axion Attack 2.0, Viper 3.0 Lebrón + 5 ProductRefs
   femeninos en el cuerpo: Elite 02 2027 [Triay], Vertex 05 Woman [Brea], Wonder 2027
   [Fernández], Pearl 2026 [Bea], Flow 2024 [Salazar]). Fuentes: elneverazo (OOP cuartos
   + resultados octavos + crónica Libaak-Alfonso), padeladdict (resultados octavos +
   contexto Mundial Doha), premierpadel.com. Build + check:translations OK; /es y /en
   prerenderizados con 15 enlaces a ficha, ProductGrid y Callouts verificados en el HTML;
   screenshot docs/screenshots/2026-10-02-rotterdam-p2-cuartos.png.
24. [x] **Rotterdam P2 2026 — día de semifinales: la revolución de los cuartos** — torneo
   EN MARCHA (28 sep-4 oct) y HOY sábado 3 se juegan las semis en la Pista Central del
   Ahoy desde las 12:00 (Red Bull TV y Movistar+; finales mañana domingo 4). Pieza
   matinal con los RESULTADOS REALES de los cuartos del viernes — la historia: **los
   cabezas de serie 2º, 3º y 4º masculinos eliminados** (Stupa-Sanz d. Galán-Chingotto
   (2) 6-4 6-4, primeras semis de Premier Padel como pareja para Stupa y Sanz y
   Galán-Chingotto sin caer antes de semis desde marzo en Cancún; Yanguas-Nieto d.
   Augsburger-Lebrón (3) 7-6(0) 6-3 remontando un 3-5 con saque en contra; Momo-Campagnolo
   d. Di Nenno-Navarro (4) 2-6 7-6(1) 7-5, segundas semis del curso para Momo y Lucas,
   ante sus verdugos de Roma; Tapia-Coello d. Libaak-Alfonso 4-6 6-3 6-3 aprovechando
   para abrir brecha en el ranking) + femenino fiel al ranking (las 4 primeras cabezas de
   serie: Fernández-Calvo d. Jensen-Escacena 6-3 7-5, Josemaría-González d. Ortega-Araújo
   4-6 6-3 6-2, Sánchez-Ustero d. Riera-Bidahorria 6-3 6-2, Triay-Brea d. Salazar-Osoro
   6-0 6-4) + el OOP de hoy y las palas del catálogo de los 10 semifinalistas con ficha
   (AT10 Genius 18K, Coello Pro, Endure V1, Electra Pro IT 26, Axion Attack 2.0, Elite
   02 2027, Vertex 05 Woman, Arrow Hit Light, Pearl, Wonder 2027). — **HECHO 2026-10-03**:
   artículo `rotterdam-p2-2026-semifinales-revolucion` (ES+EN, kind novedad, 10
   relatedProducts con ProductRef/ProductGrid). Fuentes: elneverazo (resultados cuartos +
   crónica Stupa-Sanz + OOP semis), widget oficial FIP vía sport.es (marcadores de los 8
   cuartos), redbull.com (horario TV semis). Build + check:translations OK; /es y /en
   prerenderizados con 10 fichas enlazadas; screenshot
   docs/screenshots/2026-10-03-rotterdam-p2-semifinales.png.
25. [x] **Rotterdam P2 2026 — día de finales: las 100 finales de Ari y el estreno de
   Stupa-Sanz** — torneo EN MARCHA (28 sep-4 oct) y HOY domingo 4 se juegan las finales
   (femenina 16:00, masculina no antes de 17:30, Pista Central del Ahoy). Pieza matinal
   con los RESULTADOS REALES de las semis del sábado (Sánchez-Ustero d. Triay-Brea (1)
   6-2 6-3 en 1h19 y **Ari Sánchez alcanza las 100 finales como profesional, la más
   joven de la historia con 29 años** — club con Triay y Salazar, e interrumpe 3
   derrotas seguidas ante las nº1; Josemaría-González d. Calvo-Fernández (4) 6-3 6-4,
   7ª final de la temporada, a por el título desde Valladolid P2 junio; Tapia-Coello d.
   Momo-Campagnolo (8) 6-1 3-6 6-1, únicos supervivientes del top 4, +1.020 pts de
   ventaja en la FIP Race si ganan tras la caída de Chingalán; Stupa-Sanz (5) d.
   Yanguas-Nieto (6) 6-0 6-4 en 79 min — **primera final de Premier Padel como pareja**
   y top 4 asegurado para Alemania P2 y Milán P1; reedición de la final del FIP Gold
   Belgrado; una semana tras caer en la final del Platinum Lyon) + OOP de hoy + palas
   del catálogo de los 6 finalistas con ficha (AT10 Genius 18K, Coello Pro 2026, Electra
   Pro IT 26, Axion Attack 2.0, Arrow Hit Light, Pearl 2026; Ustero y Josemaría siguen
   sin ficha — hueco anotado). — **HECHO 2026-10-04**: artículo
   `rotterdam-p2-2026-dia-de-finales` (ES+EN, kind novedad, 6 relatedProducts con
   ProductRef/ProductGrid + citas de Ari y Stupa). Fuentes: premierpadel.com (nota
   oficial 3-oct: hito 100 finales, top 4, +1.020 Race, últimos 3 enfrentamientos en
   contra para S-U ante Triay-Brea, quotes), elneverazo (resultados semis 3-oct + finales horarios
   + primera final de Stupa-Sanz + contexto Calvo-Fernández), padeladdict (finales,
   horarios, TV), padelfip (evento, premios 264.534 €, OOP). Build + check:translations
   OK; /es y /en prerenderizados a 200 con 6 fichas enlazadas y contenido verificado en
   DOM; listado /es/noticias 200.
26. [x] **China Open 2026 — Djokovic rompe el récord de Nadal: las raquetas de las
   semifinales** — torneo EN MARCHA (30 sep-6 oct) y HOY lunes 5 se juegan las semis
   (final el martes 6): pieza matinal con los RESULTADOS REALES de los cuartos del
   domingo y el ángulo del récord — **Djokovic d. Zverev (1) 4-6 6-4 6-4 en 2h35** y se
   queda en solitario con el mejor arranque de un jugador en un mismo torneo de la Era
   Open (**32-0, superando el 31-0 de Nadal en Roland Garros**; tabla: McEnroe 23-0
   Milán, Wilander 23-0 Barcelona), a dos victorias de su 7º título en Pekín y el 1º de
   2026. — **HECHO 2026-10-05**: artículo `china-open-2026-semifinales-djokovic-record-nadal`
   (ES+EN, kind novedad, 4 relatedProducts con ProductRef/ProductGrid: Speed MP 2026,
   TFight 305S, VCORE 98, Gravity Tour Zverev) + semifinales de hoy verificadas en el
   OOP oficial (De Minaur (5)-Hurkacz no antes de 15:00 local y Djokovic (6)-Medvedev
   (3) no antes de 19:00; ambas 6h menos en España) + Medvedev d. Cerúndolo 7-6(4) 6-3
   (7ª seguida, sin ceder set), De Minaur d. Rublev 1-6 6-2 6-3 (candidatos a Turín) y
   Hurkacz d. Khachanov 7-6 6-2 (el verdugo de FAA, fuera). De Minaur juega una Wilson
   Ultra Pro 99 sin ficha en catálogo (se menciona sin enlace). Callout con Sinner
   también fuera del Shanghai Masters (7-18 oct) por la rodilla. Fuentes: atptour.com
   (OOP lunes + artículo del récord con la tabla oficial), Reuters (crónica Djokovic-
   Zverev con quotes y detalle de la valla LED), tennisuptodate (cuadro completo con
   marcadores de R32 a QF). Build + check:translations OK.
27. [x] **China Open 2026 — día de la final: Djokovic-De Minaur y el 34-0** — torneo EN
   MARCHA (30 sep-6 oct; final HOY martes 6, no antes de 19:00 locales / 13:00 España,
   seguida de la final de dobles). Pieza matinal con las DOS semifinales del lunes, ambas
   interrumpidas: **Medvedev descalificado** por golpear hacia la grada una pelota
   rebotada e impactar a un espectador (Djokovic dominaba 7-5 y 5-3, a tres puntos de la
   victoria, tras 2h29 y remontando una rotura) y **Hurkacz retirado por una lesión en
   el aductor** con De Minaur 6-4 y 3-2 (40-0; ya con molestias en cuartos ante
   Khachanov). Final: Djokovic busca el 7º título de Pekín, el 1º de 2026 y el nº 102 de
   su carrera (y el 34-0: nadie le ha ganado nunca allí — 33-0); De Minaur, su primera
   final en Pekín y su 2º título del año (Rotterdam, feb); H2H 3-1 Djokovic (último
   duelo, Wimbledon 2025) y primer cruce en una final; el ganador sale 9º de la Live
   Race (Djokovic asciende desde el 10º; Medvedev 8º pierde los 200 puntos de Pekín). —
   **HECHO 2026-10-06**: artículo `china-open-2026-final-djokovic-de-minaur` (ES+EN, kind
   novedad, 4 relatedProducts con ProductRef/ProductGrid: Speed MP 2026 [Djokovic],
   TFight 305S [Medvedev], VCORE 98 [Hurkacz], Gravity Tour Zverev [cuartos] + mención
   sin ficha de la Wilson Ultra Pro 99 de De Minaur). Fuentes: atptour.com (notas de
   semis ES/EN + hora de la final + reacción de Medvedev + 33-0 + título nº 102 + 146ª
   final + Live Race), The Age/AAP, ABC, AP/Yahoo, tennistpl (aductor + quotes de
   Hurkacz), tennis.com (stats). Build + check:translations OK; /es y /en 200 con título,
   4 ProductRefs, ProductGrid, Callouts y enlace a guía verificados en el HTML servido;
   screenshot `docs/screenshots/2026-10-06-china-open-final-djokovic-de-minaur.png`
   (1272×4533; 1,77% px oscuros / 87,56% claros; 1.340 colores únicos en muestra).

28. [x] **China Open 2026 — Djokovic campeón: 102 títulos y el 34-0 eterno** — cierre del
   torneo (final jugada ayer martes 6): pieza de resultados con el séptimo título de Pekín
   (34-0 en 34 partidos; título nº 102, a uno de Federer y a 7 de Connors; 21ª temporada
   seguida con al menos un trofeo; primer campeón de 39+ desde Rosewall), la retirada de
   De Minaur por el aductor (7-6[3], 0-1; quotes de ambos y «mi plan es ir a Shanghái y
   hacerme las pruebas»), el fin de temporada de Sinner (rodilla) y el arranque hoy del
   Shanghai Masters (cuadro de Djokovic 10º con bye, Vacherot y Alcaraz). — **HECHO
   2026-10-07**: artículo `china-open-2026-djokovic-campeon-102-titulos` (ES+EN, kind
   novedad, 4 relatedProducts con ProductRef/ProductGrid: Speed MP 2026 [Djokovic],
   TFight 305S [Medvedev], VCORE 98 [Hurkacz], Gravity Tour Zverev). Fuentes: Wikipedia
   (7-6[3], 0-1 ret.), MARCA (102 títulos a uno de Federer; abdomen; marca de Rosewall),
   365scores (67 min sin breaks; ingle/muslo), AFP/japantoday (quotes never-die spirit y
   visualise; 21ª temporada), ATP (reacción de De Minaur: aductor + scans + 40-19),
   theScore/AP, tennis365/tennishead/Reuters/Express (cuadro de Shanghái; Sinner cierra
   temporada). Build + check:translations OK (139 productos); /es y /en 200 con título,
   4 ProductRefs, ProductGrid, Callouts y enlaces (semifinales + /jugadores/novak-djokovic)
   verificados en el DOM; pieza primera en /es/noticias; screenshot
   docs/screenshots/2026-10-07-china-open-campeon-djokovic.png (1272×4559; 23.568 colores
   en la muestra; 85% claros).

29. [x] **Germany P2 2026 — la jornada de octavos: el día redondo de Libaak-Alfonso** —
   torneo EN MARCHA (4-11 oct, CASTELLO Düsseldorf, 2ª edición): pieza de la jornada
   grande de octavos (16 partidos, 8M+8F, desde las 09:00) con los RESULTADOS REALES de
   la primera ronda cerrada el miércoles: remontada de **Libaak-Alfonso** ante
   Leal-Guerrero (7) 3-6 7-6(2) 7-5 en 2h23 el mismo día en que la APA anunció la lista
   argentina para el Mundial de Doha (los 8 convocados juegan hoy); la historia 'lucky
   loser' de Montiel-Santigosa; Momo-Campagnolo (8) fuera ante Arce-Tello; 3 parejas de
   la previa en octavos. — **HECHO 2026-10-08**: artículo
   `germany-p2-2026-octavos-libaak-alfonso-mundial` (ES+EN, kind novedad, 13
   relatedProducts con ProductRef/ProductGrid). Fuentes: widget oficial de Premier Padel
   (resultados por jornadas), premierpadel.com (notas PP de Montiel-Santigosa y
   Libaak-Alfonso), padelfip.com (ficha del torneo: 264.534 €, sede, horarios, cuadros),
   elneverazo (horarios y dónde ver), padel-post, studypadel, sport.es, MD, padel-magazine
   (lista argentina completa). Build + check:translations OK (140 productos); /es y /en
   200 con 41 enlaces a ficha (20 productos distintos), 2 Callouts y enlace interno
   verificado (convocatoria Mundial 200); listado /es/noticias OK. Screenshot
   docs/screenshots/2026-10-08-germany-p2-octavos.png (1272×7528; 17.446 colores en la
   muestra; verificación por píxeles: 1,79% px de texto oscuro en cabecera y 0,34% en
   banda media). **Fix de paso**: los enlaces internos del artículo se escribieron al
   final sin prefijo de locale (el renderer ya lo añade) — ver item 27 de SEO.

30. [x] **Shanghai Masters 2026 — el arranque de la segunda ronda** — torneo EN MARCHA
   (7-18 oct): primera pieza del torneo con el ángulo de los estrenos (Djokovic-Hurkacz
   cierran la Pista Central en la sesión nocturna) y las raquetas del catálogo del
   cuadro. — **HECHO 2026-10-09**: artículo
   `shanghai-masters-2026-segunda-ronda-djokovic-hurkacz` (ES+EN, kind novedad, 8
   relatedProducts con ProductRef/ProductGrid: Speed MP 2026, Gravity Tour Zverev 2026,
   EZONE 98, VCORE 98, Radical MP Auxetic, Percept 97, Blade 98 v10, Pure Aero 98).
   Datos verificados: OOP oficial del viernes (atptour.com — Shelton, Zverev,
   Djokovic-Hurkacz NB18:00 y Musetti en la Pista Central), primera ronda del torneo
   (Hurkacz 19 aces a Duckworth 6-3 7-6(4); Tsitsipas desde la previa 6-3 7-5 a
   Coppejans, 6-0 en debuts en Shanghái y nº38 live; Berrettini 23 aces y 0 bolas de
   break; Rune fuera ante Altmaier 1-6 7-6(5) 6-4; Hanfmann triple desempate; Wu y Yi
   Zhou en casa; Arnaldi 6-3 6-1 a Tomic en 52'), quotes de las previas de
   Djokovic/Zverev/Alcaraz/Hurkacz y estructura de la R2 (9-10 oct). Fuentes:
   atptour.com, olympics.com, tennistemple, perfect-tennis, tennistonic, tennismajors.
   Build + check:translations OK (140 productos ES+EN); /es y /en a 200 (artículo,
   listado, jugador y enlace a Pekín) + 8 fichas de producto a 200; 8 productos únicos
   enlazados en el DOM, sin dobles prefijos de locale. Screenshot
   `docs/screenshots/2026-10-09-shanghai-masters-r2.png` (1272×5960; cabecera con 2,68%
   px de texto oscuro y 6.101 colores; cierre con 32.497 colores — grid de producto
   renderizado).

31. [x] **Shanghai Masters 2026 — la noche de Hurkacz: Djokovic fuera y los estrenos del
   sábado** — torneo EN MARCHA (7-18 oct): segunda pieza del torneo, la de resultados.
   — **HECHO 2026-10-10**: artículo `shanghai-masters-2026-hurkacz-elimina-djokovic`
   (ES+EN, kind novedad, 8 relatedProducts con ProductRef/ProductGrid: VCORE 98,
   Gravity Tour Zverev 2026, EZONE 98, Percept 97, Blade 98 v10, Pure Aero 98, TFight
   305S, Radical MP Auxetic). Resultados del viernes 9 verificados contra atptour.com
   (marcador oficial por partido) + AFP/Reuters (Hurkacz d. Djokovic 6-4 6-3 en 87',
   13 aces, salvó 2/2 bolas de break, primera victoria en 9 intentos, H2H 0-8→1-8;
   doble falta de Djokovic en el 4º juego del 2º set; 6º partido en 10 días; quotes
   textuales de Djokovic; Zverev 6-4 7-6(4) a Wu "survived a stumble"; Shelton 6-3
   7-6(6) a Altmaier en su 24º cumpleaños; Sakamoto (Q) d. Rublev 6-4 6-4; Mannarino
   d. Cobolli (6) 6-1 4-6 6-3; Yi Zhou (WC) d. Musetti (24) 7-6(3) 3-6 7-6(6);
   Khachanov 7-6 6-7 7-6 a Fery en 3h29; Gea d. Humbert (30); Menšík, Nakashima,
   Bublik, Tiafoe, F. Cerúndolo, Davidovich y Halys; De Minaur por walkover de
   Molcan) + previa del sábado (Alcaraz-J.M. Cerúndolo, Medvedev-Struff, Fritz-
   Arnaldi, Tsitsipas-Darderi, Vacherot-Báez) con raquetas del catálogo. Build +
   check:translations OK; /es y /en 200 (artículo + listado) con 8 fichas enlazadas.
   Sin screenshot (sin cambio visual: solo contenido).
32. [x] **Germany P2 2026 — día de finales: la revancha de Rotterdam y el triplete en
   juego** — torneo EN MARCHA (4-11 oct, Castello Düsseldorf, 264.534 €) y HOY domingo
   11 se juegan las finales (femenina 14:00, masculina no antes de 16:00, hora
   española; Red Bull TV): pieza matinal de cierre del torneo con los RESULTADOS
   REALES de las semis del sábado (Tapia-Coello d. Lebrón-Augsburger 6-2 6-3 en 1h05,
   camino en el torneo 6-2 6-3 a Diestro-Sintes y 6-2 7-5 a Alfonso-Libaak, 3ª final
   seguida tras París y Rotterdam y 69-7 en 2026; Stupa-Sanz d. Galán-Chingotto
   7-6(3) 6-4 en 1h56 — 2ª victoria consecutiva sobre los números dos y los
   defensores del título alemán de 2025 out; Ustero-Sánchez d. Triay-Brea 7-5 3-6
   7-5, 3ª vez esta temporada que eliminan a las nº1 en semis, y Calvo-Fernández d.
   Josemaría-González 6-4 5-7 7-6(5) en 3h07 salvando 2 bolas de partido, revancha
   de las semis de Rotterdam) y el ángulo central: la final masculina REEDITA la de
   Rotterdam de hace una semana (Tapia-Coello d. Stupa-Sanz 6-3 6-2, 10º título del
   año; H2H 1-0 como pareja) — 11º título/triplete europeo en juego para los Golden
   Boys y primer título como pareja para Stupa-Sanz tras 3 finales seguidas (Lyon,
   Rotterdam, Düsseldorf). — **HECHO 2026-10-11**: artículo
   `germany-p2-2026-dia-de-finales` (ES+EN, kind novedad, 6 relatedProducts con
   ProductRef/ProductGrid: AT10 Genius 18K [Tapia], Coello Pro 2026 [Coello], Electra
   Pro IT 26 [Stupa], Axion Attack 2.0 [Jon Sanz], Arrow Hit Light [Ari], Wonder 2027
   [Claudia Fernández]; Ustero y Calvo siguen sin ficha — hueco anotado). Fuentes:
   elneverazo (resultados semis + OOP finales 14:00/NB 16:00 + TV: Red Bull TV desde
   cuartos, Canal+ en NLD/FRA/BEL/POL/CHE/CZE/SVK, YouTube oficial, Disney+ LATAM),
   padel-magazine.co.uk (1h05 de Tapia-Coello + 3h07 y 2 MP salvados de
   Calvo-Fernández), studypadel (marcadores, duración 1h56 de Stupa-Sanz),
   tennistonic (69-7 y camino de Tapia-Coello), Wikipedia (premios 264.534 €, 19º
   torneo de la temporada, H2H Coello-Tapia 1-0 vs Sanz-Stupaczuk). Build +
   check:translations OK (141 productos); /es y /en 200 con título, 6 fichas
   enlazadas (18 enlaces), 2 Callouts, ProductGrid con fotos reales y enlaces
   internos sin doble prefijo verificados en DOM; primera en /es/noticias. Sin
   screenshot (sin cambio visual: solo contenido).
33. [x] **Shanghai Masters 2026 — Gea elimina a Shelton y 'Foki' saca a Tiafoe** — torneo
   EN MARCHA (7-18 oct): tercera pieza del torneo, resultados de la 1ª mitad de los
   dieciseisavos (R32, domingo 11) con el ángulo de la caída de las dos estrellas
   americanas + lo que se juega hoy lunes + raquetas del catálogo. — **HECHO
   2026-10-12**: artículo `shanghai-masters-2026-gea-elimina-shelton` (ES+EN, kind
   novedad, 9 relatedProducts con ProductRef/ProductGrid: EZONE 98 [Gea/Shelton],
   Gravity Tour Zverev, VCORE 98, Blade 98 v10 [Menšík], Percept 97 [Tiafoe], Pure
   Aero 98 [Alcaraz], TFight 305S [Medvedev], Radical MP [Fritz], Speed MP 2026
   [Jodar]) + campo `player` de la Yonex EZONE 98 2025 ampliado a "Ben Shelton /
   Jessica Pegula / Arthur Gea" (raqueta de Gea verificada en iq.tennis, chequeado
   8 sep 2026) → **nueva página /jugadores/arthur-gea**. Resultados verificados
   contra atptour.com (results + daily-schedule oficiales), AP (marcadores +
   Zverev-Bublik + Sinner fuera de la temporada), tennisnow (Gea: 1er top-10,
   12-14 desde julio, título en Los Cabos, quotes de Shelton; Zverev 19 aces),
   IANS (60ª victoria, 3ª vez que pasa de 60: 2018/2024) y rolexshanghaimasters.
   com. Build + check:translations OK; /es y /en 200 (artículo + listado +
   jugador) con 9 fichas enlazadas; screenshot
   docs/screenshots/2026-10-12-shanghai-gea-shelton.png.

**Mundial de Pádel de Doha (FIP World Cup) — EN MARCHA del 2 al 7 de noviembre.** Hechos
verificados a 2026-11-03 (jornada 1 completa, fuentes: padelfip.com «Día 1 masculino»,
padeladdict «Resultados de la primera jornada», sport.es y marca para la baja de Galán):
España pleno 3-0 en las dos categorías. Masculino (Grupo B, España-Suecia 3-0): Coello-
Paquito 6-3 6-2 a Vásquez/Windahl; Yanguas-Goñi 6-7 7-5 6-2 a Axelsson/Släryd (susto y
debut mundialista de Goñi); Lebrón-Sanz 6-0 6-2 a Olsson/Frost. Paraguay 3-0 a EAU (rival
de hoy). Femenino (Grupo A, España-Alemania 3-0): Fernández-Bea 6-0 6-1, Josemaría-Calvo
6-1 6-0, Triay-Ortega doble 6-0 — solo 2 juegos cedidos en 6 sets. Argentina 3-0 Australia
sin ceder un set (Augsburger-Di Nenno doble 6-0) y 3-0 Chile en femenino (Vílchez, 16 años).
Países Bajos 2-1 Francia y Alemania 2-1 Chile, avisos del día. Grupos, formato (4 grupos de
4, top-2 a cuartos, eliminatoria al mejor de 3 partidos), 1,2 M€ en premios, cuartos jueves
5, semis viernes 6, finales sábado 7; Movistar Plus+ en España, YouTube FIP y Red Bull TV.
Galán causó baja por lesión el 30-oct y entró Javi Leal. Hoy jornada 2: España-Gran Bretaña
(12:00 ES) y España-Paraguay (16:00 ES), Argentina-Países Bajos.

- [x] **Actualidad Mundial de Doha — jornada 1 (2026-11-03)**: artículo ES+EN
  `mundial-padel-doha-2026-jornada-1-espana-suecia` (kind novedad, 6 min, 8
  relatedProducts con ProductRef: Coello Pro 2026, Hack 05 2027, Viper 3.0 Lebrón,
  Axion Attack 2.0, Elite 02 2027, Pearl 2027, Wonder 2027, Arrow Hit Light 2026).
  Ángulo: el 3-0 que escondió el susto de Goñi + Argentina sin ceder set + Países Bajos
  y Alemania avisando + previa de la jornada 2 y las palas de la selección. Sin duplicar
  `espana-convocatoria-mundial-qatar-2026-palas` ni `espana-prelista-mundial-qatar-2026`.
  Build + check:translations OK; /es y /en 200 con 7 H2 y listado con la pieza primera;
  screenshot `docs/screenshots/2026-11-03-mundial-doha-dia-1.png`.
  Próxima noche natural: jornada 2 (España-Paraguay / España-Gran Bretaña) y avance de
  cuartos del jueves.

- [x] **Actualidad Mundial de Doha — jornada 2 (2026-11-04)**: artículo ES+EN
  `mundial-padel-doha-2026-jornada-2-liderato-brasil-emiratos`. Ángulo: el pleno español
  (5 juegos cedidos en 12 sets), el debut de Leal como titular, la remontada de Alemania
  sobre Brasil y las cuentas del liderato. Build OK.

- [x] **Actualidad Mundial de Doha — cuartos (2026-11-05)**: artículo ES+EN
  `mundial-padel-doha-2026-cuartos-cruces-y-palas` (kind novedad, 7 min, 8
  relatedProducts). Ángulo propio: los ocho cruces ya definidos (4 fem + 4 masc), las
  cuentas de España (18 sets y 9 juegos cedidos en femenino; 1 set en 9 partidos en
  masculino), el susto de Tapia-Libaak ante Fonteny-Joris y —la pieza diferencial— la
  tesis de material: Tapia y Coello, los dos nº1, juegan **lágrima**, no diamante, con
  specs reales del catálogo (AT10 Genius 18K, Coello Pro 2026) frente a los diamantes de
  Lebrón (Viper 3.1), Paquito (Hack 05), Augsburger (Fenix Pro Black 2027) y Di Nenno
  (XPLO 02). Cierra con el récord de Ornella Beltramino (13 años) y enlace a la guía de
  formas. Sin duplicar las piezas de jornada 1 y 2.
  Build + check:translations OK; /es y /en 200, 8 H2 + 9 enlaces a producto, sin `/en/en/`
  ni `/es/es/`; listado y sitemap con la pieza. Screenshot
  `docs/screenshots/2026-11-05-mundial-doha-cuartos.png`.

- [x] **Actualidad Mundial de Doha — semifinales (2026-11-06)**: artículo ES+EN
  `mundial-padel-doha-2026-semifinales-parejas` (kind novedad, 7 min, 8 relatedProducts).
  Ángulo propio y distinto al de cuartos: **las parejas que solo existen en un Mundial**.
  Los cuartos del jueves ya resueltos con marcadores reales (España 2-0 Brasil sin jugar el
  tercer punto; Argentina 3-0 Alemania; Italia y Portugal 2-0), el reencuentro Sanz-Coki
  (se separaron en agosto, Stupa juega con Arce y solo pueden cruzarse en la final),
  Josemaría-Bea juntas por primera vez en el torneo (6-0 6-1), Coello jugando con el
  debutante Javi Leal y la paradoja de Chingotto-Galán (3ª pareja del ranking, no pueden
  jugar juntos por nacionalidad y Galán está lesionado). Cierra con las cuatro semis, un
  bloque de material sin repetir la tesis de cuartos (la pala no cambia al cambiar de
  compañero) y enlace a la guía de formas. Sin duplicar jornadas 1, 2 ni cuartos.
  Build + check:translations OK (152 productos); /es y /en 200; 8 H2 de contenido, 16
  enlaces a producto, 0 enlaces `/es/es/`; listado con la pieza primera; screenshot
  `docs/screenshots/2026-11-06-mundial-doha-semifinales.png`.
  Próxima noche natural: finales del sábado 7 (resultados) o arranque del Dubai P1.

- [x] **Actualidad Dubai P1 — previa del cuadro (2026-11-09)**: artículo ES+EN
  `dubai-p1-2026-cuadro-sin-galan-chingotto` (kind novedad, 5 min, 12 relatedProducts).
  Ángulo propio: **el último P1 de la temporada arranca sin la pareja dos** (Galán sigue
  lesionado y Chingotto se queda sin torneo, como en Kuwait) mientras Tapia-Coello llegan con
  el nº1 del año ya asegurado y cinco títulos seguidos; el cuadro masculino con los 16
  cabezas de serie exentos hasta el miércoles 11 y las dos mitades; el femenino con
  Triay-Brea a un paso del trono y el top-4 exento hasta el jueves 12; sección de material
  con 12 ProductRef (8 en el grid final) y el hueco declarado de Augsburger sin ficha; y
  calendario/televisión (Red Bull TV desde cuartos, previos en YouTube). Datos del sorteo:
  elneverazo (8-nov); fechas y sede: FIP + premierpadel.com + perfiles oficiales del torneo
  (**8-15 nov, Hamdan Sports Complex** — resuelve la contradicción 7-14/8-15 que quedó
  abierta el 8-nov). Sin duplicar la previa de Kuwait (allí el eje era la baja y las palas;
  aquí el eje es el cuadro y el reparto de cabezas de serie).
  Build OK + check:translations OK (153 productos); /es y /en a 200 con H1 propio, 6 H2 de
  contenido + 2 estructurales, 12 enlaces a producto por locale y 0 enlaces `/es/es/` o
  `/en/en/`; la pieza sale en /es/noticias, en la home y en sitemap; JSON-LD Article OK.
  Screenshot `docs/screenshots/2026-11-09-dubai-p1-previa.png` (1080×486, 34.655 colores
  únicos — verificado por DOM/píxeles, sin visión).

- [x] **Actualidad Dubai P1 — los dueños del torneo (2026-11-10)**: artículo ES+EN
  `dubai-p1-2026-duenos-del-torneo` (kind novedad, 6 min, 8 relatedProducts). Ángulo propio:
  **el P1 emiratí solo tiene dos ediciones y un dueño en cada cuadro**. Coello-Tapia ganaron
  2024 y 2025 (la final de 2025, 6-3 6-4 a Galán-Chingotto y sin ceder una bola de break en el
  segundo set) y llegan con 5 títulos seguidos, 13 en 2026 y el nº1 del año cerrado: ganar el
  domingo sería su sexto consecutivo. En femenino, Bea González ha ganado las dos ediciones con
  parejas distintas (Brea 2024, Claudia Fernández 2025) y busca la tercera con Josemaría, aunque
  no gana desde el P2 de Valladolid (28-jun) tras dejar escapar Málaga, París, Róterdam y Milán.
  Cierra el círculo la otra mitad de la historia: Brea, campeona en 2024 y finalista en 2025,
  hoy nº1 con 2.780 puntos de ventaja y 4.500 en juego. Incluye el cuadro femenino con los
  cruces teóricos de cuartos, la progresión del prize money (470.000 → 474.500 → 479.068 €) y el
  bloque de material. Sin duplicar la previa del 9-nov (allí el eje era la baja de
  Galán-Chingotto y el reparto de cabezas de serie; aquí el palmarés y las rachas).
  Build OK + check:translations OK (153 productos); /es y /en a 200 con H1 propio, 6 H2 de
  contenido + los estructurales, 8 enlaces a producto por locale y los dos callouts; la pieza
  aparece en /es/noticias. Screenshot `docs/screenshots/2026-11-10-dubai-p1-duenos.png`
  (1080×750, 5.114 colores únicos — verificado por DOM/píxeles, sin visión).

- [x] **Actualidad Dubai P1 — Tapia y Coello se caen del cuadro (2026-11-11)**: artículo ES+EN
  `dubai-p1-2026-tapia-coello-baja-cuadro-abierto` (kind novedad, 5 min, 9 relatedProducts).
  Ángulo propio: **el último P1 de la temporada se queda sin sus dos primeras parejas y tendrá
  campeón inédito** — Tapia es baja por lesión y Coello se retira con él, un día después de que
  Galán-Chingotto también se cayeran. Incluye lo que se sabe y lo que no (el comunicado no da
  alcance ni plazos), el cuadro que queda (Lebrón-Augsburger como mejor pareja, Stupaczuk-Sanz
  referencia de la mitad alta, Di Nenno-Paquito cuartos, Libaak-Alfonso liberados sin el muro de
  octavos, Leal-Guerrero entrando de rebote como sextos), las **palas de los que heredan el
  cartel** (Viper 3.1, Siux Fénix Pro Black, Electra Pro IT 26, Axion Attack 2.0, Xplo 02, Hack 05,
  Diablo Pro), los resultados del martes (Rufo-Iglesias a Salazar-Osoro) y el orden de juego del
  miércoles con los debuts. Añadido un callout de actualización a la previa del 10-nov
  (`dubai-p1-2026-duenos-del-torneo`), que daba a Coello-Tapia dentro del cuadro. Fuentes:
  padeladdict (baja 10-nov + resultados y OOP 11-nov), padelearnings (FAQ y reparto de premios),
  Mundo Deportivo y Tennis Tonic (baja de Galán-Chingotto y nuevo orden de cabezas).
  Build OK + check:translations OK (154 productos); /es y /en a 200 con título y H1 propios,
  6 H2 de contenido + 2 estructurales, 9 enlaces a producto por locale y 0 fugas de
  `ProductRef`/`undefined` en el DOM. Screenshot `docs/screenshots/2026-11-11-dubai-p1-tapia-baja.png`
  (1080×486, 38.099 colores únicos — verificado por DOM/píxeles, sin visión).


- [x] **Actualidad Dubai P1 — octavos: Paquito y Di Nenno fuera (2026-11-12)**: artículo ES+EN
  `dubai-p1-2026-paquito-di-nenno-fuera-octavos` (kind novedad, 5 min, 9 relatedProducts).
  Ángulo propio: **el batacazo de los cuartos cabezas de serie** — Aragón Herrera/Roglán Pons
  (previa, nº 93 y 88) eliminan a Paquito-Di Nenno 6-0 4-6 2-6 y el cuadro se queda con dos de
  los cuatro primeros cabezas de serie fuera (ellos y Coello-Tapia, retirados). Incluye la
  remontada de Lebrón-Augsburger (4-6 6-3 6-3 a Castaño-Pol Hernández), el pase sin desgaste de
  Stupaczuk-Sanz (6-3 5-1 y retirada de Emilio Sánchez Chamero, 55 min), el resto de resultados
  del miércoles con marcadores, el **orden de juego del jueves** (octavos, 09:00 ES / 12:00 Dubái,
  con el debut del top-4 femenino y Triay-Brea jugándose su primer match ball por el nº 1 con
  2.780 puntos de ventaja sobre Ari-Ustero), las **palas de los que siguen** y callouts de premios
  y de guía de formas. Fuentes: StudyPadel (resultados y orden de juego), padelbackglass (cuadro
  R32 + mayor sorpresa), Padel Magazine ES (crónica del miércoles), sport.es (batacazo y baja de
  Tapia), diariodenavarra (retirada de Chamero, 6-3 5-1 en 55 min), Mundo Deportivo 9-nov (2.780
  puntos y primer match ball del femenino). Build OK + check:translations OK; /es y /en a 200 con
  H1 propio, 7 H2 de contenido y 12 enlaces a producto por locale (0 fugas de `ProductRef`).
  Screenshot `docs/screenshots/2026-11-12-dubai-p1-paquito-di-nenno.png` (1280×6613, 37.873
  colores únicos — verificado por DOM/píxeles, sin visión).

- [x] **Actualidad Dubai P1 — cuartos: el torneo sin dueño (2026-11-13)**: artículo ES+EN
  `dubai-p1-2026-cuartos-sin-dueno` (kind novedad, 5 min, 12 relatedProducts).
  Ángulo propio: **solo una de las ocho parejas masculinas que quedan ha ganado un torneo de
  Premier Padel en 2026** (Lebrón-Augsburger, Bruselas P2: 2-6 6-3 6-3 a Coello-Tapia en abril).
  Incluye los **ocho resultados de octavos con marcadores** (De Pascual-Garrido 7-6 3-6 7-6 a
  Yanguas-Coki, 2h34; Bautista-Bergamini 1-6 7-5 6-3 a Leal-Guerrero, 1h35; Libaak-Alfonso
  6-2 6-3; Stupa-Sanz 6-3 6-4 a Sanyo-Maxi sin ceder sets; Momo-Campagnolo 6-3 6-3; Arce-Tello
  3-6 6-3 6-2 a Edu Alonso-Goñi; Abbate-Dal Bianco 7-6 6-3 a Aragón-Roglán; Lebrón-Augsburger a
  Víctor Ruiz-Facundo López), los **cuatro cuartos masculinos uno a uno con horarios ES** y los
  cuatro femeninos, la **racha de Icardo-Jensen** (campeonas en Burdeos ganando la final a
  Triay-Brea 3-6 6-1 6-1 tras eliminar a Josemaría-Bea) y callout de horarios/Red Bull TV.
  Build OK + tsc limpio + check:translations OK (155 productos); /es y /en prerenderizados a
  200 con 6 H2 y sin fugas de `ProductRef`/`Callout`. Sin screenshot: es contenido, no cambio
  visual. Fuentes: studypadel.com (cuadro y resultados), fantasypadeltour.com (marcadores
  punto a punto de octavos y orden de cuartos), elneverazo (Red Bull TV desde cuartos), Red
  Bull (final de Bruselas y FIP Gold de Stupa-Sanz en Belgrado), estudio del Bordeaux P2 en
  StudyPadel (final femenina).

- [x] **Actualidad Dubai P1 — semifinales: una pareja de la previa y el nº1 en el aire
  (2026-11-14)**: artículo ES+EN `dubai-p1-2026-semifinales-previa-y-numero-uno`
  (kind novedad, 5 min, 8 relatedProducts). Ángulo propio: **tres de las cuatro parejas
  masculinas que juegan hoy las semifinales están fuera del top-8** y una de ellas,
  **Abbate-Dal Bianco (47 y 81 del mundo), salió de la fase previa**; en el femenino,
  **Triay-Brea caen en cuartos por primera vez esta temporada** y reabren la carrera por el
  nº1. Incluye los **ocho resultados de cuartos con marcadores** (Abbate-Dal Bianco 7-6 3-6
  6-2 a Momo-Campagnolo; Lebrón-Augsburger 6-3 3-6 6-2 a Tello-Arce; De Pascual-Garrido 6-1
  7-5 a Stupaczuk-Sanz; Libaak-Alfonso 4-6 6-3 7-6 a Bautista-Bergamini; Icardo-Jensen 6-3
  3-6 6-1 a Triay-Brea; Fernández-Calvo 7-6(2) 6-4 a Rufo-Iglesias; Josemaría-Bea 6-3 6-1 a
  Guinart-Ale Alonso; Ari-Ustero 6-2 6-3 a Velasco-Eugenio), los **cuatro cruces de
  semifinales**, el contexto del nº1 (Triay-Brea llegaban con +2.780 puntos y la primera
  bola de partido matemática) y el dato de Fernández-Calvo (**nueve torneos juntas, nueve
  semifinales**). Sección de material reducida a los **8 semifinalistas con ficha en el
  catálogo** (Lebrón, Augsburger, Libaak, Garrido, Icardo, Bea, Fernández, Ari Sánchez) y
  mención explícita de los 8 que aún no la tienen.
  Verificación: build OK, check:translations OK (156 productos), /es y /en a 200 con 7 H2,
  8 fotos de palas reales en el grid, sin `ProductRef`/`Callout` en crudo, sin overflow
  horizontal, artículo primero en `/es/noticias` y en el sitemap. Screenshot:
  `docs/screenshots/2026-11-14-dubai-p1-semifinales.png`. Fuentes: studypadel.com (cuadro y
  marcadores), Mundo Deportivo y Marca (crónicas de cuartos, contexto del nº1 y del A1 de
  Dal Bianco), Diario de Navarra (9 torneos/9 semifinales de Calvo-Fernández).



- [x] **Actualidad Dubai P1 — finales inéditas: Libaak-Alfonso y las dos Bullpadel
  (2026-11-15)**: artículo ES+EN `dubai-p1-2026-finales-ineditas-libaak-lebron` (kind
  novedad, 5 min, 5 relatedProducts). Ángulo propio: **las cuatro semifinales se resolvieron
  en poco más de una hora y ninguna de las dos finales se ha jugado nunca**; el duelo
  **Libaak-Alfonso vs Lebrón-Augsburger** con el **H2H 2-0 argentino en 2026 (ambos en
  octavos)** y la **primera final sin Coello-Tapia para los nº2**; y el detalle de catálogo:
  **la final femenina es Bullpadel contra Bullpadel** (Pearl 2027 de Bea González vs Wonder
  2027 de Claudia Fernández), con **Libaak como único finalista con ficha que no juega un
  diamante** (`siux-diablo-pro-2026`, híbrida, porque juega en la derecha). Incluye los cuatro
  marcadores de semifinales, la 71ª final de Lebrón (9º histórico, supera a Mieres), la
  primera final de Libaak a los 21 y la tercera de Alfonso, la Race a Barcelona (Alfonso
  top-16, Libaak a 70 puntos), el nº1 de Triay-Brea que se certifica si llegan a cuartos en
  México, y callout con horarios (15:00 y no antes de 17:00 ES) y dónde verlo.
  Verificación: build OK, check:translations OK (156 productos), /es y /en a 200 con 6 H2,
  los 5 `ProductRef`/grid resuelven a `/es/producto/...`, sin componentes en crudo, artículo
  primero en `/es/noticias`. Screenshot: `docs/screenshots/2026-11-15-dubai-p1-finales.png`
  (1440x1100, recortado a 1080 px). Fuentes: widget oficial FIP (matchscorerlive,
  FIP-2026-4501 días 6 y 7) para los marcadores, premierpadel.com (nota de semifinales: nº2
  de Josemaría-Bea, top-16 de Alfonso y nº1 de Triay-Brea en México), Bola Pádel y Marca
  (finales de Lebrón-Augsburger, H2H, edades y contexto de Abbate).

- [x] **Actualidad ATP Finals — día 4 en Turín (2026-11-18)**: artículo ES+EN
  `atp-finals-2026-turin-dia-4-alcaraz-medvedev`. Crónica del día 3 con datos oficiales
  (Zverev 6-2 7-6(4) a Shelton y primer semifinalista, 7-0 de H2H, 24 errores no forzados
  por 10; Fils 4-6 6-2 6-2 a Jódar, primer francés en ganar en las Finals desde Tsonga
  2011 y primer nacido en 2004+ en ganar un partido; problemas físicos de Jódar y 0-2),
  el dobles (Arévalo-Pavić remontan a los campeones Heliovaara-Patten 6-7(5) 6-3 10-4 y se
  clasifican; Luz-Matos fuera), la tabla del grupo McEnroe con el triple empate posible el
  jueves, el orden de juego de hoy (Alcaraz-Medvedev no antes de 14:00, Cobolli-Tiafoe no
  antes de 20:30, dobles 11:30 y 18:00) y el ángulo propio: **16x20 (Pure Aero 98 de
  Alcaraz) contra 18x19 (TFight 305S de Medvedev)** con el mismo swingweight declarado
  (324) y quote de Medvedev sobre la pista rápida como su mejor opción. H2H 7-3 Alcaraz,
  1-1 en 2026 (Indian Wells Medvedev 6-3 7-6(3), Viena Alcaraz 6-4 7-6(2)). Datos de
  catálogo: Pure Aero 98 16x20/98"/323 g/RA 66; TFight 305S 18x19/98"/320 g/RA 63;
  Percept 97 de Tiafoe. **Extra**: corregido `player` erróneo en
  `head-instinct-mp-2025` (tenía "Daniil Medvedev"; Tecnifibre confirma T-Fight 305S),
  para que `/jugadores/daniil-medvedev` no muestre una raqueta que no juega.
  Fuentes: atptour.com (resultados del 17-nov, crónica Zverev-Shelton, crónica Fils-Jódar,
  order of play del miércoles), cuadro oficial protennislive (standings y premios),
  rolandgarros.com (final RG 2026 Cobolli-Zverev), tennis365/Yahoo (H2H y quotes),
  tecnifibre.com (T-Fight 305S y jugadores).

- [x] **Actualidad ATP Finals — día 5 en Turín (2026-11-19)**: artículo ES+EN
  `atp-finals-2026-turin-dia-5-aritmetica-semifinales`. Ángulo propio (no crónica): **la
  aritmética de la última jornada del grupo John McEnroe**, con los **diez escenarios
  oficiales de la ATP** traducidos a lenguaje humano (Shelton pasa si gana salvo que Fils
  gane en dos sets; Fils pasa ganando en dos sets y también perdiendo en tres si Shelton
  pierde; Jódar solo con un 2-0 suyo y un 2-0 de Zverev —escenario 3— o por % de juegos si
  su victoria es en tres), tabla de standings con sets y % de juegos (25-16/4-0 Zverev,
  27-25/3-3 Fils, 23-24/2-3 Shelton, 18-28/1-4 Jódar), horarios reales (Shelton-Jódar no
  antes de 14:00; Zverev-Fils no antes de 20:30; dobles 11:30; semis 21 y final 22 a las
  17:00), el detalle verificado de que Jódar sería el segundo ganador más joven de las
  Finals este siglo (20 años y 2 meses, detrás de del Potro 2008) y el otro grupo (Alcaraz
  2-0 y 11 victorias seguidas; Cobolli eliminado por el 7-6(6) 6-0 de Tiafoe; Medvedev-Tiafoe
  del viernes decide la otra plaza). Specs de catálogo para el duelo de estilos: EZONE 98 de
  Shelton (16x19/98"/320 g/RA 63), Pure Aero 98 de Fils (16x20/323 g/RA 66), Gravity Tour de
  Zverev (RA 61), Speed MP de Jódar (100"/315 g/RA 60), TFight 305S 18x19 y Percept 97.
  Raquetas de Jódar (Speed MP pro stock) y Fils (Pure Aero 98) verificadas en prensa
  especializada. Screenshot: `docs/screenshots/2026-11-19-atp-finals-dia-5.png`.
  Fuentes: atptour.com (preview del día 5 y página oficial de escenarios de clasificación),
  cuadro oficial protennislive, reuters.com (Fils-Jódar), tennisnerd/tennisexpress (Speed MP).

### 🎨 Visual (mejoras visuales)

1. [x] **Dark mode completo** — toggle sol/luna en la Nav con persistencia
   (`localStorage`), respeta `prefers-color-scheme` por defecto, paleta oscura diseñada
   (no un invertido genérico) en toda la web: hero, cards, marquee, tablas de comparar,
   fichas, footer, noticias. Verificar: build + screenshots claro/oscuro.
   — `2026-09-03`: la web ya era oscura por diseño (tokens ProCourt); se ha añadido el
   MODO CLARO como segunda paleta diseñada (tokens `html[data-theme="light"]`), toggle
   sol/luna en la Nav (clave `pc-theme` en localStorage), default = `prefers-color-scheme`
   (script inline antes del primer paint, sin FOUC), tokens `overlay-*`/`primary-strong`/
   `padel-strong`/`tenis-strong` para que overlays, bordes y acentos se adapten en toda la
   web (16 componentes/páginas), y prose de artículos re-mapeado en claro. Build OK +
   verificación DOM (fondos, colores calculados, toggle, persistencia) + screenshots
   `docs/screenshots/2026-09-03-dark-mode-{oscuro,claro}.png`. Archivos: globals.css,
   layout.tsx, Nav.tsx, ThemeToggle.tsx (nuevo), icons.tsx, locales.ts y barrido de
   overlays en componentes y páginas. NOTA: con el default por sistema, usuarios con OS
   claro verán la web en claro; si Mario prefiere oscuro por defecto es un cambio de 1
   línea en THEME_INIT.
2. [x] **Blossom Carousel en homepage** — integrar blossom-carousel para los destacados
   de palas y raquetas (reemplazar o mejorar el ProductCarousel actual si gana en tacto
   y transiciones). Mario quiere probarlo. Verificar: build + screenshot del carousel.
   — **HECHO 2026-09-16**: `ProductCarousel` reescrito sobre `@blossom-carousel/react`
   1.5.2 (scroll nativo + drag con física en desktop, snap por tarjeta). Cambios: (1)
   scroller semántico `<ul>` con grid-auto-flow column (iguala alturas como el flex de
   Embla) y 1→2→3→4 cards por breakpoint; (2) flechas circulares con tokens ProCourt
   vía BlossomPrev/Next (se autodeshabilitan en los extremos); (3) dots BlossomDots en
   móvil con marcador activo en primario (ocultos ≥md con CSS propio porque la capa
   del paquete pisa las utilidades Tailwind); (4) autoplay propio del de ofertas:
   scroll suave cada 4,2 s que se detiene con la 1ª interacción, hover, pestaña
   oculta o prefers-reduced-motion; (5) destacados ampliados de 4 a 8 items reales
   (pádel: +Metalbone, Hack 04, Neuron 02, Varlion Carrera C Black Ltd; tenis: +
   Gravity Tour Zverev, Pure Aero 98, Boom MP, EZONE 98) para que haya overflow real
   y el drag/flechas aporten; (6) embla-carousel* desinstalado. Archivos:
   src/components/ProductCarousel.tsx (reescrito), src/app/[locale]/page.tsx,
   src/app/[locale]/globals.css (@import + bloque .pc-blossom*), src/i18n/locales.ts
   (3 claves ES/EN), package.json (+@blossom-carousel/react, −embla×2),
   scripts/verify-blossom.mts (verificación sin visión, 38 checks). Build +
   check:translations OK; verificado en prod local ES/EN: snap delta 0 tras drag,
   drag 624 px, flechas habilitan/deshabilitan, dots móviles, sin overflow en
   375 px, tema claro OK, 0 errores JS. Screenshots:
   docs/screenshots/2026-09-16-blossom-carousel{,-light}.png.
3. [x] **ProductCard premium** — hover con lift + sombra suave + zoom sutil de la foto,
   badge de descuento real animado cuando hay oferta (< PVP), transiciones 150-250ms
   respetando `prefers-reduced-motion`. Verificar: build + screenshot (o check de estilos).
   — **HECHO 2026-09-17**: hover unificado a 220 ms (lift −6px + `--shadow-card-hover`,
   que existía sin usar + zoom foto 1.06/300 ms) y **badge −X% nuevo** (lima `--primary-container`,
   pop elástico `deal-pop` 0,5 s con delay 0,25 s, `aria-label` ES/EN) que SOLO aparece con
   **precio real scrapeado** en stock y descuento ≥10% sobre PVP (52/129 productos del catálogo;
   precios sintéticos nunca generan badge). Con badge, el precio del card pasa a ser el real
   verificado y el PVP se tacha encima → badge, precio y tachado siempre cuadran. Módulo nuevo
   `src/data/real-best-price.ts` (JSON-only, client-safe, no arrastra el generador de ofertas
   ni products.ts al bundle). Verificado: build OK, check:translations OK, DOM+estilos computados
   (deal-pop activa, `text-decoration: line-through` en PVP, regla `:hover` servida),
   reduced-motion → `animation: none`, móvil 375 px sin overflow ni colisión con el botón +,
   EN/ES OK. Archivos: src/components/ProductCard.tsx, src/data/real-best-price.ts (nuevo),
   src/app/[locale]/globals.css, src/i18n/locales.ts. Screenshot:
   docs/screenshots/2026-09-17-productcard-badge-descuento.png (1280×800, 57.853 colores,
   8.879 px lima = badges renderizados).
4. [x] **Nav sticky con blur** — barra fija con `backdrop-blur` al hacer scroll, estado
   activo por sección, menú móvil con animación de entrada. Verificar: build + screenshot
   scrolleado y móvil (375px). — **HECHO 2026-10-21**: la cápsula ya era fixed+blur; se
   añadió (1) **estado activo por ruta** con `usePathname` + `stripLocale`: enlace activo
   en lima (`text-primary-strong`), `aria-current="page"` y subrayado animado
   (`.nav-link::after` scaleX 0→1, hover al 50%; también en el drawer móvil); (2)
   **estado scrolleado**: >8px de scroll compacta la barra 64→56px, sube alpha del fondo
   0.7→0.85, blur 12→24px y refuerza borde (transición 300ms); (3) **drawer móvil
   animado**: entrada/salida reales (overlay fade + panel slide con easing de salida,
   desmontaje retrasado 220ms), cierre con Escape, bloqueo de scroll y devolución de
   foco; hamburger con `aria-expanded` y micro-hover. Archivos:
   src/components/Nav.tsx, src/app/[locale]/globals.css. Verificado sin visión:
   build + check:translations OK; DOM/estilos computados (activo ES y EN, 404/producto
   sin activo falso, scroll 800 → navH 56 + blur(24px), drawer con animaciones
   `drawer-slide`/`drawer-fade` aplicadas, body overflow hidden al abrir, Escape cierra,
   sin overflow horizontal en 375px). Screenshots:
   docs/screenshots/2026-10-21-nav-{scrolled-activo,drawer-movil}.png.
5. [x] **Scroll-reveal CSS-only** — aparición escalonada de secciones en homepage
   (hero → marquee → pilares → destacados → noticias → ofertas) con animaciones CSS puras
   (sin librerías) y respeto a `prefers-reduced-motion`. Verificar: build + screenshot.
   — **HECHO 2026-10-23**: implementado con **animaciones scroll-driven nativas**
   (`animation-timeline: view()`, Chrome ≥115 y derivados) — 0 JS, 0 librerías, 0 bundle.
   Añadido en globals.css: keyframe `pc-reveal-up` (fade + 28px rise) con la clase
   `.pc-reveal` (rango `entry 0% → entry 55%`) y `.pc-reveal-group > *` (rangos
   desplazados por `:nth-child` → escalonado real de cards de noticias y filas de
   pilares, atado al scroll). Aplicado en page.tsx a: marquee, jugador del día,
   pilares (+ grupo), ofertas, pádel destacado, tenis destacado y noticias (+ grupo);
   el Hero se queda fuera (ya tiene su ciclo de entrada ligado al video). Guardas:
   `@supports (animation-timeline: view())` (navegadores sin soporte ven contenido
   estático — nunca oculto, el HTML prerenderizado no lleva opacity) y
   `prefers-reduced-motion: no-preference` (reduced → `animation: none`, opacity 1).
   Verificado sin visión: build OK, check:translations OK; /es y /en a 200 con 7
   `.pc-reveal` + 2 `.pc-reveal-group` servidos; navegador real: `animationTimeline:
   view()` computado, opacity 0 → 0.14 (mid) → 1 (bottom), marquee 1 al entrar,
   reduced-motion → estático visible, 0 overflow horizontal en desktop. Screenshot
   `docs/screenshots/2026-10-23-scroll-reveal-homepage.png` (1080×486, sección de
   ofertas a opacity 0.60 en pleno revelado, 1.753 colores únicos).
6. [x] **Comparador mejorado** — tabla con fila/columna sticky, chip verde en el mejor
   precio de cada producto, toggle de mostrar/ocultar specs. Verificar: build + screenshot
   de `/comparar`. — **HECHO 2026-12-03**: (1) **cabecera de productos sticky** bajo la nav
   (`lg:sticky lg:top-[84px]`, la nav mide 72 px al hacer scroll) y **columna de specs fija**
   a la izquierda (`sticky left-0` con fondo opaco y hairline vertical) para que al desplazar
   en móvil las etiquetas no se pierdan; (2) **chips verdes** en la fila "Mejor precio":
   `−X %` sobre el PVP **solo si el precio de esa fila es una oferta real scrapeada**
   (`getRealBestPrice` + `realDiscountPct`, doctrina de `real-best-price.ts`; nunca sintética)
   y `★ Más barata` en la más barata de la comparativa; (3) **toggle Esenciales / Todas**
   (10 de 14 specs en la vista corta; "Todas" añade núcleo, caras, superficie, dureza y los
   4 ratings potencia/control/punto dulce/manejabilidad). De paso: tabla `table-fixed` con
   `min-w-[600px]` en móvil — antes las 3 columnas se comprimían a 78-93 px (modelos de 7
   líneas); ahora 168 px por modelo con scroll horizontal y la columna fija. Nuevo token
   `--color-success` en `@theme` (verde AA en ambos temas). Verificación: `npm run build` OK,
   `check:translations` OK (165 productos); DOM/estilos sin visión: thead sticky a y=84 al
   scrollear, columna fija en x=24 con las celdas pasando por debajo, 10→18 filas al pulsar
   "Todas", chips solo con ofertas reales (los 3 productos sintéticos de prueba no muestran %),
   `scrollWidth = clientWidth` a 390 px, 0 celdas con overflow de texto, ES y EN OK
   ("Essentials/All/Cheapest"). Screenshots `docs/screenshots/2026-12-03-comparador-v2.png`
   (1280×900, 156 KB, 4 chips verdes verificados a nivel de píxel) y
   `...-v2-movil.png` (780×1688, 230 KB). Archivos: `src/app/[locale]/comparar/page.tsx`,
   `src/i18n/locales.ts`, `src/app/[locale]/globals.css`.
7. [x] **Ficha de producto v2** — layout de dos columnas (foto + specs), badges de nivel
   y estilo, bloque "veredicto" final con pros/contras, fecha de última actualización de
   precios. Verificar: build + screenshot de una ficha. — **HECHO 2026-12-04**: la ficha
   pasa a dos columnas con la **foto fija** (`lg:sticky top-24`, wrapper que estira la
   columna para que el sticky tenga recorrido) y, a su derecha, título, precio y **tabla de
   specs agrupada** (Construcción / Peso y balance en pádel; Marco / Peso y rigidez en
   tenis) en filas etiqueta-valor con hairlines, en lugar de la rejilla de cajas a todo el
   ancho. **Badges nuevos**: nivel con medidor de 4 puntos (principiante→profesional) y
   estilo con icono propio (diana / rayo / flechas). **Bloque veredicto** «Cómo juega esta
   pala/raqueta» con 4 pros, 3 contras y «Para quién es», generado por reglas en
   `src/data/verdict.ts` a partir de specs ya verificadas (forma, balance, goma, caras,
   superficie, peso, tamiz, rigidez, patrón, nivel) + contexto de **PVP frente a la mediana
   del catálogo** (dato propio, no opinión): contrapartida honesta de cada spec y nada
   inventado. **Fecha de precios** en el bloque de precio («Precios revisados el 26 ago
   2026», el snapshot real `PRICE_SNAPSHOT`), chip de mínimo histórico y CTA «Ver N
   tiendas» que ancla a `#donde-comprar`. Verificación: `npm run build` OK,
   `check:translations` OK (166 productos); /es y /en a 200; escritorio 1280: sticky fijado
   a 96 px al scrollear, 7 filas de specs en 2 grupos, 4 pros / 3 contras, `scrollWidth =
   clientWidth`; móvil 390: 0 overflow, badges y precio sin cortes; EN sin textos en
   español. Screenshots `docs/screenshots/2026-12-04-producto-ficha-v2{,-claro}.png`,
   `...-producto-veredicto.png` y `...-producto-ficha-v2-movil{,-precio}.png`.
   Continuación posible: enlazar el veredicto a la comparativa (palas similares) y añadir
   "Destaca en" con el rating más alto.
8. [x] **Página de jugador visual** — header con gradiente del color de la marca de su
   pala, armament (palas actuales del jugador), chips de estilo, enlaces a palas
   similares. Verificar: build + screenshot `/jugadores/<slug>`. — **HECHO 2026-12-06**:
   la ficha pasa a **dossier de material**. La cabecera es una tarjeta con **aura del
   color de marca** del modelo en uso (radial doble + retícula técnica enmascarada + filete
   superior de marca), el H1 se parte en «¿Qué pala usa» + **nombre a 60 px** con el «?» en
   lima, y debajo van los **chips derivados de specs** (forma, balance, goma / tamiz,
   patrón, RA; estilo y nivel) y las **4 barras de rating** etiquetadas como estimación a
   partir de specs de fabricante. A la derecha, el **modelo en uso** en placa blanca con
   chip «En uso», precio y enlace a la ficha; debajo, **ficha técnica de 6 celdas**
   (forma, peso, balance, núcleo, caras, goma / tamiz, peso, patrón, rigidez, longitud,
   swingweight). Nueva sección **Armamento**: lista de todos los modelos del jugador con
   miniatura, specs cortas, precio «desde», fila actual marcada con barra del color de
   marca + chip. Nueva sección **«Con el ADN de …»**: 4 palas/raquetas elegidas por
   **similitud de specs** (forma 3, balance 2, goma 2, estilo 2 por coincidencia; en tenis
   tamiz ±5 in², peso ±10 g, patrón y rigidez ±5 RA; desempate por foto real), sin precio
   como criterio. Extraído `src/data/brand-colors.ts` (paleta + `withAlpha`) que ahora
   consume también `images.ts`. Verificado sin visión: build OK, `check:translations` OK
   (167 productos), ES y EN a 200, 0 overflow a 320/360/390/1280, H1 a 60 px, sin textos en
   español en `/en`; capturas `docs/screenshots/2026-12-06-jugador-dossier-{desktop,claro,movil}.png`,
   `...-jugador-armamento.png`, `...-jugador-parecidas.png` y `...-jugador-tenis.png`.
   Continuación posible: enlazar la ficha al veredicto de la ficha de producto y añadir
   «jugadores con la misma pala» cuando haya varios con el mismo modelo.
9. [x] **Empty states y skeletons** — finder sin resultados → sugerencias y CTA;
   imágenes con skeleton shimmer mientras cargan. Verificar: build + screenshot del
   empty state del finder. — **HECHO 2026-12-07**: el finder ya no deja un «no hay
   nada» seco. Empty state con icono, aviso, **tres modelos «lo más cerca»** con
   precio real y «+X € sobre tu tope», botón «Ampliar a N €» que sube el
   presupuesto al mínimo exacto que desbloquea el catálogo y enlace a la guía de
   compra del deporte. La relajación va por tramos (presupuesto → estilo → nivel)
   y solo ofrece subir dinero cuando el motivo real es el dinero; si el hueco es
   de estilo o nivel, lo dice por escrito. Nuevo `src/components/ProductImage.tsx`
   (client) con skeleton shimmer (`.img-skeleton` en globals.css) montado en
   ficha de producto, ProductCard, comparador, finder y dossier de jugador; retira
   el shimmer en `onLoad`, en `onError` y vía `img.complete` cuando la foto viene
   de caché. Verificado sin visión: build OK, `check:translations` OK, ES y EN a
   200, 0 overflow a 390/1280, 0 imágenes atascadas en `opacity-0` en /palas,
   ficha y comparador. Capturas
   `docs/screenshots/2026-12-07-finder-empty-{claro,oscuro,movil}.png`.
   Continuación posible: skeletons también en el buscador del comparador y en la
   carga del catálogo filtrado.
10. [x] **Micro-interacciones** — botón "Añadir a comparar" con feedback de éxito,
    contador del CompareBar con animación, hover states consistentes en todos los
    enlaces/botones. Verificar: build.
    — **2026-12-08**: el flujo de comparar ya responde. En la ficha:
    `<AddToCompare>` confirma con «✓ Añadido» 1,6 s (antes solo cambiaba de color) y
    vuelve a «✓ En el comparador»; añadido `aria-pressed` y región `aria-live` que
    anuncia el estado. En las tarjetas: el check entra con `cmp-check-pop` y el botón
    tiene `active:scale-90`. La barra flotante entra con `cmp-bar-in`, cada miniatura
    nueva popea con `cmp-thumb-in` (se ve QUÉ acabas de añadir) y el contador va en
    píldora con `cmp-count-pop` (antes era texto plano «Comparar (N)», ahora
    «Comparar · N»); región viva «N de 3 en el comparador». Todo bajo
    `prefers-reduced-motion: no-preference` (con reduce no se anima nada) y sin
    pérdida de accesibilidad (aria-label en el botón de quitar miniatura, focus
    visible). Archivos: `globals.css`, `CompareBar.tsx`, `AddToCompare.tsx`,
    `ProductCard.tsx`, `i18n/locales.ts` (claves `compare.anadido`,
    `compareBar.comparar` y `compareBar.estado` en ES+EN).

### 🏸 Jugadores (info de jugador)

11. [x] **Fichas de jugador con bio real** — bio corta verificada (ranking actual,
    estilo de juego, pareja actual, títulos) en las páginas de jugador, con fuente
    citada. Empezar por los del catálogo: Tapia, Coello, Galán, Momo González, Javi
    Garrido, J. Sanz, Lamperti, Bela... Verificar: web_search + build. — **HECHO
    2026-12-15**: bloque «Quién es <jugador>» entre el dossier y el armamento, solo con
    jugadores que tienen bio verificada en el nuevo `src/data/player-bios.ts` (8: Tapia,
    Coello, Galán, Josemaría, Bea González, Stupaczuk, Jon Sanz, Di Nenno; sin entrada
    → no se pinta nada). Dos columnas: bio redactada + enlace al perfil oficial de la FIP
    con fecha de consulta (`checked`), y «carné» con el **ranking FIP** en grande (nº,
    puntos, semana 51 · 2026, mejor histórico) + 8 filas etiqueta/valor (nacimiento,
    altura, mano y lado de juego, apodo, profesional desde, entrenador, títulos Premier
    Padel, balance 2026). Datos leídos de padelfip.com el 2026-12-15 (snapshot semana 51);
    el JSON-LD `Person` gana birthDate, nationality, height y description. Verificado sin
    visión: build OK, `check:translations` OK (171), ES y EN a 200, 0 overflow a
    390/1280, claro/oscuro con contraste correcto (dd rgb(222,226,242) sobre card
    rgb(23,27,39)), jugador sin bio (Alejandra Salazar) no pinta la sección. Capturas
    `docs/screenshots/2026-12-15-jugador-bio{,-en,-movil}.png`.
12. [x] 🔝 **PRIORIDAD ESTA SEMANA** — **"Jugador del día" en homepage** — módulo rotativo
    que destaca cada día a un jugador del catálogo con su pala y 3 datos verificados
    (mientras haya torneos en curso da vidilla a la portada y combina con la Regla 0).
    Rotación determinista por fecha para que el SSR sea estable. Verificar: build +
    screenshot. — **HECHO 2026-09-15**: módulo `PlayerOfTheDay` (banda editorial a 2
    columnas: pregunta H2 "¿Qué pala usa X?" + specs dl + 2 facts en bullets + foto real
    sobre fondo blanco con halo lima/naranja por deporte) alimentado por
    `src/data/daily-player.ts`: 14 jugadores (8 pádel + 6 tenis), 3 facts ES+EN verificados
    cada uno (torneos de esta semana, specs del catálogo, precios reales), rotación
    `dayOfYear % 14` + `revalidate = 6h` (ISR recoge el cambio de jugador sin redeploy).
    Homepage con claves nuevas ES/EN. Verificado: build OK, check:translations OK, ES/EN
    a 200 con imagen real cargada, specs localizadas ("High" en EN), sin overflow en
    375px, dark theme OK (card rgb(23,27,39)). Screenshots:
    docs/screenshots/2026-09-15-jugador-del-dia{,-dark,-mobile}.png. Archivos:
    src/data/daily-player.ts (nuevo), src/components/PlayerOfTheDay.tsx (nuevo),
    src/app/[locale]/page.tsx, src/i18n/locales.ts, globals.css (halos).
13. [x] **FAQ por jugador** — para los 5 jugadores top del catálogo: "¿Qué pala usa X?",
    "¿Qué specs tiene?", "¿Por qué cambió de marca?" con respuestas basadas en fuentes
    reales y enlaces. Verificar: contenido citado + build. — **HECHO 2026-12-16**:
    `playerFaq()` en la ficha de jugador genera 3-4 preguntas por jugador (no solo 5:
    vale para todas las fichas) con respuestas construidas SOLO con datos de la ficha
    —modelo en uso y año, specs de fabricante, clasificación nivel/estilo, PVP y mejor
    precio real verificado, y los otros modelos del jugador en el catálogo— más
    `FAQPage` JSON-LD (`buildFaqSchema` en `src/data/schema.ts`). Acordeón nativo
    `<details>/<summary>` en dos columnas (rail editorial + lista numerada 01-04, la
    primera abierta), sin JS. «¿Por qué cambió de marca?» queda fuera: ningún jugador
    del catálogo tiene dos marcas catalogadas salvo Hurkacz (Yonex + HEAD, sin fuente
    que explique el cambio) → pendiente de fuentes para una v2. Ver Notas.
14. [x] **Cerrar gaps de jugadores** — revisar qué jugadores destacados del circuito
    (ej. Paquito Navarro, Chingotto, Stupa, Ale Alonso, Sanyo...) usan palas presentes
    en el catálogo y enlazar sus páginas; añadir campo `player` donde falte. SÓLO con
    datos verificados. Verificar: coherencia de jugadores + build. — **HECHO 2026-12-18**:
    auditoría primero: los 66 jugadores con página y los 87 productos con `player` ya
    estaban coherentes (nombres compartidos divididos, alias Tello/Coello/Galán/Tapia/
    Lamperti/Bela, anotaciones entre paréntesis limpiadas) y no quedaba ninguna pala
    de pádel del catálogo con jugador verificable sin `player` → el hueco real era el
    enlace de vuelta: **ninguna ficha de producto enlazaba a la página del jugador**
    (solo texto plano, y el nombre en bruto del campo `player`, con los "/" y los
    paréntesis incluidos). Ahora `productPlayers()` (en `src/data/players.ts`, mismas
    reglas de limpieza que `PLAYERS`) resuelve cada ficha a sus páginas y la ficha
    pinta (1) el «La elección de» como chips enlazados bajo el H1 y (2) una banda
    «El jugador detrás» antes de las noticias relacionadas con las preguntas
    «¿Qué pala usa X? / ¿Qué raqueta usa X?» (EN: «What paddle/racket does X use?»)
    como anclas hacia `/jugadores/<slug>`. Extra: la cinta de deporte de la foto
    decía «Pádel» también en la versión inglesa → ahora sale del diccionario
    (`common.padel` / `common.tenis`). Claves nuevas: `product.jugadorDetras`,
    `product.quePalaUsaJugador`, `product.queRaquetaUsaJugador` (ES+EN). Ver Notas.
    Gaps que quedan (no se pueden cerrar sin palas nuevas, es del cron de palas):
    Mike Yanguas, Coki Nieto, Gonzalo Alfonso, Maxi Arce, Lucas Campagnolo,
    Claudia Jensen, Iñigo Jofre y Vero Virseda no tienen ningún producto en el
    catálogo → sin página de jugador.

### 🏸 Jugadores — demanda real (Search Console, sep 2026)

Búsquedas que ya traen clics; cada una debe tener página limpia del tipo
"¿Qué pala/raqueta usa X?" con specs verificadas. Estado a 2026-09-04:

- **hurkacz racket specs (16) / hurkacz racket (15)** → `/jugadores/hubert-hurkacz` ✓ (VCORE 98 2026, Prestige Tour Auxetic 2.0, Percept 97)
- **varlion carrera c black ltd (12)** → ficha `varlion-carrera-c-black-ltd-2025` ✓ (producto en catálogo)
- **tsitsipas racket (2)** → `/jugadores/stefanos-tsitsipas` ✓ (Blade 98 16x19 v10)
- **que raqueta usa rybakina (1)** → `/jugadores/elena-rybakina` ✓ creada 2026-09-04 (VCORE 98 + VCORE 100)
- **rublev racket (1)** → `/jugadores/andrey-rublev` ✓ (Radical MP Auxetic)
- **pala pádel diamante o lágrima (4)** → guías de formas; pendiente de enlazar desde /palas (item 20)
- **comparador de palas de padel (2)** → `/comparar` ✓
- **adidas metalbone (1)** → ficha Metalbone ✓
- **arthur gea racket / qué raqueta usa gea (nueva demanda, oct 2026)** → `/jugadores/arthur-gea` ✓ creada 2026-10-12 (Yonex EZONE 98 — iq.tennis 8 sep 2026; primer top-10 en el Shanghái Masters)

**Protocolo: el cron nocturno vigila esta tabla.** Si un jugador con demanda no tiene
página limpia o su modelo carece de specs reales → esa es la tarea de la noche
(dividir nombres compartidos, añadir `player` a un producto existente, o dar de alta la
raqueta de tenis que falte con el gate de foto real del skill add-pala; las palas de
pádel las cubre el cron de palas). Al terminar, actualizar el estado de la fila.

### 🎯 Recomendaciones

15. [x] **Finder v2** — ampliar el quiz con presupuesto máximo y frecuencia de juego, y
    mostrar "por qué esta pala" (3 razones basadas en specs → ratings). Verificar:
    build + screenshot del resultado del finder. — **HECHO 2026-12-19**: paso nuevo
    «¿Cuántos días juegas a la semana?» (1 día o menos / 2-3 / 4+), motor en
    `src/data/finder.ts` (encaje 0–99: estilo 30 · nivel 20 · prioridad 15 ·
    frecuencia 15 · año 10 · margen de precio 10), panel «Por qué esta pala» en cada
    resultado con 3 razones sacadas de specs y ratings 1–10 de `ratings.ts`, badge de
    encaje (★ el primero) y resumen de respuestas en la cabecera. En tenis las razones
    citan specs duras (tamiz, RA, peso, swingweight) porque los ratings de tenis se
    mueven en 2–5 y leer «control 3/10» en una raqueta de control confundía. ES+EN.
16. [x] **"Parecidas a esta"** — en cada ficha, 3 palas con mayor similitud (scoring
    self-hosted por forma/peso/balance/núcleo/caras/nivel) explicando el parecido.
    Verificar: build + screenshot de ficha. — **HECHO 2026-12-20**: motor propio
    `src/data/similar.ts` (scoring 0–100 con specs reales: pádel → forma 20 · peso 14 ·
    balance 12 · núcleo 12 · caras 10 · dureza 8 · superficie 4 · nivel 10 · estilo 10;
    tenis → tamiz 22 · peso encordada 16 · patrón 14 · rigidez 14 · balance 10 ·
    swingweight 10 · nivel 8 · estilo 6; umbral mínimo 45 y familias normalizadas de
    núcleo EVA/carbono para que «EVA Soft Performance» y «EVA Soft» cuenten como el
    mismo material). Bloque nuevo `src/components/SimilarProducts.tsx` sustituye a la
    rejilla genérica «También te puede interesar»: 3 tarjetas con badge de afinidad
    (★ la primera), barra de progreso y hasta 3 razones traducidas ES+EN con los
    criterios que más han sumado (p. ej. «Misma forma (diamante)», «Peso casi idéntico
    (365-375 g)», «Mismo tamiz (98 in²)»). Claves `similar.*` y `product.parecidas*` en
    `src/i18n/locales.ts`. Verificación: build OK + check:translations OK (174
    productos); 0 de 174 fichas se quedan sin 3 parecidas (top mínimo 62%); DOM
    comprobado en ES (pala), EN (raqueta) y móvil 390 px (sin overflow horizontal,
    grid a 1 columna); screenshots `docs/screenshots/2026-12-20-parecidas-es-pala.png`,
    `-en-tenis.png` y `-mobile.png`.
17. [x] **Matchmaking por jugador** — en la página de cada jugador: "¿Juega como X?
    Prueba estas palas" (similitud con la suya). Verificar: build + screenshot.
    — **HECHO 2026-12-21**: la página de jugador ya no usa su viejo scorer local
    (`similarityScore`, solo forma/balance/goma) sino el motor compartido
    `getSimilarProducts` de `src/data/similar.ts` (mismo que la ficha). Bloque
    «¿Juegas como {jugador}?» (ES) / «Do you play like {jugador}?» (EN) con eyebrow
    «Matchmaking por specs», 3 tarjetas con badge de afinidad (★ la primera), barra
    de % y hasta 3 razones traducidas, excluyendo TODOS los modelos del jugador
    (`exclude`), no solo el que usa. `SimilarProducts.tsx` pasa a aceptar
    `variant="ficha" | "jugador"`, `exclude`, `limit` y `playerName`; se borraron
    de `jugadores/[slug]/page.tsx` el scorer duplicado, el import `ProductCard` y
    `modeloCorto`. CTA al test de 6 preguntas (`/finder`) y al listado. Verificación:
    build OK + check:translations OK; DOM comprobado en ES/EN de Tapia (pádel) y
    Alcaraz (tenis) — 3 tarjetas, afinidades 74/74/70 y 96/80/76, razones correctas,
    sin overflow a 390 px; screenshots `docs/screenshots/2026-12-21-matchmaking-jugador-es.png`
    y `-mobile.png`.
18. [x] **Listas curadas** — "Mejores palas por nivel" (principiante/intermedio/
    avanzado/profesional) y "Mejores por menos de 150€" con veredicto razonado y precios
    reales. Verificar: precios verificados + build. — **HECHO 2026-12-22**: hub
    `/mejores` + 5 listas (`/mejores/palas-principiante|intermedio|avanzado|profesional|
    menos-de-150`) con motor `src/data/lists.ts` (encaje 70 % con las notas 1–10 de
    `ratings.ts` y los pesos de cada nivel publicados en la página · precio 20 % · vigencia
    10 %; precio = `getRealBestPrice` y PVP si no hay oferta real). Cada pala lleva 2–3
    razones sacadas de specs y precio; la nº 1 va destacada con ficha de 6 specs y el resto
    en filas. Enlaces en footer, cabecera de `/palas`, sitemap y llms.txt. Verificado:
    build OK, check:translations OK, 12 páginas (10 listas + hub, ES/EN) a 200, 0 overflow
    a 390 y 1440, 0 imágenes rotas, 0 placeholders `{...}`, 0 dobles prefijos, 0 errores de
    consola (salvo `_vercel/insights` local). Capturas
    `docs/screenshots/2026-12-22-listas-{curadas,curadas-movil,hub}.png`.
19. [x] **Widget "Tu pala ideal" en homepage** — mini-finder de 2 pasos (nivel + estilo)
    → top 3 con enlaces a fichas. Verificar: build + screenshot. — **HECHO 2026-12-23**:
    `src/components/PalaIdealWidget.tsx` entre Pilares y Ofertas de la portada: selector
    de deporte (pádel/tenis), chips de nivel (solo los que tienen fichas de ese deporte:
    tenis no ofrece «principiante») y de estilo; 3 filas con nº de orden, foto real, marca,
    modelo, una línea de specs, el motivo del encaje (la razón de estilo de `buildReasons`,
    la misma que el Finder) y el mejor precio verificado. Motor nuevo en `finder.ts`:
    `widgetRecommend({sport, level, style})` (frecuencia habitual, equilibrio, sin tope) y
    `availableLevels(sport)`; si nivel+estilo no llega a 3 fichas relaja el estilo y la UI
    lo avisa (`relaxed`) en vez de fingir la coincidencia. Arranca en intermedio+polivalente.
    Claves `home.palaIdeal*` ES+EN. Verificado: build OK, check:translations OK, 3 filas con
    imagen cargada en ES/EN a 1440 y 390, 0 overflow, 0 errores de consola (salvo
    `_vercel/insights` local), estado relajado comprobado (pádel+principiante+potencia y
    tenis+intermedio+control) y contraste del aviso en claro y oscuro. Capturas
    `docs/screenshots/2026-12-23-pala-ideal.png`, `-movil.png`, `-en.png`, `-aviso.png`.

### 📊 Contenido y datos

20. [x] **Bloques-respuesta SEO** — 40-60 palabras respondiendo a "¿cuál es la mejor
    pala para...?" al inicio de `/palas` y de las fichas, con veredicto y pros/contras
    — **HECHO 2026-12-24**: motor `src/data/answer.ts` (`productAnswer()` y
    `padelCatalogAnswer()`) + componente `src/components/QuickAnswer.tsx` (tarjeta con
    acento del deporte, pregunta en H2, frase-respuesta y micro-tarjetas «A favor» /
    «A tener en cuenta» con el texto del veredicto). En la ficha va debajo del precio y
    antes del perfil de juego, con la pregunta «¿Merece la pena la {marca} {modelo}?»;
    en `/palas`, bajo la cabecera, responde «¿Cuál es la mejor pala de pádel?» con los
    tres líderes reales de las listas curadas (avanzado · principiante · menos de 150 €;
    hoy Siux Electra Pro Fire Red 2026 desde 170,99 € y Nox X-One 69,90 €, que además es
    la mejor por menos de 150 €) y tres enlaces al ranking. Todo sale de specs, nivel,
    estilo, PVP y mejor precio real de tienda: nada inventado. 176/176 fichas miden entre
    42 y 60 palabras en ES y EN (`scripts/check-answers.ts`); si un nombre largo se pasa,
    el generador cae a PVP y luego a frase compacta. Claves nuevas:
    `product.respuestaRapida`, `palas.respuestaEyebrow`, `palas.respuestaVerLista` (ES+EN).
    Verificación: build OK, check:translations OK, 0 overflow a 1440/390 en ES y EN,
    contraste del antetítulo comprobado en claro (oliva #5f6f00) y oscuro (lima #c3f400),
    capturas `docs/screenshots/2026-12-24-respuesta-{palas-es,palas-en,palas-movil,ficha-es,ficha-en,ficha-movil,ficha-tenis-oscuro}.png`.
    CONTINUACIÓN (nuevo item 29): mismo bloque en `/raquetas` (hoy no hay listas curadas de
    tenis) y FAQPage JSON-LD con la pregunta/respuesta.
21. [x] **Guía: encordado y grips** — guía nueva (kind: `guia`, ES+EN) sobre encordado
    de palas y grips, con Callout enlazando palas del catálogo. Verificar: datos reales
    (web_search) + build. — **HECHO 2026-12-26**: `encordado-y-grips-pala-de-padel`
    (ES+EN). Enfoque honesto: la cara de una pala de pádel no lleva cordaje (agujeros de
    aero, FIP: 9-13 mm en zona central), así que la guía cubre las tres piezas que sí se
    cambian —cordón de seguridad (FIP: no elástico, obligatorio, máx. 35 cm; si se rompe
    o se escapa la pala se pierde el punto, Regla 13 r), grip de base y overgrip— con
    tipo, ritmo de cambio, precio y montaje en 5 pasos, más el «encordado» tipo raqueta
    (paletón, 18-22 kg, 15-30 €, 1-2 veces al año). Fuentes: Reglas FIP rev. 01.01.2026
    (PDF oficial), Padelradar (4-nov-2026, overgrip/grip), Paletazo (act. 3-dic-2026),
    NOX SmartStrap. Verificación: build OK, check:translations OK, 200 en /es y /en,
    todos los enlaces internos y fichas 200, 0 overflow a 1440 y 390 px (tabla 342 px),
    capturas `docs/screenshots/2026-12-26-encordado-grips-{es,en}-{desktop,mobile}.png`.
22. [x] **Guía: niveles y estilos** — tabla de niveles (principiante→profesional) y
    estilos (control/potencia/polivalente), cómo elegir, con palas reales del catálogo
    recomendadas (ES+EN). Verificar: build. — **HECHO 2026-12-27**:
    `niveles-y-estilos-pala-de-padel` (ES+EN). Enfoque: censo del propio catálogo
    (154 palas de pádel) en vez de teoría — por nivel declarado 11 principiante / 42
    intermedio / 134 avanzado / 77 profesional, y por estilo 76 potencia / 72
    polivalente / 39 control; los niveles no son excluyentes. Dos tablas (nivel ×
    fichas × specs dominantes; estilo × fichas × forma/goma) con recuentos reales
    sacados de `products.ts`, la casilla vacía «principiante + potencia» (0 fichas;
    las 11 de principiante todas blandas y 8 de balance bajo frente a 63 diamantes y
    45 gomas duras en potencia), tres señales para colocarse de nivel y dos preguntas
    para el estilo, y seis ejemplos reales verificados (X-One, Counter Vertuo, Phantom
    2027, Metheora+ 2027, Drax+ 2027, Extreme Motion 2026, Metalbone Carbon CTRL 2026,
    Vertex 04 2025). Enlaces a `/mejores/palas-{principiante,intermedio,avanzado}` y al
    finder. Verificación: build OK (prebuild check:translations incluido), 200 en ES y
    EN, 0 overflow a 1440 y 390 px (tablas 342 px), 0 errores JS, contraste en oscuro
    OK, capturas `docs/screenshots/2026-12-27-niveles-estilos-{es,en}-{desktop,mobile}.png`.
    OJO: el bloque «Modelos de este artículo» ya se pinta solo desde
    `relatedProducts`, así que el `<ProductGrid>` final usa otros cuatro ids para no
    duplicar tarjetas (el `encordado-y-grips` anterior las duplica; pendiente retocarlo).
23. [ ] **/ofertas con historial** — mostrar en cada oferta el historial de precios
    (ya existe `price-history/`) y badge "precio más bajo en X días" cuando aplique.
    Verificar: build + screenshot.
24. [ ] **H2 interrogativos + schema Article** — revisar guías/noticias: H2 en formato
    pregunta donde encaje; schema `Article` con autor real y fechas. Verificar: build +
    JSON-LD servido en HTML (curl).

### 🔍 SEO / GEO

25. [ ] **ItemList y BreadcrumbList** — verificar y completar JSON-LD en `/palas`
    (ItemList) y fichas + breadcrumbs si falta (revisar `src/data/schema.ts`).
    Verificar: JSON-LD en HTML servido (curl).
26. [ ] **llms.txt enriquecido** — maestro de páginas clave con descripciones útiles
    para agentes de IA (resumen del sitio, fichas destacadas, notas). Verificar: build +
    curl de `/llms.txt`.

27. [ ] **Arreglar enlaces internos con doble prefijo de locale (404s)** — el renderer
    de MDX ya añade el locale a los enlaces internos del cuerpo, así que los artículos
    que enlazan con `/es/noticias/...` o `/en/noticias/...` se renderizan como
    `/es/es/...` → **404** (comprobado con curl en el Rotterdam dia-de-finales). Revisar
    TODOS los MDX de `src/content/noticias/` (y `en/`) — a 2026-10-08 hay 24 ficheros
    afectados — y dejar los enlaces internos sin
    prefijo (`/noticias/...`, `/jugadores/...`, etc.). Verificar con curl que cada enlace
    interno da 200. Los artículos nuevos ya nacen con el formato correcto.

28. [ ] **Ampliar bios de jugador** — el bloque «Quién es» (item 11) solo cubre 8
    jugadores de pádel. Siguiente tanda: raquetas de tenis del catálogo (Alcaraz,
    Zverev, Djokovic, Rybakina, Shelton...) con fuente ATP/WTA citada, y más pádel
    (Triay, Ari Sánchez, Lebrón, Augsburger...). Antes de escribir, comprobar que el
    perfil oficial está actualizado (los de Chingotto/Lebrón/Augsburger servían un
    snapshot viejo en padelfip.com: no se usaron sus cifras de 2026). Re-verificar el
    ranking FIP cada trimestre tras la semana del último torneo.

29. [ ] **Bloque-respuesta en `/raquetas` + FAQPage** — extender `QuickAnswer` al listado
    de tenis (hoy `padelCatalogAnswer()` solo cubre pádel; para tenis no hay listas
    curadas, así que el texto debería salir de un ranking propio por specs, p. ej.
    mejor raqueta de control y mejor raqueta para empezar, con precios reales) y añadir
    `FAQPage` JSON-LD con la pregunta y la respuesta de `answer.ts` en `/palas` y fichas.
    Verificar: JSON-LD servido (curl) + build.

---

## Notas (varias noches)

- 2026-12-28 (04:00, **cron de noticias**) — **Manu Ginóbili, nuevo promotor del Buenos Aires P1**.
  El 22-dic Premier Padel y la FIP anunciaron en un comunicado propio (distinto del del calendario)
  que Ginóbili y el empresario Gastón Remy serán promotores del Buenos Aires P1 con acuerdo
  plurianual desde 2027; Martín Jaite (extenista, nº 10 del mundo, 27 años al frente del Argentina
  Open) llevará la producción vía Alma Producciones. Torneo: 10-16 may 2027 en el Parque Roca.
  Publicada pieza ES+EN `ginobili-promotor-buenos-aires-p1-2027` (~650 palabras) con contexto de la
  edición 2026 (Chingotto/Galán a Tapia/Coello 6-2 6-1; Josemaría/Bea a Triay/Brea 6-3 7-5; 479.068 €
  de premios; 16.920 espectadores en las semis, récord que luego superó Barcelona con 17.448) y tabla
  de 4 palas 2027 de argentinos (Tapia 199,99 €; Chingotto 339,99 €; Di Nenno 329,95 €; Augsburger
  359,95 €). Enlaza al calendario 2027 y a las reglas del ranking. Comprobado a 390 px en ES y EN:
  sin scroll horizontal (390/390), 7 H2, 8 enlaces a producto, 200 en todos los enlaces internos.
  **Ojo**: los artículos de noticias del mismo día de la semana (ranking FIP de cierre con Triay
  nº 1 y Brea a 90 puntos, Olimpia de Plata de Brea, Augsburger-Libaak con KRÜ Padel en la Hexagon
  World Series) siguen sin pieza propia; el ranking de cierre es el candidato más fuerte para la
  próxima noche sin torneo.

- 2026-12-28 — **Regla 0: Six Kings Slam 2026 (Riad, 27-30 dic), en curso**. Es la última cita del
  calendario tenístico de 2026 y el único torneo activo estas horas: la temporada de pádel cerró el
  13-dic, el tenis ATP está en parón hasta el Open de Australia (17-ene) y el calendario Premier Padel
  2027 ya tiene pieza (25-dic). La noche del 28→29 tocaba backlog, pero el torneo estaba en marcha
  (cuartos jugados el domingo 27), así que se publicó la pieza de las semifinales
  `six-kings-slam-2026-riad-alcaraz-djokovic-semifinales` (ES+EN) con las cuatro raquetas del catálogo.
  **Pendiente de esta serie**: la final y el tercer puesto se juegan el **miércoles 30** (17:30 y no
  antes de 19:00, hora peninsular) → la noche del 30→31 (01:00 UTC del jueves 31) es la crónica del
  campeón: verificar marcadores en ESPN/MARCA/ATP y cerrar si Alcaraz levanta por fin el título (fue
  finalista en 2024 y 2025) o si hay rey nuevo con Sinner fuera. Ojo: **huecos de catálogo** — ni
  Musetti (Boom Pro pintada sobre Extreme Tour PT 348.1 pro stock) ni Ruud tienen ficha de tenis; no
  los he dado de alta porque no están en la tabla de demanda real (Regla 0.5). Próximo sin marcar del
  backlog: **item 23 (/ofertas con historial de precios)**.

- 2026-12-27 — **Guía de niveles y estilos (item 22)**. Regla 0: nada en curso (Premier Padel
  cerró el 13-dic; el calendario 2027 ya salió el 23-dic y tiene artículo propio
  `premier-padel-2027-calendario-25-torneos`; el tenis está en parón hasta Australia, 17-ene),
  así que backlog. Regla 0.5: tabla de demanda real toda ✓. La gracia de la guía es que no
  repite teoría: cuenta el propio catálogo (154 palas de pádel) y publica el censo — 11
  principiante / 42 intermedio / 134 avanzado / 77 profesional y 76 potencia / 72
  polivalente / 39 control — con la casilla «principiante + potencia» vacía (0 fichas). Si
  se añaden palas al catálogo, esas cifras de la guía envejecen: o se actualizan a mano o se
  rebajan a proporciones («8 de cada 10»). Próximo sin marcar: **item 23 (/ofertas con
  historial de precios)**. Dato para el cron de noticias, no para Regla 0: las Hexagon World
  Series empiezan el 21-24 de enero en la Caja Mágica.

- 2026-12-23 — **Widget «Tu pala ideal» en la portada (item 19)**. Regla 0: sin torneo en
  curso (Premier Padel cerró el 13-dic en Barcelona y el tenis está en parón hasta el Open
  de Australia, 17-ene), así que tocaba backlog. Lo fresco de estas horas es negocio/eventos
  y no deporte: Courtois entra como copropietario de KRÜ Padel junto al Kun Agüero
  (comunicado de Hexagon World Series, EFE/MARCA 22-dic) y las **Hexagon World Series**
  arrancan el **21-24 de enero en la Caja Mágica (Madrid)** con cuatro pruebas y final en
  Abu Dabi en octubre — apuntado para el cron de noticias, no es pieza de Regla 0.
  Implementado `PalaIdealWidget.tsx` (cliente) con el motor `widgetRecommend` de
  `finder.ts`: dos preguntas, mismas specs y mismos ratings 1–10 que la ficha, y el aviso
  honesto cuando nivel+estilo no da tres fichas (p. ej. pádel principiante + potencia,
  tenis intermedio + control). El tenis no tiene raquetas de nivel principiante en el
  catálogo, así que el chip no aparece en tenis (`availableLevels`); si se cambia de deporte
  con un nivel inválido se recoloca solo. Añadido `--color-warning` al `@theme` (existía el
  token `--warning` pero sin utilidad de Tailwind: `text-warning` no pintaba nada).
  Próximo sin marcar: **item 20 (bloques-respuesta SEO de 40-60 palabras al inicio de
  `/palas` y de las fichas)**. Ojo si se toca el widget: el orden del top 3 es el del
  Finder (encaje y, a igualdad, precio más bajo), así que en intermedio+polivalente salen
  tres palas de ~128-134 €; si Mario quiere «las más nuevas» habría que añadir un criterio
  de vigencia más fuerte que los 10 puntos actuales.

- 2026-12-22 — **Listas curadas (item 18)**. Sin torneo en curso (temporada Premier Padel cerrada
  el 13-dic; el tenis está en parón y el calendario 2027 sigue sin publicar — solo hay fechas
  sueltas de organizadores, así que no hay Regla 0 sólida) y tabla de demanda real toda ✓ →
  backlog. `src/data/lists.ts` define las 5 listas y su puntuación: encaje 70 % (notas 1–10 de
  `ratings.ts` + forma/goma/balance/carbono con pesos por nivel), precio 20 % (relativo al pool:
  la más barata suma, la más cara resta) y vigencia 10 % (2027 > 2026 > 2025 > anterior). El
  precio que se publica y con el que se filtra el tope de 150 € es `getRealBestPrice` o el PVP si
  no hay oferta real verificada: **no** `getBestPrice`, porque ese pool mezcla ofertas sintéticas.
  Ojo si se tocan los pesos: están copiados en el texto de `criteria` de cada lista (se publican
  en la página) y hay que moverlos a la vez. La página lleva la nº 1 como tarjeta propia (imagen
  + caja de precio + razones + 6 celdas de spec) en vez de `ProductCard`, que a 300 px de ancho
  dejaba 250 px de hueco vacío en la columna derecha. `displayModel()` quita el año suelto del
  nombre («AT10 Genius Ultra Light 2026 by Agustín Tapia» → sin «2026») porque el año ya se pinta
  en la fila. Las filas 02–N muestran `reasons[1]` (en la lista de presupuesto, `reasons[0]`) para
  no repetir la frase de precio que ya va en la columna derecha. Próximo sin marcar: **item 19
  («Tu pala ideal» en homepage)**. Ojo: existe la guía `mejores-palas-calidad-precio-2026`
  (calidad/precio con Amazon) — la lista de <150 € es otra cosa (tope fijo + media de specs),
  pero conviene no cruzar los angulos en noticias futuras.

- 2026-12-19 — **Finder v2 (item 15)**. Sin torneo en curso (la temporada Premier Padel cerró
  el 13-dic y el tenis está en parón): tocaba backlog. El quiz pasa a 6 pasos con
  **frecuencia de juego** (ocasional / habitual / intenso) y el resultado enseña **por qué
  cada pala** con 3 razones + % de encaje. Lógica fuera del componente en
  `src/data/finder.ts` (reutilizable): `recommend()` filtra deporte+nivel+estilo+tope y
  ordena por encaje; `buildReasons()` encadena estilo↔forma/balance→rating de potencia o
  control, prioridad↔peso/balance/punto dulce, frecuencia↔dureza/rígidez y, si la
  frecuencia no encaja ≥0.7, precio bajo tope. Filtros duros sin cambios (nivel y estilo
  siguen siendo obligatorios) y el estado vacío con «lo más cerca» sigue igual. En tenis
  las razones no citan ratings numéricos: `ratings.ts` da valores 2–5 en raquetas (RA/peso
  comprimen la escala) y «perfil de control (3/10)» quedaba raro; se citan tamiz, RA, peso y
  swingweight. OJO futuro: si se recalibra `tennisRatings()` (base 3 y deltas pequeños),
  revisar las barras compactas de las fichas de tenis. Verificado: `check:translations` OK
  (173), build OK, Playwright ES/EN/móvil: 6 resultados × 3 razones, sin `{placeholders}`,
  `scrollWidth === clientWidth` a 390 y 1280, 6/6 imágenes cargadas, estado vacío OK (3
  «lo más cerca»). Capturas: `docs/screenshots/2026-12-19-finder-v2{,-en,-movil}.png`.
  Orden: item 15 hecho; siguiente sin marcar = **item 16 («Parecidas a esta»)**.
  - `llms.txt`: descripción del Finder actualizada con frecuencia y razones.

- 2026-12-18 — **Gaps de jugadores (item 14)**: el catálogo ya estaba bien de datos; el hueco
  era el enlace de vuelta ficha → jugador. `productPlayers()` en `src/data/players.ts` usa
  las mismas reglas que `PLAYERS` (`canonicalNames` + `playerSlug`), así que un producto con
  «Hurkacz / Rybakina» o «Djokovic (línea Speed)» enlaza a las páginas reales y no a slugs
  inventados. Dos piezas en `src/app/[locale]/producto/[id]/page.tsx`: chips enlazados en el
  «La elección de» bajo el H1 y banda «El jugador detrás» (una fila por jugador, ancla
  «¿Qué pala/raqueta usa X?») antes de las noticias relacionadas. Verificado sin visión y con
  visión: build OK, `check:translations` OK (173), ES/EN a 200, `scrollWidth === clientWidth`
  a 390 y 1280, 0 overflow, enlaces a `/es|/en/jugadores/<slug>` a 200, contraste medido
  (chip rgb(22,27,38) sobre 7 % en claro; rgb(222,226,242) sobre 5 % en oscuro). Capturas:
  `docs/screenshots/2026-12-18-jugador-enlace-ficha*.png`. Coste de build: ninguno (la página
  sigue siendo server component estático).
  **Pendiente / avisos**: (1) ocho jugadores que salen mucho en las crónicas (Yanguas, Coki
  Nieto, Gonza Alfonso, Maxi Arce, Lucas Campagnolo, Claudia Jensen, Iñigo Jofre, Vero
  Virseda) no tienen producto en el catálogo → no hay página que enlazar; depende del cron de
  palas. (2) Varias crónicas de oct-nov dicen «siguen sin ficha en el catálogo» de jugadores
  que ya la tienen (Martina Calvo, Ustero, Josemaría, Goñi, Javi Leal, Fran Guerrero, Leo
  Augsburger): es del cron de noticias o de una pasada de corrección. (3) `ProductCard` de
  `/palas` y `/raquetas` sigue sin decir de quién es la pala; los chips solo están en la
  ficha. (4) Próxima noche si no hay Regla 0: item 15 (Finder v2).

- 2026-12-17 — **Regla 0: reglas 2027 ratificadas el 11-dic**. El único hecho grande de la semana (la
  temporada de pádel cerró el 13 y el Next Gen ATP Finals el mismo día) era la ratificación de Barcelona,
  contada como aritmética del ranking y acceso al CUPRA FIP Tour. La tabla oficial de puntos 2027 de
  premierpadel.com sale ilegible al extraerla (celdas mezcladas), así que la pieza solo dice que «suben
  los puntos en las primeras rondas», sin cifras inventadas. El calendario 2027 no está publicado: el
  artículo lo deja explícito. La tabla del CUPRA FIP Tour (Gold/Silver/Bronze) sale de la nota oficial de
  Roma (10-jun) y es la única parte con detalle numérico. Próxima noche: backlog — item 14 (cerrar gaps
  de jugadores) o, si hay noticia oficial de parejas/calendario, Regla 0.

- 2026-12-16 — **FAQ por jugador (item 13)**. Sin torneo en curso: las Finals cerraron
  el 13 y la temporada Premier Padel 2026 ya está completa (la próxima cita es el
  arranque de 2027); la tabla de demanda real sigue toda ✓ → backlog. Se añadió
  `playerFaq()` a la ficha de jugador (`src/app/[locale]/jugadores/[slug]/page.tsx`) con
  4 preguntas que salen de datos ya verificados: qué pala/raqueta usa, specs de
  fabricante + estilo/nivel, PVP y mejor precio real, y otros modelos suyos en el
  catálogo. Aplicado a las **66 fichas de jugador** (40 pádel, 26 tenis); 18 tienen más
  de un modelo y llevan la cuarta pregunta. `FAQPage` JSON-LD vía `buildFaqSchema`
  (`src/data/schema.ts`). En el texto EN se localizan balance (low/mid/high) y los
  materiales de caras con nombres en español («Carbono»→Carbon, «Fibra de vidrio»→
  Glass fibre) solo dentro del FAQ: la tabla de specs EN sigue sirviendo esos valores
  tal cual están en `products.ts` — hueco para el cron de palas si quiere cerrarlo.
  Verificado: build OK, `check:translations` OK (172), ES/EN a 200 con 4 `<details>`,
  `scrollWidth === clientWidth` a 390 y 1440, contraste medido en claro y oscuro
  (6,86 / 15,64 / 5,07 en claro; 10,88 / 14,39 / 14,38 en oscuro), sin errores de
  consola salvo los 404 esperados de `_vercel/insights` en local. Capturas:
  `docs/screenshots/2026-12-16-faq-jugador{,-movil,-en}.png`.
  **Pendiente para v2**: la pregunta «¿Por qué cambió de marca?» no se pinta porque no
  hay fuente: solo Hurkacz tiene dos marcas catalogadas (Yonex y HEAD) y no hay
  declaración pública que explique el cambio. Necesita una tabla por jugador con
  fuente citada (estilo `player-bios.ts`) antes de publicarla.

- 2026-12-15 — **Bios de jugador (item 11)**. Sin torneo en curso (las Finals cerraron
  el 13 y las tres crónicas salieron el 12-14) y la tabla de demanda real toda ✓ →
  backlog. Fuente de datos: perfil oficial de cada jugador en **padelfip.com**, que
  trae ranking, puntos, fecha y lugar de nacimiento, mano, lado, altura, entrenador,
  apodo, palmarés y biografía deportiva. Ojo: ese perfil se cachea **por jugador** —
  Tapia/Coello/Galán/Josemaría/Bea/Sanz/Stupaczuk/Di Nenno servían la semana 51 de 2026
  o el 14-dic, pero Chingotto, Lebrón y Augsburger seguían en julio/agosto de 2026
  (Chingotto con 17.394 pts y rank 3 a la vez que Galán con 12.580 y rank 3): sus cifras
  de temporada no se usaron y esos tres quedaron fuera del bloque hasta que su perfil
  se refresque. El `checked` de cada entrada es la fecha de lectura, no la del dato del
  ranking. Próxima cita Regla 0: arranque de la temporada 2027 (calendario Premier Padel
  y Open de Australia, enero).

- 2026-12-08 — **Regla 0 aparcada a propósito hasta el jueves**. Las Premier Padel
  Finals (Palau Sant Jordi, 10-13 dic) son la historia de la semana, pero la previa con
  los ocho cruces y las 22 fichas de material salió el 5-dic
  (`premier-padel-finals-2026-cuadros-cuartos`): otra pieza de previa a dos días vista
  sería repetir. Plan: **crónica de cuartos la noche del 10 → 11** y **final el 13 → 14**,
  verificando resultados en premierpadel.com/padelfip antes de escribir. Hoy, por tanto,
  backlog: micro-interacciones del comparador (item 10).
  Detalle técnico que conviene recordar: la barra flotante NO se puede animar en el
  wrapper que lleva `-translate-x-1/2` de Tailwind (la animación de `transform` lo pisa y
  la barra se descentra); la animación va en el panel `.glass-bar` interior.

- 2026-12-07 — **Empty state del finder + skeletons**. Dos decisiones que conviene no
  deshacer: (1) el «lo más cerca» se ordena por **precio real de tienda**
  (`getBestPrice(id) ?? pvp`), no por PVP, porque el usuario compara contra lo que va a
  pagar; por eso el botón «Ampliar a N €» redondea al alza de 10 € sobre ese precio y
  nunca pasa de los 350 € del slider. (2) El shimmer (`.img-skeleton`) usa un gris
  azulado translúcido **fuera de los tokens de tema** a propósito: el mismo skeleton
  tiene que leerse sobre la superficie oscura de la tarjeta y sobre el fondo blanco de
  las fotos de tienda; con `--overlay-*` desaparecía en modo claro. Ojo al verificar en
  headless: las imágenes `loading="lazy"` siguen sin pedirse (93 «rotas» en /palas), lo
  que importa es que **ninguna imagen ya cargada se quede en `opacity-0`**.

- 2026-12-06 — **Ficha de jugador = dossier** (item 8). Dos decisiones que conviene no
  deshacer: (1) el color de marca entra **solo como decoración** (aura, filete, barra de la
  fila actual, punto del chip) y nunca como color de texto, porque Adidas `#111827` o Black
  Crown `#0f172a` son ilegibles sobre superficie oscura; (2) las «parecidas» se ordenan por
  **coincidencia de specs** (`similarityScore` en la propia página), no por marca ni precio,
  y el desempate prefiere productos con foto real. Si algún día se mueve a `src/data`, el
  orden de pesos está pensado para que forma y balance manden (3 y 2 puntos). La animación
  de entrada es CSS puro (`.dossier-in` + `prefers-reduced-motion`), sin JS nuevo: la página
  sigue siendo server component.

- 2026-12-04 — **Ficha v2: el `sticky` necesita un wrapper**. Trampa vista en la verificación:
  si el grid padre lleva `items-start`, la columna mide lo que su contenido y un
  `position: sticky` dentro no tiene recorrido (se queda quieto y se va con el scroll). La
  estructura que funciona es grid normal (columnas estiradas) → div contenedor → div
  `sticky top-24` dentro. Comprobar sin visión: `getBoundingClientRect().top` del sticky
  debe ser 96 px a partir de ~300 px de scroll y volver a moverse al agotar la columna.
  Otras notas: (1) el veredicto (`src/data/verdict.ts`) es 100 % reglas sobre specs +
  mediana de PVP del catálogo; si se añaden campos nuevos (holgura de goma, grosor…), ahí
  se amplían las reglas. (2) La fecha de precios sale de `PRICE_SNAPSHOT`
  (`price-history/latest-date.json` = 26 ago 2026): es honesta, pero deja a la vista que el
  pipeline de ofertas lleva 3 meses sin snapshot — candidato a tarea de mantenimiento.
  (3) `vision_analyze` SÍ funciona en esta sesión (el modelo del cron lo tiene disponible
  aunque el perfil diga que no): úsalo para revisar capturas, además de los checks de DOM.
- 2026-12-03 — **Ofertas de Decathlon cruzadas con otro modelo** (detectado al verificar los chips
  del comparador): `real-offers-decathlon.json` tiene tres ids con títulos que no coinciden con la
  ficha. `nox-at10-genius-18k-2026` apunta a la **AT10 Luxury Genius 18K Alum 2024**; `head-coello-pro-2026`
  a la **HEAD Coello Vibe 2026** (la Coello Pro es otra pala); `bullpadel-vertex-04-2025`, a la
  «Vertex Comfort 04 Pro Line» (probablemente correcta, la Comfort es la variante blanda). Mientras
  no se revise el matcher del scraper, esos descuentos (−46 % a −56 %) pueden estar calculados contra
  el PVP de un modelo distinto. No se toca desde aquí: es del pipeline de ofertas.
- 2026-12-01 — **Deploy de Vercel roto por Turbopack + `next/font/google`** (y cómo se arregló):
  dos deploys seguidos de producción fallaron con `BUILD_UTILS_SPAWN_1` y, dentro del log,
  `Module not found: Can't resolve '@vercel/turbopack-next/internal/font/google/font'` en el CSS
  generado de Space Grotesk (`src/app/[locale]/layout.tsx`). El build local pasaba, así que no era el
  código: es el pipeline de fuentes de Turbopack en el builder de Vercel con Next 16.2.12. Workaround
  aplicado: `"build": "next build --webpack"` en package.json (flag documentado en
  `node_modules/next/dist/docs/01-app/03-api-reference/06-cli/next.md`). Deploy READY a la primera y
  las 9 rutas clave a 200. **Revisar en unas semanas**: si Vercel arregla el loader de fuentes de
  Turbopack, se puede volver a `next build` (webpack es más lento). Diagnóstico útil:
  `GET /v2/deployments/<id>/events` con el token de `/root/.vercel_token` da el log completo del build.
- 2026-12-01 — **Hueco de catálogo detectado**: Íñigo Jofre y Juanlu Esbrí jugaron la final del
  México Major y **no tienen ninguna pala en PalaComparer**. Jofre juega la **HEAD Extreme Pro 2026**
  (370 g, balance 27 cm, la más dura de la gama; la marca la presentó junto a la Extreme Motion de
  Paula Josemaría) y Esbrí la **Joma Blast Pro HRD**, edición especial firmada con el jugador
  valenciano. Son dos de las búsquedas de material que van a subir esta semana; el alta la decide el
  cron de palas (cada 2 noches) con el gate de foto real. Si no hay foto verificable, no se crea.
- 2026-11-19 — **La tipografía de los artículos no existía**: `@tailwindcss/typography`
  estaba en package.json pero **nunca se cargaba** (`@plugin` ausente en globals.css), así
  que en las ~90 noticias y guías el `.prose` no aplicaba nada: H2 a 16px/400 sin márgenes
  (mismo tamaño que el cuerpo), listas sin viñetas ni sangría y **tablas con celdas a
  padding 0**, con las cifras pegadas a la columna siguiente. Arreglado con
  `@plugin "@tailwindcss/typography";` y un bloque propio de tablas (cabecera en
  versalitas, línea de 1px por fila, columnas numéricas alineadas a la derecha con
  `tabular-nums`, 13px en móvil) usando los tokens `--hairline`/`--outline-variant`, así
  que funciona en claro y oscuro. Verificado sin ojos: H2 24px/700 con 48px de margen,
  `ul` con `disc` y 26px de sangría (antes `none`/0), contraste 15,6:1 en claro y 14,4:1 en
  oscuro, 0 overflow a 390px (tabla 342px). OJO: en headless la `transition` de
  background-color del body puede quedarse a medio camino al cambiar `data-theme`; para
  medir colores hay que poner `body.style.transition='none'` o se lee un fondo falso.

- 2026-11-08 — **Mundial de Doha cerrado** (España campeona en las dos categorías). Pendiente
  para el **cron de palas** (no lo toca el nocturno): cuatro protagonistas del doblete siguen
  sin ficha de producto — **Coki Nieto** (Kuikma desde enero de 2026, sin modelo verificado en
  catálogo), **Aimar Goñi** (Nox; su modelo propio apuntaba a 2027), **Paula Josemaría** y
  **Andrea Ustero**. Sus páginas /jugadores existen pero sin pala asociada; el artículo de la
  final lo declara en un Callout. También queda el **Dubai P1** (esta semana) como pieza de
  Regla 0 si el cron de noticias del lunes no lo cubre. Ojo: las fuentes oficiales se
  contradicen con las fechas (FIP 8-15 nov; premierpadel.com 7-14 en home y 8-15 en la ficha)
  — verificar antes de publicar calendario.

- 2026-10-23 — **Sin torneo en curso** (pádel: Kuwait Major 26-31 oct, arranca el lunes —
  pieza natural de la noche del 25→26 o 26→27 con el cuadro; ATP 250 de Almaty/Bruselas/
  Lyon sin nombres cubribles con catálogo; Viena/Basilea 500 desde el lunes 26 con
  **Alcaraz WC en Viena y Djokovic WC en Basilea** — pieza fuerte para la noche del 25→26
  o 26→27 junto con la previa del Kuwait Major; World Padel Day ya cubierto el 22) →
  backlog: item 5 Visual **Scroll-reveal CSS-only** implementado (ver sección 🎨 Visual).
  Técnica: `animation-timeline: view()` nativa — el keyframe es `linear` y el easing
  visual viene de la curva del rango de entrada (no hace falta cubic-bezier); el
  escalonado de `.pc-reveal-group > *` usa `:nth-child` con `animation-range`
  desplazados, que es atado al scroll real (no delays). OPS: otro `next-server`
  huérfano (PID 3142551, del 21 oct) bloqueaba el puerto 3000 — matado por PID
  (kill, luego kill -9); relanzado `npm run start` para verificar. Recordar PARAR
  el server al terminar la noche.

- 2026-10-16 — **Regla 0 (Shanghai Masters: cuartos partidos; Milano P1 también en marcha)**:
  publicada `shanghai-masters-2026-zverev-semis-jodar-medvedev` (ES+EN) con los cuartos del
  jueves (Zverev a semifinales por primera vez desde 2019; Davidovich por la retirada de Gea)
  y la previa de los dos cuartos de hoy (Jodar–Ruud, Medvedev–Paul). Alta verificada de
  **Tommy Paul** en la VCORE 98 2026 (yonex.com + tennisexpress) → /jugadores/tommy-paul.
  **Calendario real confirmado**: los cuartos de Shanghái se repartieron jueves/viernes (la
  nota del 15 decía "cuartos jueves": era solo la mitad alta); semis sábado 17 con
  Zverev–Davidovich; final domingo 18. **Milano P1**: octavos completados el jueves
  (Tapia-Coello, Galán-Chingotto —dobles 6-1—, Lebrón-Augsburger y Stupa-Sanz entre los 8
  cuartofinalistas de hoy viernes) — candidata a Regla 0 de la noche del 16→17. HUECOS que
  siguen: Ultra Pro 99 de De Miñaur, Diadem Project Bublik 98, Defyer 98 de Khachanov,
  Extreme MP de Davidovich, EZONE 100 de Ruud y Gravity Tour estándar (no-Zverev). Tabla de
  demanda real: no se tocó (todo ✓; Paul, nuevo candidato a vigilar en Search Console).

- 2026-10-14 — **Regla 0 (Milano P1 EN MARCHA; Shanghai Masters sigue hasta el 18)**:
  publicado `milano-p1-2026-palas-cabezas-de-serie` (ES+EN) con el debut de los cuatro
  primeros cabezas de serie del miércoles y las palas del cuadro. Estado para el cron de
  noticias del lunes: final de Milán domingo 18 (15:00 local) y final de Shanghai el 18;
  octavos de Milán jueves 15 (debutan Triay-Brea, Josemaría-Bea González, Sánchez-Ustero
  y Fernández-Calvo), cuartos viernes 16 (desde 9:00), semifinales sábado 17 (desde 14:00).
  HUECOS: ninguno nuevo; para el cron de palas sigue abierta la Gravity Tour estándar
  (no-Zverev) anotada el 14 sep. Tabla de demanda real: no se tocó (todo ✓).

- 2026-10-13 — **Regla 0 (Shanghai Masters EN MARCHA 7-18 oct; jornada de octavos HOY;
  Milano P1 y Wuhan Open también en curso)**: publicado
  `shanghai-masters-2026-octavos-favoritos-fuera` (ES+EN, kind novedad, 7
  relatedProducts con ProductRef/ProductGrid: Gravity Tour Zverev, TFight 305S, Blade
  98 v10, VCORE 98, EZONE 98, Speed MP, Pure Aero 98). Ángulo: la noche que se llevó a
  los favoritos — **Bergs d. Alcaraz (2) 7-5 7-6(4)** (nº39, 9º ace en la 1ª bola de
  partido, la mayor victoria de su carrera; quote de Bergs traducida; Alcaraz venía de
  ganar Tokio el 6 oct tras meses de baja), Tsitsipas d. Fritz (11) 3-6 7-5 6-3,
  Paul (15) d. Vacherot (17) 6-4 6-2 (el campeón defensor, que entró en 2025 como
  nº204, fuera), vdZ d. Fils (8) 7-5 6-4, Ruud (20) d. Tien (14) 6-4 7-6(3), FAA (4)
  d. Carreño 6-3 4-6 6-1, Jodar (12) d. Lehecka (22) 4-6 7-6(2) 6-4 (40-16 y 11º de la
  live Race), Medvedev (5) d. Svrcina 6-2 6-3 — + OOP de hoy (De Miñaur-Khachanov,
  Gea-Menšík, Zverev-Bublik, Davidovich-Hurkacz; puntodebreak) y de mañana
  (Tsitsipas-Medvedev confirmado por gazzetta) + **Zverev nº1 mundial del año 2026**
  (atptour 11 oct: 1er alemán y más veterano en estrenarse). Fuentes: ABC/AP, Newsday,
  enca, perfect-tennis, puntodebreak, atptour, gazzetta, tennistemple, iq.tennis.
  Tabla de demanda real: no se tocó (todo ✓; Gea ya tenía página de ayer). DATOS NUEVOS
  de gear sin ficha en catálogo (anotados para el cron de palas): **Wilson Defyer 98 de
  Khachanov** e **Head Extreme MP de Davidovich** (ambos iq.tennis 2026; no hay molde
  retail en catálogo). HUECOS conocidos que siguen: Ultra Pro 99 de De Miñaur y Diadem
  Project Bublik 98. OJO MILANO P1: fechas conflictivas entre fuentes (oficial
  milanopremierpadel.com + FIP + Red Bull: 12-18 oct; homepage de premierpadel.com:
  22-30 oct) — verificar antes de escribir cualquier pieza sobre Milán. Build +
  check:translations OK; /es y /en 200 con título, 7 ProductRefs ×3 (ref + grid +
  imagen), Callouts, JSON-LD Article y enlaces internos sin doble prefijo verificados
  en HTML servido; listado /es/noticias incluye el slug. Sin screenshot (cambio de
  contenido, no visual).

- 2026-10-11 — **Regla 0 (Germany P2 EN MARCHA 4-11 oct; FINALES HOY domingo 11
  desde las 14:00 h españolas; Shanghai Masters también en curso)**: publicado
  `germany-p2-2026-dia-de-finales` (ES+EN, kind novedad) — pieza de cierre del
  torneo con las 4 semis del sábado verificadas (elneverazo + padel-magazine +
  studypadel): Tapia-Coello d. Lebrón-Augsburger 6-2 6-3 en 1h05 (3ª final seguida
  tras París y Rotterdam, 69-7 en 2026); Stupa-Sanz d. Galán-Chingotto 7-6(3) 6-4
  en 1h56 (2ª victoria consecutiva sobre ellos; sin reedición para los campeones
  alemanes de 2025); Ustero-Sánchez d. Triay-Brea 7-5 3-6 7-5 (3ª vez esta
  temporada que eliminan a las nº1 en semis, tras Valladolid y Rotterdam);
  Calvo-Fernández d. Josemaría-González 6-4 5-7 7-6(5) en 3h07 (2 bolas de partido
  salvadas; revancha de las semis de Rotterdam). Ángulo central: la final
  masculina reedita exactamente la de Rotterdam (Tapia-Coello d. Stupa-Sanz 6-3
  6-2 la semana pasada, 10º título del año; H2H 1-0 como pareja) con el 11º
  título/triplete europeo en juego para los Golden Boys y el primer título como
  pareja para Stupa-Sanz tras 3 finales seguidas (Lyon, Rotterdam, Düsseldorf).
  OOP finales verificado en elneverazo: femenina 14:00 (09:00 ARG), masculina no
  antes de 16:00 (11:00 ARG); TV: Red Bull TV desde cuartos (Canal+ en
  FRA/NLD/BEL/POL/CHE/CZE/SVK, etc.), YouTube oficial de Premier Padel, Disney+ en
  LATAM — en España, Red Bull TV gratis. Palas: 6 ProductRefs + grid (AT10 Genius
  18K [Tapia], Coello Pro 2026 [Coello], Electra Pro IT 26 [Stupa], Axion Attack
  2.0 [Jon Sanz], Arrow Hit Light [Ari], Wonder 2027 [Claudia Fernández — OJO: la
  Wonder es Bullpadel, no Nox]). HUECOS que siguen abiertos para el cron de palas:
  **Ustero y Calvo** (las dos finalistas femeninas de hoy) además de Josemaría,
  Campagnolo y la Ultra Pro 99 de De Minaur. MAÑANA: Shanghai Masters — los
  octavos se juegan hoy domingo; la pieza del lunes necesita los RESULTADOS DE LA
  R2 DEL SÁBADO (Alcaraz-J.M. Cerúndolo, Medvedev-Struff, Fritz-Arnaldi,
  Tsitsipas-Darderi, Vacherot-Báez) aún sin verificar. Tabla de demanda real: no
  se tocó (todo ✓). OPS: server de verificación parado limpio (kill por PID;
  puerto 3000 libre, sin huérfanos).

- 2026-10-09 — **Regla 0 (Shanghai Masters EN MARCHA: primera jornada de la segunda
  ronda; Germany P2 EN MARCHA con los cuartos hoy viernes)**: publicado
  `shanghai-masters-2026-segunda-ronda-djokovic-hurkacz` (ES+EN, kind novedad) — 1ª
  pieza de este torneo (el Germany P2 de pádel lleva 1, la de ayer). Ángulo doble: (1)
  la segunda ronda arranca con los estrenos de Zverev (1), Shelton (3) y Djokovic (10)
  — el serbio, recién coronado en Pekín (título 102), cierra la sesión nocturna ante
  Hurkacz, campeón 2023, con 0-8 en el cara a cara y 19 aces el jueves; (2) las
  raquetas del catálogo de los favoritos (8 ProductRefs + grid). Primera ronda
  verificada: Rune fuera (Altmaier 1-6 7-6(5) 6-4; regreso tras casi un año del
  Aquiles y palabras de Alcaraz), Tsitsipas desde la previa (6-3 7-5 a Coppejans;
  6-0 en debuts en Shanghái; nº38 live; el sábado ante Darderi), Berrettini 23 aces,
  Hanfmann triple desempate, Wu y Yi Zhou ganan en casa, Arnaldi 52' a Tomic, J.M.
  Cerúndolo y Struff esperan a Alcaraz y Medvedev. Método útil: el OOP íntegro del
  viernes estaba en el artículo "What is the Shanghai tennis schedule?" de atptour.com
  (16 partidos, 4 pistas); las previas de atptour.com dieron las quotes de
  Djokovic/Zverev/Alcaraz. Fuentes: atptour.com, olympics.com, tennistemple,
  perfect-tennis, tennistonic, tennismajors. La segunda ronda se completa el SÁBADO:
  Alcaraz-J.M. Cerúndolo, Medvedev-Struff, Fritz-Arnaldi, Tsitsipas-Darderi. Germany
  P2: cuartos hoy (10:00, Red Bull TV) — candidata a pieza de mañana. HUECOS: siguen
  sin ficha Ustero, Josemaría, Campagnolo, Calvo y la Ultra Pro 99 de De Minaur (cron
  de palas); Vacherot (defensor del título en Shanghái) no apareció en las jornadas
  verificadas — comprobar antes de mencionarlo. OPS: server arrancado y parado limpio
  (PID 2836925; puerto 3000 libre tras el cierre).

- 2026-10-08 — **Regla 0 (Germany P2 EN MARCHA 4-11 oct; HOY los 16 octavos — 8M+8F
  desde las 09:00 — con el estreno de los top-4 masculinos y las top-8 femeninas)**:
  publicado `germany-p2-2026-octavos-libaak-alfonso-mundial` (ES+EN, kind novedad) —
  1ª pieza del torneo (2ª edición del CUPRA Germany P2 en el CASTELLO Düsseldorf).
  Ángulo doble: (1) el día redondo de **Libaak-Alfonso** — remontada 3-6 7-6(2) 7-5
  ante Leal-Guerrero (7) en 2h23 (quiebre en el 11º juego del tercero; 2ª semana seguida
  ganándoles) el mismo día en que la APA anunció la lista argentina para el Mundial de
  Doha (2-7 nov): Tapia, Chingotto, Augsburger, Stupaczuk, Di Nenno, Libaak, Arce y
  Alfonso — **los ocho juegan hoy los octavos**; primera convocatoria de Alfonso, Libaak
  héroe de la final de 2024; (2) la primera ronda: Montiel-Santigosa (LL tras la baja
  de Coki Nieto-Yanguas) ganando de noche a Bergamini-Bautista tras perder la previa por
  la mañana; Momo-Campagnolo (8) fuera ante Arce-Tello (9) 7-5 7-6; Esbrí-Jofre 4-6 6-3
  7-6 a Goenaga-Collado; Paquito-Di Nenno 6-4 6-4 a Goñi-Alonso; Garrido-De Pascual
  debutan ganando; 3 parejas de la previa en octavos (Geens-Moragues, Solano-Pereyra,
  Martínez-Hernández); alemanas fuera en casa; femenino: remontada de Eugenio-Velasco
  ante Collombon-Sharifova y Escacena-Aguilar desde la previa. Método útil: en el widget
  oficial de Premier Padel se pueden seleccionar fechas pasadas y muestra ronda, ganador
  y marcador ('COMPLETADO' + tiempos) — así se reconstruyó TODO el cuadro sin depender
  de prensa. **Hallazgo anotado en backlog (item 27)**: los artículos viejos que enlazan
  con `/es/noticias/...` renderizan `/es/es/...` → 404 (el renderer ya añade el locale;
  los nuevos van sin prefijo). MAÑANA: viernes 9 = cuartos del Germany P2 (desde las
  10:00, Red Bull TV) y/o Shanghai Masters (R2/R3). OPS: server de verificación parado
  limpio (por puerto + PID; 3000 libre, sin huérfanos).

- 2026-10-07 — **Regla 0 (China Open CERRADO: final jugada ayer; EN MARCHA: Shanghai
  Masters desde hoy y Germany P2 de pádel hasta el domingo)**: publicado
  `china-open-2026-djokovic-campeon-102-titulos` (ES+EN, kind novedad) — 4ª y última
  pieza del torneo, la del cierre. Datos clave verificados: **Djokovic campeón por 7ª
  vez en Pekín** tras la retirada de De Minaur (7-6[3], 0-1 ret.: el australiano ganó el
  1er juego del 2º set y no pudo seguir); primer set de 67 min sin breaks; fisios para
  ambos (abdomen del serbio — factura de Zverev/Medvedev — y aductor/muslo izquierdo del
  australiano). Récords: **34-0** en Pekín (34 partidos); **título nº 102** (a uno de
  Federer, 103; Connors 109); primer título de 2026 y **21ª temporada seguida** con al
  menos un trofeo; **primer campeón de 39 años o más desde Rosewall (Hong Kong 1977)**.
  Quote Djokovic: «la garra, la dedicación y ese espíritu de no morir nunca»; «siempre
  me visualizo con el trofeo, sobre todo aquí en Pekín». De Minaur: «mi plan es ir a
  Shanghái y hacerme las pruebas» (sigue en el cuadro; espera a Cina o Molcan).
  **Sinner puso fin a su temporada** (rodilla; no juega desde Wimbledon) — va como
  Callout en la pieza. Shanghái (cuadro desde hoy, 7-18 oct): Vacherot defiende, Alcaraz
  (campeón en Tokio) lidera la mitad baja; Djokovic 10º cabeza con bye a 2ª ronda
  (Hurkacz/Duckworth; Musetti proyectado R3) y jugará «según cómo se sienta». Palas:
  4 ProductRefs + ProductGrid (Speed MP 2026, TFight 305S, VCORE 98, Gravity Tour
  Zverev) + mención sin ficha de la Ultra Pro 99 de De Minaur. Tabla de demanda real:
  no se tocó (todo ✓). HUECOS que siguen abiertos para el cron de palas: Ustero,
  Josemaría, Campagnolo y Calvo (Rotterdam) y la Ultra Pro 99 de De Minaur.
  MAÑANA: elegir entre Shanghái (R1-R2 en juego) y Germany P2 (R16 el jueves; noche de
  resultados del miércoles). OPS: server de verificación parado limpio (kill por sesión
  de proceso; puerto 3000 libre; sin huérfanos).

- 2026-10-06 — **Regla 0 (China Open EN MARCHA 30 sep-6 oct; FINAL HOY martes 6, no antes
  de 19:00 locales / 13:00 España, seguida de la final de dobles)**: publicado
  `china-open-2026-final-djokovic-de-minaur` (ES+EN, kind novedad) — 3ª pieza del torneo,
  la del día de la final. Ángulo: las dos semifinales del lunes acabaron antes de tiempo.
  (1) **Medvedev descalificado** ante Djokovic: el serbio dominaba 7-5 y 5-3 (a tres
  puntos de la victoria, tras 2h29 y remontando una rotura) cuando una pelota rebotada
  desde el fondo de la pista fue golpeada por Medvedev hacia la grada, impactando en el
  rostro de un espectador que salió asistido por el personal (The Age/AP/ABC). Djokovic:
  «Ha sido un shock... sé cómo te sientes al ser descalificado en un partido importante»;
  Medvedev: «Lo siento muchísimo», y dijo que quiso devolverla para que no saliera de la
  pista. Precedente que citó el propio Djokovic: su descalificación del US Open 2020.
  Medvedev venía de ganar Hangzhou. (2) **Hurkacz se retiró por lesión en el aductor**
  con De Minaur 6-4, 3-2 (40-0); ya notó molestias en cuartos ante Khachanov y apenas se
  movía («estaba sufriendo desde el principio», dijo; tennistpl). FINAL: Djokovic a por
  el 7º título de Pekín, el 1º de 2026 y el nº 102 de su carrera, con el 34-0 en juego
  (33-0; nadie le ha ganado allí nunca; 146ª final). De Minaur: primera final en Pekín y
  2º título del año (Rotterdam, feb). H2H 3-1 Djokovic (último duelo, Wimbledon 2025),
  primer cruce en una final. El ganador sale 9º de la PIF ATP Live Race (Djokovic
  asciende desde el 10º; Medvedev 8º pierde los 200 puntos de Pekín); quedan Shanghái
  (7-18 oct) y París. Palas: 4 ProductRefs + grid (Speed MP 2026, TFight 305S, VCORE 98,
  Gravity Tour Zverev) + la Ultra Pro 99 de De Minaur sin ficha (sigue abierto: si algún
  día se da de alta, añadir su ProductRef). Tabla de demanda real: no se tocó (todo ✓).
  Fuentes: atptour.com (nota semis ES/EN + hora final + reacción Medvedev + 33-0 + nº102
  + 146ª final + Live Race), The Age/AAP, ABC, AP/Yahoo, tennistpl, tennis.com. Build +
  check:translations OK; /es y /en 200 con título, 4 ProductRefs, ProductGrid, Callouts
  y enlace a guía verificados en el HTML servido; screenshot
  `docs/screenshots/2026-10-06-china-open-final-djokovic-de-minaur.png`. OPS: server de
  verificación parado limpio (por PID, sin huérfanos). MAÑANA: Shanghái arranca su cuadro
  principal el miércoles 7 (sin Sinner, de baja por la rodilla) y Alemania P2 sigue con
  fechas por verificar (premierpadel web 9-17 oct vs padelfip 5-11 oct) — elegir la pieza
  con el dato más fresco verificado.

- 2026-10-05 — **Regla 0 (China Open EN MARCHA 30 sep-6 oct; semis HOY lunes 5, final
  martes 6)**: publicado `china-open-2026-semifinales-djokovic-record-nadal` (ES+EN,
  kind novedad) — 2ª pieza del torneo (la primera fue la de la vuelta de Djokovic,
  1 oct), con el ángulo del RÉCORD: **Djokovic d. Zverev (1) 4-6 6-4 6-4 en 2h35**
  (19 aces del alemán, 1er cruce desde RG 2025, polémica de la valla LED con punto
  repetido, quotes de Djokovic) → **32-0 en Pekín y mejor arranque de la Era Open en
  un torneo, superando el 31-0 de Nadal en Roland Garros** (tabla oficial ATP:
  McEnroe 23-0 Milán, Wilander 23-0 Barcelona). Semifinales verificadas en el OOP
  oficial de atptour.com: De Minaur (5)-Hurkacz no antes de 15:00 local (9:00
  España) y Djokovic (6)-Medvedev (3) no antes de 19:00 local (13:00 España) —
  recuerda: Pekín = UTC+8, 6h menos que España en octubre. Cuartos verificados contra
  Reuters + tennisuptodate: Medvedev d. Cerúndolo 7-6(4) 6-3 (7ª victoria seguida,
  sin ceder un set en el torneo), De Minaur d. Rublev 1-6 6-2 6-3 (duelo de
  candidatos a Turín) y Hurkacz d. Khachanov 7-6 6-2 (el polaco elimina al verdugo
  de FAA, que había caído en R1). Palas: 4 relatedProducts con ProductRef/ProductGrid
  (Speed MP 2026 [Djokovic], TFight 305S [Medvedev], VCORE 98 [Hurkacz], Gravity Tour
  Zverev [eliminado]) + mención sin enlace de la Wilson Ultra Pro 99 de De Minaur
  (fuera de catálogo; si algún día se da de alta, añadir su ProductRef). Bola extra:
  Sinner también baja en el Shanghai Masters (7-18 oct) por la rodilla (ATP 2-oct /
  Reuters 3-oct) — el Masters de Shanghái es el candidato natural de Regla 0 del
  martes/miércoles (cuadro 7-18 oct; otra opción: Alemania P2 de Premier Padel, con
  fechas difusas entre fuentes: premierpadel web 9-17 oct vs padelfip 5-11 oct —
  verificar antes de escribir). Tabla de demanda real: no se tocó (todo ✓; Hurkacz ya
  tiene página con VCORE 98 + Prestige Tour + Percept 97). HUECO anotado: la Wilson
  Ultra Pro 99 de De Minaur no está en catálogo y De Minaur daría demanda futura
  ("qué raqueta usa De Minaur"); el dato sucio de la Instinct MP 2025 con
  "Daniil Medvedev" sigue abierto y choca con la TFight 305S.

- 2026-10-04 — **Regla 0 (Rotterdam P2 EN MARCHA 28 sep-4 oct; FINALES HOY domingo 4)**:
  publicado `rotterdam-p2-2026-dia-de-finales` (ES+EN, kind novedad) — 6ª pieza del
  torneo, la de la jornada decisiva. Ángulo: dos hitos en un día — **Ari Sánchez llega a
  las 100 finales** (la más joven de la historia, 29 años; club solo con Triay y Salazar
  entre las activas; rompe racha de 3 derrotas seguidas ante Triay-Brea: Bordeaux P2,
  London P1, Madrid P1) tras el 6-2 6-3 en 1h19 a las nº1, y **Stupa-Sanz juegan su
  primera final de Premier Padel como pareja** tras el 6-0 6-4 en 79 min a sus ex
  compañeros Yanguas-Nieto (reedición de la final del FIP Gold Belgrado), con top 4
  asegurado para Alemania P2 y Milán P1 y una semana después de caer en la final del
  Platinum Lyon. Las 4 semis verificadas contra premierpadel.com (nota oficial 3-oct),
  elneverazo (resultados 3-oct) y padeladdict: además, Josemaría-González d.
  Calvo-Fernández 6-3 6-4 (7ª final del año, título desde Valladolid P2) y Tapia-Coello
  d. Momo-Campagnolo 6-1 3-6 6-1 (únicos del top 4 en pie; +1.020 pts de Race si ganan
  tras la caída de Chingalán en cuartos). Palas: 6 ProductRefs de finalistas con ficha
  (AT10 Genius 18K, Coello Pro 2026, Electra Pro IT 26, Axion Attack 2.0, Arrow Hit
  Light, Pearl 2026) + ProductGrid de 6; citas textuales de Ari y Stupa (premierpadel).
  Tabla de demanda real: no se tocó (todo ✓). HUECOS que siguen abiertos para el cron de
  palas: **Ustero y Josemaría sin pala en catálogo** (las dos finalistas femeninas de
  hoy) además de Campagnolo y Calvo; Yanguas LÕK / Nieto Kuikma, ya conocidos. OJO
  fechas Alemania P2: las fuentes difieren (premierpadel web 9-17 oct vs padelfip
  5-11 oct vs notas previas del repo 5-11) → en el artículo se evitó dar fechas exactas
  ("esta semana"). Mañana lunes 5: el cron de noticias tiene agenda de sobra (resultados
  de las finales de hoy + Alemania P2 + Shanghai Masters tenis 7-18 oct).
- 2026-10-03 — **Regla 0 (Rotterdam P2 EN MARCHA 28 sep-4 oct; semis HOY sábado 3 desde
  las 12:00; China Open también en curso)**: publicado
  `rotterdam-p2-2026-semifinales-revolucion` (ES+EN, kind novedad) — 5ª pieza del torneo,
  la de la jornada de semis. Ángulo: la revolución de los cuartos — fuera los cabezas de
  serie 2º (Galán-Chingotto, doble 6-4 de Stupa-Sanz; primer KO antes de semis desde
  marzo/Cancún), 3º (Augsburger-Lebrón, 7-6(0) 6-3 de Yanguas-Nieto tras remontar 3-5 con
  saque en contra) y 4º (Di Nenno-Navarro, 2-6 7-6(1) 7-5 de Momo-Campagnolo) — y solo
  Tapia-Coello en pie, abriendo brecha en el ranking. Resultados de los 8 cuartos
  verificados contra widget oficial FIP (matchscorer vía sport.es) + elneverazo
  (resultados + crónica + OOP de semis con horarios 12:00/13:30/18:30/continuación).
  Femenino: las 4 primeras cabezas firmes (Josemaría-González remontando 4-6 6-3 6-2).
  Palas: 10 ProductRefs de semifinalistas con ficha en catálogo + ProductGrid de 10
  (AT10 Genius 18K [Tapia], Coello Pro 2026 [Coello], Endure V1 [Momo], Electra Pro IT
  26 [Stupa], Axion Attack 2.0 [Jon Sanz], Elite 02 2027 [Triay], Vertex 05 Woman [Brea],
  Arrow Hit Light [Sánchez], Pearl [Bea], Wonder 2027 [Fernández]). Corregido a tiempo un
  dato no verificable (títulos 2026 de Fernández) → sustituido por su hecho real: campeona
  del London P1 (pareja más joven en ganar un Premier Padel, fuente: artículo propio).
  Tabla de demanda real: no se tocó (todo ✓). HUECOS que siguen abiertos para el cron de
  palas: Campagnolo, Ustero, Josemaría y Calvo siguen sin pala en catálogo (además de
  Yanguas LÕK / Nieto Kuikma, ya conocidos). OJO datos: en octavos/cuartos el widget FIP
  muestra tiebreaks como "61"/"60" (6-1/6-0 en el desempate); contrastar siempre con
  elneverazo antes de publicar marcadores. Mañana: finales del Rotterdam P2 (domingo 4)
  — el cron de noticias del lunes 5 tiene agenda de sobra (finales + Alemania P2 5-11 oct
  + Shanghai Masters tenis 7-18 oct).
- 2026-10-02 — **Regla 0 (Rotterdam P2 EN MARCHA 28 sep-4 oct; cuartos HOY viernes 2 con
  Red Bull TV estrenando emisión; China Open también en curso)**: publicado
  `rotterdam-p2-2026-cuartos-libaak-alfonso-premio-envenenado` (ES+EN, kind novedad) —
  4ª pieza del torneo. Ángulo: Libaak-Alfonso, única pareja fuera de las 8 cabezas de
  serie en cuartos tras eliminar a los séptimos Leal-Guerrero 7-5 3-6 6-4 en +2h, con
  Tapia-Coello de "premio" (ambos argentinos, además, pelean por la lista de Argentina
  para el Mundial de Doha). Resultados de octavos todos verificados contra elneverazo y
  padeladdict (incluyen W.O. de Sainz-Saiz → Sánchez-Ustero, retirada de Goenaga por
  cadera y la sorpresa Riera-Bidahorria sobre Guinart-Alonso) + OOP de cuartos por
  pistas/horarios. 15 enlaces a ficha en el artículo (10 en grid + 5 ProductRefs
  femeninos). Tabla de demanda real: no se tocó (todo ✓). DATO SUCIO pendiente (del
  1 oct): `head-instinct-mp-2025` con `player: "Daniil Medvedev"` choca con la TFight
  305S — verificar quién juega la Instinct MP antes de corregir. HUECOS vistos hoy:
  Gonza Alfonso (pareja de Libaak) y la pareja Di Nenno-Campagnolo siguen sin pala en
  catálogo; Augsburger tampoco. Mañana: semis del Rotterdam P2 (sábado 3); el domingo 4
  finales y cerraría la cobertura del torneo (el cron de noticias del lunes 5 tiene
  agenda de sobra: finales Rotterdam + Alemania P2 9-17 oct + Shanghai Masters 7-18 oct).
- 2026-10-01 — **Regla 0 (China Open de Pekín EN MARCHA 30 sep–6 oct; el Rotterdam P2,
  28 sep–4 oct, ya llevaba 3 piezas)**: publicado `china-open-2026-djokovic-beijing-raquetas`
  (ES+EN, kind novedad) — ángulo: el regreso de Djokovic a Pekín 11 años después (30-0,
  6 títulos en 6 visitas; R1 d. Borges 6-3 7-6(2) en 1h50, primer partido desde Wimbledon;
  R2 vs Bu Yunchaokete n.104, que eliminó a Cerúndolo 6-2 5-7 6-4) + raquetas del catálogo
  de los favoritos vivos (Speed MP 2026 = línea Djokovic; Gravity Tour 2026 = Zverev,
  doble GS del año; TFight 305S = Medvedev; Blade 98 v10 = Menšík, verificado en
  tennisnerd). Bombazos verificados: Khachanov d. FAA (2) 6-3 6-3; Sinner (campeón 2025)
  baja por rodilla. Tabla de demanda real: no se tocó (todo ✓). DATO SUCIO NUEVO:
  `head-instinct-mp-2025` tiene `player: "Daniil Medvedev"` y choca con la TFight 305S
  ("línea de Medvedev") — verificar quién juega la Instinct MP antes de corregir (candidato
  a noche de datos; igual que la Radical Pro padel con Ari Sánchez, aún abierta).
- 2026-09-29 — **Regla 0 (Rotterdam P2 EN MARCHA 28 sep – 4 oct; el cuadro final
  arranca HOY martes 29 a las 18:30 CET)**: publicado `rotterdam-p2-2026-cuadro-final-jornada-1`
  (ES+EN) — jornada 1 del cuadro final con los cruces verificados en el draw PDF
  oficial (liberado el domingo 27 por el torneo) y los resultados reales de la previa
  del lunes (premierpadel.com): Insa Sotillo-Miñano Ortinez d. Martínez Espi-Fernández
  Sansano 6-4 6-1 y Moragues Moltó-Fonteny d. Graupera-Espino Mustafa 6-4 7-6 (ambos
  siguen vivos hoy en la Q3). El ángulo fuerte de la pieza: **Miguel Lamperti, 47 años**
  (padelfip, n. 11/11/1978), nº111 y en su gira de despedida (padeladdict), a UN
  partido de meterse en el cuadro (Q3 con Octavio Álvarez vs Zapata-Naranjo, séptimos
  de previa); su ML10 Ventus Control 3K está en el catálogo. Otro dato gordo del draw:
  el baile de parejas sigue — **Di Nenno ya no juega con Tello** (Lyon: 3º cabeza
  juntos) y aparece como 4º cabeza de serie con **Paquito Navarro** (bye a octavos),
  mientras Tello forma con Maxi Arce en el R32. Seeds con puntos FIP del draw:
  Tapia-Coello 40.908, Galán-Chingotto 36.578, Augsburger-Lebrón 15.399, Di
  Nenno-Navarro 11.346, Stupa-Sanz 11.269, Yanguas-Nieto 10.834, Leal-Guerrero 8.356,
  González-Campagnolo 8.048. Femenino: los 8 cabezas de serie descansan (R32 con 8
  partidos mañana miércoles). LA LAVER CUP: **Europa ganó 13-5** (domingo 27; RTVE/AS;
  Zverev cerró la serie d. Fritz 7-6(3) 6-3) — el cron de noticias del lunes NO publicó
  ninguna pieza con este resultado ni con las finales de Lyon: hueco abierto para el
  cron de noticias o una noche futura. OPS: de nuevo un `next-server` huérfano (pid
  2532111, desde el 25 sep, 100% CPU) bloqueaba el puerto 3000 — matado antes de
  verificar; el fix documentado sigue funcionando (kill por PID, no pkill -f que se
  mata a sí mismo).

- 2026-09-27 — **Regla 0 (Laver Cup 2026, domingo decisivo HOY 27 sep; el torneo
  cierra esta noche)**: publicado `laver-cup-2026-domingo-decisivo-europa-7-5` (ES+EN)
  con los 4 resultados del sábado verificados en lavercup.com (Tien d. Cobolli 6-3 2-6
  10-7, debut en "lockdown mode" y empate global 3-3; De Minaur d. Zverev 2-6 7-6(5)
  11-9 salvando un MP — el Mundo mandó 5-3 por primera vez; Alcaraz d. Fritz 6-3 4-6
  13-11 salvándolos él, revancha de San Francisco 2025; Ruud-Zverev d. Bublik-Nakashima
  6-4 7-6(9) → Europa 7-5), la aritmética del desenlace (Europa a 2 victorias del 13,
  Mundo a 3; el domingo arranca con un dobles a las 12:00 Londres / 13:00 España +
  tres individuales y dobles extra solo con 12-12; exhibición si el trofeo se decide
  pronto) y el ángulo de material con 8 productos del catálogo (Radical Pro 2026 como
  familia de Cobolli + Pure Aero 98, Gravity Tour Zverev, Radical MP, VCORE 98, Blade
  98 v10, Speed MP, EZONE 98). Las alineaciones del domingo están cerradas (canales
  oficiales de la Laver Cup) pero los emparejamientos no eran verificables desde
  fuentes extraíbles → NO se inventaron parejas ni horarios de partido concretos.
  FIP Lyon cierra hoy también (finales); sus resultados van al cron de noticias del
  lunes (agenda: Lyon + Laver Cup + Rotterdam P2 que arranca mañana 28). Tabla de
  demanda real: no se tocó (todo ✓). DATO SUCIO detectado: `head-radical-pro-2026`
  tiene `player: "Ari Sánchez"` (jugadora de pádel) — campo casi seguro erróneo en una
  raqueta de tenis HEAD; candidato a una noche de jugadores/data (verificar quién juega
  la Radical Pro 2026 antes de corregir). HUECOS abiertos: Gravity Tour estándar
  (no-Zverev) y la Wilson sin retail de Tien (nada nuevo).

- 2026-09-24 — **Regla 0 (FIP Platinum Lyon 2026, EN MARCHA 23-27 sep; octavos
  hoy jueves 24)**: publicado `fip-platinum-lyon-2026-octavos-garrido-sanyo-fuera`
  (ES+EN) — jornada de octavos con resultados REALES de la primera ronda y el
  orden de juego oficial del jueves. La historia del día: **Garrido-Sanyo,
  quintos cabezas de serie, eliminados en su estreno** por Axelsson-Guichard
  3-6 6-4 6-4 (remontada local; OOP del jueves + studypadel confirman). Todos
  los marcadores de la R32 (12 masculinos + 14 femeninos) verificados contra
  studypadel y los cuadros oficiales v4 de padelmagazine (con el 7-6(5) de
  Mansart-Dardaine, que hoy se miden a las nº2 Alonso-Dal Pozzo; Collombon-
  Sharifova remontaron 2-6 6-1 6-3). Hoy debutan tras bye los 4 primeros
  cabezas de serie de cada cuadro; Stupa-Sanz, Di Nenno-Tello, Momo-Campagnolo
  y Salazar-Osoro juegan con palas del catálogo (Electra Pro IT 26, Axion
  Attack 2.0, Vertex 05 2026, Endure Pro V1, Flow Woman). La pareja del
  artículazo de la noche es Moya-Leygue: remontada 6-7 7-6 6-2 a
  Lamperti-Álvarez que acabó tarde (el OOP v4 aún ponía "OR"). HUECOS
  pendientes: Leal, Guerrero, Di Nenno, Campagnolo y Osoro siguen sin ficha en
  el catálogo (candidatos para el cron de palas con fuente retail foto);
  Lamperti (Leygue/Moya tampoco) sin ficha — Lamperti es leyenda argentina con
  demanda potencial ("qué pala usa Lamperti"). Próximas citas: cuartos mañana,
  semis sábado, finales domingo 27 (cron de noticias del lunes 28: resultados
  Lyon + Laver Cup 25-27 + arranque Rotterdam P2 el 28). Tabla de demanda
  real: no se tocó (todo ✓). OPS: esta vez el server de verificación se paró
  limpio (pkill -f next-server); sin huérfanos.

- 2026-09-23 — **Regla 0 (FIP Platinum Lyon 2026, cuadro principal EN MARCHA 23-27
  sep)**: publicado `fip-platinum-lyon-2026-palas-favoritos` (ES+EN) con la jornada
  inaugural y las palas del catálogo de los favoritos. Datos CLAVE verificados:
  Lyon es el 4º de los 5 FIP Platinum de 2026 (solo Aguascalientes, la semana previa
  al Major de Acapulco) y reparte 300 pts de la Race hacia las Finals de Barcelona
  (Palau Sant Jordi, diciembre); 28 parejas en el cuadro masculino (22 DA + 4 Q +
  2 WC), premio 130.000 € (8.125 € por jugador al campeón), pista cubierta en
  Gerland + All In Country; campeones 2025 Ruiz-Esbrí (m) y Salazar-Calvo (f), nadie
  ha repetido. Seeds: Stupa-Sanz (1), Leal-Guerrero (2), Di Nenno-Tello (3),
  Momo-Campagnolo (4) con bye a octavos (tennistonic 22 sep); femenino Salazar-Osoro
  (1), Ale Alonso-Dal Pozzo (2, estreno), Goenaga-Caldera (3), Rufo-Castelló (4,
  finalistas FIP Gold São Paulo). R32 de hoy: Garrido-Sanyo vs Axelsson-Guichard y
  Esbrí-Jofre (studypadel). Bola extra: Salazar, 40 años, última temporada y a la
  caza de la plaza para las Finals que sería el broche (padel-magazine.it). HUECOS:
  Leal, Guerrero, Di Nenno, Campagnolo y Osoro NO tienen ficha en el catálogo (sin
  alta: el cron de palas decide; son candidatos con demanda potencial cuando haya
  fuentes retail con foto). OPS: un `next-server` huérfano del 21 sep comía 96% CPU
  y bloqueaba el puerto 3000 (curl timeouts) — matado antes de verificar; si reaparece
  un server colgado, `pkill -f next-server` y relanzar `npm run start`. Agenda para
  el cron de noticias del lunes 28: resultados de Lyon (finales dom 27), de la Laver
  Cup (25-27) y arranque del Rotterdam P2 (28 sep-4 oct). Tabla de demanda real: no
  se tocó (todo ✓; Garrido y Sanyo ya tenían página limpia preexistente).

- 2026-09-22 — **Regla 0 (Davis Cup Qualifiers 2ª ronda CERRADA, resultados del
  18-20 sep)**: publicado `davis-cup-2026-final-8-bolonia-clasificados` (ES+EN) con
  el cuadro definitivo del Final 8 de Bolonia (24-29 nov): Italia (anfitriona, busca
  el 4º título seguido) + España, Alemania, Gran Bretaña, Austria, Canadá, Chequia y
  Corea del Sur. Datos CLAVE verificados: Praga Chequia 3-2 USA (viernes 1-1: Tien
  d. Mensik 6-2 6-4, Lehecka d. Shelton 6-4 6-4; sábado dobles Harrison-Krajicek
  d. [pareja checa] salvando 4 MP → 2-1 USA; Lehecka d. Tien 6-3 7-5 y Mensik d.
  Shelton 5-7 6-4 6-3); Québec Canadá 3-1 Francia (Draxl d. Rinderknech 6-2 7-5;
  FAA d. Halys 7-6(5) 4-6 6-3; Bonzi-Herbert d. Chan-FAA 7-6(4) 6-3; FAA d.
  Rinderknech 4-6 7-6(4) 6-4 clausura); Halle Alemania 3-2 Croacia (Krawietz-Pütz d.
  Pavic-Mektic 7-5 6-2; Zverev d. Prizmic 6-2 6-4 el domingo); Santiago España 4-0
  Chile sin ceder un partido (Jodar d. Garín 6-0 6-2, debut + 20-4 en tierra 2026;
  Mérida d. Tabilo 5-7 6-3 6-3; dobles Martínez-Munar 6-0 6-3; Ferrer capitán; la
  incógnita Alcaraz para noviembre); Londres GB 4-0 Ecuador (Samuel 4-6 6-4 6-1
  debut; Fery 7-5 6-0; Patten-Skupski; Wendelken) 1er Final 8 desde 2023; Seúl Corea
  3-1 India (Kwon d. Nagal 6-1 6-2); Viena Austria 3-1 Bélgica (Rodionov d. Bergs
  7-6(6) 6-3). Bola extra: Grupo Mundial I, Rune (Dinamarca 3-2 Bulgaria) d.
  Dimitrov 3-6 6-3 7-6(4) con Pure Aero 98. Tabla de demanda real: no se tocó (todo
  ✓; Kwon Soon-woo y Rodionov no usan marcos del catálogo — no añadir sin fuente).
  HUECOS: seguir abiertos la Gravity Tour estándar (no-Zverev) y las Wilson no
  retail de Tien; el cron de noticias del lunes 28 tiene Laver Cup (resultados
  25-27) y Rotterdam P2 (arranca 28 sep) como agenda natural.

- 2026-09-21 — **Regla 0 (Laver Cup Londres 25-27 sep, arranca el viernes)**: publicada
  `laver-cup-2026-londres-raquetas` (ES+EN) con el arsenal completo de las dos selecciones
  y 4 páginas de jugador nuevas (Rafael Jodar, Taylor Fritz, Jakub Menšík, Brandon
  Nakashima) vía campos `player` ampliados y verificados. Plantillas oficiales
  (lavercup.com): Europa = Alcaraz, Zverev, Mensik, Cobolli, Jodar, Ruud; Mundo = Fritz,
  De Minaur, Nakashima, Bublik, Tien, Cerúndolo. Capitanes Noah (Europa) y Agassi (Mundo);
  el Mundo defiende el 15-9 de San Francisco 2025. Formato: primero a 13 puntos, 4 partidos
  viernes + 4 sábado + hasta 4 domingo (sesiones 14:00/20:00 hora española). Raquetas
  verificadas: Alcaraz Pure Aero 98, Zverev Gravity Tour Zverev 2026, Mensik Blade v10
  (PR oficial Wilson), Jodar Speed MP 2026 (tennisexpress), Cobolli familia Radical (Pro
  retail, pro stock TGT), Ruud EZONE 100 (endoso; molde DR 100), Fritz Radical MP (pro
  stock TGT 260.3, 18x20), De Minaur Wilson Ultra Pro 99, Nakashima VCORE 98 (iq.tennis),
  Bublik Diadem Project Bublik 98 (firma, único no gran marca; debut), Tien Wilson molde
  NO retail, Cerúndolo Prestige PT57A pro stock (18x20, ~350 g). HUECOS para futuros
  crons: (1) la Head Gravity Tour estándar (no-Zverev) sigue sin estar en catálogo (nota
  del 14 sep); (2) para el cron de noticias del lunes 28: resultados del fin de semana de
  Laver Cup (25-27) y arranque del Rotterdam P2 de Premier Padel (28 sep-4 oct); (3) la
  Wilson Ultra Pro 99 de De Minaur y la Diadem Project Bublik 98 podrían ser altas
  futuras si hay fuentes retail con foto verificable. Tabla de demanda real: no se tocó
  (todo ✓); Fritz y Jodar ahora tienen página limpia, candidatos a vigilar en Search
  Console (Laver Cup = pico de búsquedas "qué raqueta usa X").
- 2026-09-19 — **Regla 0 (Davis Cup Qualifiers 2ª ronda, EN MARCHA 18-20 sep)**: publicada
  `davis-cup-2026-sabado-decisivo` (ES+EN) con los resultados del viernes y la jornada
  decisiva del sábado. Datos CLAVE verificados del viernes: Praga 1-1 (Tien d. Mensik
  6-2 6-4, debut DC + 15 UE vs 34; Lehecka d. Shelton 6-4 6-4, Shelton sin ritmo tras
  la final del US Open — AP), Québec 1-0 (Draxl d. Rinderknech 6-2 7-5 — Tennis Canada,
  "career-best win"). Sábado: Praga dobles + Mensik-Shelton y Lehecka-Tien (tennisuptodate);
  Québec dobles Chan-FAA vs Bonzi-Herbert (TSN) + reverse singles si hace falta; Halle
  arranca 14:00 local (12:00 UTC) con Zverev-Matej Dodig y Altmaier-Prizmic (tennistemple);
  domingo en Halle dobles + reverse desde las 12:00 (tenniswatcher). PENDIENTE de verificar
  al cierre de esta noche: resultado FAA–Halys (partido nocturno del viernes, no publicado
  a la hora de escribir — se formuló como condicional con fuente de Tennis Canada) y los
  ganadores de hoy — el cron de noticias del lunes puede cerrar la ronda con los 7
  clasificados a Bolonia. Laver Cup Londres 25-27 sep (candidata Regla 0 para el domingo/
  lunes). Tabla de demanda real: no se tocó (todo ✓). HUECOS: ninguno nuevo; para palas
  seguiría abierta la Gravity Tour estándar (no-Zverev) anotada el 14 sep.
- 2026-09-18 — **Regla 0 (Davis Cup Qualifiers 2ª ronda, EN MARCHA 18-20 sep)**: publicada
  `davis-cup-2026-eliminatorias-raquetas` (ES+EN) con las raquetas del catálogo en Praga
  (EZONE 98 de Shelton, familia VCORE de Macháč), Québec (Pure Aero 98 de FAA), Halle
  (Gravity Tour de Zverev) y Viena (familia TFight de Blockx). Alta de Félix
  Auger-Aliassime en el campo `player` de la Pure Aero 98 (verificado en babolat.com) →
  página /jugadores/felix-auger-aliassime nueva. Datos CLAVE del fin de semana (para
  futuras piezas/el cron de noticias del lunes): USA sin Fritz y Paul (entran Tien nº13
  y Damm #104); viernes en Praga Tien–Mensik y Shelton–Lehecka; el sorteo de Québec dejó
  a Fils fuera de la hoja (Rinderknech y Halys individuales; FAA juega singles y dobles,
  debut de Duncan Chan); Alemania-Croacia el sábado en Halle con Zverev nº2. Laver Cup
  Londres 25-27 sep (candidata Regla 0 para el domingo/lunes) y Rotterdam P2 desde el 28.
  No se tocó la tabla de demanda real (todo ✓). HUECO detectado para el cron de palas:
  ninguna pala nueva; para jugadores: Learner Tien juega una Wilson (mold no retail,
  fuentes contradictorias: Ultra vs Blade Pro — no añadir al catálogo sin fuente oficial
  de marca).
- 2026-09-17 — Sin torneo en curso (US Open y Paris Major cerraron el 13; **Davis Cup
  Qualifiers 2ª ronda juega 18-20 sep** → candidato Regla 0 para mañana: verificar
  selecciones y raquetas de jugadores en catálogo antes de escribir) → backlog: item 3
  Visual "ProductCard premium". Detalle de datos: `getBestPrice` mezcla precios reales y
  sintéticos; para el badge se creó `src/data/real-best-price.ts` (solo JSON scrapeados,
  client-safe). IMPORTANTE para futuras mejoras: en 21 productos el mínimo mostrado en
  cards SIN badge sigue siendo sintético (más bajo que el real) — si algún día se quiere
  pureza total de precios, queda pendiente decidir qué se muestra cuando no hay precio
  real (PVP a secas vs "desde" sintético). El umbral del badge es ≥10% real; subirlo a
  ≥15% dejaría 50 productos con badge, bajarlo a ≥5% daría 66.

- 2026-09-16 — Sin torneo en curso (US Open y Paris Major cerraron el 13; Davis Cup
  18-20, Laver Cup 25-27, Rotterdam P2 empieza el 28) → backlog: item 2 Visual
  "Blossom Carousel en homepage" implementado (ver sección 🎨 Visual). Detalle
  técnico: el CSS del paquete declara su @layer DESPUÉS que Tailwind, así que sus
  reglas pisan utilidades (ej. `md:hidden` en los dots) — el theming de Blossom va
  en CSS propio (globals.css, bloque .pc-blossom*). OJO con ISR en local: `next
  start` cachea la homepage 6 h (revalidate 21600); tras cambiar page.tsx hay que
  reiniciar el server para verificar. El autoplay de ofertas es código propio
  (hooks en ProductCarousel.tsx): si algún día Blossom saca autoplay nativo,
  migrar. verify-blossom.mts queda en scripts/ para re-verificar tras toques
  (arranca server propio si BASE no responde). Próxima cita Regla 0: Davis Cup
  Qualifiers 2ª ronda (18-20 sep) — verificar qué selecciones juegan y si hay
  raquetas de jugadores en catálogo antes de escribir.

- 2026-09-15 — Sin torneo en curso (US Open y Paris Major cerraron el 13; Davis Cup
  18-20, Laver Cup 25-27, Rotterdam P2 empieza el 28) → backlog: item 12 🔝
  "Jugador del día" implementado (ver sección 🎨 Visual / Jugadores). La rotación
  diaria hace que la portada muestre a Ari Sánchez hoy (índice 258 % 14 = 6). Para
  MEJORAR EL MÓDULO cuando toque: los facts caducan con los torneos (ej. "campeón
  del US Open 2026" vale un año; "nueva nº1" vale hasta el siguiente cambio) —
  re-verificar al editar daily-player.ts; añadir jugadores es copiar un bloque.
  NOTA RYBAKINA: la final femenina la ganó Rybakina 6-4 5-7 6-2 (Guardian/usopen),
  no Sabalenka — la pieza del 12 sep la anticipaba como "hoy se juega", sin
  resultado, así que no hubo que corregir nada. Próximas citas para Regla 0:
  Davis Cup Qualifiers 2ª ronda (18-20 sep), Laver Cup Londres (25-27),
  Rotterdam P2 (28 sep-4 oct), Alemania P2 (5-11 oct), Milano P1 (12-18 oct).

- 2026-09-14 — Regla 0 (US Open): publicada la crónica de la final masculina
  `us-open-2026-final-zverev-gravity-tour` (Zverev d. Shelton 6-3 7-6(2) 5-7 6-2) y
  dada de alta la **Head Gravity Tour Zverev 2026** (280 €, specs oficiales, foto real
  verificada) → nueva página /jugadores/alexander-zverev. Corregido en el artículo
  nuevo el error de la pieza de cuartos (Zverev juega Gravity Tour, no Speed MP) con
  Callout transparente. RESULTADOS PARIS MAJOR (para el cron de noticias del lunes):
  campeones **Tapia-Coello** (tetra en París, reedición exacta de la final 2025) y
  **Ari Sánchez–Andrea Ustero** (primer Major juntas; la final femenina era la
  inédita Fernández-Calvo). 81.000 espectadores en la semana (premierpadel.com).
  HUECO detectado: la Gravity Tour estándar (no Zverev) no está en el catálogo; el
  cron de palas puede valorarla. Tabla de demanda real: todo ✓ (no se tocó).
- 2026-09-07 — Finales del Madrid P1 (ayer): **Chingalán campeón** d. Nieto-Yanguas
  6-4 5-7 6-4 (7º título del año; "estrechan la pugna por el nº1", EFE) y
  **Triay-Brea campeonas** d. Josemaría-González 6(5)-7 6-3 6-3 (remontada).
  Publicado `madrid-p1-2026-campeones-chingalan-triay-brea` (Regla 0, item 4).
  HUECO para el cron de palas: la **Bullpadel Elite W 2026 (pala de Gemma Triay)** no
  está en el catálogo (las otras 3 palas de los campeones sí: Metalbone, Neuron 02,
  Vertex 05 Woman). Bea González juega la Bullpadel Pearl (tampoco en catálogo, menos
  prioritaria). Tabla de demanda real: todo ✓ (no se tocó).
- 2026-09-06 — Regla 0: publicada la previa del Paris Major (`paris-major-2026-previa-roland-garros`),
  que arranca mañana lunes 7 en Roland-Garros (qualy ya el domingo 6). Destacado de la
  semana: Nieto-Yanguas eliminaron a Coello-Tapia en cuartos del Madrid P1 (7-5 7-6(5)),
  primera vez que los nº1 se pierden unas semis desde mayo 2025; finales de Madrid hoy:
  Chingalán vs Nieto-Yanguas y Triay-Brea vs Josemaría-González. No se tocó la tabla de
  demanda real: todo ✓. Nota para el cron de noticias (lunes): el resultado de las finales
  del Madrid P1 (hoy 16:00) y la 1ª ronda de París (lun 7) serían la agenda natural de mañana.
- 2026-09-05 — US Open en marcha: publicado `us-open-2026-raquetas-cuartos-final`
  (Regla 0, item 2 del backlog). Fuentes: ESPN (resultados 4 sep), atptour.com,
  cuadro oficial via secretnyc, kits oficiales de marca (Yonex USA para Shelton,
  Wilson/Head/Babolat para el resto). No se tocó la tabla de demanda real: todo ✓.
- 2026-09-04 — Nombre compartidos en `player` arreglados (`players.ts` divide
  "A / B" y "A, B, C"; descarta "(anotaciones)"). Páginas nuevas: Elena Rybakina
  (2 raquetas), Holger Rune, Ben Shelton, Jessica Pegula, Jasmine Paolini, Tomáš
  Macháč; Djokovic limpio. Commit b0b942c. La tabla de demanda real (arriba)
  nació de las búsquedas de Search Console que pasó Mario.

_(Aquí el agente nocturno apunta huecos detectados: palas que faltan, noticias
importantes, ideas nuevas, mejoras pendientes de una tarea marcada.)_- 2026-12-20 — Temporada de pádel cerrada (Finals de Barcelona, 13-dic) y tenis de
  vacaciones: sin torneo en curso → protocolo normal, item 16. El motor
  `getSimilarProducts(product, locale, limit)` de `src/data/similar.ts` sirve tal cual
  para el item 17 (matchmaking por jugador: basta pasarle la pala del jugador y filtrar
  el resultado para quitar su propia ficha).


- 2026-12-21 — **Matchmaking por jugador (item 17)**. Regla 0 revisada: temporada Premier
  Padel cerrada (Finals, 13-dic) y tenis en parón (el Open de Australia arranca el 17-ene),
  sin torneo en marcha. Lo que sí hay es mercado 2027, pero las piezas de «nuevas parejas»
  siguen siendo rumores (Araújo/Jensen, Icardo/Ortega: Padel Magazine, 20-dic, «ninguno
  de los cuatro ha confirmado»). Lo único oficial de los últimos días: **Yanguas–Goñi**
  (post conjunto en Instagram, 15-dic; Puntazos Padel 16-dic) y **Arce–Leal** (anunciado
  por Arce), más el **calendario 2027 sin publicar** pero con sedes que ya dieron fechas
  (Gijón P2 1-7 mar, Miami P1 22-28 mar, Bruselas P2 18-25 abr, Roma Major 30 may-6 jun,
  Burdeos P2 14-20 jun, Múnich P2 18-25 jul en SAP Garden, Madrid P1 semis 4 / final 5 sep,
  París Major 5-12 sep según la FFT, Rotterdam 26 sep-3 oct; Padel Magazine y Radio Mitre
  coinciden). → HUECO para el cron de noticias o para una pieza de actualidad cuando
  Premier Padel publique el calendario completo; hoy no se escribe para no pisar rumores.
  Tarea de la noche: item 17, el bloque «¿Juegas como X?» de la página de jugador ahora
  usa el motor `getSimilarProducts` (afinidad % + razones + exclusión de todos los modelos
  del jugador) en vez del scorer viejo local; `SimilarProducts.tsx` sirve para ficha y
  jugador (`variant`, `exclude`, `limit`, `playerName`). Nota técnica: el modelo del
  catálogo suele llevar «by <jugador>», así que la referencia del texto se limpia con
  `replace(/\s+by\s+.*$/i, "")` para no leer «…by Agustín Tapia de Agustín Tapia».

- 2026-12-24 — **Bloques-respuesta SEO (item 20)**. Regla 0: sin torneo en curso (Premier
  Padel cerró el 13-dic en Barcelona y el tenis está en parón hasta el Open de Australia,
  17-ene); la actualidad de estos días es mercado 2027 y sigue sin anuncios oficiales
  (el calendario 2027 aún no se ha publicado), así que tocaba backlog. Se estrena
  `src/data/answer.ts` + `src/components/QuickAnswer.tsx`: cada ficha contesta «¿Merece la
  pena la X?» en 42–60 palabras (specs + nivel + estilo + PVP/precio real + un pro y un
  con del veredicto) y `/palas` contesta «¿Cuál es la mejor pala de pádel?» con los tres
  líderes de las listas curadas. `scripts/check-answers.ts` valida el rango 40–60 en ES y
  EN de las 176 fichas (hoy 176/176, 42–60) y se puede ejecutar a mano; NO va en prebuild
  a propósito (el cron de palas añade modelos y un nombre largo no debe bloquear el push:
  el generador cae a PVP y luego a frase compacta, y el rango sólo es orientativo).
  El bloque se apoya en tokens existentes (`--accent-*-strong` para el antetítulo y la
  barra lateral: oliva en claro, lima/naranja en oscuro — el acento brillante `--accent-*`
  no se lee sobre fondo claro). Nota: el antetítulo del bloque NO cuenta en las 40–60
  palabras; se mide frase + «A favor» + «A tener en cuenta». Próxima cita Regla 0: Open de
  Australia (17-ene) y calendario Premier Padel 2027 cuando salga.

- 2026-12-25 — **Calendario Premier Padel 2027 (Regla 0)**. El 22-dic Premier Padel y la FIP
  publicaron la temporada 2027 (25 torneos en 16 países, 15-feb Abu Dabi → 12-dic Barcelona,
  nuevas sedes Múnich, Durban y Abu Dabi; Ginóbili promotor en Buenos Aires; vuelve el Qatar
  Major). Pieza ES+EN `premier-padel-2027-calendario-25-torneos` con tabla de las 24 pruebas
  del gráfico oficial, los cinco cambios vs 2026, los seis torneos de España, el análisis de
  los 21 resultados computables sobre 24 y la tabla de 8 palas 2027. Se corrigió el callout
  de la pieza del 17-dic (`premier-padel-2027-reglas-ranking-21-torneos`), que decía que el
  calendario no estaba publicado. Huecos apuntados: (a) el circuito dice 25 torneos pero su
  gráfico lista 24 del tour; (b) la sede de las Finals 2027 no está confirmada (solo
  Barcelona y fechas); (c) hay que comprobar el año de la última edición de la FIP World Cup
  Pairs en Kuwait (comunicado: 2024; Actu Padel: nov-2025); (d) `bullpadel-neuron-02-2027` y
  `bullpadel-neuron-02-edge-2027` están los dos asignados a Chingotto (parecen modelos
  distintos, pero si el de 2027 es solo el «Edge», sobra uno → revisar en el cron de palas).
  Próxima cita Regla 0: **Open de Australia (17-ene)** y, en pádel, la **Hexagon World
  Series en la Caja Mágica del 21 al 24 de enero** (KRÜ Padel con Courtois y el Kun Agüero
  como socios; ya hay noticia de agencia del 22-23 dic).

- 2026-12-26 — **Guía de encordado y grips (item 21)**. Regla 0: sin torneo en curso
  (Premier Padel cerró el 13-dic y el tenis está de parón hasta el Open de Australia,
  17-ene). Lo último de pádel es de negocio/eventos (Courtois y KRÜ Padel, 22-dic;
  Hexagon World Series 21-24 ene en la Caja Mágica) y el calendario 2027 ya se publicó
  ayer, así que tocaba backlog. Publicada la guía `encordado-y-grips-pala-de-padel`
  (ES+EN): la cara de la pala no lleva cordaje (agujeros de aero), y lo que sí se cambia
  son cordón de seguridad, grip de base y overgrip. Datos duros citados: Reglas FIP rev.
  01.01.2026 (agujeros 9-13 mm; cordón no elástico obligatorio de 35 cm máx.; Regla 13 r:
  si se rompe el cordón o se escapa la pala se pierde el punto), Padelradar 4-nov-2026
  (overgrip 0,4-0,6 mm, cada 4-6 sesiones u 8-12 h, 2 €/cinta, grip base 5-9 €) y
  Paletazo 3-dic-2026 para el «encordado» tipo raqueta (18-22 kg, 15-30 €, 1-2 veces al
  año; no mueve el punto dulce). Callout con ProductRef a Nox X-One y Bullpadel Indiga CTR
  y ProductGrid de 4 palas de entrada con foto real. Todo enlazado sin prefijo de locale
  (el renderer lo añade). Próximo sin marcar: **item 22 (guía de niveles y estilos)**.
