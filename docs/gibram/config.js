/* =====================================================================
   TEMPORADAS DE NOSOTROS — Para Gibram
   Paquete Nuestro Capítulo ($79): 4 películas, 1 serie (3 episodios), 1 juego (memorama).
   Envía: no se dio (se usa "Quien te ama"). Recibe: Gibram. Aniversario: no aplica.
   Historia (tal cual, en la película 1): "Tantos recuerdos y cosas bonitas que pasamos,
   que sea más fuerte nuestro amor. Te amo como a nadie y eres el amor de mi vida."
   El resto sale de sus fotos y videos (alberca, fiestas, salidas, familia, el dibujito de
   los "pollitos nalgones") + sentimientos, agradecimientos y metas, sin inventar fechas ni lugares.
   Contraseña: gibran. Canciones del cliente recortadas poco antes del clímax.
   25 fotos y 5 videos del cliente (assets/fotos/v = foto completa sobre fondo difuminado) +
   14 animaciones hechas para este pedido + clips de stock verticales.
   ===================================================================== */
window.TDN = (function () {

  /* 1. DATOS */
  const P = {
    nombreA: "Quien te ama",
    nombreB: "Gibram",
    apodos: ["mi amor"],
    fechaInicio: "",
    aniosManual: 1,
    ciudad: "",
    primeraCita: "",
    cancion: "Te Amo Para Siempre",
    artista: "",
    viajes: [],
    dificiles: [],
    anecdota: "",
    culpableAnecdota: 0,
    gustosB: ["Tu sonrisa", "Tus abrazos", "Tus caras chistosas"],
    suenos: ["Seguir creando recuerdos juntos", "Viajar de tu mano", "Construir un hogar contigo"],
    mensajeFinal: "Tantos recuerdos y cosas bonitas que pasamos… y los que nos faltan. Te amo como a nadie, Gibram. Eres el amor de mi vida. ❤"
  };
  P.anioInicio = 2026;
  P.anios = P.aniosManual || 1;
  P.fechaCodigo = "";
  P.apodo = P.apodos[0];

  /* 2. FOTOS */
  const fo = (n) => "assets/fotos/" + n + ".webp?v=1";
  const F = {
    hero: "assets/fotos/hero.webp?v=1",
    perfilB: fo("perfil-gibram"),
    perfilPareja: fo("perfil-pareja"),
    // t0..t5 también son las cartas del memorama de fotos
    t0: fo("p02"), t1: fo("p18"), t2: fo("p05"),
    t3: fo("p21"), t4: fo("p04"), t5: fo("p23"),
    t6: fo("p19"), t7: fo("p15"),
    final: fo("p03"),
    puzzle: fo("p02"),
    puzzle2: "",
    postCreditos: "assets/video/v/teamo.webp?v=1"
  };

  /* 3. AUDIO / VIDEO (cada canción empieza poco antes de su clímax) */
  const M = {
    intro: "assets/audio/intro.mp3",
    temporadas: [
      "assets/audio/te-amo-para-siempre.mp3",
      "assets/audio/ojitos-lindos.mp3",
      "assets/audio/amor-a-la-antigua.mp3",
      "assets/audio/ayayay.mp3",
      "assets/audio/te-vi-venir.mp3"
    ],
    canciones: [
      "Te Amo Para Siempre",
      "Ojitos Lindos · Bad Bunny ft. Bomba Estéreo",
      "Amor a la Antigua · Mia Salinas",
      "AYAYAY · Jorge Cuéllar",
      "Te Vi Venir · Sin Bandera"
    ],
    musica: "",
    videoFinal: "assets/video/v/continuara.mp4?v=1",
    audioRemitente: ""
  };

  /* 4. ACCESO Y NOTIFICACIÓN */
  const acceso = {
    demo: false,
    cualquierClave: false,
    password: "gibran",
    pistaPassword: "Tu nombre",
    estreno: ""
  };

  const notificacion = { whatsapp: "525518059055", email: "", endpoint: "" };

  const sitio = {
    url: new URL("./", location.href).href,
    coincidencia: 100,
    clasificacion: "TP",
    clasificacionTexto: "El amor de mi vida",
    heroTag: "EL AMOR DE MI VIDA",
    heroTop: "N.º 1 en mi corazón",
    sinopsis: `Tantos recuerdos y cosas bonitas que pasamos… y todos los que nos faltan. ` +
              `4 películas y 1 serie originales para ${P.nombreB}.`,
    estrenoTexto: `4 películas y 1 serie originales, solo para ti`,
    generos: ["Romance", "Recuerdos bonitos", "Basada en una historia real"],
    filaRecomendada: "Para Gibram, el amor de mi vida"
  };

  /* 5. PELÍCULAS Y SERIES */
  // V(n): animación o clip vertical en assets/video/v/ · Fv(n): foto completa en assets/fotos/v/
  const V = (n, ...t) => ({ img: "assets/video/v/" + n + ".mp4?v=1", poster: "assets/video/v/" + n + ".webp?v=1", texto: t });
  const Fv = (n, ...t) => ({ img: "assets/fotos/v/" + n + ".webp?v=1", texto: t });
  const son = (i) => ({ musica: M.temporadas[i], cancion: M.canciones[i] });
  const cred = (...extra) => [["Protagonizada por", `${P.nombreB} y yo`], ...extra, ["Dirección", "El amor que te tengo"]];

  const temporadas = [
    /* =================== PELÍCULAS =================== */
    {
      num: 0, tipo: "pelicula", titulo: "El Amor de Mi Vida", anio: 2026, clasificacion: "TP",
      imagen: F.t1, ...son(0), top10: true,
      sinopsis: "Lo que siento por ti, contado como una película. Basada en una historia real: la nuestra.",
      creditos: cred(["Guion", "Mi corazón"], ["Banda sonora", M.canciones[0]]),
      episodios: [{
        titulo: "El Amor de Mi Vida", duracion: 130,
        descripcion: "Todo lo que siento por ti.",
        escenas: [
          V("titulo", "Hay cosas que quiero decirte,", "y hoy te las digo como una película."),
          Fv("p18", "Tantos recuerdos y cosas bonitas", "que pasamos…"),
          V("masfuerte", "…que sea más fuerte", "nuestro amor."),
          Fv("p23", "Te amo como a nadie…", ""),
          V("amorvida", "…y eres el amor de mi vida.", ""),
          V("c-collage", "Mira todo lo que hemos vivido juntos.", "Y apenas vamos empezando."),
          Fv("p21", "Cada foto contigo", "es un pedacito de mi felicidad."),
          Fv("p17", "Tus abrazos", "son mi lugar favorito."),
          Fv("p22", "Contigo, hasta en un lugar lleno de gente", "siento que solo existimos tú y yo."),
          Fv("p19", "Y eres, para siempre,", "el amor de mi vida. ❤")
        ],
        recompensa: "Cupón: un abrazo largo, de esos que no se sueltan 🤗"
      }]
    },
    {
      num: 1, tipo: "pelicula", titulo: "Tantos Recuerdos Bonitos", anio: 2026, clasificacion: "TP",
      imagen: F.t4, ...son(1), top10: true,
      sinopsis: "Sol, alberca, fiestas y risas. Una película hecha de nuestros mejores momentos.",
      creditos: cred(["Locaciones", "Todos los lugares donde fuimos felices"], ["Banda sonora", M.canciones[1]]),
      episodios: [{
        titulo: "Tantos Recuerdos Bonitos", duracion: 116,
        descripcion: "Nuestros mejores momentos.",
        escenas: [
          V("recuerdos", "Tantos recuerdos", "y cosas bonitas que pasamos…"),
          Fv("p04", "Días de sol y alberca,", "riéndonos de todo."),
          Fv("p09", "Noches en el agua", "bajo luces de colores."),
          Fv("p11", "Presumiendo músculos…", "y ya sabemos quién gana 💪"),
          Fv("p14", "Brindar contigo", "siempre sabe mejor."),
          V("c-fiesta", "Fiestas, gritos y bailes", "con los amigos."),
          Fv("p13", "Noches de fiesta", "con la mejor compañía: tú."),
          V("c-escaleras", "Contigo hasta unas escaleras", "se vuelven aventura."),
          Fv("p20", "Tardes bajo el cielo,", "tú y yo."),
          Fv("p06", "Cualquier lugar es bonito", "si estás tú. ❤")
        ],
        recompensa: "Cupón: un día de alberca y sol, tú y yo ☀️"
      }]
    },
    {
      num: 2, tipo: "pelicula", titulo: "Gracias Por Llegar", anio: 2026, clasificacion: "TP",
      imagen: F.t2, ...son(2), top10: true,
      sinopsis: "Una película para darte las gracias por todo lo que eres y todo lo que me das.",
      creditos: cred(["Guion", "Un corazón agradecido"], ["Banda sonora", M.canciones[2]]),
      episodios: [{
        titulo: "Gracias Por Llegar", duracion: 94,
        descripcion: "Todo lo que quiero agradecerte.",
        escenas: [
          V("gracias", "Hay cosas que no te digo", "tan seguido como debería…"),
          Fv("p05", "Gracias por cada sonrisa", "que me regalas."),
          Fv("p25", "Gracias por los momentos en familia", "y por hacerme sentir en casa."),
          Fv("p08", "Gracias por celebrar conmigo", "cada momento."),
          V("c-cumple", "Celebrarte", "es de mis cosas favoritas."),
          Fv("p15", "Gracias por abrazarme así,", "como si nada más importara."),
          Fv("p12", "Gracias por las salidas,", "las risas y la paciencia."),
          Fv("p07", "Gracias por elegirme", "todos los días."),
          Fv("p03", "Gracias por llegar a mi vida, Gibram.", "Eres mi regalo más bonito. 🙏")
        ],
        recompensa: "Cupón: un día entero de consentirte, tú mandas 👑"
      }]
    },
    {
      num: 3, tipo: "pelicula", titulo: "Como a Nadie", anio: 2026, clasificacion: "TP",
      imagen: F.t6, ...son(3), top10: true,
      sinopsis: "No quiero a nadie más. Todo lo que sueño vivir contigo.",
      creditos: cred(["Producción", "Nuestros sueños"], ["Banda sonora", M.canciones[3]]),
      episodios: [{
        titulo: "Como a Nadie", duracion: 116,
        descripcion: "Nuestras metas y lo que viene.",
        escenas: [
          V("metas", "Todo lo que vamos a lograr", "juntos…"),
          Fv("p01", "Quiero seguir creando", "recuerdos contigo."),
          V("viaje", "Conocer lugares nuevos,", "de tu mano."),
          V("vuelo", "Subirnos a un avión", "y perdernos en otra ciudad."),
          V("hogar", "Construir un hogar", "que sea nuestro."),
          Fv("p24", "Seguir haciendo tonterías juntos,", "sin pena."),
          V("c-baile", "Que nunca nos falte bailar,", "aunque sea en la sala."),
          V("esc11", "Ver muchos atardeceres", "a tu lado."),
          Fv("p02", "Crecer juntos", "y apoyarnos en todo."),
          V("siempre", "Porque yo no quiero a nadie más.", "Tú y yo, para siempre.")
        ],
        recompensa: "Cupón: planear juntos nuestro próximo viaje ✈️"
      }]
    },

    /* =================== SERIE =================== */
    {
      num: 4, tipo: "serie", titulo: "Te Vi Venir", anio: 2026, clasificacion: "TP",
      imagen: F.t3, ...son(4), top10: true,
      sinopsis: "Te vi venir, abrí mi corazón y te quedaste. Una serie corta sobre nosotros.",
      creditos: cred(["Guion", "Escrito con todo mi amor"], ["Banda sonora", M.canciones[4]]),
      episodios: [
        {
          titulo: "Te Vi Venir", duracion: 70,
          descripcion: "Cuando llegaste a mi vida.",
          escenas: [
            V("tevivenir", "Te vi venir…", "y te quedaste en mi corazón."),
            V("n09", "No sabía", "que ibas a cambiarlo todo."),
            V("esc04", "Un mensaje, una plática…", "y ya no quise soltarte."),
            Fv("p10", "Abrí mi corazón", "para que tú pasaras."),
            Fv("p17", "Y aquí sigues,", "donde siempre vas a estar. ❤")
          ],
          recompensa: "Cupón: una noche de película, tú escoges cuál 🍿"
        },
        {
          titulo: "Pollitos Nalgones", duracion: 70,
          descripcion: "Lo divertido de ser nosotros.",
          escenas: [
            V("pollitos", "Así somos nosotros…", "dos pollitos nalgones 🐣"),
            Fv("p16", "Hasta nuestra historia tiene dibujito:", "los pollitos nalgones."),
            V("pizza", "Comer rico contigo", "es el plan perfecto."),
            Fv("p24", "Tus caras chistosas", "son mis favoritas."),
            V("vinilo", "Nuestra música, nuestras risas,", "nuestro mundo.")
          ],
          recompensa: "Cupón: una cita de comida, tú eliges el lugar 🍕"
        },
        {
          titulo: "Para Siempre", duracion: 72,
          descripcion: "Lo que viene para nosotros.",
          escenas: [
            V("ciudad", "De noche, de día,", "donde sea, contigo."),
            V("comonadie", "Te amo", "como a nadie."),
            Fv("p15", "Eres el amor", "de mi vida."),
            V("continuara", "Esta historia continúa…", ""),
            V("teamo", "Te amo, Gibram. ✨", "Ahora te toca a ti: ve a El Final. ❤")
          ],
          recompensa: "Ya puedes ver: EL FINAL 🔴"
        }
      ]
    }
  ];

  /* 6. DETRÁS DE CÁMARAS */
  const extras = [
    { titulo: "Casting", img: fo("p03"), texto: "El papel principal siempre fue tuyo, Gibram." },
    { titulo: "Locaciones", img: fo("p04"), texto: "La alberca, las fiestas, las salidas: todos los lugares donde fuimos felices." },
    { titulo: "Banda sonora", img: fo("p21"), texto: M.canciones.join(" · ") },
    { titulo: "Escenas eliminadas", img: "assets/video/v/pollitos.webp?v=1", texto: "Los pollitos nalgones merecen su propia película. Próximamente. 🐣" }
  ];

  /* 7. TEMPORADA FINAL */
  const final = {
    titulo: "El Final: Tu Turno",
    sinopsis: `Después de 4 películas y 1 serie, la historia sigue. En este final, tú escribes el siguiente capítulo.`,
    imagen: F.final,
    preguntas: [
      "¿Cuál es tu película o serie favorita de este regalo y por qué?",
      "¿Cuál es tu recuerdo favorito de nosotros?",
      "¿Qué es lo que más te gusta de estar conmigo?",
      "¿Qué sueño te gustaría que cumpliéramos juntos?",
      "Escribe algo que nunca me hayas dicho."
    ],
    carta: (r) =>
`Para Gibram, el amor de mi vida:

Llegaste al final del catálogo, pero no de nuestra historia.

Dices que tu título favorito es "${r[0]}". El mío es cualquiera en el que sales tú.

Tu recuerdo favorito de nosotros: ${r[1]}. Prometo que vamos a hacer muchos más.

Lo que más te gusta de estar conmigo: ${r[2]}. A mí me gusta todo de estar contigo.

Y el sueño que quieres cumplir: ${r[3]}. Cuenta conmigo, lo vamos a lograr juntos.

${P.mensajeFinal}

Con todo mi amor,
${P.nombreA}`
  };

  /* 8. CRÉDITOS Y POST-CRÉDITOS */
  const creditos = [
    ["Una producción original de", P.nombreA],
    ["Protagonizada por", "Gibram, el amor de mi vida"],
    ["Dirección", "El amor que te tengo"],
    ["Guion", "Tantos recuerdos y cosas bonitas que pasamos"],
    ["Banda sonora", M.canciones.join(" · ")],
    ["Locaciones", "Todos los lugares donde fuimos felices"],
    ["Efectos especiales", "Tu sonrisa"],
    ["Mascotas oficiales", "Los pollitos nalgones 🐣"],
    ["Dobles de riesgo", "Ninguno. Todo lo que siento es real."],
    ["Agradecimientos especiales", "A ti, Gibram, por llegar a mi vida"],
    ["", "Ningún corazón fue dañado durante la filmación de estas películas y series."],
    ["", `© ${new Date().getFullYear()} Para Gibram. Todos los derechos reservados (para nosotros).`]
  ];

  const postCreditos = {
    imagen: F.postCreditos,
    etiqueta: "ESCENA POST-CRÉDITOS",
    texto: "Esta historia acaba de ser renovada… para siempre.",
    anuncio: "Nueva temporada",
    subtitulo: "Próximamente: más recuerdos, más viajes y muchos abrazos más. ✨",
    sorpresa: "Te amo como a nadie, Gibram ❤"
  };

  // Paquete de $79: solo el memorama de fotos en Juegos
  const arcades = ["memory"];

  return { pareja: P, fotos: F, media: M, acceso, notificacion, sitio, temporadas, extras, final, creditos, postCreditos, arcades };
})();
