/* =====================================================================
   TEMPORADAS DE NOSOTROS — Para Mario
   Paquete Nuestro Capítulo ($79): 4 películas, 1 serie (3 episodios), 1 juego (memorama).
   Envía: no indicado (se firma "Tu amor"). Recibe: Mario. Aniversario: no aplica.
   Juntos desde el 14 de octubre de 2020. El 24 de octubre de 2020 despidieron a su
   bebé: se trata con ternura ("nosotros tres"). La historia de la clienta va completa
   en la película 0. El resto sale de esa misma historia (amor, sueños, lágrimas,
   fortaleza, gratitud, futuro), sin inventar fechas ni lugares.
   Contraseña: mario. Canciones de la clienta recortadas poco antes del clímax.
   21 fotos de la clienta (assets/fotos/v = foto completa sobre fondo difuminado) +
   15 animaciones hechas para este pedido + 6 clips de stock verticales.
   ===================================================================== */
window.TDN = (function () {

  /* 1. DATOS */
  const P = {
    nombreA: "Tu amor",
    nombreB: "Mario",
    apodos: ["mi amor"],
    fechaInicio: "2020-10-14",
    aniosManual: 6,
    ciudad: "",
    primeraCita: "14 de octubre de 2020",
    cancion: "Que Me Alcance La Vida",
    artista: "Sin Bandera",
    viajes: [],
    dificiles: [],
    anecdota: "",
    culpableAnecdota: 0,
    gustosB: ["Tu fortaleza", "Tu amor", "Tu forma de cuidarme"],
    suenos: ["Seguir escribiendo nuestra historia", "Cumplir juntos cada sueño", "Llevar siempre a nuestro pequeño en el corazón"],
    mensajeFinal: "Algunas historias no se miden por cuánto duran, sino por cuánto significan. La nuestra siempre tendrá un lugar especial en mi corazón. Te amo, Mario. ❤"
  };
  P.anioInicio = 2020;
  P.anios = P.aniosManual || 1;
  P.fechaCodigo = "";
  P.apodo = P.apodos[0];

  /* 2. FOTOS */
  const fo = (n) => "assets/fotos/" + n + ".webp?v=1";
  const F = {
    hero: "assets/fotos/hero.webp?v=1",
    perfilB: fo("perfil-mario"),
    perfilPareja: fo("perfil-pareja"),
    // t0..t5 también son las cartas del memorama de fotos
    t0: fo("p10"), t1: fo("p05"), t2: fo("p16"),
    t3: fo("p06"), t4: fo("p19"), t5: fo("p07"),
    t6: fo("p17"), t7: fo("p09"),
    final: fo("p21"),
    puzzle: fo("p10"),
    puzzle2: "",
    postCreditos: "assets/video/v/teamo.webp?v=1"
  };

  /* 3. AUDIO / VIDEO (cada canción empieza poco antes de su clímax) */
  const M = {
    intro: "assets/audio/intro.mp3",
    temporadas: [
      "assets/audio/que-me-alcance-la-vida.mp3",
      "assets/audio/photograph.mp3",
      "assets/audio/todo-cambio.mp3",
      "assets/audio/mi-mayor-anhelo.mp3",
      "assets/audio/creo-en-ti.mp3"
    ],
    canciones: [
      "Que Me Alcance La Vida · Sin Bandera",
      "Photograph · Ed Sheeran",
      "Todo Cambió · Camila",
      "Mi Mayor Anhelo · Banda MS",
      "Creo en Ti · Reik"
    ],
    musica: "",
    videoFinal: "assets/video/v/continuara.mp4?v=1",
    audioRemitente: ""
  };

  /* 4. ACCESO Y NOTIFICACIÓN */
  const acceso = {
    demo: false,
    cualquierClave: false,
    password: "mario",
    pistaPassword: "Tu nombre",
    estreno: ""
  };

  const notificacion = { whatsapp: "526461624503", email: "", endpoint: "" };

  const sitio = {
    url: new URL("./", location.href).href,
    coincidencia: 100,
    clasificacion: "TP",
    clasificacionTexto: "Basada en una historia real",
    heroTag: "NOSOTROS TRES",
    heroTop: "N.º 1 en mi corazón",
    sinopsis: `Una historia que empezó el 14 de octubre de 2020 y que no se mide por cuánto dura, sino por cuánto significa. ` +
              `4 películas y 1 serie originales para ti, ${P.nombreB}.`,
    estrenoTexto: `4 películas y 1 serie originales, solo para ti`,
    generos: ["Romance", "Drama", "Basada en una historia real"],
    filaRecomendada: "Para Mario, con todo mi amor"
  };

  /* 5. PELÍCULAS Y SERIES */
  // V(n): animación o clip vertical en assets/video/v/ · Fv(n): foto completa en assets/fotos/v/
  const V = (n, ...t) => ({ img: "assets/video/v/" + n + ".mp4?v=1", poster: "assets/video/v/" + n + ".webp?v=1", texto: t });
  const Fv = (n, ...t) => ({ img: "assets/fotos/v/" + n + ".webp?v=1", texto: t });
  const son = (i) => ({ musica: M.temporadas[i], cancion: M.canciones[i] });
  const cred = (...extra) => [["Protagonizada por", "Mario y su amor"], ...extra, ["Dirección", "El amor que te tengo"]];

  const temporadas = [
    /* =================== PELÍCULAS =================== */
    {
      num: 0, tipo: "pelicula", titulo: "Nuestra Historia", anio: 2020, clasificacion: "TP",
      imagen: F.t0, ...son(0), top10: true,
      sinopsis: "Con amor, con sueños y con lágrimas: nuestra historia, contada con mis propias palabras.",
      creditos: cred(["Guion", "Escrito por tu amor, de su puño y corazón"], ["Banda sonora", M.canciones[0]]),
      episodios: [{
        titulo: "Nuestra Historia", duracion: 166,
        descripcion: "Desde el 14 de octubre de 2020.",
        escenas: [
          V("titulo", "Nuestra historia.", "14 de octubre de 2020."),
          V("fecha", "Ese día comenzó una historia", "que ninguno de los dos imaginaba", "hasta dónde llegaría."),
          Fv("p01", "Dos personas se encontraron, sin saber", "que estaban a punto de convertirse", "en parte de la vida del otro,"),
          Fv("p10", "de compartir sueños, construir recuerdos", "y descubrir una forma de amar", "que dejaría huellas para siempre."),
          V("estrella", "Pero apenas días después, el 24 de octubre de 2020,", "la vida nos puso frente a una de las pruebas más dolorosas:", "despedirnos de nuestro pequeño bebé."),
          V("huella", "Fueron días que cambiaron nuestra historia para siempre.", "Aunque su tiempo con nosotros fue breve,", "su existencia dejó una huella eterna en nuestros corazones."),
          V("vela", "Porque hay amores que no necesitan", "una vida entera para ser inolvidables."),
          Fv("p13", "Y así comenzó nuestra historia: con amor, con sueños, con lágrimas,", "con momentos que nos hicieron fuertes", "y otros que nos enseñaron lo frágil que puede ser la vida."),
          V("tres", "Quizá no todo ocurrió como lo imaginábamos, quizá hubo capítulos difíciles", "y páginas que todavía duelen, pero hay algo que siempre será verdad:", "una parte de nuestra historia comenzó con nosotros tres."),
          Fv("p06", "Porque algunas historias no se miden por cuánto duran,", "sino por cuánto significan.", "Y esta, sin duda, siempre tendrá un lugar especial en mi corazón. ❤️")
        ],
        recompensa: "Cupón: un abrazo largo, sin prisa, cada vez que lo necesites 🤗❤"
      }]
    },
    {
      num: 1, tipo: "pelicula", titulo: "Nuestra Pequeña Estrella", anio: 2020, clasificacion: "TP",
      imagen: F.t1, ...son(1), top10: true,
      sinopsis: "Para nuestro pequeño bebé, que estuvo poco tiempo con nosotros y se quedó para siempre en el corazón.",
      creditos: cred(["Dedicada a", "Nuestro pequeño bebé"], ["Banda sonora", M.canciones[1]]),
      episodios: [{
        titulo: "Nuestra Pequeña Estrella", duracion: 120,
        descripcion: "Un amor que no necesitó una vida entera.",
        escenas: [
          V("estrella", "Hay alguien a quien", "nunca vamos a olvidar."),
          Fv("p05", "Desde el principio", "nuestra historia fue de tres."),
          V("huella", "Su tiempo con nosotros fue breve,", "pero su amor es para siempre."),
          Fv("p13", "Ese dolor lo cargamos juntos,", "tomados de la mano."),
          V("esc01", "Hubo días de lágrimas", "y de silencio…"),
          Fv("p09", "y aun así nos tuvimos el uno al otro.", "Gracias por sostenerme, Mario."),
          V("vela", "Hay amores que no necesitan", "una vida entera para ser inolvidables."),
          Fv("p12", "Nos enseñó lo frágil que es la vida", "y lo grande que puede ser el amor."),
          V("tres", "Siempre seremos", "nosotros tres. ❤")
        ],
        recompensa: "Cupón: una noche bajo las estrellas, solo tú y yo, para recordar con amor 🌟"
      }]
    },
    {
      num: 2, tipo: "pelicula", titulo: "Todo Cambió", anio: 2026, clasificacion: "TP",
      imagen: F.t2, ...son(2), top10: true,
      sinopsis: "Desde que llegaste, todo cambió. Una película para darte las gracias por todo lo que eres.",
      creditos: cred(["Guion", "Un corazón agradecido"], ["Banda sonora", M.canciones[2]]),
      episodios: [{
        titulo: "Todo Cambió", duracion: 116,
        descripcion: "Todo lo que quiero agradecerte.",
        escenas: [
          V("cambio", "Todo cambió", "el día que llegaste tú."),
          Fv("p04", "Contigo hasta lo más sencillo", "se volvió especial."),
          Fv("p07", "Tu sonrisa", "es mi lugar favorito."),
          V("gracias", "Gracias por quedarte", "en los días buenos y en los difíciles."),
          Fv("p16", "Gracias por cada momento", "que hemos compartido."),
          Fv("p17", "Gracias por hacerme reír", "cuando más lo necesitaba."),
          Fv("p14", "Gracias por cada detalle", "y por tu forma de quererme."),
          V("esc16", "Gracias por nunca", "soltar mi mano."),
          Fv("p20", "Gracias por ser", "mi compañero de vida."),
          Fv("p19", "Eres el amor de mi vida,", "Mario. ❤")
        ],
        recompensa: "Cupón: un día entero de consentirte, tú mandas 👑"
      }]
    },
    {
      num: 3, tipo: "pelicula", titulo: "Mi Mayor Anhelo", anio: 2026, clasificacion: "TP",
      imagen: F.t3, ...son(3), top10: true,
      sinopsis: "Todo lo que nos falta vivir. Los sueños que queremos cumplir, juntos.",
      creditos: cred(["Producción", "Nuestros sueños"], ["Banda sonora", M.canciones[3]]),
      episodios: [{
        titulo: "Mi Mayor Anhelo", duracion: 116,
        descripcion: "Nuestros sueños y metas.",
        escenas: [
          V("anhelo", "Mi mayor anhelo", "eres tú."),
          Fv("p03", "Celebrar juntos", "cada logro."),
          Fv("p02", "Seguir creciendo,", "de la mano."),
          V("futuro", "Construir todo lo que", "soñamos desde el principio."),
          V("vuelo", "Conocer nuevos lugares", "contigo."),
          Fv("p06", "Seguir guardando recuerdos", "frente al mar y en cualquier lugar."),
          V("atardecer", "Ver muchos atardeceres más", "a tu lado."),
          Fv("p18", "Seguir siendo tu equipo", "pase lo que pase."),
          V("seis", "Seis años de nuestra historia…", "y vamos por todos los que siguen."),
          Fv("p21", "Tú y yo,", "para siempre. ❤")
        ],
        recompensa: "Cupón: una cita para planear juntos nuestro próximo sueño ✨"
      }]
    },

    /* =================== SERIE =================== */
    {
      num: 4, tipo: "serie", titulo: "Creo en Ti", anio: 2026, clasificacion: "TP",
      imagen: F.t4, ...son(4), top10: true,
      sinopsis: "Una serie corta sobre cómo empezó todo, lo que nos hizo fuertes y lo que viene para nosotros.",
      creditos: cred(["Guion", "Escrito con todo mi amor"], ["Banda sonora", M.canciones[4]]),
      episodios: [
        {
          titulo: "El Comienzo", duracion: 76,
          descripcion: "14 de octubre de 2020.",
          escenas: [
            V("fecha", "Todo empezó", "un 14 de octubre."),
            Fv("p01", "Ninguno de los dos imaginaba", "hasta dónde llegaríamos."),
            V("encuentro", "Dos personas que se encontraron…"),
            Fv("p15", "y se volvieron", "parte de la vida del otro."),
            Fv("p11", "Desde entonces,", "eres mi persona favorita.")
          ],
          recompensa: "Cupón: un mensaje de buenos días todos los días de esta semana ☀️"
        },
        {
          titulo: "Más Fuertes", duracion: 76,
          descripcion: "Lo que vivimos nos hizo fuertes.",
          escenas: [
            V("fuertes", "Lo que vivimos", "nos hizo más fuertes."),
            Fv("p13", "Aprendimos a sostenernos", "en los días difíciles."),
            V("creo", "Creo en ti,", "creo en nosotros."),
            Fv("p08", "Contigo encontré", "un lugar seguro."),
            V("esc08", "Juntos podemos", "con todo.")
          ],
          recompensa: "Cupón: una tarde entera solo para nosotros, sin prisas 🫶"
        },
        {
          titulo: "Lo Que Viene", duracion: 80,
          descripcion: "Lo que nos falta vivir.",
          escenas: [
            Fv("p19", "Lo mejor de nuestra historia", "todavía está por escribirse."),
            Fv("p10", "Y quiero escribirlo", "contigo."),
            V("tres", "Siempre, con nuestro pequeño", "en el corazón."),
            V("continuara", "Esta historia continúa…", ""),
            V("teamo", "Te amo, Mario. ✨", "Ahora te toca a ti: ve a El Final. ❤")
          ],
          recompensa: "Ya puedes ver: EL FINAL 🔴"
        }
      ]
    }
  ];

  /* 6. DETRÁS DE CÁMARAS */
  const extras = [
    { titulo: "Casting", img: fo("p14"), texto: "El papel principal siempre fue tuyo, Mario." },
    { titulo: "Locaciones", img: fo("p06"), texto: "Cualquier lugar, siempre que sea contigo." },
    { titulo: "Banda sonora", img: fo("p09"), texto: "Que Me Alcance La Vida · Photograph · Todo Cambió · Mi Mayor Anhelo · Creo en Ti" },
    { titulo: "Dedicatoria", img: "assets/video/v/estrella.webp?v=1", texto: "A nuestro pequeño bebé: una parte de nuestra historia comenzó contigo." }
  ];

  /* 7. TEMPORADA FINAL */
  const final = {
    titulo: "El Final: Tu Turno",
    sinopsis: `Después de 4 películas y 1 serie, la historia sigue. En este final, tú escribes el siguiente capítulo.`,
    imagen: F.final,
    preguntas: [
      "¿Cuál es tu película o serie favorita de este regalo y por qué?",
      "¿Cuál es tu recuerdo favorito de nosotros?",
      "¿Qué es lo que más te gusta de nuestra historia?",
      "¿Qué sueño te gustaría que cumpliéramos juntos?",
      "Escríbeme algo que nunca me hayas dicho."
    ],
    carta: (r) =>
`Para Mario, mi amor:

Llegaste al final del catálogo, pero no de nuestra historia.

Dices que tu título favorito es "${r[0]}". El mío es cualquiera en el que sales tú.

Tu recuerdo favorito de nosotros: ${r[1]}. Yo lo guardo en el corazón.

Lo que más te gusta de nuestra historia: ${r[2]}. A mí, que la escribimos juntos.

Y el sueño que quieres cumplir: ${r[3]}. Cuenta conmigo, lo vamos a lograr juntos.

${P.mensajeFinal}

Con todo mi amor,
Tu amor`
  };

  /* 8. CRÉDITOS Y POST-CRÉDITOS */
  const creditos = [
    ["Una producción original de", "Tu amor"],
    ["Protagonizada por", "Mario"],
    ["Dedicada a", "Nuestro pequeño bebé"],
    ["Dirección", "El amor que te tengo"],
    ["Guion", "Nuestra Historia"],
    ["Banda sonora", "Que Me Alcance La Vida · Photograph · Todo Cambió · Mi Mayor Anhelo · Creo en Ti"],
    ["Fecha de estreno", "14 de octubre de 2020"],
    ["Efectos especiales", "Tu sonrisa"],
    ["Dobles de riesgo", "Ninguno. Todo lo que siento es real."],
    ["Agradecimientos especiales", "A ti, por quedarte y hacerme más fuerte"],
    ["", "Algunas historias no se miden por cuánto duran, sino por cuánto significan."],
    ["", `© ${new Date().getFullYear()} Tu amor. Todos los derechos reservados (para nosotros).`]
  ];

  const postCreditos = {
    imagen: F.postCreditos,
    etiqueta: "ESCENA POST-CRÉDITOS",
    texto: "Esta historia acaba de ser renovada… y los mejores capítulos todavía no se han escrito.",
    anuncio: "Nueva temporada",
    subtitulo: "Próximamente: todo lo que nos falta vivir juntos. ✨",
    sorpresa: "Te amo, Mario ❤"
  };

  // Paquete de $79: solo el memorama de fotos en Juegos
  const arcades = ["memory"];

  return { pareja: P, fotos: F, media: M, acceso, notificacion, sitio, temporadas, extras, final, creditos, postCreditos, arcades };
})();
