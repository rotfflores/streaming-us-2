/* =====================================================================
   TEMPORADAS DE NOSOTROS — Berenice para Reyna Isabel
   Paquete Nuestra Temporada ($149): 8 películas, 2 series (3 episodios c/u) y 3 juegos
   como retos (Trivia, Código secreto, Ordena la historia). Sin juegos arcade.
   Envía: Berenice Del Valle. Recibe: Reyna Isabel. Aniversario: no lo dieron.
   Contraseña: Reyna. Historia: no la dieron; el contenido sale de sus fotos (el estudio
   "Believe in Yourself", los trampolines, los peluditos, salidas, concierto) y de sentimientos,
   agradecimientos y metas, sin inventar fechas ni lugares.
   Canciones principales del cliente (Polvo Enamorado, Contigo) recortadas justo antes del
   clímax, más canciones del proyecto original (cortes de pedro-ruby).
   58 fotos y 2 videos del cliente (assets/fotos/v = foto completa sobre fondo difuminado)
   + 13 animaciones hechas para este pedido + 8 clips de stock verticales neutros.
   ===================================================================== */
window.TDN = (function () {

  /* 1. DATOS */
  const P = {
    nombreA: "Berenice",
    nombreB: "Reyna Isabel",
    apodos: ["mi amor"],
    fechaInicio: "",
    aniosManual: 1,
    ciudad: "",
    primeraCita: "",
    cancion: "Polvo Enamorado",
    artista: "José José",
    viajes: [],
    dificiles: [],
    anecdota: "",
    culpableAnecdota: 0,
    gustosB: ["Tu sonrisa", "Tu disciplina", "Tu corazón enorme por los peluditos"],
    suenos: ["Seguir creciendo juntas", "Cumplir cada meta de la mano", "Muchas aventuras más"],
    mensajeFinal: "Contigo me encontré, y contigo me quiero quedar. Te amo, Reyna Isabel. ❤️"
  };
  P.anioInicio = 2026;
  P.anios = P.aniosManual || 1;
  P.fechaCodigo = "";
  P.apodo = P.apodos[0];

  /* 2. FOTOS */
  const fo = (n) => "assets/fotos/" + n + ".webp?v=1";
  const F = {
    hero: fo("hero"),
    perfilB: fo("perfil-reyna"),
    perfilPareja: fo("perfil-pareja"),
    t0: fo("p01"), t1: fo("p21"), t2: fo("p08"), t3: fo("p28"),
    t4: fo("p56"), t5: fo("p48"), t6: fo("p25"), t7: fo("p19"),
    final: fo("p18"),
    puzzle: fo("p11"),
    puzzle2: "",
    postCreditos: "assets/video/v/teamo.webp?v=1"
  };

  /* 3. AUDIO / VIDEO (cada canción empieza poco antes de su clímax) */
  const A = (n) => "assets/audio/" + n + ".mp3";
  const T = {
    polvo:   { musica: A("polvo-enamorado"),   cancion: "Polvo Enamorado · José José" },
    polvo2:  { musica: A("polvo-enamorado-2"), cancion: "Polvo Enamorado · José José" },
    contigo: { musica: A("contigo"),           cancion: "Contigo · Carla Morrison" },
    contigo2:{ musica: A("contigo-2"),         cancion: "Contigo · Carla Morrison" },
    just:    { musica: A("just-the-way-a"),    cancion: "Just The Way You Are · Bruno Mars" },
    aire:    { musica: A("al-aire-a"),         cancion: "Al Aire · Morat" },
    cant:    { musica: A("cant-help-a"),       cancion: "Can't Help Falling In Love · Elvis Presley" },
    cant2:   { musica: A("cant-help-b"),       cancion: "Can't Help Falling In Love · Elvis Presley" },
    lover:   { musica: A("lover-a"),           cancion: "Lover · Taylor Swift" },
    song:    { musica: A("your-song-b"),       cancion: "Your Song · Rita Ora" },
    baila:   { musica: A("baila-b"),           cancion: "Baila Mi Corazón · Belanova" },
    si:      { musica: A("si-pudiera"),        cancion: "Si Pudiera · Manuel Medrano" }
  };
  const M = {
    intro: "assets/audio/intro.mp3",
    temporadas: [T.polvo.musica, T.contigo.musica, T.just.musica, T.aire.musica, T.cant.musica, T.lover.musica],
    canciones: [T.polvo.cancion, T.contigo.cancion, T.just.cancion, T.aire.cancion, T.cant.cancion, T.lover.cancion, T.song.cancion, T.baila.cancion, T.si.cancion],
    musica: "",
    videoFinal: "assets/video/v/continuara.mp4?v=1",
    audioRemitente: ""
  };

  /* 4. ACCESO Y NOTIFICACIÓN */
  const acceso = {
    demo: false,
    cualquierClave: false,
    password: "Reyna",
    pistaPassword: "Tu nombre",
    estreno: ""
  };

  const notificacion = { whatsapp: "527472573762", email: "", endpoint: "" };

  const sitio = {
    url: new URL("./", location.href).href,
    coincidencia: 100,
    clasificacion: "TP",
    clasificacionTexto: "Amor, latidos y mucho brinco",
    heroTag: "UNA PRODUCCIÓN DE BERENICE",
    heroTop: "N.º 1 en el corazón de Berenice",
    sinopsis: `Soy polvo enamorado, y contigo me encontré. ` +
              `9 películas y 2 series originales de ${P.nombreA} solo para ti, ${P.nombreB}.`,
    estrenoTexto: `9 películas y 2 series originales para ti, ${P.nombreB}`,
    generos: ["Romance", "Believe in Yourself", "Basada en hechos reales"],
    filaRecomendada: "Para Reyna Isabel"
  };

  /* 5. PELÍCULAS Y SERIES */
  // V(n): video/animación vertical en assets/video/v/ · Fv(n): foto completa en assets/fotos/v/
  const V = (n, ...t) => ({ img: "assets/video/v/" + n + ".mp4?v=1", poster: "assets/video/v/" + n + ".webp?v=1", texto: t });
  const Fv = (n, ...t) => ({ img: "assets/fotos/v/" + n + ".webp?v=1", texto: t });
  const cred = (...extra) => [["Protagonizada por", `${P.nombreB} y ${P.nombreA}`], ...extra, ["Dirección", "Berenice, con todo su amor"]];
  const dur = (escenas, max) => Math.min(6 + 11 * escenas.length, max || 999);
  const peli = (num, titulo, track, imagen, sinopsis, descripcion, escenas, extra = {}) => ({
    num, tipo: "pelicula", titulo, anio: 2026, clasificacion: "TP", imagen, ...track, top10: num < 4,
    sinopsis, creditos: cred(["Banda sonora", track.cancion]),
    episodios: [{ titulo, descripcion, duracion: dur(escenas, extra.max), escenas, ...(extra.interaccion ? { interaccion: extra.interaccion } : {}), recompensa: extra.recompensa }]
  });
  const ep = (titulo, track, descripcion, escenas, recompensa) => ({ titulo, descripcion, duracion: dur(escenas), escenas, ...track, recompensa });

  const temporadas = [
    /* =================== PELÍCULAS =================== */
    peli(0, "Polvo Enamorado", T.polvo, fo("p01"),
      "Una carta de Berenice para Reyna Isabel. Lo que siente cuando la mira, contado como una película.",
      "Todo lo que siento por ti, en una sola película.", [
        V("titulo", "Reyna Isabel:", "esta película es para ti."),
        Fv("p01", "Quise juntar nuestras fotos", "para decirte lo que a veces no me sale en palabras."),
        V("polvo", "Desde que llegaste a mi vida,", "soy eso: polvo enamorado."),
        Fv("p04", "Llegaste y todo", "se llenó de luz."),
        Fv("p25", "Tu sonrisa", "es mi lugar favorito."),
        Fv("p13", "En blanco y negro o a todo color,", "contigo todo se ve bonito."),
        V("latido", "Mi corazón tiene un ritmo nuevo:", "late por ti."),
        Fv("p32", "Me encanta cómo me miras", "y cómo me haces reír."),
        Fv("p26", "Contigo hasta un día cualquiera", "se vuelve inolvidable."),
        V("teamo", "Te amo, Reyna Isabel.", "Con todo lo que soy.")
      ], {
        interaccion: {
          tipo: "quiz", titulo: "Trivia: el corazón de Berenice",
          pregunta: "¿Qué es Berenice desde que llegaste a su vida?",
          opciones: ["Polvo enamorado", "Una estrella fugaz", "Un día nublado"], correcta: 0,
          ok: "¡Polvo enamorado! Así se siente cada vez que te mira."
        },
        recompensa: "Cupón: una cita sorpresa, yo la planeo y tú solo llegas 💖"
      }),

    peli(1, "Contigo Me Encontré", T.contigo, fo("p21"),
      "Hay personas que llegan y lo acomodan todo. Una película sobre encontrarse en la mirada de alguien.",
      "Contigo me encontré.", [
        V("contigo", "Contigo", "me encontré."),
        Fv("p21", "Quiero quedarme", "y conocerte cada día un poquito más."),
        Fv("p18", "Quiero acercarme,", "escucharte y tenerte cerca."),
        Fv("p05", "Contigo aprendí", "que el amor también es calma."),
        V("nosotras", "Berenice y Reyna:", "dos corazones al mismo ritmo."),
        Fv("p16", "Quiero cuidarte", "y protegerte."),
        Fv("p19", "Darte lo mejor de mí,", "mi alma y mi suerte."),
        V("n39", "Contigo el mundo", "se siente más grande y más bonito."),
        Fv("p56", "Caminar a tu lado", "es mi plan favorito."),
        Fv("p58", "Porque contigo me encontré,", "y contigo me quiero quedar. ❤️")
      ], { max: 140, recompensa: "Cupón: una caminata juntas, sin prisa y de la mano 🚶‍♀️🚶‍♀️" }),

    peli(2, "Believe in Yourself", T.just, fo("p08"),
      "Trampolines, música y luces de neón. La película del estudio donde cada brinco es un latido.",
      "Disciplina, energía, motivación y resultados.", [
        V("believe", "Believe in Yourself:", "más que un estudio, un sueño."),
        Fv("p08", "Disciplina, energía,", "motivación y resultados."),
        V("estudio-neon", "Luces rojas, un latido de neón", "y mucha energía."),
        Fv("p05", "Ahí, entre trampolines,", "también se brinca de felicidad."),
        Fv("p45", "Cada trampolín", "guarda risas, sudor y ganas."),
        Fv("p49", "Me encanta verte entrenar", "con esa fuerza que tienes."),
        V("imparable", "Mente fuerte, cuerpo sano,", "mujer imparable."),
        Fv("p16", "Y lo mejor del estudio", "es cuando estamos juntas."),
        Fv("p07", "Hasta en caricatura", "se nota lo felices que somos."),
        Fv("p47", "Cree en ti, mi amor,", "porque yo creo en ti todos los días.")
      ], {
        max: 108,
        interaccion: {
          tipo: "codigo", modo: "texto", titulo: "Código secreto: nuestro lema",
          pregunta: "Completa la frase del estudio: «Believe in …»",
          placeholder: "Escribe la palabra", respuestas: ["Yourself", "believe in yourself"],
          pista: "En español sería «cree en ti».",
          ok: "¡Believe in Yourself! Cree en ti, como yo creo en ti. 💪"
        },
        recompensa: "Cupón: una clase juntas, yo pongo la música 🎶"
      }),

    peli(3, "Corazón de Peluditos", T.aire, fo("p28"),
      "Croquetas, donaciones y patitas. Una película sobre el amor que compartimos por los animalitos.",
      "Nuestro amor también tiene patitas.", [
        V("huellitas", "Hay corazones", "que también tienen patitas."),
        Fv("p28", "Juntas, ayudando", "a quienes no tienen voz."),
        Fv("p57", "Un uniforme lleno de perritos", "y una mirada llena de ternura."),
        Fv("p06", "Croquetas, vitaminas", "y mucho cariño para los peluditos."),
        Fv("p54", "Gatitos de neón", "y momentos para recordar."),
        Fv("p55", "Entre peluditos y premios,", "siempre una sonrisa."),
        V("n12", "Me enamora la forma", "en que cuidas a los que más lo necesitan."),
        Fv("p11", "Tu corazón es enorme,", "y yo tengo la suerte de estar en él."),
        V("latido", "Gracias por enseñarme", "que el amor se demuestra cuidando."),
        Fv("p25", "Te amo con todo y patitas,", "Reyna Isabel. 🐾")
      ], { max: 100, recompensa: "Cupón: un día de ayudar juntas a los peluditos 🐶🐱" }),

    peli(4, "Nuestras Salidas", T.polvo2, fo("p56"),
      "Fuentes, calles, conciertos y paseos. Cualquier lugar se vuelve aventura si vamos juntas.",
      "Cualquier lugar contigo es aventura.", [
        Fv("p18", "Cualquier lugar", "se vuelve especial contigo."),
        Fv("p23", "Brazos abiertos,", "como mi corazón cuando te veo."),
        Fv("p03", "Caminar entre la gente", "y sentirte cerca."),
        Fv("p20", "Paseos, globos", "y risas sin fin."),
        Fv("p56", "Tú y yo por la calle,", "con el mismo paso."),
        Fv("p12", "Con casco y todo,", "lista para rodar a tu lado."),
        V("concierto", "Aquel concierto,", "luces azules y tú a mi lado."),
        Fv("p58", "Cantar contigo", "es de mis cosas favoritas."),
        Fv("p22", "Las noches con amigos,", "pizza y carcajadas."),
        Fv("p21", "Que nunca se acaben", "nuestras salidas, mi amor.")
      ], { max: 82, recompensa: "Cupón: una salida, tú eliges el lugar 🗺️" }),

    peli(5, "Mi Persona Favorita", T.contigo2, fo("p48"),
      "Una película dedicada solo a ella: a su fuerza, a su belleza y a todo lo que la hace única.",
      "Todo lo que admiro de ti.", [
        Fv("p48", "Esta película", "es solo para ti."),
        Fv("p38", "Tus ojos,", "tu sonrisa, tu mirada."),
        Fv("p31", "Tu forma de ser,", "tan tuya, tan bonita."),
        Fv("p42", "Tu disciplina", "me inspira todos los días."),
        Fv("p44", "Tu fuerza,", "tu energía, tus ganas."),
        Fv("p53", "Eres constancia", "y eres corazón."),
        Fv("p39", "Eres alegría", "hasta en los días grises."),
        Fv("p35", "Eres mi orgullo,", "Reyna Isabel."),
        V("gracias", "Gracias por ser como eres:", "no cambies nunca."),
        Fv("p52", "Eres y serás", "mi persona favorita. ❤️")
      ], { max: 92, recompensa: "Cupón: un día de consentirte, tú mandas 👑" }),

    peli(6, "Gracias", T.cant, fo("p25"),
      "Todo lo que Berenice le agradece a Reyna Isabel: lo grande, lo pequeño y lo de todos los días.",
      "Todo lo que quiero agradecerte.", [
        V("gracias", "Gracias,", "Reyna Isabel."),
        Fv("p32", "Gracias por llegar a mi vida", "y quedarte."),
        Fv("p10", "Gracias por acompañarme", "en cada proyecto y cada sueño."),
        Fv("p16", "Gracias por brincar conmigo,", "literal y en la vida."),
        V("cafe", "Gracias por los detalles", "y las pláticas sin fin."),
        Fv("p15", "Gracias por hacerme reír", "hasta en los disfraces más locos. 😂"),
        Fv("p27", "Gracias por cuidarme", "cuando estoy cansada."),
        V("esc16", "Gracias por tomar mi mano", "en los días buenos y en los difíciles."),
        Fv("p01", "Gracias por creer en mí", "cuando yo dudaba."),
        V("teamo", "Gracias por existir.", "Te amo.")
      ], { max: 116, recompensa: "Cupón: un abrazo largo, sin reloj y sin prisa 🤗" }),

    peli(7, "Lo Que Viene", T.lover, fo("p19"),
      "Las metas, los sueños y los planes que Berenice quiere cumplir al lado de Reyna Isabel.",
      "Todo lo que vamos a lograr juntas.", [
        V("metas", "Esto es lo que sueño", "para nosotras."),
        Fv("p08", "Que el estudio siga creciendo", "y llenándose de gente feliz."),
        Fv("p51", "Más eventos,", "más brincos, más energía."),
        V("vuelo", "Viajes nuevos", "y lugares por conocer."),
        Fv("p28", "Seguir ayudando", "a los peluditos que nos necesiten."),
        V("esc11", "Muchos atardeceres", "para ver juntas."),
        Fv("p18", "Un hogar lleno de paz,", "de risas y de amor."),
        V("imparable", "Seguir siendo", "mujeres imparables."),
        Fv("p04", "Celebrar cada logro tuyo", "como si fuera mío."),
        V("siempre", "Y lo más importante:", "tú y yo, siempre.")
      ], {
        max: 108,
        interaccion: {
          tipo: "ordenar", titulo: "Ordena la historia",
          eventos: [
            "Llegaste a mi vida,",
            "contigo me encontré,",
            "soy polvo enamorado",
            "y contigo me quiero quedar. ❤️"
          ],
          ok: "¡Historia completa! Así lo siente Berenice."
        },
        recompensa: "Cupón: escribir juntas nuestra lista de sueños 📝"
      }),

    /* =================== SERIES =================== */
    {
      num: 8, tipo: "serie", titulo: "Latidos de Neón", anio: 2026, clasificacion: "TP",
      imagen: fo("p19"), ...T.contigo2, top10: false,
      sinopsis: "Trampolines, luces y mucho brinco: la vida en el estudio, en tres episodios.",
      creditos: cred(["Locación", "Believe in Yourself"], ["Banda sonora", "Contigo · Polvo Enamorado"]),
      episodios: [
        ep("Brincando Juntas", T.contigo2, "Donde cada brinco es un latido.", [
          V("estudio-neon", "Luces encendidas,", "música a todo volumen."),
          Fv("p33", "Un trampolín,", "una sonrisa y muchas ganas."),
          Fv("p14", "Bajo las luces verdes", "también se brilla."),
          Fv("p41", "Cada brinco", "nos hace más fuertes."),
          Fv("p40", "Y cada salto", "vale la pena."),
          Fv("p05", "Pero lo mejor", "es brincar contigo.")
        ], "Cupón: un entrenamiento juntas y luego un antojo 🍦"),
        ep("Noches de Neón", T.polvo2, "Las luces del estudio y nosotras.", [
          Fv("p45", "Cuando se apagan las luces", "y se prende el neón…"),
          Fv("p17", "el estudio se vuelve", "otro mundo."),
          Fv("p19", "Un latido rojo en la pared", "y tú a mi lado."),
          Fv("p24", "Hasta el descanso", "se ve bonito ahí."),
          Fv("p47", "Brazos arriba,", "a celebrar lo que somos."),
          V("latido", "Mi corazón late", "al ritmo del tuyo.")
        ], "Cupón: una noche de baile, solo tú y yo 💃"),
        ep("Disfraces y Risas", T.contigo, "Lo divertido de tenernos.", [
          Fv("p15", "Disfrazadas", "y sin pena."),
          Fv("p29", "Cuernitos y todo,", "pero un angelito."),
          Fv("p10", "Luces de colores", "y un abrazo."),
          Fv("p30", "Calcetines locos", "y una sonrisa enorme."),
          Fv("p59", "Hasta los calcetines", "tienen estilo."),
          Fv("p11", "Contigo todo", "es más divertido. 😄")
        ], "Cupón: una tarde de risas, tú eliges la película 🍿")
      ]
    },
    {
      num: 9, tipo: "serie", titulo: "Tú y Yo, Siempre", anio: 2026, clasificacion: "TP",
      imagen: fo("p32"), ...T.song, top10: false,
      sinopsis: "Lo cotidiano, lo pequeño y lo que nos espera. El último capítulo antes del final.",
      creditos: cred(["Guion", "Escrito con el corazón"], ["Banda sonora", "Your Song · Baila Mi Corazón · Can't Help Falling In Love"]),
      episodios: [
        ep("Mente Fuerte, Corazón Sano", T.song, "Lo que nos hace fuertes.", [
          V("imparable", "Mente fuerte,", "cuerpo sano."),
          Fv("p36", "Tu constancia", "me inspira."),
          Fv("p43", "Tu energía", "contagia a cualquiera."),
          Fv("p53", "Tus ganas", "no se rinden."),
          Fv("p34", "Juntas somos", "más fuertes."),
          Fv("p13", "Y con tu amor,", "mi corazón está sano.")
        ], "Cupón: un desayuno saludable preparado por mí 🥗"),
        ep("Nuestros Pequeños Momentos", T.baila, "Lo pequeño que se vuelve enorme.", [
          V("primer-mensaje", "Un mensaje tuyo", "me cambia el día."),
          Fv("p02", "Hasta con cubrebocas", "te mando paz y amor. ✌️"),
          Fv("p09", "Las fotos que te tomo,", "las que me tomas."),
          Fv("p26", "Las selfies", "en cualquier lugar."),
          V("olas", "Los ratos tranquilos", "que se sienten como mar."),
          Fv("p25", "Lo pequeño", "contigo es enorme.")
        ], "Cupón: una tarde sin celular, solo nosotras 📵"),
        ep("Para Siempre", T.cant2, "El final de esta serie y el principio de lo que sigue.", [
          V("siempre", "Tú y yo,", "siempre."),
          Fv("p21", "Lo que construimos", "paso a paso."),
          Fv("p32", "Las ganas", "de seguir juntas."),
          V("atardecer", "Que nunca nos falten", "los atardeceres."),
          Fv("p04", "Ni las risas,", "ni los abrazos."),
          V("continuara", "Esta historia continúa…", "Ahora te toca a ti: ve a El Final. ❤️")
        ], "Ya puedes ver: EL FINAL 🔴")
      ]
    },

    /* ===== PELÍCULA EXTRA (agregada después de las series para no mover los índices) ===== */
    peli(10, "Si Pudiera", T.si, fo("p58"),
      "Luces azules, Manuel Medrano en vivo y nosotras cantando. Una película para aquel concierto y para todo lo que haría por ti si pudiera.",
      "Si pudiera, te buscaría una y otra vez.", [
        V("medrano", "Si pudiera", "darle vueltas a la tierra una y otra vez…"),
        Fv("p58", "…te volvería a buscar a ti,", "con tus mismos ojos."),
        V("concierto", "Aquella noche de luces azules", "la canto contigo en el corazón."),
        Fv("p13", "Con tu misma boca", "y con tu misma piel."),
        Fv("p25", "Si pudiera detener el tiempo,", "lo haría en un momento así."),
        V("medrano", "Cantar a tu lado", "es de las cosas más bonitas que tengo."),
        Fv("p21", "Contigo comprendí", "lo que de verdad quiero."),
        Fv("p32", "Y no quiero perderme", "ni un momento más a tu lado."),
        V("nosotras", "Si pudiera elegir mil veces,", "te elegiría a ti mil veces."),
        Fv("p04", "Te amo, Reyna Isabel.", "Una y otra vez. ❤️")
      ], { max: 94, recompensa: "Cupón: otro concierto juntas, tú eliges a quién vamos a ver 🎤" })
  ];

  /* 6. DETRÁS DE CÁMARAS */
  const extras = [
    { titulo: "Casting", img: fo("perfil-pareja"), texto: "El papel protagónico siempre fue tuyo, Reyna Isabel." },
    { titulo: "Locaciones", img: fo("p45"), texto: "El estudio Believe in Yourself, fuentes, calles, conciertos y expos de peluditos." },
    { titulo: "Banda sonora", img: fo("p58"), texto: M.canciones.join(" · ") },
    { titulo: "Versión animada", img: fo("p11"), texto: "Hasta en caricatura se nota lo felices que somos." },
    { titulo: "Escenas eliminadas", img: fo("p15"), texto: "Hay escenas que solo existen para nosotras. Y así se quedan." }
  ];

  /* 7. TEMPORADA FINAL */
  const final = {
    titulo: "El Final: Tu Turno",
    sinopsis: "Después de 9 películas y 2 series, la protagonista toma la palabra. En este final, tú escribes el guion.",
    imagen: F.final,
    preguntas: [
      "¿Cuál es tu película o serie favorita de este regalo y por qué?",
      "¿Qué es lo que más te gusta de nosotras?",
      "¿Qué meta te gustaría que cumpliéramos juntas este año?",
      "¿A dónde te gustaría que fuera nuestra próxima salida?",
      `Escríbele a ${P.nombreA} algo que nunca le hayas dicho.`
    ],
    carta: (r) =>
`Reyna Isabel:

Llegaste al final del catálogo, pero no de la historia.

Dices que tu título favorito es "${r[0]}". El mío es cualquiera en el que sales tú.

Lo que más te gusta de nosotras: ${r[1]}. A mí también.

Nuestra próxima meta: ${r[2]}. Trato hecho.
Y la próxima salida: ${r[3]}. Ahí nos vemos.

${P.mensajeFinal}

Con todo mi corazón,
Berenice`
  };

  /* 8. CRÉDITOS Y POST-CRÉDITOS */
  const creditos = [
    ["Una producción original de", P.nombreA],
    ["Protagonizada por", "Reyna Isabel"],
    ["Coprotagonista", P.nombreA],
    ["Dirección", "Berenice, con todo su amor"],
    ["Banda sonora", M.canciones.join(" · ")],
    ["Locaciones", "Believe in Yourself, fuentes, calles y conciertos"],
    ["Coreografía", "Trampolines y mucho corazón"],
    ["Efectos especiales", "Luces de neón y latidos"],
    ["Dobles de riesgo", "Ninguno. Todo fue real."],
    ["Agradecimientos especiales", "A todos los peluditos"],
    ["", "Ningún corazón fue dañado durante la filmación de estas películas y series."],
    ["", `© ${new Date().getFullYear()} ${P.nombreA} & ${P.nombreB}. Todos los derechos reservados (para nosotras).`]
  ];

  const postCreditos = {
    imagen: F.postCreditos,
    etiqueta: "ESCENA POST-CRÉDITOS",
    texto: `${P.nombreB}… nuestra historia acaba de ser renovada por muchas temporadas más.`,
    anuncio: "Nueva temporada",
    subtitulo: "Próximamente: más brincos, más salidas y más nosotras.",
    sorpresa: "Soy polvo enamorado, y contigo me encontré. ❤️"
  };

  // Paquete de $149: los 3 juegos van como retos (Trivia, Código secreto, Ordena); sin arcade
  const arcades = [];

  return { pareja: P, fotos: F, media: M, acceso, notificacion, sitio, temporadas, extras, final, creditos, postCreditos, arcades };
})();
