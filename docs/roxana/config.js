/* =====================================================================
   TEMPORADAS DE NOSOTROS — Para Roxana (11 meses juntos)
   Paquete Nuestro Capítulo ($79): 4 películas, 1 serie (3 episodios), 1 juego (memorama).
   Envía: n/a (→ "Quien te ama"). Recibe: Roxana. Aniversario: n/a. Contraseña: roxana.
   Historia del cliente: tal cual en la película 0. Se conocieron en el trabajo.
   29 fotos + 1 video del cliente (assets/fotos/v y assets/video/v/nosotros.mp4, sin audio),
   13 animaciones hechas para este pedido + clips de stock verticales.
   Canciones: Regalo de Dios, Vibra Perfecta, Desde Que Llegaste (cliente, cortadas en el clímax)
   + Can't Help Falling in Love (Elvis) y Just the Way You Are (Bruno Mars) del proyecto original.
   ===================================================================== */
window.TDN = (function () {

  /* 1. DATOS */
  const P = {
    nombreA: "Quien te ama",
    nombreB: "Roxana",
    apodos: ["mi amor", "mi regalo de Dios"],
    fechaInicio: "",
    aniosManual: 1,
    ciudad: "el trabajo",
    primeraCita: "",
    cancion: "Regalo de Dios",
    artista: "Julión Álvarez",
    viajes: [],
    dificiles: [],
    anecdota: "",
    culpableAnecdota: 0,
    gustosB: ["Tu sonrisa", "Tus chamorros 😏", "Cómo me haces sentir en casa"],
    suenos: ["Cumplir muchos meses y muchos años más juntos", "Seguir paseando y conociendo lugares contigo", "Construir juntos todo lo que soñamos"],
    mensajeFinal: "Nos caímos mal a primera vista, y mira ahora: 11 meses después, no me imagino la vida sin ti. Te amo, Roxana. ❤"
  };
  P.anioInicio = 2026;
  P.anios = P.aniosManual || 1;
  P.fechaCodigo = "";
  P.apodo = P.apodos[0];

  /* 2. FOTOS */
  const fo = (n) => "assets/fotos/" + n + ".webp?v=1";
  const F = {
    hero: "assets/fotos/hero.webp?v=1",
    perfilB: fo("perfil-roxana"),
    perfilPareja: fo("perfil-pareja"),
    // t0..t5 también son las cartas del memorama de fotos
    t0: fo("p08"), t1: fo("p24"), t2: fo("p01"),
    t3: fo("p18"), t4: fo("p27"), t5: fo("p19"),
    t6: fo("p22"), t7: fo("p15"),
    final: fo("p24"),
    puzzle: fo("p08"),
    puzzle2: "",
    postCreditos: "assets/video/v/teamo.webp?v=1"
  };

  /* 3. AUDIO / VIDEO (cada canción empieza en su clímax) */
  const M = {
    intro: "assets/audio/intro.mp3",
    temporadas: [
      "assets/audio/regalo-de-dios.mp3",
      "assets/audio/vibra-perfecta.mp3",
      "assets/audio/cant-help-a.mp3",
      "assets/audio/just-the-way-a.mp3",
      "assets/audio/desde-que-llegaste.mp3"
    ],
    canciones: [
      "Regalo de Dios · Julión Álvarez",
      "Vibra Perfecta · Julión Álvarez",
      "Can't Help Falling in Love · Elvis Presley",
      "Just the Way You Are · Bruno Mars",
      "Desde Que Llegaste · Reyli Barba"
    ],
    musica: "",
    videoFinal: "assets/video/v/continuara.mp4?v=1",
    audioRemitente: ""
  };

  /* 4. ACCESO Y NOTIFICACIÓN */
  const acceso = {
    demo: false,
    cualquierClave: false,
    password: "roxana",
    pistaPassword: "Tu nombre",
    estreno: ""
  };

  const notificacion = { whatsapp: "529221066819", email: "", endpoint: "" };

  const sitio = {
    url: new URL("./", location.href).href,
    coincidencia: 100,
    clasificacion: "TP",
    clasificacionTexto: "11 meses juntos",
    heroTag: "11 MESES JUNTOS",
    heroTop: "N.º 1 en mi corazón",
    sinopsis: `Nos conocimos en el trabajo y nos caímos mal a primera vista… y mira ahora. ` +
              `4 películas y 1 serie de nuestra historia, para ${P.nombreB}.`,
    estrenoTexto: `4 películas y 1 serie por nuestros 11 meses, solo para ti`,
    generos: ["Romance", "Comedia romántica", "Basada en una historia real"],
    filaRecomendada: "Para Roxana, mi regalo de Dios"
  };

  /* 5. PELÍCULAS Y SERIES */
  // V(n): animación o clip vertical en assets/video/v/ · Fv(n): foto completa en assets/fotos/v/
  const V = (n, ...t) => ({ img: "assets/video/v/" + n + ".mp4?v=" + (n=="beso"?2:1), poster: "assets/video/v/" + n + ".webp?v=" + (n=="beso"?2:1), texto: t });
  const Fv = (n, ...t) => ({ img: "assets/fotos/v/" + n + ".webp?v=" + (n=="beso"?2:1), texto: t });
  const son = (i) => ({ musica: M.temporadas[i], cancion: M.canciones[i] });
  const cred = (...extra) => [["Protagonizada por", `${P.nombreB} y quien te ama`], ...extra, ["Dirección", "Quien te ama"]];

  const temporadas = [
    /* =================== PELÍCULAS =================== */
    {
      num: 0, tipo: "pelicula", titulo: "Nos Caímos Mal… y Mira Ahora", anio: 2026, clasificacion: "TP",
      imagen: F.t0, ...son(0), top10: true,
      sinopsis: "Nuestra historia, tal como pasó: del trabajo a un beso que nunca olvidaremos. Basada en una historia real.",
      creditos: cred(["Guion", "Nuestra historia, palabra por palabra"], ["Banda sonora", M.canciones[0]]),
      episodios: [{
        titulo: "Nos Caímos Mal… y Mira Ahora", duracion: 140,
        descripcion: "Cómo empezó todo, contado por nosotros.",
        escenas: [
          V("titulo", "Esta es nuestra historia,", "tal como pasó."),
          Fv("p02", "Nos conocimos en el trabajo,", "nos caímos mal a primera vista, jaja,"),
          V("platicar", "y de la nada", "empezamos a platicar."),
          Fv("p13", "De ella, me llamaron la atención sus chamorros,", "y fue a partir de ahí que comenzamos a hablar y a llevarnos."),
          Fv("p20", "Hasta el punto de darnos", "un primer beso de piquito"),
          V("beso", "y después", "uno más apasionado."),
          Fv("p21", "Terminamos un día,", "pero al siguiente no pudimos aguantar estar frente a frente,"),
          V("inolvidable", "y un beso que nunca olvidaremos", "nos unió aún más."),
          Fv("p24", "Y desde entonces estamos aquí,", "cumpliendo 11 meses juntos."),
          Fv("p08", "Gracias por llegar a mi vida, Roxana.", "Eres mi regalo de Dios. ❤")
        ],
        recompensa: "Cupón: una cita donde tú eliges todo 🌹"
      }]
    },
    {
      num: 1, tipo: "pelicula", titulo: "Una Vibra Perfecta", anio: 2026, clasificacion: "TP",
      imagen: F.t2, ...son(1), top10: true,
      sinopsis: "Lo que siento desde que estás conmigo: tu mano y mi mano, la pieza correcta.",
      creditos: cred(["Guion", "Lo que siento por ti"], ["Banda sonora", M.canciones[1]]),
      episodios: [{
        titulo: "Una Vibra Perfecta", duracion: 116,
        descripcion: "Todo lo que siento cuando estoy contigo.",
        escenas: [
          V("vibra", "Desde que estás conmigo", "todo se siente diferente."),
          Fv("p01", "Contigo los días", "tienen otro color."),
          V("n54", "Tu mano y mi mano", "encajan perfecto."),
          Fv("p05", "Me encanta", "tu sonrisa."),
          Fv("p09", "Y cómo me miras", "cuando nadie nos ve."),
          V("cafe", "Me encanta platicar contigo", "de todo y de nada."),
          Fv("p14", "Contigo hasta lo más sencillo", "se vuelve especial."),
          Fv("p11", "Eres mi lugar tranquilo", "después de un día pesado."),
          V("olas", "A tu lado", "me siento en paz."),
          Fv("p15", "Contigo todo tiene sentido.", "Eres mi vibra perfecta. ✨")
        ],
        recompensa: "Cupón: un abrazo largo, sin prisa 🤗"
      }]
    },
    {
      num: 2, tipo: "pelicula", titulo: "No Pude Evitar Enamorarme", anio: 2026, clasificacion: "TP",
      imagen: F.t5, ...son(2), top10: true,
      sinopsis: "Empezamos cayéndonos mal. No pude evitarlo: terminé enamorándome de ti.",
      creditos: cred(["Guion", "Un corazón que no pudo resistirse"], ["Banda sonora", M.canciones[2]]),
      episodios: [{
        titulo: "No Pude Evitar Enamorarme", duracion: 116,
        descripcion: "De caernos mal a no poder estar lejos.",
        escenas: [
          V("malcaer", "Quién iba a decir", "que esto terminaría así…"),
          Fv("p17", "Entre turnos, chalecos y pendientes,", "apareciste tú."),
          V("primera-cita", "Poco a poco", "me ganaste el corazón."),
          Fv("p06", "Cada plática", "me acercaba más a ti."),
          Fv("p12", "Y un día me di cuenta", "de que ya no quería estar sin ti."),
          V("esc03", "No lo planeé,", "simplemente pasó."),
          Fv("p03", "Me enamoré de ti", "sin darme cuenta."),
          V("n73", "Y aunque un día nos alejamos,", "el corazón no nos dejó."),
          Fv("p22", "Contigo aprendí", "que el amor llega solito."),
          V("teamo", "No pude evitarlo:", "me enamoré de ti. ❤")
        ],
        recompensa: "Cupón: una cena, yo invito 🍽️"
      }]
    },
    {
      num: 3, tipo: "pelicula", titulo: "Lo Mejor Está Por Venir", anio: 2026, clasificacion: "TP",
      imagen: F.t3, ...son(3), top10: true,
      sinopsis: "11 meses son apenas el comienzo. Esto es lo que sueño vivir contigo.",
      creditos: cred(["Guion", "Nuestros sueños"], ["Banda sonora", M.canciones[3]]),
      episodios: [{
        titulo: "Lo Mejor Está Por Venir", duracion: 104,
        descripcion: "Lo que sueño vivir a tu lado.",
        escenas: [
          V("futuro", "Esto apenas", "comienza."),
          Fv("p18", "Quiero muchos paseos más", "contigo de la mano."),
          V("playa", "Ver el mar", "a tu lado."),
          Fv("p23", "Conocer juntos", "nuevos lugares."),
          V("foto-viaje", "Seguir llenando el celular", "de fotos de los dos."),
          Fv("p16", "Cumplir juntos", "cada meta que nos propongamos."),
          V("esc08", "Caminar contigo", "en las buenas y en las malas."),
          Fv("p29", "Celebrar muchos meses", "y muchos años más."),
          V("atardecer", "Y que nunca nos falten", "las ganas de estar juntos."),
          Fv("p25", "Así como eres,", "eres perfecta para mí. ❤")
        ],
        recompensa: "Cupón: un paseo a donde tú quieras 🌊"
      }]
    },

    /* =================== SERIE =================== */
    {
      num: 4, tipo: "serie", titulo: "Desde Que Llegaste", anio: 2026, clasificacion: "TP",
      imagen: F.t1, ...son(4), top10: true,
      sinopsis: "Del trabajo al corazón: 11 meses juntos en una serie corta sobre nosotros.",
      creditos: cred(["Guion", "Escrito con todo mi amor"], ["Banda sonora", M.canciones[4]]),
      episodios: [
        {
          titulo: "Del Trabajo al Corazón", duracion: 70,
          descripcion: "Donde todo empezó.",
          escenas: [
            V("trabajo", "Todo empezó", "en el trabajo."),
            Fv("p02", "Compañeros de turno…", "quién lo diría."),
            Fv("p13", "Hasta la comida", "sabía mejor contigo."),
            Fv("p17", "Y ese chaleco", "nunca se vio tan bonito."),
            Fv("p20", "Del trabajo", "directo al corazón. ❤")
          ],
          recompensa: "Cupón: un desayuno juntos antes del trabajo ☕"
        },
        {
          titulo: "Nuestros Paseos", duracion: 70,
          descripcion: "Los lugares donde fuimos felices.",
          escenas: [
            V("nosotros", "Nuestros momentos", "favoritos."),
            Fv("p04", "Contigo me atrevo", "hasta con una serpiente. 🐍"),
            Fv("p07", "Cada salida contigo", "es una aventura."),
            Fv("p10", "Sol, risas", "y tú a mi lado."),
            Fv("p19", "Mis fotos favoritas", "siempre son contigo."),
            Fv("p28", "Y las que faltan", "por tomar. 📸")
          ],
          recompensa: "Cupón: un paseo sorpresa 🚗"
        },
        {
          titulo: "Once Meses", duracion: 72,
          descripcion: "El capítulo que estamos viviendo.",
          escenas: [
            V("once", "11 meses", "juntos."),
            Fv("p27", "11 meses de abrazos,", "de risas y de besos."),
            Fv("p26", "Desde que llegaste", "soy más feliz."),
            V("regalo", "Eres mi regalo de Dios,", "destinado para mí."),
            Fv("p24", "Feliz 11 meses, Roxana.", "Te amo. ❤ Ahora ve a El Final.")
          ],
          recompensa: "Ya puedes ver: EL FINAL 🔴"
        }
      ]
    }
  ];

  /* 6. DETRÁS DE CÁMARAS */
  const extras = [
    { titulo: "Casting", img: fo("p08"), texto: "El papel principal siempre fue tuyo, Roxana." },
    { titulo: "Locación", img: fo("p02"), texto: "Todo empezó en el trabajo. Nos caímos mal a primera vista… jaja." },
    { titulo: "Banda sonora", img: fo("p18"), texto: M.canciones.join(" · ") },
    { titulo: "Escenas eliminadas", img: fo("p27"), texto: "El día que terminamos. Al día siguiente un beso lo arregló todo. ✨" }
  ];

  /* 7. TEMPORADA FINAL */
  const final = {
    titulo: "El Final: Tu Turno",
    sinopsis: `Después de 4 películas y 1 serie, la historia sigue. En este final, tú escribes el siguiente capítulo.`,
    imagen: F.final,
    preguntas: [
      "¿Cuál es tu película o serie favorita de este regalo y por qué?",
      "¿Qué pensaste de mí la primera vez que me viste en el trabajo?",
      "¿Cuál es tu recuerdo favorito de estos 11 meses?",
      "¿Qué te gustaría que hiciéramos juntos este año?",
      "Escribe algo que nunca me hayas dicho."
    ],
    carta: (r) =>
`Para Roxana:

Llegaste al final del catálogo, pero no de nuestra historia.

Dices que tu título favorito es "${r[0]}". El mío es cualquiera en el que sales tú.

La primera vez que me viste pensaste: ${r[1]}. Y mira ahora, jaja.

Tu recuerdo favorito de estos 11 meses: ${r[2]}. Prometo que vamos a hacer muchos más.

Y lo que quieres que hagamos juntos: ${r[3]}. Cuenta conmigo.

${P.mensajeFinal}

Con todo mi amor,
Quien te ama`
  };

  /* 8. CRÉDITOS Y POST-CRÉDITOS */
  const creditos = [
    ["Una producción original de", "Quien te ama"],
    ["Protagonizada por", "Roxana"],
    ["Dirección", "Quien te ama"],
    ["Guion", "Nos caímos mal a primera vista… y mira ahora"],
    ["Banda sonora", M.canciones.join(" · ")],
    ["Locaciones", "El trabajo, y todos los lugares donde fuimos felices"],
    ["Efectos especiales", "Un beso que nunca olvidaremos"],
    ["Vestuario", "Chalecos de trabajo"],
    ["Dobles de riesgo", "Ninguno. Todo lo que sentimos es real."],
    ["Agradecimientos especiales", "A ti, Roxana, por llegar a mi vida"],
    ["", "Ningún corazón fue dañado durante la filmación de estas películas y series."],
    ["", `© ${new Date().getFullYear()} Para Roxana. Todos los derechos reservados (para nosotros).`]
  ];

  const postCreditos = {
    imagen: F.postCreditos,
    etiqueta: "ESCENA POST-CRÉDITOS",
    texto: "Esta historia acaba de ser renovada… por muchos meses y años más.",
    anuncio: "Nueva temporada",
    subtitulo: "Próximamente: nuestro primer año juntos. ✨",
    sorpresa: "¡Feliz 11 meses, Roxana! Te amo ❤"
  };

  // Paquete de $79: solo el memorama de fotos en Juegos
  const arcades = ["memory"];

  return { pareja: P, fotos: F, media: M, acceso, notificacion, sitio, temporadas, extras, final, creditos, postCreditos, arcades };
})();
