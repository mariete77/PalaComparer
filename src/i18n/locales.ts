// Diccionario de cadenas de UI para los dos idiomas soportados.
//
// Uso: `const { t } = useLocale(); t("nav.palas")`.
// Las claves son estables; los valores cambian por idioma. Para añadir un texto
// nuevo, decláralo aquí en ambos idiomas y úsalo con su clave en el componente.
//
// El contenido largo de datos (descripciones de producto, cuerpos de artículos)
// vive junto a los propios datos, no aquí.

export type Locale = "es" | "en";

export const LOCALES: Locale[] = ["es", "en"];
export const DEFAULT_LOCALE: Locale = "es";

// Etiquetas humanas del selector.
export const LOCALE_LABEL: Record<Locale, string> = {
  es: "ES",
  en: "EN",
};

// Código BCP-47 para <html lang> y Open Graph.
export const LOCALE_BCP47: Record<Locale, string> = {
  es: "es-ES",
  en: "en-US",
};

/** Comprueba que un string es uno de nuestros locales (type guard). */
export function isLocale(value: string | undefined | null): value is Locale {
  return value === "es" || value === "en";
}

/** El locale «otro» del dado (para el toggle). */
export function otherLocale(locale: Locale): Locale {
  return locale === "es" ? "en" : "es";
}

/**
 * Prefija una ruta interna con el locale, sin duplicar barras ni reescribir
 * URLs que ya vienen prefijadas. Diseñado para rutas internas como `/palas`.
 *
 *   localePath("en", "/palas")        → "/en/palas"
 *   localePath("es", "/")             → "/es"
 *   localePath("en", "/producto/x?q") → "/en/producto/x?q"
 */
export function localePath(locale: Locale, path: string): string {
  if (path === "/" || path === "") return `/${locale}`;
  return `/${locale}${path.startsWith("/") ? path : `/${path}`}`;
}

/**
 * Quita el prefijo de locale de una ruta, si lo lleva. Devuelve la ruta «interna»
 * sin locale. Útil en el proxy y al conmutar idioma manteniendo la ruta.
 *
 *   stripLocale("/en/palas")   → "/palas"
 *   stripLocale("/palas")      → "/palas"
 *   stripLocale("/es")         → "/"
 */
export function stripLocale(pathname: string): string {
  const m = pathname.match(/^\/(es|en)(?=\/|$)/);
  if (!m) return pathname === "/" ? "/" : pathname;
  const rest = pathname.slice(m[0].length);
  return rest === "" ? "/" : rest;
}

/** Locale que aparece en una ruta, o `null` si no lleva prefijo. */
export function localeFromPath(pathname: string): Locale | null {
  const m = pathname.match(/^\/(es|en)(?=\/|$)/);
  return m ? (m[1] as Locale) : null;
}

const es = {
  nav: {
    palas: "Palas",
    raquetas: "Raquetas",
    noticias: "Noticias",
    ofertas: "Ofertas",
    finder: "Encuentra la tuya",
    comparar: "Comparar",
    menu: "Menú",
    abrirMenu: "Abrir menú",
    cerrarMenu: "Cerrar menú",
    themeLight: "Cambiar a modo claro",
    themeDark: "Cambiar a modo oscuro",
  },
  layout: {
    title: "PalaComparer — Encuentra tu pala o raqueta perfecta",
  },
  home: {
    modelosRango: "modelos — 2022-2026",
    encuentraTu: "Encuentra tu",
    armaPerfecta: "arma perfecta",
    encontrarMiPala: "Encontrar mi pala",
    compararModelos: "Comparar modelos",
    actualizacionSemanal: "Precios y últimas novedades, verificados cada semana.",
    pilarTitulo: "Datos del fabricante, no argumentos de venta.",
    pilarSpecsTitulo: "Specs del fabricante",
    pilarSpecsDesc: "Peso, balance, núcleo y caras tal y como los publica la marca. Sin adjetivos.",
    pilarFiltrosTitulo: "Filtros por tu juego",
    pilarFiltrosDesc: "Nivel y estilo antes que marca: control, potencia o polivalente.",
    pilarComparadorTitulo: "Comparador lado a lado",
    pilarComparadorDesc: "Hasta tres modelos enfrentados, spec por spec, en la misma pantalla.",
    palasDelMomento: "Las palas del momento",
    ofertasSemana: "Ofertas de la semana",
    raquetasDestacadas: "Raquetas destacadas",
    antesDeComprar: "Antes de comprar, leete esto",
    jugadorDiaEyebrow: "Jugador del día",
    jugadorDiaPregunta: "¿Qué {arma} usa {nombre}?",
    jugadorDiaVerFicha: "Ver su ficha completa",
    jugadorDiaVerProducto: "Ver la {arma} al detalle",
    jugadorDiaNota: "Datos verificados el {fecha}. Cada día destacamos a un jugador distinto.",
    palaIdealEyebrow: "Encuentra la tuya",
    palaIdealTitulo: "Dos respuestas, tres candidatas",
    palaIdealSub:
      "Nivel y estilo bastan para ordenar el catálogo por specs reales: forma, peso, balance y las valoraciones de la ficha. Cambia una respuesta y la lista se recalcula.",
    palaIdealPaso1: "Tu nivel",
    palaIdealPaso2: "Tu estilo",
    palaIdealRelaxed:
      "No hay tres {armas} de {estilo} para nivel {nivel}: estas son las que más se acercan.",
    palaIdealTest: "Test completo: 6 preguntas",
    palaIdealCatalogo: "Ver todo el catálogo",
  },
  palas: {
    metaTitle: "Palas de pádel — PalaComparer",
    metaDesc:
      "Todas las palas de pádel 2022-2026: Nox, Bullpadel, Head, Adidas, Babolat y más. Filtra por nivel, forma, estilo y precio.",
    titulo: "Palas de pádel",
    subtitulo: "{n} palas de las mejores marcas. Usa los filtros para encontrar la tuya.",
    intro: "Una pala de pádel debe elegirse por nivel, estilo y especificaciones, no solo por marca. Aquí puedes comparar forma, balance, peso, materiales y precios actuales de varias tiendas para encontrar un modelo que encaje con tu juego.",
    respuestaEyebrow: "Respuesta rápida",
    respuestaVerLista: "Ver el ranking",
  },
  ofertas: {
    metaTitle: "Palas y raquetas en oferta — PalaComparer",
    metaDesc:
      "Descuentos reales verificados esta semana: palas de pádel y raquetas de tenis con precio actualizado de Amazon, Padel Nuestro, Decathlon y más.",
    titulo: "Ofertas verificadas",
    subtitulo:
      "Precios reales scrapeados esta semana, no PVP teórico. Solo modelos con descuento real sobre el precio de catálogo.",
    contador: "{n} modelos con descuento real. El mayor es de un {max}% sobre el PVP.",
    sinOfertas: "Esta semana no hay ofertas verificadas. Vuelve pronto: actualizamos precios cada semana.",
    analisisTag: "Análisis con precios reales",
    analisisTitulo: "Las mejores palas calidad/precio de 2026",
    analisisDesc:
      "La metodología completa detrás de estas gangas: qué modelos conviene comprar de la generación anterior y por qué.",
    leerAnalisis: "Leer el análisis",
  },
  raquetas: {
    metaTitle: "Raquetas de tenis — PalaComparer",
    metaDesc:
      "Todas las raquetas de tenis 2022-2026: Wilson, Babolat, Head, Yonex y más. Filtra por nivel, estilo y precio.",
    titulo: "Raquetas de tenis",
    subtitulo: "{n} raquetas de las mejores marcas. Usa los filtros para encontrar la tuya.",
    intro: "Una raqueta de tenis cambia mucho según su peso, tamaño de cabeza, patrón de cuerdas y rigidez. Este catálogo reúne esos datos para que compares control, potencia, comodidad y precio antes de elegir tu siguiente marco.",
  },
  noticias: {
    metaTitle: "Novedades de pádel y tenis — PalaComparer",
    metaDesc:
      "Lanzamientos y novedades de palas de pádel y raquetas de tenis. Para las guías de compra y los análisis de material, ve a la sección de guías.",
    titulo: "Novedades",
    subtitulo:
      "Lanzamientos y cambios de catálogo, con el contexto de qué se mueve respecto al modelo anterior.",
    vacioCuerpo:
      "Cuando salga material nuevo lo contamos aquí. Mientras tanto, las guías de compra y los análisis están en su propia sección.",
  },
  metodologia: {
    metaTitle: "Metodología de precios y especificaciones — PalaComparer",
    metaDesc: "Cómo recopilamos especificaciones de fabricante, precios, stock e histórico de palas y raquetas.",
    eyebrow: "Transparencia",
    titulo: "Cómo construimos cada comparación",
    resumen: "PalaComparer reúne especificaciones publicadas por fabricantes y precios observados en varias tiendas para que puedas comparar modelos con un criterio claro y verificable.",
    especificacionesTitulo: "De dónde salen las especificaciones",
    especificaciones: "Peso, balance, forma, materiales, patrón de cuerdas y demás datos proceden de fichas técnicas de fabricantes o distribuidores. Cuando una cifra puede variar por talla, encordado o tolerancia de fabricación, la mostramos como referencia y no como una medición propia.",
    preciosTitulo: "Cómo comparamos precios",
    precios: "Cada oferta muestra el precio del producto sin ocultar que el importe final puede cambiar con envío, stock o promociones. La tabla enlaza a la tienda correspondiente y ordena las ofertas por precio del artículo para facilitar una primera comparación.",
    actualizacionTitulo: "Cuándo se actualizan",
    actualizacion: "El barrido automático revisa las fuentes conectadas cada semana y guarda un snapshot histórico. Si una tienda no devuelve una oferta verificable, no se presenta como precio real; el PVP del fabricante se mantiene separado como referencia.",
    criterioTitulo: "Qué significa una recomendación",
    criterio: "Las etiquetas de nivel y estilo son una ayuda basada en las especificaciones y el uso descrito por la marca. No sustituyen una prueba en pista ni una valoración médica, y recomendamos confirmar siempre precio, disponibilidad y características antes de comprar.",
  },
  guias: {
    metaTitle: "Guías de compra de palas y raquetas — PalaComparer",
    metaDesc:
      "Guías y análisis de material para elegir pala de pádel o raqueta de tenis: formas, carbono, tamiz, peso y balance explicados con las specs del catálogo.",
    titulo: "Guías para elegir bien",
    subtitulo:
      "Cómo leer una ficha técnica y qué cambia de verdad en la pista. Si una guía recomienda un modelo, puedes abrir su ficha y comprobar los números.",
  },
  listas: {
    metaTitle: "Mejores palas de pádel por nivel y presupuesto — PalaComparer",
    metaDesc:
      "Cinco listas curadas de palas de pádel —por nivel (principiante, intermedio, avanzado, profesional) y por menos de 150 €— ordenadas con las specs del fabricante y el precio real de tienda.",
    eyebrow: "Listas curadas",
    titulo: "Las mejores palas de pádel, lista a lista",
    subtitulo:
      "Cuatro listas por nivel y una por presupuesto. Cada puesto se calcula con las specs que publica el fabricante y con el precio real de tienda; cada pala lleva su motivo y la aritmética es la misma que ves en su ficha.",
    comoSeOrdena: "Cómo se ordena esta lista",
    laLista: "La lista",
    lidera: "Lidera la lista",
    notaOrden: "Orden por specs",
    precioVerificado: "Mejor precio verificado en tienda",
    pvpFabricante: "PVP del fabricante",
    verFicha: "Ver ficha y ofertas",
    otrasListas: "Otras listas",
    verLista: "Ver la lista",
    palas: "{n} palas",
    catalogo: "Ver las {n} palas de pádel del catálogo",
    dudas: "¿Prefieres que te lo pregunte?",
    dudasTexto:
      "El test de 6 preguntas cruza deporte, nivel, estilo, prioridad, frecuencia y presupuesto y te devuelve tres palas con su porcentaje de encaje y el porqué.",
    dudasCta: "Hacer el test",
    metodo: "Cómo calculamos precios y specs",
    aviso:
      "El orden no es publicidad ni una prueba en pista: sale de las specs publicadas por el fabricante y del precio de tienda.",
  },
  finder: {
    etiqueta: "Finder",
    titulo: "Encuentra tu {arma} ideal",
    preguntaDeporte: "¿Qué deporte juegas?",
    deportePadel: "Palas de pádel",
    deporteTenis: "Raquetas de tenis",
    preguntaNivel: "¿Cuál es tu nivel?",
    nivelPrincipiante: "Llevo menos de 1 año jugando",
    nivelIntermedio: "Juego regularmente, domino golpes básicos",
    nivelAvanzado: "Compite o juego a alto nivel",
    nivelProfesional: "Nivel competición/torneo",
    preguntaEstilo: "¿Cómo ganas más puntos?",
    estiloControl: "Defensivo y de control",
    estiloControlDesc: "Construyes el punto, usas la pared y priorizas precisión y colocación.",
    estiloPotencia: "Ofensivo y rematador",
    estiloPotenciaDesc: "Subes a la red y buscas víbora, bandeja agresiva o remate.",
    estiloPolivalente: "Equilibrado, ataco y defiendo",
    estiloPolivalenteDesc: "Quieres responder bien atrás y aprovechar la volea cuando toca atacar.",
    preguntaPrioridad: "¿Qué quieres notar más en la mano?",
    prioridadManejo: "Manejabilidad y reacciones",
    prioridadManejoDesc: "Para defender, llegar rápido a la volea y mover la pala con facilidad.",
    prioridadEquilibrio: "Equilibrio entre control y pegada",
    prioridadEquilibrioDesc: "Para alternar defensa, bandeja, volea y ataque sin especializarte demasiado.",
    prioridadEstabilidad: "Estabilidad y pegada",
    prioridadEstabilidadDesc: "Para empujar la bola, jugar agresivo y dar más peso a los golpes de ataque.",
    preguntaPresupuesto: "¿Cuál es tu presupuesto máximo?",
    preguntaFrecuencia: "¿Cuántos días juegas a la semana?",
    frecuencia: {
      ocasional: "1 día o menos",
      habitual: "2 o 3 días",
      intenso: "4 días o más",
    },
    frecuenciaOcasionalDesc: "Juego de vez en cuando o solo los fines de semana.",
    frecuenciaHabitualDesc: "Partidos cada semana, sin una rutina fija de entreno.",
    frecuenciaIntensoDesc: "Entreno o compito varias veces por semana.",
    prioridad: {
      manejo: "Manejabilidad",
      equilibrio: "Equilibrio",
      estabilidad: "Estabilidad",
    },
    porQue: "Por qué esta {arma}",
    encaje: "{pct} % de encaje",
    razonEstiloPotencia:
      "{forma} y balance {balance}: perfil de potencia ({potencia}/10) para rematar y jugar hacia adelante.",
    razonEstiloControl:
      "{forma} y balance {balance}: perfil de control ({control}/10) para defender y colocar.",
    razonEstiloPolivalente:
      "{forma} y balance {balance}: {potencia}/10 en potencia y {control}/10 en control.",
    razonEstiloPotenciaTenis:
      "Tamiz de {cabeza} in² y {rigidez} RA: las dos specs que más suman en potencia y saque.",
    razonEstiloControlTenis:
      "Tamiz de {cabeza} in² y {rigidez} RA: las dos specs que más pesan en control y dirección.",
    razonEstiloPolivalenteTenis:
      "Tamiz de {cabeza} in² y {rigidez} RA: equilibrio entre control y potencia.",
    razonPrioridadManejo: "Balance {balance} y {peso}: {manejo}/10 en manejabilidad.",
    razonPrioridadManejoTenis:
      "{peso} g y {swing} de swingweight: los números que mandan en manejabilidad.",
    razonPrioridadEquilibrio:
      "Punto dulce {dulce}/10 y control {control}/10: perdona sin renunciar al golpe.",
    razonPrioridadEquilibrioTenis:
      "{peso} g y {swing} de swingweight: equilibrio entre estabilidad y manejo.",
    razonPrioridadEstabilidad:
      "Potencia {potencia}/10 y punto dulce {dulce}/10: pegada con margen de error.",
    razonPrioridadEstabilidadTenis:
      "{peso} g y {swing} de swingweight: peso y swingweight para golpear estable.",
    razonFrecuencia: "Núcleo {nucleo} con dureza {dureza}: encaja con tu ritmo ({frecuencia}).",
    razonFrecuenciaTenis: "Rigidez {rigidez} RA: encaja con tu ritmo ({frecuencia}).",
    razonPrecio: "Mejor precio {precio}, dentro de tu tope de {tope} €.",
    atras: "Atrás",
    verRecomendaciones: "Ver recomendaciones",
    tusRecomendaciones: "Tus recomendaciones",
    resultadoOk: "Tu {arma} ideal está aquí",
    resultadoVacio: "No encontramos nada con esos criterios",
    hasta: "Hasta",
    vacioEtiqueta: "Casi lo tenemos",
    vacioCuerpo:
      "Ningún modelo cumple todo lo que has pedido a la vez. Esto es lo que queda más cerca:",
    vacioCerca: "Lo más cerca",
    vacioFalta: "+{dif} € sobre tu tope",
    vacioAmpliar: "Ampliar a {precio}",
    vacioGuia: "Ver guía de compra",
    vacioMotivoEstilo: "Mismo nivel y deporte, pero otro estilo de juego.",
    vacioMotivoNivel: "Sin filtro de nivel ni estilo: lo más barato del catálogo.",
    empezarDeNuevo: "Empezar de nuevo",
  },
  common: {
    padel: "Pádel",
    tenis: "Tenis",
    padelLower: "pala",
    tenisLower: "raqueta",
    desde: "desde",
    descuentoReal: "Descuento real del {pct}% sobre el PVP, verificado en tienda",
    anadirComparador: "Añadir al comparador",
    quitarComparador: "Quitar del comparador",
    verTodas: "Ver todas",
    verTodos: "Ver todos",
    min: "min",
    anterior: "Anterior",
    siguiente: "Siguiente",
    carruselProductos: "Productos destacados",
  },
  catalog: {
    filtros: "Filtros",
    catalogoCompleto: "Catálogo completo",
    busquedaPrecision: "Búsqueda de precisión",
    placeholderBusqueda: "Buscar marca o modelo...",
    marca: "Marca",
    todas: "Todas",
    nivelLabel: "Nivel",
    estiloLabel: "Estilo de juego",
    forma: "Forma",
    precioMaximo: "Precio máximo",
    limpiarTodo: "Limpiar todo",
    limpiarFiltros: "Limpiar filtros",
    cuentaPalas: "palas",
    cuentaRaquetas: "raquetas",
    noResultados: "No hay resultados con esos filtros.",
    ordenar: {
      recientes: "Más recientes",
      precioAsc: "Precio: menor a mayor",
      precioDesc: "Precio: mayor a menor",
    },
    // Valores de enum mostrados como chips.
    nivel: {
      principiante: "Principiante",
      intermedio: "Intermedio",
      avanzado: "Avanzado",
      profesional: "Profesional",
    },
    estilo: {
      control: "Control",
      potencia: "Potencia",
      polivalente: "Polivalente",
    },
    formaPala: {
      redonda: "Redonda",
      lagrima: "Lágrima",
      diamante: "Diamante",
      hibrida: "Híbrida",
    },
    balance: {
      bajo: "Bajo",
      medio: "Medio",
      alto: "Alto",
    },
    superficie: {
      rugosa: "Rugosa",
      lisa: "Lisa",
    },
    dureza: {
      blanda: "Blanda",
      media: "Media",
      dura: "Dura",
    },
  },
  similar: {
    mismaForma: "Misma forma ({forma})",
    mismoBalance: "Mismo balance ({balance})",
    pesoCasiIgual: "Peso casi idéntico ({peso})",
    mismoNucleo: "Mismo núcleo ({nucleo})",
    mismaCara: "Misma cara ({caras})",
    mismaDureza: "Misma dureza ({dureza})",
    mismoNivel: "Mismo nivel ({nivel})",
    mismoEstilo: "Mismo estilo ({estilo})",
    mismoTamiz: "Mismo tamiz ({tamiz} in²)",
    pesoEncordada: "Peso encordada casi igual ({peso} g)",
    mismoPatron: "Mismo patrón ({patron})",
    rigidezCasiIgual: "Rigidez casi igual (RA {ra})",
    swingweightParecido: "Swingweight parecido ({sw})",
  },
  product: {
    ilustracionOrientativa: "Ilustración orientativa",
    eleccionDe: "La elección de",
    jugadorDetras: "El jugador detrás",
    quePalaUsaJugador: "¿Qué pala usa {nombre}?",
    queRaquetaUsaJugador: "¿Qué raqueta usa {nombre}?",
    mejorPrecioTiendas: "Mejor precio entre {n} {tiendas} · PVP {pvp}",
    minimoHistorico: "↓ Mínimo histórico",
    pvpOrientativo: "PVP orientativo",
    specsTecnicas: "Especificaciones técnicas",
    rendimiento: "Rendimiento",
    dondeComprar: "Dónde comprar",
    dondeComprarNota: "Precios orientativos. Confirma siempre el importe final en la tienda.",
    evolucionPrecio: "Evolución del precio",
    evolucionPrecioSub: "Evolución del mejor precio",
    minimoHistoricoLabel: "Mínimo histórico",
    maximoActual: "Máximo actual",
    hablamosPala: "Hablamos de esta pala",
    hablamosRaqueta: "Hablamos de esta raqueta",
    tambienInteresa: "También te puede interesar",
    parecidasEyebrow: "Similitud de specs",
    parecidasTitulo: "Parecidas a esta",
    parecidasSubPala:
      "Las tres palas del catálogo con las especificaciones más cercanas — y por qué se parecen.",
    parecidasSubRaqueta:
      "Las tres raquetas del catálogo con las especificaciones más cercanas — y por qué se parecen.",
    parecidasPorQue: "Por qué se parece",
    parecidasAfinidad: "{pct}% afinidad",
    inicio: "Inicio",
    // Ficha v2
    verTiendas: "Ver {n} tiendas",
    preciosRevisados: "Precios revisados el {fecha}",
    datosFabricante: "Especificaciones del fabricante. Sin mediciones propias.",
    veredicto: "Veredicto",
    respuestaRapida: "Respuesta rápida",
    comoJuegaPala: "Cómo juega esta pala",
    comoJuegaRaqueta: "Cómo juega esta raqueta",
    veredictoSub:
      "Lectura propia de las specs del fabricante. Sin opiniones de terceros ni notas de prensa.",
    aFavor: "A favor",
    aTenerEnCuenta: "A tener en cuenta",
    paraQuien: "Para quién es",
    grupoConstruccion: "Construcción",
    grupoPesoBalance: "Peso y balance",
    grupoMarco: "Marco",
    grupoPesoRigidez: "Peso y rigidez",
    // Etiquetas de specs
    forma: "Forma",
    peso: "Peso",
    balance: "Balance",
    nucleo: "Núcleo",
    caras: "Caras",
    superficie: "Superficie",
    dureza: "Dureza",
    tamis: "Tamis",
    pesoEncordada: "Peso encordada",
    longitud: "Longitud",
    patronEncordado: "Patrón encordado",
    rigidez: "Rigidez (RA)",
    swingweight: "Swingweight",
    ano: "Año",
    jugador: "Jugador",
    pvp: "PVP",
    disponibleEn: "Disponible en",
    mejorPrecio: "Mejor precio",
    nivel: "Nivel",
    estiloLabel: "Estilo",
    deporte: "Deporte",
  },
  offers: {
    envioGratis: "Envío gratis",
    envio: "+ {coste} envío",
    hoy: "Hoy",
    ayer: "Ayer",
    haceDias: "Hace {n} días",
    mejor: "Mejor",
    enStock: "En stock",
    sinStock: "Sin stock",
    verTienda: "Ver en tienda ↗",
    tienda: "Tienda",
    tiendaSingular: "tienda",
    tiendaPlural: "tiendas",
    disponibilidad: "Disponibilidad",
    precio: "Precio",
    total: "Total",
    actualizado: "Actualizado:",
    sinOfertas: "Todavía no tenemos ofertas registradas para este modelo.",
    notaOrientativa: "Los precios son orientativos y se actualizan periódicamente. El botón te lleva a la búsqueda del producto en cada tienda.",
    sinComision: "No cobramos comisión por estos enlaces",
    notaOrden: ": la tabla se ordena de más barato a más caro y ninguna tienda puede pagar por aparecer antes.",
    caption: "Ofertas por tienda, ordenadas de menor a mayor precio",
    irTienda: "Ir a la tienda",
    mejorPrecio: "Mejor precio",
  },
  compare: {
    mejorPrecio: "Mejor precio",
    vistaSpecs: "Vista de especificaciones",
    vistaEsenciales: "Esenciales ({n})",
    vistaTodas: "Todas ({n})",
    masBarata: "Más barata",
    titulo: "Comparador",
    subtitulo: "Compara hasta 3 modelos, spec por spec.",
    cargando: "Cargando comparador…",
    buscarPlaceholder: "Busca un modelo para añadir…",
    anadirPlaceholder: "Añadir otra para comparar...",
    vacioTitulo: "Selecciona modelos para comparar",
    vacioCuerpo:
      "Añade palas o raquetas desde el catálogo o el buscador para ver sus especificaciones lado a lado.",
    limpiar: "Limpiar",
    comparar: "Comparar",
    compararAhora: "Comparar ahora ({n})",
    enComparador: "✓ En el comparador",
    anadirComparador: "+ Añadir al comparador",
    anadido: "✓ Añadido",
    seleccionadas: "{n} de 3 seleccionadas.",
    deportesDistintos:
      "⚠️ Estás comparando deportes distintos — mostrando specs comunes.",
  },
  compareBar: {
    limpiar: "Limpiar",
    compararN: "Comparar ({n})",
    comparar: "Comparar",
    estado: "{n} de 3 en el comparador",
  },
  footer: {
    tagline:
      "Compara palas de pádel y raquetas de tenis por especificaciones reales. Decide con datos, no con marketing.",
    catalogo: "Catálogo",
    contenido: "Contenido",
    palasPadel: "Palas de pádel",
    raquetasTenis: "Raquetas de tenis",
    encuentraTuya: "Encuentra la tuya",
    comparador: "Comparador",
    noticiasGuias: "Noticias y guías",
    legal: "Datos de especificaciones de fabricantes. Precios orientativos.",
    guias: "Guías",
    jugadores: "Jugadores",
    avisoLegal: "Aviso legal",
    privacidad: "Privacidad",
    creadoPor: "Creado por",
    metodologia: "Metodología",
  },
  news: {
    todo: "Todo",
    todosTemas: "Todos los temas",
    novedades: "Novedades",
    novedadesCuerpo:
      "Lo último en palas de pádel y raquetas de tenis. Pruebas, noticias y modelos recientes.",
    sinNovedades:
      "Todavía no hay novedades. Mientras tanto, échale un ojo a nuestras guías para elegir mejor.",
    verGuias: "Ver las guías",
    minLectura: "{n} min de lectura",
    modelosArticulo: "Modelos de este artículo",
    seguirLeyendo: "Seguir leyendo",
    kindLabel: { guia: "Guía", analisis: "Análisis", noticia: "Novedad" },
  },
} as const;

const en = {
  nav: {
    palas: "Paddles",
    raquetas: "Rackets",
    noticias: "News",
    ofertas: "Deals",
    finder: "Find yours",
    comparar: "Compare",
    menu: "Menu",
    abrirMenu: "Open menu",
    cerrarMenu: "Close menu",
    themeLight: "Switch to light mode",
    themeDark: "Switch to dark mode",
  },
  layout: {
    title: "PalaComparer — Find your perfect paddle or racket",
  },
  home: {
    modelosRango: "models — 2022-2026",
    encuentraTu: "Find your",
    armaPerfecta: "perfect weapon",
    encontrarMiPala: "Find my paddle",
    compararModelos: "Compare models",
    actualizacionSemanal: "Prices and latest releases, checked every week.",
    pilarTitulo: "Manufacturer data, not sales pitches.",
    pilarSpecsTitulo: "Manufacturer specs",
    pilarSpecsDesc: "Weight, balance, core and faces exactly as the brand publishes them. No adjectives.",
    pilarFiltrosTitulo: "Filters for your game",
    pilarFiltrosDesc: "Level and style before brand: control, power or all-round.",
    pilarComparadorTitulo: "Side-by-side comparator",
    pilarComparadorDesc: "Up to three models matched, spec by spec, on the same screen.",
    palasDelMomento: "Today's paddles",
    ofertasSemana: "Deals of the week",
    raquetasDestacadas: "Featured rackets",
    antesDeComprar: "Before you buy, read this",
    jugadorDiaEyebrow: "Player of the day",
    jugadorDiaPregunta: "What {arma} does {nombre} use?",
    jugadorDiaVerFicha: "See their full profile",
    jugadorDiaVerProducto: "See the {arma} in detail",
    jugadorDiaNota: "Facts verified on {fecha}. Every day we feature a different player.",
    palaIdealEyebrow: "Find your match",
    palaIdealTitulo: "Two answers, three candidates",
    palaIdealSub:
      "Level and play style are enough to sort the catalogue by real specs: shape, weight, balance and the ratings on each product page. Change one answer and the list recalculates.",
    palaIdealPaso1: "Your level",
    palaIdealPaso2: "Your style",
    palaIdealRelaxed:
      "There aren't three {estilo} {armas} for {nivel} level: these are the closest matches.",
    palaIdealTest: "Full 6-question test",
    palaIdealCatalogo: "Browse the full catalogue",
  },
  palas: {
    metaTitle: "Padel paddles — PalaComparer",
    metaDesc:
      "Every padel paddle 2022-2026: Nox, Bullpadel, Head, Adidas, Babolat and more. Filter by level, shape, play style and price.",
    titulo: "Padel paddles",
    subtitulo: "{n} paddles from the best brands. Use the filters to find yours.",
    intro: "A padel paddle should be chosen by level, play style and specifications, not only by brand. Compare shape, balance, weight, materials and current prices from several stores to find a model that fits your game.",
    respuestaEyebrow: "Quick answer",
    respuestaVerLista: "See the ranking",
  },
  ofertas: {
    metaTitle: "Paddles and rackets on sale — PalaComparer",
    metaDesc:
      "Real verified deals this week: padel paddles and tennis rackets with live prices from Amazon, Padel Nuestro, Decathlon and more.",
    titulo: "Verified deals",
    subtitulo:
      "Real scraped prices from this week, not theoretical MSRP. Only models with a real discount off the catalog price.",
    contador: "{n} models with a real discount. The biggest one is {max}% off MSRP.",
    sinOfertas: "No verified deals this week. Come back soon: we refresh prices every week.",
    analisisTag: "Analysis with real prices",
    analisisTitulo: "Best value padel paddles of 2026",
    analisisDesc:
      "The full methodology behind these deals: which previous-generation paddles are worth buying and why.",
    leerAnalisis: "Read the analysis",
  },
  raquetas: {
    metaTitle: "Tennis rackets — PalaComparer",
    metaDesc:
      "Every tennis racket 2022-2026: Wilson, Babolat, Head, Yonex and more. Filter by level, play style and price.",
    titulo: "Tennis rackets",
    subtitulo: "{n} rackets from the best brands. Use the filters to find yours.",
    intro: "A tennis racket changes significantly with its weight, head size, string pattern and stiffness. This catalogue brings those facts together so you can compare control, power, comfort and price before choosing your next frame.",
  },
  noticias: {
    metaTitle: "Padel & tennis news — PalaComparer",
    metaDesc:
      "Launches and news on padel paddles and tennis rackets. For buying guides and gear reviews, head to the guides section.",
    titulo: "Latest",
    subtitulo:
      "Launches and catalog changes, with context on what shifts versus the previous model.",
    vacioCuerpo:
      "When new gear drops we cover it here. In the meantime, the buying guides and reviews live in their own section.",
  },
  metodologia: {
    metaTitle: "Price and specification methodology — PalaComparer",
    metaDesc: "How we collect manufacturer specifications, prices, availability and price history for paddles and rackets.",
    eyebrow: "Transparency",
    titulo: "How we build each comparison",
    resumen: "PalaComparer brings together manufacturer specifications and observed prices from several retailers so you can compare models using a clear, verifiable method.",
    especificacionesTitulo: "Where specifications come from",
    especificaciones: "Weight, balance, shape, materials, string pattern and other data come from manufacturer or distributor technical sheets. When a figure can vary with size, stringing or manufacturing tolerance, we present it as a reference rather than an in-house measurement.",
    preciosTitulo: "How prices are compared",
    precios: "Each offer shows the product price clearly, while the final amount can still change with shipping, stock or promotions. The table links to the relevant retailer and sorts offers by item price for an initial comparison.",
    actualizacionTitulo: "When data is updated",
    actualizacion: "The automated sweep checks connected sources every week and stores a historical snapshot. If a retailer does not return a verifiable offer, it is not presented as a real price; manufacturer RRP remains separate as a reference.",
    criterioTitulo: "What a recommendation means",
    criterio: "Level and play-style labels are guidance based on specifications and the use described by the brand. They do not replace an on-court test or medical advice, and you should always confirm price, availability and specifications before buying.",
  },
  guias: {
    metaTitle: "Padel & tennis buying guides — PalaComparer",
    metaDesc:
      "Guides and gear reviews to choose a padel paddle or tennis racket: shapes, carbon, head size, weight and balance explained with catalog specs.",
    titulo: "Guides to choose well",
    subtitulo:
      "How to read a spec sheet and what actually changes on court. If a guide recommends a model, you can open its page and check the numbers.",
  },
  listas: {
    metaTitle: "Best padel paddles by level and budget — PalaComparer",
    metaDesc:
      "Five curated padel paddle lists —by level (beginner, intermediate, advanced, pro) and under €150— ranked on manufacturer specs and real store prices.",
    eyebrow: "Curated lists",
    titulo: "The best padel paddles, list by list",
    subtitulo:
      "Four lists by level and one by budget. Every spot is computed from the specs the manufacturer publishes and the real store price; each paddle carries its reason and the maths is the same you see on its product page.",
    comoSeOrdena: "How this list is ordered",
    laLista: "The list",
    lidera: "Leads the list",
    notaOrden: "Ranked on specs",
    precioVerificado: "Best verified store price",
    pvpFabricante: "Manufacturer RRP",
    verFicha: "See product page and offers",
    otrasListas: "Other lists",
    verLista: "See the list",
    palas: "{n} paddles",
    catalogo: "Browse all {n} padel paddles",
    dudas: "Rather be asked?",
    dudasTexto:
      "The 6-question test crosses sport, level, style, priority, frequency and budget, and returns three paddles with a match percentage and the why.",
    dudasCta: "Take the test",
    metodo: "How we calculate prices and specs",
    aviso:
      "The order is neither advertising nor an on-court test: it comes from manufacturer specs and store prices.",
  },
  finder: {
    etiqueta: "Finder",
    titulo: "Find your ideal {arma}",
    preguntaDeporte: "What sport do you play?",
    deportePadel: "Padel paddles",
    deporteTenis: "Tennis rackets",
    preguntaNivel: "What's your level?",
    nivelPrincipiante: "I've been playing for less than a year",
    nivelIntermedio: "I play regularly, I've mastered the basics",
    nivelAvanzado: "I compete or play at a high level",
    nivelProfesional: "Competition / tournament level",
    preguntaEstilo: "How do you win most points?",
    estiloControl: "Defensive and control-focused",
    estiloControlDesc: "You build points, use the back wall and prioritize precision and placement.",
    estiloPotencia: "Attacking and smash-focused",
    estiloPotenciaDesc: "You move up to the net and look for viboras, aggressive bandejas or smashes.",
    estiloPolivalente: "Balanced between attack and defense",
    estiloPolivalenteDesc: "You want to defend well from the back and capitalize on volleys when it is time to attack.",
    preguntaPrioridad: "What do you want to feel most in hand?",
    prioridadManejo: "Maneuverability and quick reactions",
    prioridadManejoDesc: "For defense, quick volleys and an easy-to-move racket.",
    prioridadEquilibrio: "A balance of control and power",
    prioridadEquilibrioDesc: "For alternating defense, bandejas, volleys and attack without over-specializing.",
    prioridadEstabilidad: "Stability and punch",
    prioridadEstabilidadDesc: "For driving the ball, playing aggressively and adding weight to attacking shots.",
    preguntaPresupuesto: "What's your maximum budget?",
    preguntaFrecuencia: "How many days a week do you play?",
    frecuencia: {
      ocasional: "1 day or less",
      habitual: "2 or 3 days",
      intenso: "4 days or more",
    },
    frecuenciaOcasionalDesc: "I play now and then or only at weekends.",
    frecuenciaHabitualDesc: "Weekly matches, no fixed training routine.",
    frecuenciaIntensoDesc: "I train or compete several times a week.",
    prioridad: {
      manejo: "Maneuverability",
      equilibrio: "Balance",
      estabilidad: "Stability",
    },
    porQue: "Why this {arma}",
    encaje: "{pct}% match",
    razonEstiloPotencia:
      "{forma} shape, {balance} balance: power profile ({potencia}/10) for smashing and playing forward.",
    razonEstiloControl:
      "{forma} shape, {balance} balance: control profile ({control}/10) for defending and placing the ball.",
    razonEstiloPolivalente:
      "{forma} shape, {balance} balance: {potencia}/10 power and {control}/10 control.",
    razonEstiloPotenciaTenis:
      "{cabeza} in² head and {rigidez} RA: the two specs that add most power and serve speed.",
    razonEstiloControlTenis:
      "{cabeza} in² head and {rigidez} RA: the two specs that matter most for control and direction.",
    razonEstiloPolivalenteTenis:
      "{cabeza} in² head and {rigidez} RA: balanced between control and power.",
    razonPrioridadManejo: "{peso} and {balance} balance: {manejo}/10 maneuverability.",
    razonPrioridadManejoTenis:
      "{peso} g and {swing} swingweight: the numbers that drive maneuverability.",
    razonPrioridadEquilibrio:
      "{dulce}/10 sweet spot and {control}/10 control: forgiving without giving up punch.",
    razonPrioridadEquilibrioTenis:
      "{peso} g and {swing} swingweight: balance between stability and maneuverability.",
    razonPrioridadEstabilidad:
      "{potencia}/10 power and {dulce}/10 sweet spot: punch with room for error.",
    razonPrioridadEstabilidadTenis:
      "{peso} g and {swing} swingweight: weight and swingweight for a stable hit.",
    razonFrecuencia: "{nucleo} core, {dureza} hardness: fits your schedule ({frecuencia}).",
    razonFrecuenciaTenis: "{rigidez} RA stiffness: fits your schedule ({frecuencia}).",
    razonPrecio: "Best price {precio}, within your {tope} € cap.",
    atras: "Back",
    verRecomendaciones: "See recommendations",
    tusRecomendaciones: "Your recommendations",
    resultadoOk: "Your ideal {arma} is here",
    resultadoVacio: "We couldn't find anything with those criteria",
    hasta: "Up to",
    vacioEtiqueta: "Almost there",
    vacioCuerpo:
      "No model matches everything you asked for at once. Here is what comes closest:",
    vacioCerca: "Closest matches",
    vacioFalta: "+{dif} € over your cap",
    vacioAmpliar: "Raise to {precio}",
    vacioGuia: "See buying guide",
    vacioMotivoEstilo: "Same level and sport, different play style.",
    vacioMotivoNivel: "No level or style filter: the cheapest in the catalog.",
    empezarDeNuevo: "Start over",
  },
  common: {
    padel: "Padel",
    tenis: "Tennis",
    padelLower: "paddle",
    tenisLower: "racket",
    desde: "from",
    descuentoReal: "Real {pct}% discount off RRP, verified in store",
    anadirComparador: "Add to compare",
    quitarComparador: "Remove from compare",
    verTodas: "See all",
    verTodos: "See all",
    min: "min",
    anterior: "Previous",
    siguiente: "Next",
    carruselProductos: "Featured products",
  },
  catalog: {
    filtros: "Filters",
    catalogoCompleto: "Full catalog",
    busquedaPrecision: "Precision search",
    placeholderBusqueda: "Search brand or model...",
    marca: "Brand",
    todas: "All",
    nivelLabel: "Level",
    estiloLabel: "Play style",
    forma: "Shape",
    precioMaximo: "Max price",
    limpiarTodo: "Clear all",
    limpiarFiltros: "Clear filters",
    cuentaPalas: "paddles",
    cuentaRaquetas: "rackets",
    noResultados: "No results with those filters.",
    ordenar: {
      recientes: "Newest",
      precioAsc: "Price: low to high",
      precioDesc: "Price: high to low",
    },
    nivel: {
      principiante: "Beginner",
      intermedio: "Intermediate",
      avanzado: "Advanced",
      profesional: "Pro",
    },
    estilo: {
      control: "Control",
      potencia: "Power",
      polivalente: "All-round",
    },
    formaPala: {
      redonda: "Round",
      lagrima: "Teardrop",
      diamante: "Diamond",
      hibrida: "Hybrid",
    },
    balance: {
      bajo: "Low",
      medio: "Medium",
      alto: "High",
    },
    superficie: {
      rugosa: "Rough",
      lisa: "Smooth",
    },
    dureza: {
      blanda: "Soft",
      media: "Medium",
      dura: "Hard",
    },
  },
  similar: {
    mismaForma: "Same shape ({forma})",
    mismoBalance: "Same balance ({balance})",
    pesoCasiIgual: "Nearly identical weight ({peso})",
    mismoNucleo: "Same core ({nucleo})",
    mismaCara: "Same face material ({caras})",
    mismaDureza: "Same hardness ({dureza})",
    mismoNivel: "Same level ({nivel})",
    mismoEstilo: "Same play style ({estilo})",
    mismoTamiz: "Same head size ({tamiz} in²)",
    pesoEncordada: "Nearly identical strung weight ({peso} g)",
    mismoPatron: "Same string pattern ({patron})",
    rigidezCasiIgual: "Nearly identical stiffness (RA {ra})",
    swingweightParecido: "Similar swingweight ({sw})",
  },
  product: {
    ilustracionOrientativa: "Illustrative image",
    eleccionDe: "Choice of",
    jugadorDetras: "The player behind it",
    quePalaUsaJugador: "What paddle does {nombre} use?",
    queRaquetaUsaJugador: "What racket does {nombre} use?",
    mejorPrecioTiendas: "Best price across {n} {tiendas} · RRP {pvp}",
    minimoHistorico: "↓ All-time low",
    pvpOrientativo: "Approx. RRP",
    specsTecnicas: "Technical specs",
    rendimiento: "Performance",
    dondeComprar: "Where to buy",
    dondeComprarNota: "Indicative prices. Always confirm the final amount at the store.",
    evolucionPrecio: "Price history",
    evolucionPrecioSub: "Best-price history",
    minimoHistoricoLabel: "All-time low",
    maximoActual: "Current high",
    hablamosPala: "About this paddle",
    hablamosRaqueta: "About this racket",
    tambienInteresa: "You may also like",
    parecidasEyebrow: "Spec similarity",
    parecidasTitulo: "Similar to this one",
    parecidasSubPala:
      "The three paddles in the catalogue with the closest specs — and why they match.",
    parecidasSubRaqueta:
      "The three rackets in the catalogue with the closest specs — and why they match.",
    parecidasPorQue: "Why it is close",
    parecidasAfinidad: "{pct}% match",
    inicio: "Home",
    // Ficha v2
    verTiendas: "See {n} stores",
    preciosRevisados: "Prices last reviewed {fecha}",
    datosFabricante: "Manufacturer specifications. No in-house measurements.",
    veredicto: "Verdict",
    respuestaRapida: "Quick answer",
    comoJuegaPala: "How this paddle plays",
    comoJuegaRaqueta: "How this racket plays",
    veredictoSub:
      "Our own read of the manufacturer's specs. No third-party opinions or press notes.",
    aFavor: "In its favour",
    aTenerEnCuenta: "Worth knowing",
    paraQuien: "Who it's for",
    grupoConstruccion: "Construction",
    grupoPesoBalance: "Weight & balance",
    grupoMarco: "Frame",
    grupoPesoRigidez: "Weight & stiffness",
    forma: "Shape",
    peso: "Weight",
    balance: "Balance",
    nucleo: "Core",
    caras: "Faces",
    superficie: "Surface",
    dureza: "Hardness",
    tamis: "Head size",
    pesoEncordada: "Strung weight",
    longitud: "Length",
    patronEncordado: "String pattern",
    rigidez: "Stiffness (RA)",
    swingweight: "Swingweight",
    ano: "Year",
    jugador: "Player",
    pvp: "RRP",
    disponibleEn: "Available at",
    mejorPrecio: "Best price",
    nivel: "Level",
    estiloLabel: "Style",
    deporte: "Sport",
  },
  offers: {
    envioGratis: "Free shipping",
    envio: "+ {coste} shipping",
    hoy: "Today",
    ayer: "Yesterday",
    haceDias: "{n} days ago",
    mejor: "Best",
    enStock: "In stock",
    sinStock: "Out of stock",
    verTienda: "View at store ↗",
    tienda: "Store",
    tiendaSingular: "store",
    tiendaPlural: "stores",
    disponibilidad: "Availability",
    precio: "Price",
    total: "Total",
    actualizado: "Updated:",
    sinOfertas: "No offers are registered for this model yet.",
    notaOrientativa: "Prices are indicative and updated periodically. The button takes you to the product search at each store.",
    sinComision: "We do not earn commission from these links",
    notaOrden: ": the table is sorted from lowest to highest price and stores cannot pay to appear first.",
    caption: "Offers by store, sorted from lowest to highest price",
    irTienda: "Go to store",
    mejorPrecio: "Best price",
  },
  compare: {
    mejorPrecio: "Best price",
    vistaSpecs: "Specs view",
    vistaEsenciales: "Essentials ({n})",
    vistaTodas: "All ({n})",
    masBarata: "Cheapest",
    titulo: "Compare",
    subtitulo: "Compare up to 3 models, spec by spec.",
    cargando: "Loading comparator…",
    buscarPlaceholder: "Search a model to add…",
    anadirPlaceholder: "Add another to compare...",
    vacioTitulo: "Pick models to compare",
    vacioCuerpo:
      "Add paddles or rackets from the catalog or the search to see their specs side by side.",
    seleccionadas: "{n} of 3 selected.",
    deportesDistintos:
      "⚠️ You're comparing different sports — showing common specs.",
    limpiar: "Clear",
    comparar: "Compare",
    compararAhora: "Compare now ({n})",
    enComparador: "✓ In comparator",
    anadirComparador: "+ Add to compare",
    anadido: "✓ Added",
  },
  compareBar: {
    limpiar: "Clear",
    compararN: "Compare ({n})",
    comparar: "Compare",
    estado: "{n} of 3 in the comparator",
  },
  footer: {
    tagline:
      "Compare padel paddles and tennis rackets by real specifications. Decide with data, not marketing.",
    catalogo: "Catalog",
    contenido: "Content",
    palasPadel: "Padel paddles",
    raquetasTenis: "Tennis rackets",
    encuentraTuya: "Find yours",
    comparador: "Comparator",
    noticiasGuias: "News & guides",
    legal: "Specs from manufacturers. Prices are indicative.",
    guias: "Guides",
    jugadores: "Players",
    avisoLegal: "Legal notice",
    privacidad: "Privacy",
    creadoPor: "Created by",
    metodologia: "Methodology",
  },
  news: {
    todo: "All",
    todosTemas: "All topics",
    novedades: "Latest",
    novedadesCuerpo:
      "The latest in padel paddles and tennis rackets. Reviews, news and recent models.",
    sinNovedades:
      "No news yet. In the meantime, check out our guides to choose better.",
    verGuias: "See the guides",
    minLectura: "{n} min read",
    modelosArticulo: "Models from this article",
    seguirLeyendo: "Keep reading",
    kindLabel: { guia: "Guide", analisis: "Review", noticia: "News" },
  },
} as const;

export type Dict = typeof es;
export const DICTS = { es, en } as unknown as Record<Locale, Dict>;

/** Texto disponible en los dos idiomas (descripciones, títulos de artículo…). */
export type LocalizedText = { es: string; en: string };

/** Devuelve el texto en el locale pedido. */
export function pickText(text: LocalizedText, locale: Locale): string {
  return text[locale];
}

/** Versión server del traductor: devuelve `t` atada a un locale. */
export function translator(locale: Locale) {
  return (key: TranslationKey, params?: Record<string, string | number>) =>
    translate(locale, key, params);
}

// Acceso anidado por clave con puntos, p. ej. t("nav.palas").
// Inserción {placeholder} vía params.
type Path<T> = T extends object
  ? {
      [K in keyof T & string]: K extends string
        ? T[K] extends object
          ? `${K}.${Path<T[K]>}`
          : K
        : never;
    }[keyof T & string]
  : never;

export type TranslationKey = Path<Dict>;

export function translate(
  locale: Locale,
  key: TranslationKey,
  params?: Record<string, string | number>
): string {
  const dict = DICTS[locale];
  const parts = key.split(".");
  let node: unknown = dict;
  for (const p of parts) {
    if (node && typeof node === "object" && p in node) {
      node = (node as Record<string, unknown>)[p];
    } else {
      // Clave no encontrada: cae al español y, si tampoco, devuelve la clave.
      node = key;
      break;
    }
  }
  let str = typeof node === "string" ? node : key;
  if (params) {
    for (const [k, v] of Object.entries(params)) {
      str = str.replace(`{${k}}`, String(v));
    }
  }
  return str;
}
