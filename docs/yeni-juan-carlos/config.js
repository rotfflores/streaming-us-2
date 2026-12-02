/* =====================================================================
   TEMPORADAS DE NOSOTROS — Para Juan Carlos, de Yeni
   Paquete Nuestra Temporada ($149): 8 películas, 2 series (3 episodios c/u) y 3 juegos
   como retos (Trivia, Código secreto, Ordena la historia). Sin juegos arcade.
   Envía: Yeni Erideth. Recibe: Juan Carlos. Aniversario: 6 de diciembre de 2007 (19 años de casados).
   Contraseña: 061207. Historia de la clienta: va en la película 0 (sin la parte de reclamos,
   para dejarla romántica). Él está lejos (videollamadas); ella lo extraña y quiere que regrese.
   Canciones de la clienta (Que Vuelvas, Tú de Qué Vas, Die With A Smile, En Mi Corazón Vivirás)
   cortadas poco antes del clímax, 2 cortes c/u, + 5 cortes del proyecto original (pedro-ruby).
   52 fotos de la clienta (assets/fotos/v = foto completa sobre fondo difuminado)
   + 19 animaciones hechas para este pedido + 14 clips de stock verticales.
   ===================================================================== */
window.TDN = (function () {

  /* 1. DATOS */
  const P = {
    nombreA: "Yeni",
    nombreB: "Juan Carlos",
    apodos: ["mi amor"],
    fechaInicio: "2007-12-06",
    aniosManual: 19,
    ciudad: "",
    primeraCita: "",
    cancion: "En Mi Corazón Vivirás",
    artista: "Phil Collins",
    viajes: [],
    dificiles: [],
    anecdota: "",
    culpableAnecdota: 0,
    gustosB: ["Tu sonrisa", "Que siempre te aferras", "Tu esfuerzo por nuestra familia"],
    suenos: ["Que regreses pronto", "Seguir adelante juntos", "Ver crecer a nuestros hijos"],
    mensajeFinal: "Eres el amor de mi vida y el número 1 en mi corazón. Ya te extraño demasiado: apúrate a regresar. Te amo, Juan. ❤️"
  };
  P.anioInicio = 2007;
  P.anios = P.aniosManual || 1;
  P.fechaCodigo = "06122007";
  P.apodo = P.apodos[0];

  /* 2. FOTOS */
  const fo = (n) => "assets/fotos/" + n + ".webp?v=1";
  const F = {
    hero: fo("hero"),
    perfilB: fo("perfil-juan"),
    perfilPareja: fo("perfil-pareja"),
    t0: fo("y57"), t1: fo("y27"), t2: fo("y31"), t3: fo("y26"),
    t4: fo("y08"), t5: fo("y10"), t6: fo("y20"), t7: fo("y36"),
    final: fo("y57"),
    puzzle: fo("y02"),
    puzzle2: "",
    postCreditos: "assets/video/v/regresa.webp?v=1"
  };

  /* 3. AUDIO / VIDEO (cada canción empieza poco antes de su clímax) */
  const A = (n) => "assets/audio/" + n + ".mp3";
  const T = {
    corazon:  { musica: A("en-mi-corazon"),      cancion: "En Mi Corazón Vivirás · Phil Collins" },
    corazon2: { musica: A("en-mi-corazon-2"),    cancion: "En Mi Corazón Vivirás · Phil Collins" },
    tuque:    { musica: A("tu-de-que-vas"),      cancion: "Tú de Qué Vas · Franco de Vita" },
    tuque2:   { musica: A("tu-de-que-vas-2"),    cancion: "Tú de Qué Vas · Franco de Vita" },
    vuelvas:  { musica: A("que-vuelvas"),        cancion: "Que Vuelvas · Carín León y Grupo Frontera" },
    vuelvas2: { musica: A("que-vuelvas-2"),      cancion: "Que Vuelvas · Carín León y Grupo Frontera" },
    smile:    { musica: A("die-with-a-smile"),   cancion: "Die With A Smile · Lady Gaga y Bruno Mars" },
    smile2:   { musica: A("die-with-a-smile-2"), cancion: "Die With A Smile · Lady Gaga y Bruno Mars" },
    just:     { musica: A("just-the-way-a"),     cancion: "Just The Way You Are · Bruno Mars" },
    cant:     { musica: A("cant-help-a"),        cancion: "Can't Help Falling In Love · Elvis Presley" },
    cant2:    { musica: A("cant-help-b"),        cancion: "Can't Help Falling In Love · Elvis Presley" },
    lover:    { musica: A("lover-a"),            cancion: "Lover · Taylor Swift" },
    youi:     { musica: A("you-and-i-a"),        cancion: "You & I · One Direction" },
    song:     { musica: A("your-song-a"),        cancion: "Your Song · Rita Ora" }
  };
  const M = {
    intro: "assets/audio/intro.mp3",
    temporadas: [T.corazon.musica, T.tuque.musica, T.vuelvas.musica, T.smile.musica, T.just.musica, T.cant.musica],
    canciones: [T.corazon.cancion, T.tuque.cancion, T.vuelvas.cancion, T.smile.cancion, T.just.cancion, T.cant.cancion, T.song.cancion, T.lover.cancion, T.youi.cancion],
    musica: "",
    videoFinal: "assets/video/v/continuara.mp4?v=1",
    audioRemitente: ""
  };

  /* 4. ACCESO Y NOTIFICACIÓN */
  const acceso = {
    demo: false,
    cualquierClave: false,
    password: "061207",
    pistaPassword: "El día que nos casamos (DDMMAA)",
    estreno: ""
  };

  const notificacion = { whatsapp: "527221666659", email: "", endpoint: "" };

  const sitio = {
    url: new URL("./", location.href).href,
    coincidencia: 100,
    clasificacion: "TP",
    clasificacionTexto: "19 años de matrimonio",
    heroTag: "19 AÑOS DE MATRIMONIO",
    heroTop: "N.º 1 en mi corazón",
    sinopsis: `19 años de altas y bajas, y aquí seguimos. ` +
              `8 películas y 2 series originales de Yeni para ti, ${P.nombreB}.`,
    estrenoTexto: `8 películas y 2 series originales para ti, ${P.nombreB}`,
    generos: ["Romance", "Familia", "Basada en hechos reales"],
    filaRecomendada: "Para Juan Carlos, de Yeni"
  };

  /* 5. PELÍCULAS Y SERIES */
  // V(n): video/animación vertical en assets/video/v/ · Fv(n): foto completa en assets/fotos/v/
  const V = (n, ...t) => ({ img: "assets/video/v/" + n + ".mp4?v=1", poster: "assets/video/v/" + n + ".webp?v=1", texto: t });
  const Fv = (n, ...t) => ({ img: "assets/fotos/v/" + n + ".webp?v=1", texto: t });
  const cred = (...extra) => [["Protagonizada por", `${P.nombreB} y ${P.nombreA}`], ...extra, ["Dirección", "Yeni, con todo su corazón"]];
  const dur = (escenas, max) => Math.min(6 + 11 * escenas.length, max || 999);
  const peli = (num, titulo, track, imagen, sinopsis, descripcion, escenas, extra = {}) => ({
    num, tipo: "pelicula", titulo, anio: 2026, clasificacion: "TP", imagen, ...track, top10: num < 4,
    sinopsis, creditos: cred(["Banda sonora", track.cancion]),
    episodios: [{ titulo, descripcion, duracion: extra.dur || dur(escenas, extra.max), escenas, ...(extra.interaccion ? { interaccion: extra.interaccion } : {}), recompensa: extra.recompensa }]
  });
  const ep = (titulo, track, descripcion, escenas, recompensa, interaccion) => ({ titulo, descripcion, duracion: dur(escenas), escenas, ...track, recompensa, ...(interaccion ? { interaccion } : {}) });

  const temporadas = [
    /* =================== PELÍCULAS =================== */
    peli(0, "Eres el Amor de Mi Vida", T.corazon, fo("y57"),
      "Lo que Yeni nunca te había dicho en 19 años, palabra por palabra. Basada en una historia real: la de ustedes.",
      "Lo que nunca te había dicho.", [
        V("titulo", "Juan:", "esta película es para ti."),
        Fv("y27", "Juan, hoy ya son 19 años de matrimonio.", "No ha sido fácil,"),
        V("altas", "hemos pasado altas y bajas,", "creo que más bajas…"),
        Fv("y10", "pero mira: gracias a Jehová aquí seguimos,", "echándole ganas los dos", "para seguir adelante juntos."),
        V("gracias", "Gracias por formar parte de mi vida", "y siempre aferrarte."),
        Fv("y57", "Creo que en 19 años nunca te lo he dicho,", "pero quiero que sepas", "que eres el amor de mi vida."),
        V("meatrevi", "Hubo cosas que hicieron que guardara mis sentimientos,", "y aunque ahorita lo hice con miedo,", "me atreví."),
        Fv("y36", "Aunque sinceramente siento que yo soy la última en tu corazón,", "quiero que sepas que tú no lo eres del mío:"),
        V("numero1", "hablando terrenalmente, eres el número 1,", "sabes a qué me refiero 🤭"),
        Fv("y31", "Sé que dirás que no me crees,", "pero es la verdad."),
        Fv("y02", "Sé que esto es extraño para ti", "después de todo lo que hemos pasado,", "pero te quiero demasiado."),
        V("extrano", "Ya te extraño demasiado…"),
        Fv("y59", "Quiero que te apures a regresar, por favor.", "Te amo, Juan. ❤️")
      ], {
        dur: 176,
        interaccion: {
          tipo: "quiz", titulo: "Trivia: lo que eres para mí",
          pregunta: "Después de 19 años, ¿qué eres tú para mí?",
          opciones: ["El amor de mi vida", "Un buen amigo", "Un compañero de casa"], correcta: 0,
          ok: "¡Eso eres! El amor de mi vida y el número 1 en mi corazón."
        },
        recompensa: "Cupón: una cena solo para los dos cuando regreses 🍷"
      }),

    peli(1, "19 Años de Matrimonio", T.tuque, fo("y27"),
      "Del 6 de diciembre de 2007 a hoy. La película del día que dijimos que sí y de todo lo que vino después.",
      "Si me dieran a elegir otra vez, te elegiría.", [
        V("diecinueve", "19 años", "de casados."),
        V("boda", "Un 6 de diciembre de 2007", "dijimos que sí."),
        Fv("y02", "Tú de traje,", "yo de blanco."),
        Fv("y27", "Dos muchachos", "con toda una vida por delante."),
        Fv("y10", "«Juan y Yeni»,", "decía nuestro pastel."),
        Fv("salon", "Prometimos caminar juntos", "con Jehová de por medio."),
        Fv("y26", "Y de ese sí", "nació nuestra familia."),
        Fv("y11", "Paseos, playas", "y muchos recuerdos."),
        Fv("y57", "19 años después,", "aquí seguimos."),
        V("siempre", "Y si me dieran a elegir otra vez,", "te elegiría sin pensarlo.")
      ], { max: 116, recompensa: "Cupón: ver juntos las fotos de nuestra boda con un cafecito ☕" }),

    peli(2, "Que Vuelvas", T.vuelvas, fo("y31"),
      "Tú allá y yo aquí. Una película sobre la distancia, las videollamadas y las ganas de tenerte de vuelta.",
      "Aunque estés lejos, mi corazón está contigo.", [
        V("distancia", "No importa la distancia,", "mi corazón está contigo."),
        Fv("y39", "Tú allá, entre la nieve,", "y yo aquí, contando los días."),
        V("llamada", "Cada llamada", "me acerca a ti."),
        Fv("y31", "Esa sonrisa tuya", "en cada videollamada."),
        Fv("y38", "Y yo del otro lado,", "esperando escucharte."),
        Fv("y44", "Aunque sea a través de una pantalla,", "te siento cerca."),
        Fv("y55", "Sé que trabajas duro", "por nuestra familia."),
        V("extrano", "Pero te extraño", "demasiado."),
        Fv("y52", "Quisiera pedirte que vuelvas,", "que vuelvas…"),
        V("regresa", "Regresa pronto, amor.", "Aquí te espero.")
      ], { max: 116, recompensa: "Cupón: un abrazo de bienvenida que dure lo que tú quieras 🤗" }),

    peli(3, "Nuestra Familia", T.smile, fo("y26"),
      "Bebés, festivales, graduaciones y travesuras. La película de lo más bonito que hemos hecho juntos.",
      "Lo más bonito que hemos construido.", [
        V("familia", "Nuestra familia,", "nuestro tesoro."),
        Fv("y26", "Juan, Yeni", "y nuestros hijos."),
        Fv("y04", "Desde que eran bebés,", "nuestro mundo cambió."),
        Fv("y03", "Baños en la tina,", "risas y travesuras."),
        Fv("y12", "Bien arreglados", "para las ocasiones especiales."),
        Fv("y13", "Bailables, festivales", "y mucho orgullo."),
        Fv("y14", "Cada ciclo escolar,", "un logro más."),
        Fv("y45", "Graduaciones", "que celebramos juntos."),
        Fv("y23", "Todo lo que hemos construido", "se ve en ellos."),
        Fv("hijos", "Gracias por esta familia,", "Juan.")
      ], { max: 116, recompensa: "Cupón: un día en familia, tú eliges el plan 👨‍👩‍👧‍👦" }),

    peli(4, "Días de Playa", T.just, fo("y08"),
      "Arena, olas y los niños felices. Una película de los paseos que más disfrutamos.",
      "Mar, sol y familia.", [
        V("playa", "Días de mar", "y de sol."),
        Fv("y05", "Los niños en la arena,", "felices."),
        Fv("y08", "Las olas,", "el mar y nosotros."),
        Fv("y09", "Mojándonos los pies", "sin prisa."),
        Fv("y11", "Con toda la familia,", "recuerdos que no se olvidan."),
        Fv("y17", "Y tú, con tu selfie", "frente al mar. 😄"),
        Fv("y18", "Disfrutando el agua", "como niño."),
        Fv("y25", "Paseos", "bajo las palmeras."),
        V("atardecer", "Que nunca nos falten", "más días así.")
      ], { max: 104, recompensa: "Cupón: un día de playa en familia 🏖️" }),

    peli(5, "Gracias a Jehová", T.cant, fo("y10"),
      "En los días buenos y en los difíciles, Él nos ha sostenido. Una película de fe y de gratitud.",
      "Gracias por cada día juntos.", [
        V("jehova", "Gracias a Jehová,", "aquí seguimos."),
        Fv("salon", "Él ha estado con nosotros", "en cada paso."),
        Fv("y02", "Desde el día de nuestra boda", "nos tomó de la mano."),
        Fv("y22", "En los días buenos", "y en los difíciles."),
        Fv("y26", "Nos dio una familia", "y un hogar."),
        V("aferrados", "Gracias por aferrarte", "a nosotros."),
        Fv("y57", "Gracias por seguir aquí,", "luchando a mi lado."),
        V("olas", "Gracias a Jehová", "por cada día juntos."),
        Fv("y23", "Y por nuestros hijos,", "nuestra mayor bendición."),
        V("esc16", "Seguimos adelante,", "juntos. 🙏")
      ], { max: 116, recompensa: "Cupón: una tarde tranquila, solo tú y yo 🌅" }),

    peli(6, "El Hombre de la Casa", T.song, fo("y20"),
      "Papá, cocinero y trabajador incansable. Una película para agradecerte todo lo que haces por nosotros.",
      "Gracias por tu esfuerzo.", [
        V("esfuerzo", "Gracias por tu esfuerzo", "por nuestra familia."),
        Fv("y21", "Tú en la cocina,", "con el sazón de siempre."),
        Fv("y15", "Asando para todos", "en los paseos."),
        Fv("y16", "Trabajando sin descanso", "por los tuyos."),
        Fv("y20", "Abrazos de papá", "que lo curan todo."),
        Fv("y19", "Tu niña", "y tú."),
        Fv("y24", "Siempre presente", "para los niños."),
        Fv("y51", "Lejos, pero trabajando duro", "por nuestra familia."),
        Fv("y54", "Gracias por todo,", "Juan Carlos.")
      ], { max: 100, recompensa: "Cupón: un día sin pendientes, para que descanses 🛋️" }),

    peli(7, "Eres el Número 1", T.tuque2, fo("y36"),
      "Tal vez no te lo digo seguido, pero en mi corazón no hay nadie antes que tú.",
      "El primero en mi corazón.", [
        V("numero1", "Eres el número 1", "de mi corazón."),
        Fv("y53", "Tal vez no te lo digo seguido,", "pero eres el primero en mi corazón."),
        Fv("y36", "Tu risa", "me alegra el día."),
        Fv("y42", "Tus caras chistosas", "me hacen reír. 😄"),
        Fv("y48", "Tú, a tu manera,", "siempre pendiente."),
        Fv("y56", "Cada kilómetro que recorres", "es por nosotros."),
        V("amorvida", "Eres el amor", "de mi vida."),
        Fv("y58", "No hay un minuto de mi tiempo", "en que no pases por mi pensamiento."),
        Fv("y57", "Eres mi número 1,", "hoy y siempre. ❤️")
      ], { max: 110, recompensa: "Cupón: tu comida favorita, hecha por mí 🍲" }),

    /* =================== SERIES =================== */
    {
      num: 8, tipo: "serie", titulo: "Altas y Bajas", anio: 2026, clasificacion: "TP",
      imagen: fo("y22"), ...T.smile2, top10: false,
      sinopsis: "19 años no son fáciles. Una serie sobre una pareja que, pase lo que pase, sigue adelante.",
      creditos: cred(["Guion", "19 años de vida real"], ["Banda sonora", "Die With A Smile · Lover · You & I"]),
      episodios: [
        ep("No Ha Sido Fácil", T.smile2, "Los días buenos y los difíciles.", [
          V("altas", "No ha sido fácil…", "y aquí seguimos."),
          Fv("y27", "Empezamos muy jóvenes,", "con mucho amor."),
          Fv("y22", "Hubo días buenos", "y días difíciles."),
          V("esc16", "Pero seguimos", "de la mano."),
          Fv("y26", "Y aquí estamos,", "con nuestra familia."),
          V("esc08", "Paso a paso,", "año tras año.")
        ], "Cupón: una plática larga, sin prisa y con cafecito ☕"),
        ep("Siempre Aferrados", T.lover, "Gracias por nunca soltarnos.", [
          V("aferrados", "Gracias por", "aferrarte siempre."),
          Fv("y10", "Desde aquel pastel", "de «Juan y Yeni»."),
          Fv("y45", "En cada logro", "de nuestros hijos."),
          Fv("y20", "En cada abrazo", "de papá."),
          V("n20", "Aunque el camino se ponga cuesta arriba,", "seguimos pedaleando juntos."),
          Fv("y57", "Tú y yo,", "aferrados.")
        ], "Cupón: una salida sorpresa, yo la planeo 🗺️", {
          tipo: "codigo", modo: "fecha", titulo: "Código secreto: nuestro día",
          pregunta: "¿Qué día nos casamos?",
          placeholder: "DD/MM/AAAA", respuestas: ["06122007", "061207", "6122007"],
          pista: "Un día de diciembre de 2007. 💍",
          ok: "¡6 de diciembre de 2007! El día que dijimos que sí."
        }),
        ep("Echándole Ganas", T.youi, "Los dos, para seguir adelante juntos.", [
          V("esc03", "Echándole ganas", "los dos."),
          Fv("y15", "Con trabajo,", "con sazón"),
          Fv("y12", "y con nuestros hijos", "como motor."),
          Fv("y08", "Para seguir disfrutando", "de la vida juntos."),
          Fv("y23", "Lo que tenemos", "vale todo el esfuerzo."),
          V("siempre", "Tú y yo,", "juntos para siempre.")
        ], "Cupón: planear juntos lo que viene 📝")
      ]
    },
    {
      num: 9, tipo: "serie", titulo: "Regresa Pronto", anio: 2026, clasificacion: "TP",
      imagen: fo("y59"), ...T.corazon2, top10: false,
      sinopsis: "Videollamadas, noches de extrañarte y un solo deseo: que vuelvas. El último capítulo antes del final.",
      creditos: cred(["Guion", "Escrito con el corazón"], ["Banda sonora", "En Mi Corazón Vivirás · Can't Help Falling In Love · Que Vuelvas"]),
      episodios: [
        ep("Videollamadas", T.corazon2, "Una pantalla que nos acerca.", [
          V("llamada", "Cada llamada", "me acerca a ti."),
          Fv("y32", "Hola, amor.", "¿Cómo te fue hoy?"),
          Fv("y29", "Los niños también", "te mandan sus caras chistosas. 🦒"),
          Fv("y35", "Contándonos", "cómo nos fue."),
          Fv("y37", "Hasta que se nos va", "el sueño."),
          Fv("y47", "Y los niños,", "felices de verte.")
        ], "Cupón: una videollamada larga, sin colgar temprano 📱"),
        ep("Ya Te Extraño", T.cant2, "Las noches sin ti.", [
          V("extrano", "Ya te extraño", "demasiado."),
          Fv("y39", "Allá hace frío,", "aquí falta tu calor."),
          Fv("y55", "Te cuidas mucho,", "por favor."),
          V("vuelo", "Cuento los días", "para verte llegar."),
          Fv("y28", "Tu cara al despertar", "es lo que más extraño."),
          Fv("y50", "Te extraño demasiado,", "Juan.")
        ], "Cupón: el desayuno de bienvenida, hecho por mí 🍳"),
        ep("Que Vuelvas", T.vuelvas2, "El final de esta serie y el principio de lo que sigue.", [
          V("regresa", "Regresa pronto,", "aquí te espero."),
          Fv("y59", "Apúrate a regresar,", "por favor."),
          Fv("y44", "Aunque la pantalla nos acerca,", "quiero tenerte aquí."),
          Fv("y57", "Aquí te espero,", "como siempre."),
          V("teamo", "Te amo,", "Juan Carlos."),
          V("continuara", "Esta historia continúa…", "Ahora te toca a ti: ve a El Final. ❤️")
        ], "Ya puedes ver: EL FINAL 🔴", {
          tipo: "ordenar", titulo: "Ordena el mensaje de Yeni",
          eventos: [
            "Hoy ya son 19 años de matrimonio,",
            "gracias a Jehová aquí seguimos,",
            "quiero que sepas que eres el amor de mi vida,",
            "ya te extraño: apúrate a regresar. ❤️"
          ],
          ok: "¡Mensaje completo! Así te lo dice Yeni."
        })
      ]
    }
  ];

  /* 6. DETRÁS DE CÁMARAS */
  const extras = [
    { titulo: "Casting", img: fo("y27"), texto: "El papel protagónico es tuyo desde el 6 de diciembre de 2007." },
    { titulo: "Locaciones", img: fo("y08"), texto: "La playa, la cocina, nuestra casa y cada videollamada." },
    { titulo: "Banda sonora", img: fo("y57"), texto: M.canciones.join(" · ") },
    { titulo: "Elenco de lujo", img: fo("y12"), texto: "Nuestros hijos, los mejores coprotagonistas." },
    { titulo: "Escenas eliminadas", img: fo("y10"), texto: "Hay escenas que solo existen para nosotros. Y así se quedan." }
  ];

  /* 7. TEMPORADA FINAL */
  const final = {
    titulo: "El Final: Tu Turno",
    sinopsis: "Después de 8 películas y 2 series, el protagonista toma la palabra. En este final, tú escribes el guion.",
    imagen: F.final,
    preguntas: [
      "¿Cuál es tu película o serie favorita de este regalo y por qué?",
      "¿Cuál es tu recuerdo favorito de estos 19 años?",
      "¿Qué es lo primero que quieres hacer cuando regreses?",
      "¿Qué meta te gustaría que cumpliéramos juntos?",
      "Escríbeme algo que nunca me hayas dicho."
    ],
    carta: (r) =>
`Juan:

Llegaste al final del catálogo, pero no de nuestra historia.

Dices que tu título favorito es "${r[0]}". El mío es cualquiera en el que sales tú.

Tu recuerdo favorito de estos 19 años: ${r[1]}. Gracias a Jehová, vamos por muchos más.

Lo primero que quieres hacer cuando regreses: ${r[2]}. Aquí te espero.
Y nuestra próxima meta: ${r[3]}. Trato hecho, juntos.

${P.mensajeFinal}

Con todo mi corazón,
Yeni`
  };

  /* 8. CRÉDITOS Y POST-CRÉDITOS */
  const creditos = [
    ["Una producción original de", "Yeni"],
    ["Protagonizada por", "Juan Carlos"],
    ["Coprotagonistas", "Nuestros hijos"],
    ["Dirección", "Yeni, con todo su corazón"],
    ["Banda sonora", M.canciones.join(" · ")],
    ["Locaciones", "Nuestra boda, la playa, nuestra casa y cada videollamada"],
    ["Escenas de acción", "19 años de altas y bajas"],
    ["Efectos especiales", "Las ganas de seguir adelante juntos"],
    ["Dobles de riesgo", "Ninguno. Todo fue real."],
    ["Agradecimientos especiales", "A Jehová, por sostenernos"],
    ["", "Ningún corazón fue dañado durante la filmación de estas películas y series."],
    ["", `© ${new Date().getFullYear()} Juan y Yeni. Todos los derechos reservados (para nosotros).`]
  ];

  const postCreditos = {
    imagen: F.postCreditos,
    etiqueta: "ESCENA POST-CRÉDITOS",
    texto: `${P.nombreB}… nuestra historia acaba de ser renovada por muchas temporadas más.`,
    anuncio: "Nueva temporada",
    subtitulo: "Próximamente: el regreso más esperado. Y el año 20 juntos.",
    sorpresa: "Eres el amor de mi vida. Regresa pronto. ❤️"
  };

  // Paquete de $149: los 3 juegos van como retos (Trivia, Código secreto, Ordena); sin arcade
  const arcades = [];

  return { pareja: P, fotos: F, media: M, acceso, notificacion, sitio, temporadas, extras, final, creditos, postCreditos, arcades };
})();
