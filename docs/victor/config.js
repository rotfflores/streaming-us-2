/* =====================================================================
   TEMPORADAS DE NOSOTROS — Para Victor
   Paquete Nuestro Capítulo ($79): 4 películas, 1 serie (3 episodios), 1 juego (memorama).
   Envía: no indicado (se firma "Tu amor"). Recibe: Victor. Aniversario: no aplica.
   Pareja a distancia (muchas videollamadas). La historia de la clienta va completa,
   con la ortografía corregida, en la película 1. El resto sale de esa misma historia
   (amor, ternura, detalles, paciencia, llamadas, consejos, pronto estar juntos),
   sin inventar fechas ni lugares.
   Contraseña: victor. Canciones de la clienta recortadas poco antes del clímax.
   18 fotos y 1 video de la clienta (assets/fotos/v = foto completa sobre fondo difuminado) +
   13 animaciones hechas para este pedido + clips de stock verticales.
   ===================================================================== */
window.TDN = (function () {

  /* 1. DATOS */
  const P = {
    nombreA: "Tu amor",
    nombreB: "Victor",
    apodos: ["mi amor"],
    fechaInicio: "",
    aniosManual: 1,
    ciudad: "",
    primeraCita: "Una conversación que empezó sin buscarla",
    cancion: "Eres Mi Sueño",
    artista: "Fonseca",
    viajes: [],
    dificiles: [],
    anecdota: "",
    culpableAnecdota: 0,
    gustosB: ["Tu ternura", "Tus llamadas", "Tus consejos"],
    suenos: ["Pronto estar juntos", "Que nada pueda más que este amor", "No perdernos nunca"],
    mensajeFinal: "No quiero perderte nunca ni dejar que nada pueda más que este amor tan bonito que nos tenemos. Pronto, juntos. Te amo, Victor. ❤"
  };
  P.anioInicio = 2026;
  P.anios = P.aniosManual || 1;
  P.fechaCodigo = "";
  P.apodo = P.apodos[0];

  /* 2. FOTOS */
  const fo = (n) => "assets/fotos/" + n + ".webp?v=1";
  const F = {
    hero: "assets/fotos/hero.webp?v=1",
    perfilB: fo("perfil-victor"),
    perfilPareja: fo("perfil-pareja"),
    // t0..t5 también son las cartas del memorama de fotos
    t0: fo("p12"), t1: fo("p08"), t2: fo("p04"),
    t3: fo("p15"), t4: fo("p16"), t5: fo("p07"),
    t6: fo("p02"), t7: fo("p11"),
    final: fo("p14"),
    puzzle: fo("p12"),
    puzzle2: "",
    postCreditos: "assets/video/v/teamo.webp?v=1"
  };

  /* 3. AUDIO / VIDEO (cada canción empieza poco antes de su clímax) */
  const M = {
    intro: "assets/audio/intro.mp3",
    temporadas: [
      "assets/audio/eres-mi-sueno-b.mp3",
      "assets/audio/nothing-else-matters-a.mp3",
      "assets/audio/tu-eres-la-razon.mp3",
      "assets/audio/eres-mi-sueno-a.mp3",
      "assets/audio/nothing-else-matters-b.mp3"
    ],
    canciones: [
      "Eres Mi Sueño · Fonseca",
      "Nothing Else Matters · Metallica",
      "Tú Eres La Razón · La Arrolladora Banda El Limón",
      "Eres Mi Sueño · Fonseca",
      "Nothing Else Matters · Metallica"
    ],
    musica: "",
    videoFinal: "assets/video/v/continuara.mp4?v=1",
    audioRemitente: ""
  };

  /* 4. ACCESO Y NOTIFICACIÓN */
  const acceso = {
    demo: false,
    cualquierClave: false,
    password: "victor",
    pistaPassword: "Tu nombre",
    estreno: ""
  };

  const notificacion = { whatsapp: "523221039963", email: "", endpoint: "" };

  const sitio = {
    url: new URL("./", location.href).href,
    coincidencia: 100,
    clasificacion: "TP",
    clasificacionTexto: "Amor a la distancia",
    heroTag: "UN AMOR TAN BONITO",
    heroTop: "N.º 1 en mi corazón",
    sinopsis: `Empezó sin buscarlo, sin esperarlo… y ni la distancia ha podido con él. ` +
              `4 películas y 1 serie originales para ti, ${P.nombreB}.`,
    estrenoTexto: `4 películas y 1 serie originales, solo para ti`,
    generos: ["Romance", "Amor a distancia", "Basada en una historia real"],
    filaRecomendada: "Para Victor, mi amor"
  };

  /* 5. PELÍCULAS Y SERIES */
  // V(n): animación o clip vertical en assets/video/v/ · Fv(n): foto completa en assets/fotos/v/
  const V = (n, ...t) => ({ img: "assets/video/v/" + n + ".mp4?v=1", poster: "assets/video/v/" + n + ".webp?v=1", texto: t });
  const Fv = (n, ...t) => ({ img: "assets/fotos/v/" + n + ".webp?v=1", texto: t });
  const son = (i) => ({ musica: M.temporadas[i], cancion: M.canciones[i] });
  const cred = (...extra) => [["Protagonizada por", "Victor y su amor"], ...extra, ["Dirección", "El amor que te tengo"]];

  const temporadas = [
    /* =================== PELÍCULAS =================== */
    {
      num: 0, tipo: "pelicula", titulo: "Un Amor Tan Bonito", anio: 2026, clasificacion: "TP",
      imagen: F.t0, ...son(0), top10: true,
      sinopsis: "Todo lo que siento por ti, con mis propias palabras. Basada en una historia real: la nuestra.",
      creditos: cred(["Guion", "Escrito por tu amor, de su puño y corazón"], ["Banda sonora", M.canciones[0]]),
      episodios: [{
        titulo: "Un Amor Tan Bonito", duracion: 152,
        descripcion: "Lo mejor que he vivido.",
        escenas: [
          V("titulo", "Este tiempo que he estado contigo", "es lo mejor que he vivido."),
          Fv("p12", "Me has hecho sentir amada, querida y valorada", "con tu amor, tu ternura", "y todos los detalles tan lindos", "que has tenido conmigo."),
          V("nodolor", "Tú me enseñaste que el amor", "no tiene que doler ni lastimarte", "para ser verdadero."),
          Fv("p01", "Lo de nosotros empezó sin buscarlo,", "sin esperarlo…"),
          V("distancia", "y aún sin estar aquí presente conmigo", "me has hecho vivir un amor tan bonito,", "como lo que siempre quise vivir."),
          Fv("p09", "Gracias por tu paciencia,", "tus llamadas, tus consejos,"),
          Fv("p08", "todo el amor tan bonito que me das", "y por hacerme sentir la más afortunada"),
          Fv("p15", "de tener un amor tan bonito como el tuyo", "y de que seas parte de mi vida."),
          V("nuncaperder", "No quiero perderte nunca", "ni dejar que nada pueda más", "que este amor tan bonito que nos tenemos…"),
          V("juntos", "…para pronto estar juntos. ❤")
        ],
        recompensa: "Cupón: una videollamada tan larga como tú quieras, sin colgar primero 📱❤"
      }]
    },
    {
      num: 1, tipo: "pelicula", titulo: "Tan Cerca, Sin Importar la Distancia", anio: 2026, clasificacion: "TP",
      imagen: F.t1, ...son(1), top10: true,
      sinopsis: "Una pantalla, tu voz y tu sonrisa. Así se vive un amor que no conoce kilómetros.",
      creditos: cred(["Locación", "Del otro lado de la pantalla"], ["Banda sonora", M.canciones[1]]),
      episodios: [{
        titulo: "Tan Cerca, Sin Importar la Distancia", duracion: 116,
        descripcion: "Nuestras videollamadas.",
        escenas: [
          V("llamada", "Cada llamada contigo", "es mi momento favorito del día."),
          Fv("p03", "Verte del otro lado de la pantalla", "me alegra el día entero."),
          Fv("p05", "Hasta comemos juntos", "en videollamada. 🥰"),
          V("llamada-victor", "Y si me preguntan si me haces feliz…", "la respuesta está en mi sonrisa."),
          Fv("p10", "Me encanta quedarme contigo", "aunque te quedes dormido."),
          V("n57", "Los kilómetros nunca han podido", "más que lo que sentimos."),
          Fv("p13", "Tu voz, tu paciencia, tus consejos…", "me acompañan aunque estés lejos."),
          V("cerca", "Tan cerca,", "sin importar la distancia."),
          Fv("p06", "Contigo aprendí que el amor", "también se vive a la distancia. ❤")
        ],
        recompensa: "Cupón: una cena juntos por videollamada, comemos lo mismo 🍽️📱"
      }]
    },
    {
      num: 2, tipo: "pelicula", titulo: "Tú Eres La Razón", anio: 2026, clasificacion: "TP",
      imagen: F.t2, ...son(2), top10: true,
      sinopsis: "Una película para darte las gracias por todo lo que eres y todo lo que me das.",
      creditos: cred(["Guion", "Un corazón agradecido"], ["Banda sonora", M.canciones[2]]),
      episodios: [{
        titulo: "Tú Eres La Razón", duracion: 116,
        descripcion: "Todo lo que quiero agradecerte.",
        escenas: [
          V("gracias", "Hay cosas que quiero decirte", "una y otra vez…"),
          Fv("p07", "Soy muy afortunada de tenerte en mi vida.", "Eres un ser humano increíble."),
          V("amada", "Gracias por hacerme sentir", "amada, querida y valorada."),
          Fv("p04", "Gracias por tu ternura", "y por todos tus detalles tan lindos."),
          V("esc16", "Gracias por tu paciencia", "conmigo."),
          Fv("p11", "Gracias por tus consejos", "y por estar siempre para mí."),
          V("afortunada", "Me haces sentir", "la más afortunada."),
          Fv("p02", "Gracias por ser parte de mi vida", "y de todo lo que amo."),
          Fv("p14", "Tú eres la razón", "de mi sonrisa. ❤")
        ],
        recompensa: "Cupón: un día entero de consentirte, tú mandas 👑"
      }]
    },
    {
      num: 3, tipo: "pelicula", titulo: "Pronto Juntos", anio: 2026, clasificacion: "TP",
      imagen: F.t3, ...son(3), top10: true,
      sinopsis: "Lo que más quiero: que la distancia sea solo un capítulo y pronto estar juntos.",
      creditos: cred(["Producción", "Nuestros sueños"], ["Banda sonora", M.canciones[3]]),
      episodios: [{
        titulo: "Pronto Juntos", duracion: 108,
        descripcion: "Todo lo que nos falta vivir.",
        escenas: [
          V("juntos", "Lo que más quiero…", "es pronto estar juntos."),
          V("vuelo", "Que la distancia", "sea solo un capítulo de nuestra historia."),
          Fv("p16", "Seguir conociendo el mundo", "tomada de tu mano."),
          V("encuentro", "Que llegue el día", "en que ya no tengamos que decir adiós."),
          Fv("p12", "Despertar a tu lado", "sin una pantalla de por medio."),
          V("atardecer", "Vivir juntos todo lo que hoy", "soñamos por llamada."),
          Fv("p15", "Más salidas, más fotos,", "más momentos solo tuyos y míos."),
          V("nuncaperder", "Que nada pueda más", "que este amor tan bonito."),
          Fv("p08", "Te amo, Victor.", "Pronto, juntos. ❤")
        ],
        recompensa: "Cupón: el primer abrazo cuando nos veamos, largo y sin soltarte 🤗"
      }]
    },

    /* =================== SERIE =================== */
    {
      num: 4, tipo: "serie", titulo: "Amor en Videollamada", anio: 2026, clasificacion: "TP",
      imagen: F.t4, ...son(4), top10: true,
      sinopsis: "Un amor que empezó sin buscarlo y que crece llamada tras llamada. Una serie corta sobre nosotros.",
      creditos: cred(["Guion", "Escrito con todo mi amor"], ["Banda sonora", M.canciones[4]]),
      episodios: [
        {
          titulo: "Sin Buscarlo", duracion: 72,
          descripcion: "Cómo empezó todo.",
          escenas: [
            V("sinbuscarlo", "Hay amores que se buscan…", "el nuestro simplemente llegó."),
            Fv("p01", "Todo empezó con un simple", "«Hola». 👋"),
            V("primer-mensaje", "Y sin darme cuenta,", "ya esperaba tus mensajes."),
            Fv("p17", "Llegaste tú", "y lo cambiaste todo."),
            V("esc01", "Nunca imaginé", "encontrar un amor así.")
          ],
          recompensa: "Cupón: un mensaje de buenos días todos los días de esta semana ☀️"
        },
        {
          titulo: "Del Otro Lado de la Pantalla", duracion: 72,
          descripcion: "Noches de llamadas.",
          escenas: [
            V("n10", "Noches de llamadas largas", "que nunca quiero que terminen."),
            Fv("p09", "Tus risas,", "tus caras, tus ocurrencias."),
            Fv("p13", "Verte al otro lado", "es mi lugar favorito."),
            V("llamada-lluvia", "Aunque sea tarde,", "ahí estás para mí."),
            V("distancia", "Aunque estés lejos,", "te siento aquí.")
          ],
          recompensa: "Cupón: una noche de película juntos por videollamada 🍿"
        },
        {
          titulo: "Pronto Juntos", duracion: 80,
          descripcion: "Lo que viene para nosotros.",
          escenas: [
            Fv("p18", "Cada día que pasa", "es un día menos para vernos."),
            V("esc08", "Y cuando por fin estemos juntos…", "no te voy a soltar."),
            Fv("p04", "Porque este amor tan bonito", "puede con todo."),
            V("continuara", "Esta historia continúa…", ""),
            V("teamo", "Te amo, Victor. ✨", "Ahora te toca a ti: ve a El Final. ❤")
          ],
          recompensa: "Ya puedes ver: EL FINAL 🔴"
        }
      ]
    }
  ];

  /* 6. DETRÁS DE CÁMARAS */
  const extras = [
    { titulo: "Casting", img: fo("p17"), texto: "El papel principal siempre fue tuyo, Victor." },
    { titulo: "Locaciones", img: fo("p09"), texto: "Nuestra locación favorita: la videollamada. Muy pronto, el mismo lugar." },
    { titulo: "Banda sonora", img: fo("p15"), texto: "Eres Mi Sueño · Nothing Else Matters · Tú Eres La Razón" },
    { titulo: "Escenas eliminadas", img: fo("p10"), texto: "Las veces que te quedaste dormido en la llamada… y yo me quedé mirándote." }
  ];

  /* 7. TEMPORADA FINAL */
  const final = {
    titulo: "El Final: Tu Turno",
    sinopsis: `Después de 4 películas y 1 serie, la historia sigue. En este final, tú escribes el siguiente capítulo.`,
    imagen: F.final,
    preguntas: [
      "¿Cuál es tu película o serie favorita de este regalo y por qué?",
      "¿Cuál ha sido tu videollamada favorita conmigo?",
      "¿Qué es lo primero que quieres hacer cuando estemos juntos?",
      "¿Qué sueño te gustaría que cumpliéramos juntos?",
      "Escríbeme algo que nunca me hayas dicho."
    ],
    carta: (r) =>
`Para Victor, mi amor:

Llegaste al final del catálogo, pero no de nuestra historia.

Dices que tu título favorito es "${r[0]}". El mío es cualquiera en el que sales tú.

Tu videollamada favorita: ${r[1]}. Yo guardo cada una en el corazón.

Lo primero que quieres hacer cuando estemos juntos: ${r[2]}. Te prometo que lo vamos a hacer.

Y el sueño que quieres cumplir: ${r[3]}. Cuenta conmigo, lo vamos a lograr juntos.

${P.mensajeFinal}

Con todo mi amor,
Tu amor`
  };

  /* 8. CRÉDITOS Y POST-CRÉDITOS */
  const creditos = [
    ["Una producción original de", "Tu amor"],
    ["Protagonizada por", "Victor"],
    ["Dirección", "El amor que te tengo"],
    ["Guion", "Un Amor Tan Bonito"],
    ["Banda sonora", "Eres Mi Sueño · Nothing Else Matters · Tú Eres La Razón"],
    ["Locación principal", "Del otro lado de la pantalla"],
    ["Efectos especiales", "Tu ternura"],
    ["Dobles de riesgo", "Ninguno. Todo lo que siento es real."],
    ["Agradecimientos especiales", "A tu paciencia, tus llamadas y tus consejos"],
    ["", "Ningún corazón fue dañado durante la filmación: el amor no tiene que doler para ser verdadero."],
    ["", `© ${new Date().getFullYear()} Tu amor. Todos los derechos reservados (para nosotros).`]
  ];

  const postCreditos = {
    imagen: F.postCreditos,
    etiqueta: "ESCENA POST-CRÉDITOS",
    texto: "Esta historia acaba de ser renovada… y la próxima temporada será en persona.",
    anuncio: "Nueva temporada",
    subtitulo: "Próximamente: juntos, sin pantallas de por medio. ✨",
    sorpresa: "Te amo, Victor ❤"
  };

  // Paquete de $79: solo el memorama de fotos en Juegos
  const arcades = ["memory"];

  return { pareja: P, fotos: F, media: M, acceso, notificacion, sitio, temporadas, extras, final, creditos, postCreditos, arcades };
})();
