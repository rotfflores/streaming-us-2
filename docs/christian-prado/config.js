/* =====================================================================
   TEMPORADAS DE NOSOTROS — Para Christian Prado
   Paquete Nuestra Temporada ($149): 8 películas, 2 series (3 episodios c/u) y 3 juegos
   como retos (Trivia, Código secreto, Ordena la historia). Sin juegos arcade.
   Envía: no lo dieron (se firma "Quien te ama"). Recibe: Christian Prado. Aniversario: no lo dieron.
   Contraseña: christian. Historia: no la dieron por escrito; venía una dedicatoria en imagen
   ("Eres el regalo que nunca supe que necesitaba…") que va completa en la película 0.
   El resto sale de sus fotos (la familia, Ximena y su graduación, California, el Trophy Tour
   en Guadalajara, el estadio, carreras, playa, Navidad) con sentimientos, gracias y metas.
   Canciones principales del cliente: Regalo de Dios, Que Me Alcance La Vida y A Thousand Years
   (recortadas poco antes del clímax) + 7 canciones del proyecto original (cortes de pedro-ruby).
   54 fotos del cliente (assets/fotos/v = foto completa sobre fondo difuminado)
   + 16 animaciones hechas para este pedido + 18 clips de stock verticales.
   ===================================================================== */
window.TDN = (function () {

  /* 1. DATOS */
  const P = {
    nombreA: "Quien te ama",
    nombreB: "Christian",
    apodos: ["mi amor"],
    fechaInicio: "",
    aniosManual: 1,
    ciudad: "Guadalajara",
    primeraCita: "",
    cancion: "Regalo de Dios",
    artista: "Julión Álvarez",
    viajes: [],
    dificiles: [],
    anecdota: "",
    culpableAnecdota: 0,
    gustosB: ["Tu sonrisa", "Tu forma de cuidar a nuestra familia", "Tu corazón futbolero"],
    suenos: ["Seguir viajando los cuatro juntos", "Ver crecer a nuestros hijos", "Envejecer a tu lado"],
    mensajeFinal: "Eres mi regalo de Dios, y dentro de tu abrazo está mi hogar. Te amo, Christian. ❤️"
  };
  P.anioInicio = 2026;
  P.anios = P.aniosManual || 1;
  P.fechaCodigo = "";
  P.apodo = P.apodos[0];

  /* 2. FOTOS */
  const fo = (n) => "assets/fotos/" + n + ".webp?v=1";
  const F = {
    hero: fo("hero"),
    perfilB: fo("perfil-christian"),
    perfilPareja: fo("perfil-pareja"),
    t0: fo("u03"), t1: fo("d07"), t2: fo("u02"), t3: fo("e12"),
    t4: fo("d09"), t5: fo("u07"), t6: fo("d12"), t7: fo("u12"),
    final: fo("d05"),
    puzzle: fo("u04"),
    puzzle2: "",
    postCreditos: "assets/video/v/teamo.webp?v=1"
  };

  /* 3. AUDIO / VIDEO (cada canción empieza poco antes de su clímax) */
  const A = (n) => "assets/audio/" + n + ".mp3";
  const T = {
    regalo:   { musica: A("regalo-de-dios"),     cancion: "Regalo de Dios · Julión Álvarez" },
    regalo2:  { musica: A("regalo-de-dios-2"),   cancion: "Regalo de Dios · Julión Álvarez" },
    alcance:  { musica: A("que-me-alcance"),     cancion: "Que Me Alcance La Vida · Sin Bandera" },
    alcance2: { musica: A("que-me-alcance-2"),   cancion: "Que Me Alcance La Vida · Sin Bandera" },
    mil:      { musica: A("a-thousand-years"),   cancion: "A Thousand Years · Christina Perri" },
    mil2:     { musica: A("a-thousand-years-2"), cancion: "A Thousand Years · Christina Perri" },
    just:     { musica: A("just-the-way-a"),     cancion: "Just The Way You Are · Bruno Mars" },
    aire:     { musica: A("al-aire-a"),          cancion: "Al Aire · Morat" },
    baila:    { musica: A("baila-a"),            cancion: "Baila Mi Corazón · Belanova" },
    cant:     { musica: A("cant-help-a"),        cancion: "Can't Help Falling In Love · Elvis Presley" },
    cant2:    { musica: A("cant-help-b"),        cancion: "Can't Help Falling In Love · Elvis Presley" },
    lover:    { musica: A("lover-a"),            cancion: "Lover · Taylor Swift" },
    youi:     { musica: A("you-and-i-a"),        cancion: "You & I · One Direction" },
    song:     { musica: A("your-song-a"),        cancion: "Your Song · Rita Ora" }
  };
  const M = {
    intro: "assets/audio/intro.mp3",
    temporadas: [T.regalo.musica, T.alcance.musica, T.mil.musica, T.just.musica, T.aire.musica, T.baila.musica],
    canciones: [T.regalo.cancion, T.alcance.cancion, T.mil.cancion, T.just.cancion, T.aire.cancion, T.baila.cancion, T.cant.cancion, T.lover.cancion, T.youi.cancion, T.song.cancion],
    musica: "",
    videoFinal: "assets/video/v/continuara.mp4?v=1",
    audioRemitente: ""
  };

  /* 4. ACCESO Y NOTIFICACIÓN */
  const acceso = {
    demo: false,
    cualquierClave: false,
    password: "christian",
    pistaPassword: "Tu nombre",
    estreno: ""
  };

  const notificacion = { whatsapp: "523311334869", email: "", endpoint: "" };

  const sitio = {
    url: new URL("./", location.href).href,
    coincidencia: 100,
    clasificacion: "TP",
    clasificacionTexto: "Amor, familia y mucho corazón",
    heroTag: "UNA PRODUCCIÓN HECHA CON AMOR",
    heroTop: "N.º 1 en nuestro hogar",
    sinopsis: `Eres el regalo que nunca supe que necesitaba. ` +
              `8 películas y 2 series originales solo para ti, ${P.nombreB}.`,
    estrenoTexto: `8 películas y 2 series originales para ti, ${P.nombreB}`,
    generos: ["Romance", "Familia", "Basada en hechos reales"],
    filaRecomendada: "Para Christian"
  };

  /* 5. PELÍCULAS Y SERIES */
  // V(n): video/animación vertical en assets/video/v/ · Fv(n): foto completa en assets/fotos/v/
  const V = (n, ...t) => ({ img: "assets/video/v/" + n + ".mp4?v=1", poster: "assets/video/v/" + n + ".webp?v=1", texto: t });
  const Fv = (n, ...t) => ({ img: "assets/fotos/v/" + n + ".webp?v=1", texto: t });
  const cred = (...extra) => [["Protagonizada por", `${P.nombreB} y ${P.nombreA}`], ...extra, ["Dirección", "Quien te ama, con todo su corazón"]];
  const dur = (escenas, max) => Math.min(6 + 11 * escenas.length, max || 999);
  const peli = (num, titulo, track, imagen, sinopsis, descripcion, escenas, extra = {}) => ({
    num, tipo: "pelicula", titulo, anio: 2026, clasificacion: "TP", imagen, ...track, top10: num < 4,
    sinopsis, creditos: cred(["Banda sonora", track.cancion]),
    episodios: [{ titulo, descripcion, duracion: dur(escenas, extra.max), escenas, ...(extra.interaccion ? { interaccion: extra.interaccion } : {}), recompensa: extra.recompensa }]
  });
  const ep = (titulo, track, descripcion, escenas, recompensa, interaccion) => ({ titulo, descripcion, duracion: dur(escenas), escenas, ...track, recompensa, ...(interaccion ? { interaccion } : {}) });

  const temporadas = [
    /* =================== PELÍCULAS =================== */
    peli(0, "Eres el Regalo", T.regalo, fo("u03"),
      "Una dedicatoria para Christian, palabra por palabra. Lo que significa tenerlo en la vida, contado como una película.",
      "Eres el regalo que nunca supe que necesitaba.", [
        V("titulo", "Christian:", "esta película es para ti."),
        Fv("u03", "Eres el regalo que nunca supe que necesitaba,", "pero sin el cual ahora no imagino mi vida."),
        V("regalo", "Un regalo de Dios", "que llegó sin pedirlo."),
        Fv("d05", "Eres la mejor parte de mi día,", "el motivo de mi sonrisa más sincera"),
        Fv("e10", "y la respuesta", "a todas mis preguntas."),
        V("hogar", "Si amar es encontrar un hogar en alguien,", "ya sé adónde pertenece mi alma:"),
        Fv("e21", "dentro de tu abrazo,", "donde todo tiene sentido"),
        V("abrazo", "y la felicidad", "es constante."),
        Fv("u08", "Gracias por ser mi hogar", "y mi lugar seguro."),
        Fv("u01", "Te amo, Christian.", "Eres mi regalo de Dios. ❤️")
      ], {
        max: 140,
        interaccion: {
          tipo: "quiz", titulo: "Trivia: lo que eres para mí",
          pregunta: "¿Qué eres tú en mi vida?",
          opciones: ["El regalo que nunca supe que necesitaba", "Una casualidad bonita", "Un día cualquiera"], correcta: 0,
          ok: "¡Eso eres! El regalo que nunca supe que necesitaba y sin el que ya no imagino mi vida."
        },
        recompensa: "Cupón: una cena solo para los dos, yo invito 🍷"
      }),

    peli(1, "Que Me Alcance La Vida", T.alcance, fo("e14"),
      "De las primeras fotos a las de hoy. Una película sobre todos los años que llevamos juntos y los que nos faltan.",
      "Le pido a Dios que me alcance la vida.", [
        V("alcance", "Que me alcance la vida", "para amarte."),
        Fv("e06", "El día que dijimos que sí", "empezó la mejor historia de mi vida."),
        Fv("e05", "Desde entonces,", "tantos momentos de felicidad."),
        Fv("e07", "Tantas noches,", "tantas risas, tanto amor."),
        Fv("e11", "Cada vez que sonríes", "rompes mi rutina."),
        Fv("e14", "La paciencia con la que me escuchas", "y la fuerza con la que luchas."),
        Fv("e15", "Contigo los años", "se pasan volando."),
        Fv("e09", "Y si volviera a nacer,", "te volvería a escoger."),
        V("milanos", "Le pido a Dios", "que me alcance la vida…"),
        Fv("e19", "…para decirte todo lo que siento", "gracias a tu amor. ❤️")
      ], { max: 140, recompensa: "Cupón: ver juntos nuestras fotos viejas con un cafecito ☕" }),

    peli(2, "Mil Años Más", T.mil, fo("e12"),
      "Besos, selfies y miradas. Una película de amor sobre una pareja que se sigue eligiendo todos los días.",
      "Te he amado mil años y te amaré mil más.", [
        V("milanos", "Te he amado mil años", "y te amaré mil más."),
        Fv("e12", "Cada beso tuyo", "se siente como el primero."),
        Fv("e17", "Hasta con cubrebocas", "encontrábamos la forma."),
        Fv("d09", "Acostados en el pasto,", "sin prisa y sin reloj."),
        Fv("e16", "Contigo hasta el sol", "se siente más bonito."),
        Fv("d12", "Un brindis por nosotros", "y por lo que viene."),
        Fv("u11", "Contigo siempre gano,", "aunque pierda en la maquinita. 😄"),
        Fv("d01", "Gracias a Dios", "por ponerte en mi camino."),
        Fv("e23", "Paso a paso,", "año tras año."),
        V("teamo", "Te amo, Christian.", "Hoy, mañana y mil años más.")
      ], { max: 140, recompensa: "Cupón: un baile lento, aunque sea en la cocina 💃🕺" }),

    peli(3, "Nuestra Familia", T.just, fo("e02"),
      "Desde que esperábamos a nuestra niña hasta hoy. La película de la familia que construimos juntos.",
      "Lo más bonito que hemos hecho juntos.", [
        V("familia", "Nuestra familia,", "lo más bonito que hemos hecho juntos."),
        Fv("e04", "Cuando esperábamos a nuestra niña,", "el corazón ya no nos cabía en el pecho."),
        Fv("e01", "Bebés en brazos", "y la casa llena de amor."),
        Fv("e02", "Fiestas, vestidos", "y sonrisas enormes."),
        Fv("e03", "Hasta los payasos", "se volvieron recuerdos bonitos. 🤡"),
        Fv("e08", "Los paseos por la plaza", "con nuestros niños."),
        Fv("e18", "Besos con testigos", "que hoy ya son grandes."),
        Fv("e22", "Carretera, montañas", "y los cuatro juntos."),
        Fv("e20", "Luces, risas", "y mucha familia."),
        Fv("u02", "Mi lugar favorito del mundo", "es donde estamos los cuatro. ❤️")
      ], { max: 104, recompensa: "Cupón: un día en familia, tú eliges el plan 👨‍👩‍👧‍👦" }),

    peli(4, "Rumbo a California", T.aire, fo("u12"),
      "Pasaportes, boletos y muchas ganas. La película del viaje de la familia a California.",
      "El viaje que soñamos, los cuatro juntos.", [
        V("viaje", "Rumbo a California,", "los cuatro juntos."),
        Fv("u13", "Pasaportes en mano", "y el corazón acelerado."),
        V("vuelo", "Allá arriba, entre nubes,", "pensaba en la suerte que tenemos."),
        Fv("u12", "Frente al globo de Universal,", "tú y yo."),
        Fv("d03", "Calles de película", "y nosotros de protagonistas."),
        Fv("u10", "Risas, juegos", "y la rueda de la fortuna a nuestras espaldas."),
        V("foto-viaje", "Cada foto de ese viaje", "es un tesoro."),
        Fv("d08", "Y tú, emocionado", "como niño chiquito. 🏎️"),
        V("esc11", "Gracias por regalarnos", "un viaje inolvidable.")
      ], { max: 98, recompensa: "Cupón: planear juntos nuestro próximo viaje ✈️" }),

    peli(5, "Corazón Futbolero", T.baila, fo("u02"),
      "La copa del mundo en Guadalajara, el estadio y los gritos de gol. Una película para el más futbolero de la casa.",
      "Goles, gritos y familia.", [
        V("futbol", "Corazón", "futbolero."),
        Fv("u02", "La copa del mundo en Guadalajara,", "y nosotros ahí, juntos."),
        Fv("u07", "Con la playera puesta", "y la sonrisa más grande."),
        V("guadalajara", "Nuestra Guadalajara,", "llena de futbol y de historias."),
        Fv("u04", "En la cancha,", "con nuestros hijos a tu lado."),
        Fv("e13", "Rojiblanco de corazón,", "y papá fuerte de dos campeones. 💪"),
        Fv("e25", "Campeones dentro", "y fuera de la cancha. 🏆"),
        Fv("d16", "En el estadio o en un concierto,", "mi lugar es junto a ti."),
        Fv("u01", "Gracias por contagiarnos", "tu pasión."),
        V("teamo", "Te amo,", "mi campeón. ⚽")
      ], { max: 112, recompensa: "Cupón: un partido juntos con botanas, yo las preparo ⚽🍿" }),

    peli(6, "El Mejor Papá", T.cant, fo("u05"),
      "Graduaciones, sorpresas y abrazos. Una película para el papá que siempre está presente.",
      "Lo que nuestros hijos tienen en ti.", [
        V("papa", "El mejor papá", "del mundo."),
        Fv("u05", "El día que Ximena se graduó,", "tu orgullo se notaba desde lejos."),
        Fv("d11", "Sorpresas con moño", "y corazones felices."),
        Fv("d04", "Comidas con nuestro hijo", "y pláticas que valen oro."),
        Fv("e13", "Fuerte para cargarlos", "y tierno para cuidarlos."),
        Fv("e25", "En cada logro de ellos", "estás tú, aplaudiendo."),
        Fv("e08", "Desde chiquitos", "les has dado tu tiempo y tu amor."),
        Fv("e18", "Les enseñas con el ejemplo", "lo que es amar de verdad."),
        Fv("d10", "Gracias por ser", "un papá presente."),
        V("familia", "Nuestros hijos tienen suerte,", "y yo también.")
      ], { max: 116, recompensa: "Cupón: un día sin pendientes, para que descanses 🛋️" }),

    peli(7, "Gracias, Mi Amor", T.lover, fo("d06"),
      "Todo lo que hay que agradecerle a Christian: lo grande, lo pequeño y lo de todos los días.",
      "Todo lo que quiero agradecerte.", [
        V("gracias", "Gracias,", "Christian."),
        Fv("d06", "Gracias por correr a mi lado,", "en las carreras y en la vida."),
        V("carrera", "Kilómetro a kilómetro,", "nunca me has soltado."),
        Fv("d02", "Gracias por cada medalla", "que ganamos juntos."),
        Fv("u09", "Gracias por las Navidades", "llenas de luz."),
        Fv("u06", "Gracias por hacerme sentir", "la más bonita en cada evento."),
        Fv("d14", "Gracias por las risas", "y las ocurrencias."),
        V("esc16", "Gracias por tomar mi mano", "en los días buenos y en los difíciles."),
        Fv("d05", "Gracias por quedarte", "y por elegirme cada día."),
        V("teamo", "Gracias por existir.", "Te amo.")
      ], { max: 106, recompensa: "Cupón: un abrazo largo, sin reloj y sin prisa 🤗" }),

    /* =================== SERIES =================== */
    {
      num: 8, tipo: "serie", titulo: "Mar, Sol y Tú", anio: 2026, clasificacion: "TP",
      imagen: fo("d07"), ...T.regalo2, top10: false,
      sinopsis: "Playas, salidas y carreras: la vida a tu lado, en tres episodios.",
      creditos: cred(["Locaciones", "Playas, calles y carreras"], ["Banda sonora", "Regalo de Dios · Que Me Alcance La Vida · You & I"]),
      episodios: [
        ep("Mar y Sol", T.regalo2, "Donde las olas nos ven felices.", [
          Fv("d07", "El mar, el malecón", "y tú a mi lado."),
          V("playa", "La arena,", "el sol y la calma."),
          Fv("d13", "Me cargas como si nada,", "y yo me siento en las nubes."),
          Fv("d15", "Risas, olas", "y mucho amor."),
          V("atardecer", "Que nunca nos falten", "los atardeceres."),
          V("olas", "Contigo hasta el mar", "se ve más bonito. 🌊")
        ], "Cupón: un día de playa, solo tú y yo 🏖️"),
        ep("Nuestras Salidas", T.alcance2, "Cualquier lugar contigo es aventura.", [
          V("esc03", "Una cena,", "una mirada y nada más."),
          Fv("d12", "Un brindis", "por lo que somos."),
          Fv("d14", "Lugares bonitos", "que se vuelven nuestros."),
          Fv("d16", "Conciertos", "para cantar juntos."),
          Fv("u11", "Noches de juego", "y de risas."),
          Fv("u08", "Cualquier salida contigo", "es mi plan favorito.")
        ], "Cupón: una salida sorpresa, yo la planeo 🗺️", {
          tipo: "codigo", modo: "texto", titulo: "Código secreto: la ciudad de la copa",
          pregunta: "¿En qué ciudad vimos juntos la copa del mundo?",
          placeholder: "Escribe la ciudad", respuestas: ["Guadalajara", "gdl"],
          pista: "La Perla Tapatía. 🏆",
          ok: "¡Guadalajara! Un recuerdo de campeones, como tú."
        }),
        ep("Kilómetro a Kilómetro", T.youi, "Corremos juntos, en la pista y en la vida.", [
          V("carrera", "Kilómetro a kilómetro,", "siempre juntos."),
          Fv("d06", "Medallas en la mano", "y el corazón contento."),
          Fv("d02", "Cansados, sudados", "y felices."),
          V("n20", "Rodar, caminar, correr:", "todo es mejor contigo."),
          V("esc08", "De la mano", "a donde sea."),
          Fv("d09", "Y después de la meta,", "descansar a tu lado. ❤️")
        ], "Cupón: salir a correr juntos y luego desayunar 🏃‍♂️🏃‍♀️")
      ]
    },
    {
      num: 9, tipo: "serie", titulo: "Lo Que Viene", anio: 2026, clasificacion: "TP",
      imagen: fo("u06"), ...T.mil2, top10: false,
      sinopsis: "Navidades, sueños y metas. El último capítulo antes del final.",
      creditos: cred(["Guion", "Escrito con el corazón"], ["Banda sonora", "A Thousand Years · Your Song · Can't Help Falling In Love"]),
      episodios: [
        ep("Momentos que Brillan", T.mil2, "Lo que guardamos en el corazón.", [
          Fv("u09", "Navidad junto al árbol,", "tú y yo."),
          Fv("u06", "Noches de gala", "contigo de la mano."),
          Fv("e23", "Fiestas, abrazos", "y fotos para siempre."),
          Fv("u01", "Besos robados", "en cualquier celebración."),
          V("primera-cita", "Detalles pequeños", "que se vuelven enormes."),
          Fv("e21", "Y al final del día,", "tu abrazo. ❤️")
        ], "Cupón: una noche de película y cobija 🍿"),
        ep("Nuestros Sueños", T.song, "Todo lo que vamos a lograr juntos.", [
          V("metas", "Todo lo que", "vamos a lograr juntos."),
          V("vuelo", "Más viajes", "y lugares por conocer."),
          Fv("u05", "Ver a nuestros hijos", "cumplir cada uno de sus sueños."),
          Fv("d11", "Celebrar cada logro", "como familia."),
          V("n73", "Seguir caminando", "de la mano."),
          V("esc11", "Y envejecer contigo,", "viendo atardeceres.")
        ], "Cupón: escribir juntos nuestra lista de sueños 📝"),
        ep("Para Siempre", T.cant2, "El final de esta serie y el principio de lo que sigue.", [
          V("siempre", "Tú y yo,", "siempre."),
          Fv("e06", "Lo que empezamos aquel día", "frente a Dios…"),
          Fv("u03", "…lo seguimos eligiendo", "cada día."),
          V("n54", "Que nunca nos falten", "las ganas de seguir juntos."),
          Fv("u12", "Ni los viajes,", "ni los abrazos."),
          V("continuara", "Esta historia continúa…", "Ahora te toca a ti: ve a El Final. ❤️")
        ], "Ya puedes ver: EL FINAL 🔴", {
          tipo: "ordenar", titulo: "Ordena la dedicatoria",
          eventos: [
            "Eres el regalo que nunca supe que necesitaba,",
            "eres la mejor parte de mi día,",
            "ya sé adónde pertenece mi alma:",
            "dentro de tu abrazo. ❤️"
          ],
          ok: "¡Dedicatoria completa! Así te lo dice tu corazón favorito."
        })
      ]
    }
  ];

  /* 6. DETRÁS DE CÁMARAS */
  const extras = [
    { titulo: "Casting", img: fo("perfil-pareja"), texto: "El papel protagónico siempre fue tuyo, Christian." },
    { titulo: "Locaciones", img: fo("u12"), texto: "California, Guadalajara, el estadio, la playa, las carreras y nuestra casa." },
    { titulo: "Banda sonora", img: fo("d16"), texto: M.canciones.join(" · ") },
    { titulo: "Elenco de lujo", img: fo("u05"), texto: "Nuestros hijos, los mejores coprotagonistas." },
    { titulo: "Escenas eliminadas", img: fo("d13"), texto: "Hay escenas que solo existen para nosotros. Y así se quedan." }
  ];

  /* 7. TEMPORADA FINAL */
  const final = {
    titulo: "El Final: Tu Turno",
    sinopsis: "Después de 8 películas y 2 series, el protagonista toma la palabra. En este final, tú escribes el guion.",
    imagen: F.final,
    preguntas: [
      "¿Cuál es tu película o serie favorita de este regalo y por qué?",
      "¿Qué es lo que más te gusta de nuestra familia?",
      "¿Qué meta te gustaría que cumpliéramos juntos este año?",
      "¿A dónde te gustaría que fuera nuestro próximo viaje?",
      "Escríbeme algo que nunca me hayas dicho."
    ],
    carta: (r) =>
`Christian:

Llegaste al final del catálogo, pero no de la historia.

Dices que tu título favorito es "${r[0]}". El mío es cualquiera en el que sales tú.

Lo que más te gusta de nuestra familia: ${r[1]}. A mí también.

Nuestra próxima meta: ${r[2]}. Trato hecho.
Y el próximo viaje: ${r[3]}. Ahí nos vemos.

${P.mensajeFinal}

Con todo mi corazón,
quien te ama`
  };

  /* 8. CRÉDITOS Y POST-CRÉDITOS */
  const creditos = [
    ["Una producción original de", "Quien te ama"],
    ["Protagonizada por", "Christian"],
    ["Coprotagonistas", "Nuestra familia"],
    ["Dirección", "Quien te ama, con todo su corazón"],
    ["Banda sonora", M.canciones.join(" · ")],
    ["Locaciones", "California, Guadalajara, la playa y nuestra casa"],
    ["Escenas de acción", "Carreras, partidos y gritos de gol"],
    ["Efectos especiales", "Abrazos que lo arreglan todo"],
    ["Dobles de riesgo", "Ninguno. Todo fue real."],
    ["Agradecimientos especiales", "A Dios, por este regalo"],
    ["", "Ningún corazón fue dañado durante la filmación de estas películas y series."],
    ["", `© ${new Date().getFullYear()} Christian y quien te ama. Todos los derechos reservados (para nosotros).`]
  ];

  const postCreditos = {
    imagen: F.postCreditos,
    etiqueta: "ESCENA POST-CRÉDITOS",
    texto: `${P.nombreB}… nuestra historia acaba de ser renovada por muchas temporadas más.`,
    anuncio: "Nueva temporada",
    subtitulo: "Próximamente: más viajes, más partidos y más nosotros.",
    sorpresa: "Eres el regalo que nunca supe que necesitaba. ❤️"
  };

  // Paquete de $149: los 3 juegos van como retos (Trivia, Código secreto, Ordena); sin arcade
  const arcades = [];

  return { pareja: P, fotos: F, media: M, acceso, notificacion, sitio, temporadas, extras, final, creditos, postCreditos, arcades };
})();
