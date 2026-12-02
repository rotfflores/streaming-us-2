/* =====================================================================
   TEMPORADAS DE NOSOTROS — Para Abril Andrea
   Paquete Nuestro Capítulo ($79): 4 películas, 1 serie (3 episodios), 1 juego (memorama).
   Envía: n/a (→ "Quien te ama"). Recibe: Abril Andrea. Aniversario: n/a. Contraseña: abril.
   Historia del cliente: tal cual en la película 0.
   22 fotos del cliente (assets/fotos/v; p11-p12 recortadas de un recuerdo de Facebook,
   p22 con la frase "Tu sonrisa le da color a mis días" que pidió el cliente) + 2 videos
   (concierto, besito; sin audio) + 16 animaciones hechas para este pedido + clips de stock.
   Canciones: Colgando en tus manos (cliente, principal, desde el clímax) + Can't Help Falling
   in Love, Just the Way You Are, Your Song y Lover del proyecto original.
   ===================================================================== */
window.TDN = (function () {

  /* 1. DATOS */
  const P = {
    nombreA: "Quien te ama",
    nombreB: "Abril Andrea",
    apodos: ["mi amor", "mi maravillosa mujer"],
    fechaInicio: "",
    aniosManual: 1,
    ciudad: "Monterrey",
    primeraCita: "",
    cancion: "Colgando en tus manos",
    artista: "Carlos Baute y Marta Sánchez",
    viajes: [],
    dificiles: [],
    anecdota: "",
    culpableAnecdota: 0,
    gustosB: ["Tu maravillosa sonrisa", "Tu mirada encantadora", "Tus besos"],
    suenos: ["Seguir caminando juntos", "Continuar con una temporada más cada año", "Vivir contigo esta vida y la otra"],
    mensajeFinal: "Encantado de vivir y recrear una escena más cada día de amor a tu lado. Te amo, Abril Andrea. ❤"
  };
  P.anioInicio = 2025;
  P.anios = P.aniosManual || 1;
  P.fechaCodigo = "";
  P.apodo = P.apodos[0];

  /* 2. FOTOS */
  const fo = (n) => "assets/fotos/" + n + ".webp?v=1";
  const F = {
    hero: "assets/fotos/hero.webp?v=1",
    perfilB: fo("perfil-abril"),
    perfilPareja: fo("perfil-pareja"),
    // t0..t5 también son las cartas del memorama de fotos
    t0: fo("p01"), t1: fo("p07"), t2: fo("p06"),
    t3: fo("p22"), t4: fo("p19"), t5: fo("p17"),
    t6: fo("p09"), t7: fo("p02"),
    final: fo("p21"),
    puzzle: fo("p01"),
    puzzle2: "",
    postCreditos: "assets/video/v/teamo.webp?v=1"
  };

  /* 3. AUDIO / VIDEO (cada canción empieza en su clímax) */
  const M = {
    intro: "assets/audio/intro.mp3",
    temporadas: [
      "assets/audio/colgando.mp3",
      "assets/audio/cant-help-a.mp3",
      "assets/audio/just-the-way-a.mp3",
      "assets/audio/your-song-a.mp3",
      "assets/audio/lover-a.mp3"
    ],
    canciones: [
      "Colgando en tus manos · Carlos Baute y Marta Sánchez",
      "Can't Help Falling in Love · Elvis Presley",
      "Just the Way You Are · Bruno Mars",
      "Your Song · Elton John",
      "Lover · Taylor Swift"
    ],
    musica: "",
    videoFinal: "assets/video/v/continuara.mp4?v=1",
    audioRemitente: ""
  };

  /* 4. ACCESO Y NOTIFICACIÓN */
  const acceso = {
    demo: false,
    cualquierClave: false,
    password: "abril",
    pistaPassword: "Tu nombre",
    estreno: ""
  };

  const notificacion = { whatsapp: "528127070956", email: "", endpoint: "" };

  const sitio = {
    url: new URL("./", location.href).href,
    coincidencia: 100,
    clasificacion: "TP",
    clasificacionTexto: "Historia de amor",
    heroTag: "NUESTRA HISTORIA",
    heroTop: "N.º 1 en mi corazón",
    sinopsis: `Una historia de amor que comenzó sin darnos cuenta, sin buscarla. ` +
              `4 películas y 1 serie de nuestra historia, para ${P.nombreB}.`,
    estrenoTexto: `4 películas y 1 serie de nuestra historia, solo para ti`,
    generos: ["Romance", "Drama romántico", "Basada en una historia real"],
    filaRecomendada: "Para Abril Andrea, con todo mi amor"
  };

  /* 5. PELÍCULAS Y SERIES */
  // V(n): animación o clip vertical en assets/video/v/ · Fv(n): foto completa en assets/fotos/v/
  const V = (n, ...t) => ({ img: "assets/video/v/" + n + ".mp4?v=1", poster: "assets/video/v/" + n + ".webp?v=1", texto: t });
  const Fv = (n, ...t) => ({ img: "assets/fotos/v/" + n + ".webp?v=1", texto: t });
  const son = (i) => ({ musica: M.temporadas[i], cancion: M.canciones[i] });
  const cred = (...extra) => [["Protagonizada por", `${P.nombreB} y quien te ama`], ...extra, ["Dirección", "Quien te ama"]];

  const temporadas = [
    /* =================== PELÍCULAS =================== */
    {
      num: 0, tipo: "pelicula", titulo: "Colgando en Tus Manos", anio: 2026, clasificacion: "TP",
      imagen: F.t0, ...son(0), top10: true,
      sinopsis: "Una historia de amor que comenzó sin buscarla. Contada palabra por palabra. Basada en una historia real.",
      creditos: cred(["Guion", "Nuestra historia, palabra por palabra"], ["Banda sonora", M.canciones[0]]),
      episodios: [{
        titulo: "Colgando en Tus Manos", duracion: 150,
        descripcion: "Nuestra historia, contada por mí.",
        escenas: [
          V("titulo", "Una historia de amor que comenzó", "sin darnos cuenta, sin buscarla,"),
          Fv("p12", "pero que ambos terminamos formando", "con mucho amor."),
          Fv("p06", "Besos que dejaron huella", "desde la primera vez que chocaron los labios,"),
          Fv("p09", "una historia con momentos irrepetibles", "que sin dudarlo"),
          V("play", "daría play", "para volver a repetir."),
          Fv("p01", "Caminar juntos y continuar", "con una temporada más,"),
          V("otravida", "una película que sin duda en esta y otra vida", "quisiera volver a vivir."),
          Fv("p22", "Al lado de una maravillosa mujer,", "con una maravillosa sonrisa y una mirada encantadora,"),
          Fv("p21", "formamos juntos una historia", "con momentos inigualables."),
          Fv("p19", "Encantado de vivir y recrear una escena más", "cada día de amor a tu lado. ❤️❤️‍🔥")
        ],
        recompensa: "Cupón: una cita donde tú eliges todo 🌹"
      }]
    },
    {
      num: 1, tipo: "pelicula", titulo: "Besos Que Dejaron Huella", anio: 2026, clasificacion: "TP",
      imagen: F.t2, ...son(1), top10: true,
      sinopsis: "Desde la primera vez que chocaron nuestros labios, supe que esto era especial.",
      creditos: cred(["Guion", "Cada beso tuyo"], ["Banda sonora", M.canciones[1]]),
      episodios: [{
        titulo: "Besos Que Dejaron Huella", duracion: 116,
        descripcion: "Los besos que nunca voy a olvidar.",
        escenas: [
          V("huella", "Hay besos que se olvidan…", "y hay besos que dejan huella."),
          Fv("p06", "Como el primero,", "cuando chocaron nuestros labios."),
          V("besito", "Desde ese día", "no he dejado de pensar en ti."),
          Fv("p04", "Cada beso tuyo", "se queda conmigo."),
          Fv("p09", "Entre luces y chispas,", "solo existimos tú y yo."),
          V("colgando", "Mi corazón está", "colgando en tus manos."),
          Fv("p07", "En cualquier lugar,", "un beso tuyo lo cambia todo."),
          Fv("p21", "Empezar el año", "con un beso tuyo."),
          V("n54", "No pude evitarlo:", "me enamoré de ti."),
          Fv("p17", "Y quiero muchos besos más", "a tu lado. ❤")
        ],
        recompensa: "Cupón: un beso donde y cuando tú quieras 💋"
      }]
    },
    {
      num: 2, tipo: "pelicula", titulo: "Tu Sonrisa Le Da Color a Mis Días", anio: 2026, clasificacion: "TP",
      imagen: F.t3, ...son(2), top10: true,
      sinopsis: "Una maravillosa mujer, con una maravillosa sonrisa y una mirada encantadora.",
      creditos: cred(["Guion", "Tu sonrisa"], ["Banda sonora", M.canciones[2]]),
      episodios: [{
        titulo: "Tu Sonrisa Le Da Color a Mis Días", duracion: 104,
        descripcion: "Todo lo que me encanta de ti.",
        escenas: [
          V("sonrisa", "Tu sonrisa", "le da color a mis días."),
          Fv("p22", "Así, tal como eres,", "eres perfecta para mí."),
          Fv("p13", "Una maravillosa mujer", "con una maravillosa sonrisa."),
          V("mirada", "Y esa mirada tuya", "que me encanta."),
          Fv("p16", "Contigo hasta un paseo sencillo", "se vuelve especial."),
          Fv("p14", "Cada detalle para ti", "lo hago con todo mi amor."),
          V("cafe", "Me encanta platicar contigo", "de todo y de nada."),
          Fv("p18", "Tus ojos, tu risa,", "tu forma de ser."),
          Fv("p02", "Contigo los días", "son más bonitos."),
          V("gracias", "Gracias por regalarme", "tu sonrisa cada día. ✨")
        ],
        recompensa: "Cupón: un día entero para consentirte 😊"
      }]
    },
    {
      num: 3, tipo: "pelicula", titulo: "En Esta y en Otra Vida", anio: 2026, clasificacion: "TP",
      imagen: F.t4, ...son(3), top10: true,
      sinopsis: "Una película que, sin duda, en esta y en otra vida quisiera volver a vivir.",
      creditos: cred(["Guion", "Nuestros sueños"], ["Banda sonora", M.canciones[3]]),
      episodios: [{
        titulo: "En Esta y en Otra Vida", duracion: 100,
        descripcion: "Lo que sueño vivir a tu lado.",
        escenas: [
          V("otravida", "En esta vida y en otra", "te volvería a elegir."),
          Fv("p08", "Quiero seguir caminando", "a tu lado."),
          V("camino", "Paso a paso,", "juntos."),
          Fv("p19", "Empezamos este año juntos,", "y quiero muchos años más contigo."),
          V("nuevo", "Muchos años nuevos", "a tu lado."),
          Fv("p01", "Más mares por recorrer", "de tu mano."),
          V("atardecer", "Atardeceres", "que quiero ver contigo."),
          Fv("p03", "Cumplir juntos", "cada sueño."),
          V("escena", "Y recrear una escena más", "cada día."),
          Fv("p10", "En esta vida y en la otra,", "siempre tú. ❤")
        ],
        recompensa: "Cupón: un paseo a donde tú quieras 🌊"
      }]
    },

    /* =================== SERIE =================== */
    {
      num: 4, tipo: "serie", titulo: "Una Temporada Más", anio: 2026, clasificacion: "TP",
      imagen: F.t1, ...son(4), top10: true,
      sinopsis: "Caminar juntos y continuar con una temporada más: nuestra historia en 3 episodios.",
      creditos: cred(["Guion", "Escrito con todo mi amor"], ["Banda sonora", M.canciones[4]]),
      episodios: [
        {
          titulo: "Donde Todo Empezó", duracion: 70,
          descripcion: "Sin buscarla, llegó nuestra historia.",
          escenas: [
            V("destino", "Todo empezó", "sin buscarlo."),
            Fv("p11", "Fotos de hace un año…", "y mira todo lo que hemos vivido."),
            Fv("p12", "Desde nuestras primeras salidas", "ya se notaba."),
            Fv("p15", "Tu mano en la mía,", "desde entonces."),
            Fv("p10", "Y todas las flores", "que te mereces. 🌹")
          ],
          recompensa: "Cupón: una cena, yo invito 🍽️"
        },
        {
          titulo: "Nuestras Aventuras", duracion: 70,
          descripcion: "Los lugares donde fuimos felices.",
          escenas: [
            V("irrepetibles", "Momentos", "irrepetibles."),
            Fv("p02", "Días de playa", "contigo."),
            Fv("p05", "Jugando como niños", "en el LEGO World Play Day. 🧱"),
            Fv("p08", "Paseos", "que quiero repetir."),
            Fv("p16", "Contigo cualquier lugar", "es una aventura."),
            V("foto-viaje", "Y las fotos", "que faltan por tomar. 📸")
          ],
          recompensa: "Cupón: un paseo sorpresa 🚗"
        },
        {
          titulo: "Una Temporada Más", duracion: 72,
          descripcion: "El capítulo que estamos viviendo.",
          escenas: [
            Fv("p07", "Noches de concierto", "en la Arena Monterrey."),
            V("concierto", "Tú, yo", "y nuestras canciones."),
            Fv("p20", "Recuerdos", "que no se borran."),
            V("temporada", "Caminar juntos y continuar", "una temporada más."),
            Fv("p21", "Te amo, Abril Andrea.", "❤ Ahora ve a El Final.")
          ],
          recompensa: "Ya puedes ver: EL FINAL 🔴"
        }
      ]
    }
  ];

  /* 6. DETRÁS DE CÁMARAS */
  const extras = [
    { titulo: "Casting", img: fo("p22"), texto: "El papel principal siempre fue tuyo: una maravillosa mujer con una maravillosa sonrisa." },
    { titulo: "Locación", img: fo("p07"), texto: "Monterrey, la playa, los paseos… y todos los lugares donde fuimos felices." },
    { titulo: "Banda sonora", img: fo("p01"), texto: M.canciones.join(" · ") },
    { titulo: "Escenas eliminadas", img: fo("p09"), texto: "Ninguna. Cada momento contigo daría play para volver a repetirlo. ✨" }
  ];

  /* 7. TEMPORADA FINAL */
  const final = {
    titulo: "El Final: Tu Turno",
    sinopsis: `Después de 4 películas y 1 serie, la historia sigue. En este final, tú escribes el siguiente capítulo.`,
    imagen: F.final,
    preguntas: [
      "¿Cuál es tu película o serie favorita de este regalo y por qué?",
      "¿Cuál es el beso que más recuerdas?",
      "¿Qué momento nuestro te gustaría volver a repetir?",
      "¿Qué te gustaría que hiciéramos juntos en nuestra próxima temporada?",
      "Escribe algo que nunca me hayas dicho."
    ],
    carta: (r) =>
`Para Abril Andrea:

Llegaste al final del catálogo, pero no de nuestra historia.

Dices que tu título favorito es "${r[0]}". El mío es cualquiera en el que sales tú.

El beso que más recuerdas: ${r[1]}. Yo los recuerdo todos.

Lo que te gustaría volver a repetir: ${r[2]}. Le daría play sin dudarlo.

Y para nuestra próxima temporada: ${r[3]}. Cuenta conmigo.

${P.mensajeFinal}

Con todo mi amor,
Quien te ama`
  };

  /* 8. CRÉDITOS Y POST-CRÉDITOS */
  const creditos = [
    ["Una producción original de", "Quien te ama"],
    ["Protagonizada por", "Abril Andrea"],
    ["Dirección", "Quien te ama"],
    ["Guion", "Una historia de amor que comenzó sin buscarla"],
    ["Banda sonora", M.canciones.join(" · ")],
    ["Locaciones", "Monterrey, la playa y todos los lugares donde fuimos felices"],
    ["Efectos especiales", "Besos que dejaron huella"],
    ["Fotografía", "Tu sonrisa, que le da color a mis días"],
    ["Dobles de riesgo", "Ninguno. Todo lo que sentimos es real."],
    ["Agradecimientos especiales", "A ti, Abril Andrea, por cada escena a tu lado"],
    ["", "Ningún corazón fue dañado durante la filmación de estas películas y series."],
    ["", `© ${new Date().getFullYear()} Para Abril Andrea. Todos los derechos reservados (para nosotros).`]
  ];

  const postCreditos = {
    imagen: F.postCreditos,
    etiqueta: "ESCENA POST-CRÉDITOS",
    texto: "Esta historia acaba de ser renovada… en esta vida y en la otra.",
    anuncio: "Nueva temporada",
    subtitulo: "Próximamente: una escena más, cada día a tu lado. ✨",
    sorpresa: "Te amo, Abril Andrea ❤"
  };

  // Paquete de $79: solo el memorama de fotos en Juegos
  const arcades = ["memory"];

  return { pareja: P, fotos: F, media: M, acceso, notificacion, sitio, temporadas, extras, final, creditos, postCreditos, arcades };
})();
