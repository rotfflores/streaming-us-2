/* =====================================================================
   TEMPORADAS DE NOSOTROS — Para Regina Isabella (su cumpleaños 12)
   Paquete Nuestro Capítulo ($79): 4 películas, 1 serie (3 episodios), 1 juego (memorama).
   Envía: su papá, Jesús Ávila. Recibe: su hija Regina Isabella. Contraseña: ninguna (Obed la quitó 2026-12-01).
   Nota del cliente: "Sería una felicitación de cumpleaños para mi hija a la cuál no veo hace 4 años".
   Tono: amor de papá, la extraña, esperanza de volver a verla (NO romántico).
   9 fotos + 1 video del papá (sus palabras = película 0 y serie ep. 3 con su voz;
   también es la escena oculta de El Final). 16 animaciones hechas para este pedido +
   clips de stock verticales. Canciones del cliente cortadas en el clímax.
   ===================================================================== */
window.TDN = (function () {

  /* 1. DATOS */
  const P = {
    nombreA: "Tu papá",
    nombreB: "Regina Isabella",
    apodos: ["mi niña", "mi princesita"],
    fechaInicio: "",
    aniosManual: 12,
    ciudad: "",
    primeraCita: "",
    cancion: "No Importa la Distancia",
    artista: "Ricky Martin",
    viajes: [],
    dificiles: [],
    anecdota: "",
    culpableAnecdota: 0,
    gustosB: ["Tu sonrisa", "Tus ojitos", "Tu corazón tan bonito"],
    suenos: ["Que todas tus metas se cumplan", "Que todos tus sueños se hagan realidad", "Volver a darte un fuerte abrazo"],
    mensajeFinal: "Te quiero mucho, Regina. Acuérdate: siempre estaré contigo para lo que ocupes. ¡Felices 12, mi niña! Un besote. — Papá ❤"
  };
  P.anioInicio = 2014;
  P.anios = P.aniosManual || 1;
  P.fechaCodigo = "";
  P.apodo = P.apodos[0];

  /* 2. FOTOS */
  const fo = (n) => "assets/fotos/" + n + ".webp?v=1";
  const F = {
    hero: "assets/fotos/hero.webp?v=1",
    perfilB: fo("perfil-regina").replace("v=1","v=2"),
    perfilPareja: fo("perfil-pareja").replace("v=1","v=2"),
    // t0..t5 también son las cartas del memorama de fotos
    t0: fo("p04"), t1: fo("p09"), t2: fo("p05"),
    t3: fo("p07"), t4: fo("p02"), t5: fo("p08"),
    t6: fo("p06"), t7: fo("p03"),
    final: fo("p05"),
    puzzle: fo("p04"),
    puzzle2: "",
    postCreditos: "assets/video/v/tequiero.webp?v=1"
  };

  /* 3. AUDIO / VIDEO (cada canción empieza en su clímax) */
  const M = {
    intro: "assets/audio/intro.mp3",
    temporadas: [
      "assets/audio/no-importa-la-distancia.mp3",
      "assets/audio/tus-ojos.mp3",
      "assets/audio/como-te-extrano.mp3",
      "assets/audio/mi-verdad.mp3",
      "assets/audio/kilometros.mp3"
    ],
    canciones: [
      "No Importa la Distancia · Ricky Martin",
      "Tus Ojos · Los Cafres",
      "Cómo Te Extraño · Café Tacvba",
      "Mi Verdad · Maná ft. Shakira",
      "Kilómetros · Los Caligaris"
    ],
    musica: "",
    videoFinal: "assets/video/mensaje-papa.mp4?v=1",
    audioRemitente: ""
  };

  /* 4. ACCESO Y NOTIFICACIÓN */
  const acceso = {
    demo: false,
    cualquierClave: false,
    password: "",
    pistaPassword: "Tu nombre",
    estreno: ""
  };

  const notificacion = { whatsapp: "524622916420", email: "", endpoint: "" };

  const sitio = {
    url: new URL("./", location.href).href,
    coincidencia: 100,
    clasificacion: "TP",
    clasificacionTexto: "Feliz cumpleaños 12",
    heroTag: "FELICES 12, MI NIÑA",
    heroTop: "N.º 1 en el corazón de papá",
    sinopsis: `Hoy cumples 12 años y, aunque estemos lejos, tu papá quiso estar contigo en tu día. ` +
              `4 películas y 1 serie de tu papá, para ${P.nombreB}.`,
    estrenoTexto: `4 películas y 1 serie de tu papá por tu cumpleaños`,
    generos: ["Cumpleaños", "Familia", "Papá e hija", "Basada en una historia real"],
    filaRecomendada: "Para Regina, de papá"
  };

  /* 5. PELÍCULAS Y SERIES */
  // V(n): animación o clip vertical en assets/video/v/ · Fv(n): foto completa en assets/fotos/v/
  // Vs(n): video del papá CON SU VOZ (escena con sonido)
  const V = (n, ...t) => ({ img: "assets/video/v/" + n + ".mp4?v=2", poster: "assets/video/v/" + n + ".webp?v=2", texto: t });
  const Vs = (n, ...t) => ({ video: "assets/video/v/" + n + ".mp4?v=1", texto: t });
  const Fv = (n, ...t) => ({ img: "assets/fotos/v/" + n + ".webp?v=1", texto: t });
  const son = (i) => ({ musica: M.temporadas[i], cancion: M.canciones[i] });
  const cred = (...extra) => [["Protagonizada por", `${P.nombreB}, mi niña`], ...extra, ["Dirección", "Tu papá"]];

  const temporadas = [
    /* =================== PELÍCULAS =================== */
    {
      num: 0, tipo: "pelicula", titulo: "Feliz Cumpleaños Regina", anio: 2026, clasificacion: "TP",
      imagen: F.t0, ...son(0), top10: true,
      sinopsis: "Las palabras de tu papá por tu cumpleaños número 12. No importa la distancia: hoy está contigo.",
      creditos: cred(["Guion", "Tu papá, con todo su corazón"], ["Banda sonora", M.canciones[0]]),
      episodios: [{
        titulo: "Feliz Cumpleaños Regina", duracion: 150,
        descripcion: "Lo que tu papá quiere decirte hoy.",
        escenas: [
          V("titulo", "Hola, mi niña.", "¿Cómo estás?"),
          Fv("p04", "Solo quiero felicitarte hoy", "en tu cumpleaños."),
          V("doce", "Espero que te la estés pasando", "muy, muy bien."),
          Fv("p05", "Que todas tus metas se cumplan,", "que todos tus sueños se hagan realidad."),
          V("pastel", "Y felices 12, mi niña.", "🎂"),
          Fv("p07", "Sabes que te quiero mucho", "y te extraño mucho,"),
          V("distancia", "pero hoy, en tu cumpleaños,", "quiero que te la pases muy bien."),
          Fv("q05", "Y si ves esto después de un tiempo,", "ojalá te la hayas pasado muy bien."),
          V("abrazo", "Te mando un fuerte abrazo", "y un besote."),
          Fv("p02", "Que seas feliz, mi niña. Te quiero mucho, Regina.", "Acuérdate: siempre estaré contigo para lo que ocupes. ❤")
        ],
        recompensa: "Cupón: un abrazo de papá, el más fuerte de todos, para cuando nos veamos 🤗"
      }]
    },
    {
      num: 1, tipo: "pelicula", titulo: "Hoy, Tu Cumpleaños", anio: 2026, clasificacion: "TP",
      imagen: F.t2, ...son(2), top10: true,
      sinopsis: "Hoy, en tu cumpleaños, papá te extraña más que nunca y piensa en la niña más bonita del mundo: tú.",
      creditos: cred(["Reparto", "Regina Isabella y su papá"], ["Banda sonora", M.canciones[2]]),
      episodios: [{
        titulo: "Hoy, Tu Cumpleaños", duracion: 116,
        descripcion: "Todo lo que papá ve cuando piensa en ti.",
        escenas: [
          V("princesa", "Desde el primer día", "fuiste mi princesita."),
          Fv("p08", "Tu carita de cumpleaños,", "tu vestido de princesa…"),
          Fv("p03", "Tu sonrisa", "ilumina cualquier lugar."),
          Fv("q04", "Mi niña con estilo,", "la más bonita del mundo. 😎"),
          Fv("p06", "Mi niña valiente,", "arriba de su caballo. 🐴"),
          Fv("q14", "Tan tierna,", "tan llena de vida. 🐶"),
          Fv("q07", "Cada foto tuya", "es un tesoro para mí."),
          Fv("q11", "Esa sonrisa traviesa", "que tanto extraño."),
          Fv("q09", "Eres lo más bonito", "que me ha dado la vida."),
          V("estrella", "Princesita mía,", "siempre estoy contigo. ✨")
        ],
        recompensa: "Cupón: una corona de princesa para tu próximo cumpleaños 👑"
      }]
    },
    {
      num: 2, tipo: "pelicula", titulo: "Cuánto Te Extraño", anio: 2026, clasificacion: "TP",
      imagen: F.t3, ...son(1), top10: true,
      sinopsis: "Cuatro años sin verte y ni un solo día sin pensar en ti. Una película sobre extrañar a una hija.",
      creditos: cred(["Guion", "Un papá que te extraña"], ["Banda sonora", M.canciones[1]]),
      episodios: [{
        titulo: "Cuánto Te Extraño", duracion: 116,
        descripcion: "Lo que se siente extrañarte.",
        escenas: [
          V("cuatro", "Han pasado 4 años", "desde la última vez que te vi."),
          V("ventana", "Y no ha pasado un solo día", "sin que piense en ti."),
          Fv("q08", "Me acuerdo de tu carita", "y se me llena el corazón."),
          V("estrella", "Cada noche miro al cielo", "y pienso en ti."),
          Fv("q15", "Guardo nuestras fotos", "como lo más valioso que tengo."),
          V("luces", "Aunque haya muchos kilómetros", "entre tú y yo…"),
          Fv("q10", "…tú sigues aquí,", "en mi corazón, todos los días."),
          Fv("q12", "Tu carita dormida,", "tan tranquila. 🌙"),
          V("amanecer", "Sueño con el día", "en que te vuelva a ver."),
          Fv("q17", "Te extraño mucho, mi niña.", "Y te quiero todavía más. ❤")
        ],
        recompensa: "Cupón: una tarde entera para platicar de todo lo que quieras ☕"
      }]
    },
    {
      num: 3, tipo: "pelicula", titulo: "Mi Alegría, Mi Verdad", anio: 2026, clasificacion: "TP",
      imagen: F.t4, ...son(3), top10: true,
      sinopsis: "Tú eres mi alegría, la verdad de mi vida. Todo lo que tu papá desea para ti en tus 12 años.",
      creditos: cred(["Producción", "Los sueños de mi niña"], ["Banda sonora", M.canciones[3]]),
      episodios: [{
        titulo: "Mi Alegría, Mi Verdad", duracion: 116,
        descripcion: "Lo que papá desea para ti.",
        escenas: [
          V("orgullo", "Hoy cumples 12", "y estoy muy orgulloso de ti."),
          Fv("q02", "Eres mi alegría,", "la verdad de mi vida."),
          V("deseos", "Que todas tus metas se cumplan", "y todos tus sueños se hagan realidad."),
          V("catedral", "Que Dios te cuide", "en cada paso que des."),
          Fv("q16", "Que nunca te falte el valor", "para ir por lo que quieres."),
          V("vuelo", "Que llegues tan lejos", "como tú quieras llegar."),
          Fv("q03", "Que este año esté lleno", "de risas y momentos bonitos."),
          Fv("q13", "Que seas muy, muy feliz,", "mi niña."),
          V("siempre", "Y acuérdate siempre:", "estaré contigo para lo que ocupes."),
          Fv("q18", "Tú eres mi refugio", "y mi verdad, Regina. ❤")
        ],
        recompensa: "Cupón: papá te cumple un deseo de cumpleaños 🌟"
      }]
    },

    /* =================== SERIE =================== */
    {
      num: 4, tipo: "serie", titulo: "Kilómetros", anio: 2026, clasificacion: "TP",
      imagen: F.t1, ...son(4), top10: true,
      sinopsis: "Tantos kilómetros entre tú y yo, y aun así nunca te he dejado de querer. Una serie corta de papá para ti.",
      creditos: cred(["Guion", "Escrito con todo mi amor"], ["Banda sonora", M.canciones[4]]),
      episodios: [
        {
          titulo: "Cuatro Años", duracion: 70,
          descripcion: "El tiempo pasa, el cariño no.",
          escenas: [
            V("cuatro", "4 años", "pensando en ti."),
            Fv("q06", "Has crecido tanto", "y yo no he dejado de quererte."),
            V("ciudad", "La distancia es grande,", "pero mi cariño es más grande."),
            Fv("p01", "Siempre serás", "mi niña."),
            Fv("q01", "El tiempo pasa,", "el amor de papá se queda. ❤")
          ],
          recompensa: "Cupón: una tarde de helado con papá 🍦"
        },
        {
          titulo: "Un Día Llegaré", duracion: 70,
          descripcion: "La esperanza de volver a verte.",
          escenas: [
            V("camino", "No importa la distancia,", "un día llegaré."),
            Fv("p05", "Sueño con volver a verte", "y darte un abrazo."),
            Fv("q04", "Con platicar contigo de todo", "y escucharte reír."),
            V("abrazo", "Te mando muchos abrazos,", "hasta donde estés."),
            Fv("p07", "Aquí te espero,", "con el corazón abierto. 🤍")
          ],
          recompensa: "Cupón: el reencuentro más bonito del mundo 🤗"
        },
        {
          titulo: "Un Mensaje de Papá", duracion: 65,
          musica: "assets/audio/silencio.mp3",
          descripcion: "Tu papá te grabó un mensaje. Sube el volumen 🔊",
          escenas: [
            V("mensaje", "Tu papá te grabó un mensaje.", "Sube el volumen 🔊"),
            Vs("papa1", "Hola, mi niña, ¿cómo estás? Solo quiero felicitarte hoy en tu cumpleaños,", "espero que te la estés pasando muy bien, que todas tus metas se cumplan,", "que todos tus sueños se hagan realidad. Y felices 12, mi niña."),
            Vs("papa2", "Sabes que te quiero mucho, te extraño mucho,", "pero hoy en tu cumpleaños quiero que te la pases muy bien,", "y si ves este video después de tiempo, ojalá te la hayas pasado muy bien."),
            Vs("papa3", "Te mando un fuerte abrazo, un besote,", "y que seas feliz, mi niña. Te quiero mucho, Regina.", "Acuérdate: siempre estaré contigo para lo que ocupes. Muchas felicidades. ❤")
          ],
          recompensa: "Ya puedes ver: EL FINAL 🔴"
        }
      ]
    }
  ];

  /* 6. DETRÁS DE CÁMARAS */
  const extras = [
    { titulo: "Casting", img: fo("q07"), texto: "El papel principal siempre fue tuyo, Regina." },
    { titulo: "Reparto", img: fo("p04"), texto: "Regina Isabella y su papá, que la quiere muchísimo." },
    { titulo: "Banda sonora", img: fo("p07"), texto: M.canciones.join(" · ") },
    { titulo: "Escenas eliminadas", img: fo("p09"), texto: "Las que nos faltan por vivir juntos. Ya llegarán. ✨" }
  ];

  /* 7. TEMPORADA FINAL */
  const final = {
    titulo: "El Final: Tu Turno",
    sinopsis: `Después de 4 películas y 1 serie, la historia sigue. En este final, tú escribes el siguiente capítulo.`,
    imagen: F.final,
    preguntas: [
      "¿Cuál es tu película o serie favorita de este regalo y por qué?",
      "¿Cómo festejaste tus 12 años?",
      "¿Qué es lo que más te gusta hacer ahora?",
      "¿Cuál es tu sueño más grande?",
      "Escribe algo que quieras decirle a tu papá."
    ],
    carta: (r) =>
`Para Regina Isabella, mi niña:

Llegaste al final del catálogo, pero no de nuestra historia.

Dices que tu título favorito es "${r[0]}". El mío es cualquiera en el que sales tú.

Me contaste cómo festejaste tus 12: ${r[1]}. Me alegra el corazón saberlo.

Lo que más te gusta hacer ahora: ${r[2]}. Me encantaría que un día me lo enseñes.

Y tu sueño más grande: ${r[3]}. Que se cumpla, mi niña; yo voy a estar echándote porras siempre.

${P.mensajeFinal}

Con todo mi amor,
Tu papá, Jesús`
  };

  /* 8. CRÉDITOS Y POST-CRÉDITOS */
  const creditos = [
    ["Una producción original de", "Tu papá, Jesús Ávila"],
    ["Protagonizada por", "Regina Isabella, mi niña"],
    ["Dirección", "Un papá que te quiere mucho"],
    ["Guion", "Escrito desde lejos, pero con todo el corazón"],
    ["Banda sonora", M.canciones.join(" · ")],
    ["Locaciones", "Todos los lugares donde fuimos felices"],
    ["Efectos especiales", "Tu sonrisa"],
    ["Dobles de riesgo", "Ninguno. Todo lo que siento es real."],
    ["Agradecimientos especiales", "A ti, Regina, por ser la alegría de mi vida"],
    ["", "Ningún corazón fue dañado durante la filmación de estas películas y series."],
    ["", `© ${new Date().getFullYear()} Para Regina Isabella. Todos los derechos reservados (para nosotros).`]
  ];

  const postCreditos = {
    imagen: F.postCreditos,
    etiqueta: "ESCENA POST-CRÉDITOS",
    texto: "Esta historia no termina aquí… el próximo capítulo es volver a vernos.",
    anuncio: "Nueva temporada",
    subtitulo: "Próximamente: el reencuentro y muchos cumpleaños más juntos. ✨",
    sorpresa: "¡Felices 12, Regina! Te quiero mucho. — Papá ❤"
  };

  // Paquete de $79: solo el memorama de fotos en Juegos
  const arcades = ["memory"];

  return { pareja: P, fotos: F, media: M, acceso, notificacion, sitio, temporadas, extras, final, creditos, postCreditos, arcades };
})();
