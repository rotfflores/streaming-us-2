/* =====================================================================
   TEMPORADAS DE NOSOTROS — Para Joana (su cumpleaños 25)
   Paquete Nuestro Capítulo ($79): 4 películas, 1 serie (3 episodios), 1 juego (memorama).
   Envía: su esposo y sus 2 hijos (nombre no dado → "Tu esposo y tus hijos"). Recibe: Joana.
   Aniversario: no aplica. 7 años juntos (dato de la historia). Contraseña: joana.
   Historia del cliente: tal cual en la película 0 (escenas 1-10) y el cierre en la serie, ep. 3.
   16 fotos del cliente (assets/fotos/v = foto completa sobre fondo difuminado), 17 animaciones
   hechas para este pedido + clips de stock verticales. Canciones del cliente cortadas en el clímax.
   ===================================================================== */
window.TDN = (function () {

  /* 1. DATOS */
  const P = {
    nombreA: "Tu esposo y tus hijos",
    nombreB: "Joana",
    apodos: ["mi niña hermosa", "reina"],
    fechaInicio: "",
    aniosManual: 7,
    ciudad: "",
    primeraCita: "",
    cancion: "Aliado del Tiempo",
    artista: "Mariano Barba",
    viajes: [],
    dificiles: [],
    anecdota: "",
    culpableAnecdota: 0,
    gustosB: ["Tus ojazos color café", "Tu bonito corazón", "La guerrera que hay dentro de ti"],
    suenos: ["Seguir escribiendo nuestra historia sin final", "Ver crecer a nuestros hijos a tu lado", "Que este año esté lleno de bonitas experiencias"],
    mensajeFinal: "En esta vida y en la siguiente seguirás siendo tú. ¡Feliz, feliz cumpleaños, mi linda esposa! ¡Felices 25! Te amamos, reina. ❤"
  };
  P.anioInicio = 2019;
  P.anios = P.aniosManual || 1;
  P.fechaCodigo = "";
  P.apodo = P.apodos[0];

  /* 2. FOTOS */
  const fo = (n) => "assets/fotos/" + n + ".webp?v=1";
  const F = {
    hero: "assets/fotos/hero.webp?v=1",
    perfilB: fo("perfil-joana"),
    perfilPareja: fo("perfil-pareja"),
    // t0..t5 también son las cartas del memorama de fotos
    t0: fo("p03"), t1: fo("p12"), t2: fo("p02"),
    t3: fo("p15"), t4: fo("p07"), t5: fo("p16"),
    t6: fo("p04"), t7: fo("p11"),
    final: fo("p12"),
    puzzle: fo("p16"),
    puzzle2: "",
    postCreditos: "assets/video/v/reina.webp?v=1"
  };

  /* 3. AUDIO / VIDEO (cada canción empieza en su clímax) */
  const M = {
    intro: "assets/audio/intro.mp3",
    temporadas: [
      "assets/audio/aliado-del-tiempo.mp3",
      "assets/audio/incomparable.mp3",
      "assets/audio/mil-anos.mp3",
      "assets/audio/te-amo-te-quiero.mp3",
      "assets/audio/idilio.mp3"
    ],
    canciones: [
      "Aliado del Tiempo · Mariano Barba",
      "Incomparable · Julión Álvarez",
      "Mil Años · Dino (cover salsa)",
      "Te Amo, Te Quiero y Te Extraño · Danny Daniel",
      "Idilio · Willie Colón"
    ],
    musica: "",
    videoFinal: "assets/video/v/continuara.mp4?v=1",
    audioRemitente: ""
  };

  /* 4. ACCESO Y NOTIFICACIÓN */
  const acceso = {
    demo: false,
    cualquierClave: false,
    password: "joana",
    pistaPassword: "Tu nombre",
    estreno: ""
  };

  const notificacion = { whatsapp: "525530120043", email: "", endpoint: "" };

  const sitio = {
    url: new URL("./", location.href).href,
    coincidencia: 100,
    clasificacion: "TP",
    clasificacionTexto: "Feliz cumpleaños 25",
    heroTag: "FELICES 25, REINA",
    heroTop: "N.º 1 en nuestro corazón",
    sinopsis: `Hoy cumples 25 y en casa lo celebramos con una historia sin final: la tuya y la nuestra. ` +
              `4 películas y 1 serie de tu esposo y tus hijos, para ${P.nombreB}.`,
    estrenoTexto: `4 películas y 1 serie por tu cumpleaños, solo para ti`,
    generos: ["Cumpleaños", "Familia", "Romance", "Basada en una historia real"],
    filaRecomendada: "Para Joana, nuestra reina"
  };

  /* 5. PELÍCULAS Y SERIES */
  // V(n): animación o clip vertical en assets/video/v/ · Fv(n): foto completa en assets/fotos/v/
  const V = (n, ...t) => ({ img: "assets/video/v/" + n + ".mp4?v=1", poster: "assets/video/v/" + n + ".webp?v=1", texto: t });
  const Fv = (n, ...t) => ({ img: "assets/fotos/v/" + n + ".webp?v=1", texto: t });
  const son = (i) => ({ musica: M.temporadas[i], cancion: M.canciones[i] });
  const cred = (...extra) => [["Protagonizada por", `${P.nombreB}, nuestra reina`], ...extra, ["Dirección", "Tu esposo y tus hijos"]];

  const temporadas = [
    /* =================== PELÍCULAS =================== */
    {
      num: 0, tipo: "pelicula", titulo: "Feliz Cumpleaños, Mi Niña Hermosa", anio: 2026, clasificacion: "TP",
      imagen: F.t0, ...son(0), top10: true,
      sinopsis: "La carta de tu esposo por tus 25 años, palabra por palabra. Basada en una historia real: la nuestra.",
      creditos: cred(["Guion", "Tu esposo, con todo su corazón"], ["Banda sonora", M.canciones[0]]),
      episodios: [{
        titulo: "Feliz Cumpleaños, Mi Niña Hermosa", duracion: 172,
        descripcion: "Todo lo que tu esposo quiere decirte hoy.",
        escenas: [
          V("titulo", "Hola, amor mío.", "Hoy te deseo un cumpleaños lleno de amor y alegría,", "pero sobre todo", "de muchas bendiciones."),
          Fv("c5", "Hoy cumples un año más de vida,", "hoy cumples un año más siendo la alegría", "de todos aquellos que te queremos,", "pero sobre todo la alegría mía y de mis hijos."),
          Fv("c1", "Gracias por tanto, mi niña hermosa,", "gracias por la familia que me diste", "y por darme la dicha", "de ser tu compañero de vida."),
          Fv("c3", "No sabes lo orgulloso que estoy de ti", "y de todas y cada una de las cosas que has conseguido,", "sobre todo por la gran guerrera que hay dentro de ti", "y de ese bonito corazón."),
          Fv("c2", "Que Dios te siga llenando de sabiduría,", "de trabajo y mucha salud,", "que este año sea un nuevo aprendizaje", "y que esté lleno de muchas nuevas y bonitas experiencias."),
          Fv("c4", "Sé que fue un año complicado, con altas y bajas, con buenas y malas,", "pero lo importante es que siempre supiste cómo levantarte", "y siempre has sabido salir adelante sola,", "y eso te define como mi mujer."),
          Fv("c6", "Que todas y cada una de las cosas que aprendiste en este año viejo", "hayan servido para sanar, para aprender", "y alimentar a la pequeña niña que siempre va a vivir en ti,", "esa niña chiquitita de la que yo me enamoré hace 7 años."),
          Fv("p11", "Y hoy, hace 25 años, estabas en una pancita dando vueltas,", "porque siempre has sido una cabrona.", "Cómo me hubiera encantado ver cómo ya venías con esa carita hermosa", "de la que hoy estoy totalmente loco enamorado,"),
          Fv("p16", "con esos ojazos color café que mis 2 hijos heredaron de su hermosa madre.", "Qué bendición de Dios fue que te cruzaras en mi camino", "para escribir una historia sin final,", "cuento tras cuento sin terminar."),
          Fv("p09", "Sabes bien que palabras y más palabras nunca van a definir lo mucho que te amo, mi amor,", "lo mucho que te necesito conmigo hoy, mañana y siempre.", "En esta vida y en la siguiente", "seguirás siendo tú. ❤")
        ],
        recompensa: "Cupón: un día entero de consentirte, tú mandas 👑"
      }]
    },
    {
      num: 1, tipo: "pelicula", titulo: "La Familia Que Me Diste", anio: 2026, clasificacion: "TP",
      imagen: F.t4, ...son(1), top10: true,
      sinopsis: "Gracias por tanto: por nuestros hijos, por nuestro hogar y por ser mi compañera de vida.",
      creditos: cred(["Reparto", "Tú, nuestros 2 hijos y yo"], ["Banda sonora", M.canciones[1]]),
      episodios: [{
        titulo: "La Familia Que Me Diste", duracion: 116,
        descripcion: "Todo lo que queremos agradecerte.",
        escenas: [
          V("familia", "Hay cosas que no te decimos", "tan seguido como deberíamos…"),
          Fv("p07", "Gracias por nuestros dos hijos,", "nuestro tesoro más grande."),
          V("ojos", "Tienen tus ojazos color café…", "y tu bonito corazón."),
          Fv("p01", "Gracias por tomar mi mano", "y nunca soltarla."),
          V("final-prueba", "Contigo aprendí", "lo que de verdad es un hogar."),
          Fv("p14", "Gracias por tu cariño,", "por tu paciencia y por tu fuerza."),
          V("playa", "Gracias por cada día a tu lado,", "los buenos y también los difíciles."),
          Fv("p12", "Gracias por darme la dicha", "de ser tu compañero de vida."),
          V("esc16", "Contigo todo es mejor,", "hasta lo más sencillo."),
          Fv("p04", "Eres incomparable, Joana.", "Gracias por la familia que me diste. 🙏")
        ],
        recompensa: "Cupón: un día de paseo en familia, tú eliges a dónde 🏖️"
      }]
    },
    {
      num: 2, tipo: "pelicula", titulo: "Mi Guerrera de 25", anio: 2026, clasificacion: "TP",
      imagen: F.t2, ...son(2), top10: true,
      sinopsis: "Hoy celebramos a la mujer más fuerte y más bonita de la casa. ¡Felices 25!",
      creditos: cred(["Producción", "La fiesta que te mereces"], ["Banda sonora", M.canciones[2]]),
      episodios: [{
        titulo: "Mi Guerrera de 25", duracion: 116,
        descripcion: "Un cumpleaños para celebrarte.",
        escenas: [
          V("cumple", "¡Hoy es tu día!", "Feliz cumpleaños 25."),
          Fv("p02", "Hoy celebramos", "a la mujer más hermosa."),
          V("pancita", "Hace 25 años llegó al mundo", "la que un día sería mi esposa."),
          Fv("p05", "Flores para la reina", "de la casa. 🌻"),
          Fv("p10", "Este año tuvo altas y bajas,", "y aun así nunca te rendiste."),
          V("olas", "Que todo lo que aprendiste", "te sirva para sanar."),
          Fv("p13", "Siempre has sabido salir adelante.", "Eso te hace mi guerrera."),
          Fv("p06", "Que este año esté lleno", "de nuevas y bonitas experiencias."),
          V("esc03", "De risas, de planes", "y de momentos bonitos."),
          V("pastel", "Pide un deseo, mi amor.", "Hoy todo es para ti. 🎂")
        ],
        recompensa: "Cupón: tu comida favorita, sin que tengas que mover un dedo 🍰"
      }]
    },
    {
      num: 3, tipo: "pelicula", titulo: "En Esta Vida y en la Siguiente", anio: 2026, clasificacion: "TP",
      imagen: F.t3, ...son(3), top10: true,
      sinopsis: "Lo dice la tinta en nuestras manos: en esta vida y en la siguiente, siempre tú.",
      creditos: cred(["Guion", "Una historia sin final"], ["Banda sonora", M.canciones[3]]),
      episodios: [{
        titulo: "En Esta Vida y en la Siguiente", duracion: 116,
        descripcion: "Lo que sentimos y lo que viene.",
        escenas: [
          V("estavida", "En esta vida y en la siguiente", "seguirás siendo tú."),
          Fv("p09", "Lo llevamos escrito en la piel", "y en el corazón."),
          V("siete", "7 años eligiéndote,", "y te volvería a elegir mil veces."),
          Fv("p15", "Te amo, te quiero", "y te extraño aunque estés a mi lado."),
          V("bendicion", "Qué bendición de Dios", "fue que te cruzaras en mi camino."),
          V("viaje-juntos", "Lo que viene: muchos paseos,", "tú, yo y nuestros hijos."),
          V("c-n52", "Despertar a tu lado", "todos los días de mi vida."),
          V("atardecer", "Ver crecer a nuestros hijos", "y envejecer juntos."),
          V("cuento", "Una historia sin final,", "cuento tras cuento."),
          Fv("p08", "Hoy, mañana y siempre,", "eres tú, Joana. ❤")
        ],
        recompensa: "Cupón: una cita solo tú y yo 🌙"
      }]
    },

    /* =================== SERIE =================== */
    {
      num: 4, tipo: "serie", titulo: "Cuento Tras Cuento", anio: 2026, clasificacion: "TP",
      imagen: F.t1, ...son(4), top10: true,
      sinopsis: "7 años, 2 hijos y una historia sin final. Una serie corta sobre nosotros.",
      creditos: cred(["Guion", "Escrito con todo nuestro amor"], ["Banda sonora", M.canciones[4]]),
      episodios: [
        {
          titulo: "Hace 7 Años", duracion: 70,
          descripcion: "Cuando te cruzaste en mi camino.",
          escenas: [
            V("siete", "Hace 7 años", "me enamoré de ti."),
            V("esc08", "Te cruzaste en mi camino", "y ya no quise otro."),
            Fv("p08", "Desde entonces", "solo te veo a ti."),
            V("c-n23", "Cada día contigo", "es un capítulo nuevo."),
            Fv("p04", "Y aquí sigo,", "loco enamorado de ti. ❤")
          ],
          recompensa: "Cupón: una noche de película, tú escoges cuál 🍿"
        },
        {
          titulo: "Nuestra Familia", duracion: 98,
          descripcion: "Lo más bonito que hemos construido: nuestros hijos.",
          escenas: [
            V("familia", "Lo más bonito", "que hemos hecho juntos."),
            Fv("h1", "Nuestros dos hijos,", "nuestra mayor bendición."),
            Fv("h3", "Nuestros niños,", "nuestro tesoro más grande."),
            Fv("h4", "Con esos ojazos color café", "que heredaron de su hermosa madre."),
            Fv("h2", "Tú los cuidas,", "tú los llenas de amor."),
            Fv("h5", "Nuestros dos diablitos,", "la alegría de la casa. 😈"),
            Fv("h6", "Cada día con ellos", "es un regalo."),
            Fv("p14", "Y nosotros te cuidamos", "a ti."),
            V("hijos", "Tus hijos y tu esposo", "te amamos con todo el corazón.")
          ],
          recompensa: "Cupón: abrazos de los tres, todos al mismo tiempo 🤗"
        },
        {
          titulo: "¡Felices 25!", duracion: 72,
          descripcion: "El cierre de tu cumpleaños.",
          escenas: [
            Fv("p12", "Con cariño y con todo el amor del mundo", "te damos un fuerte abrazo"),
            Fv("p15", "y un enorme beso de mí y de mis hijos", "para nuestra mujer consentida."),
            V("pastel", "¡FELIZ, FELIZ CUMPLEAÑOS, MI LINDA ESPOSA!", "QUE LA PASES MUY BIEN. ¡FELICES 25!"),
            Fv("p16", "Que disfrutes esta bonita serie y esta bonita historia", "con todo el amor del mundo."),
            V("reina", "Tus hijos, tu querido esposo:", "¡te amamos, reina! ❤ Ahora ve a El Final.")
          ],
          recompensa: "Ya puedes ver: EL FINAL 🔴"
        }
      ]
    }
  ];

  /* 6. DETRÁS DE CÁMARAS */
  const extras = [
    { titulo: "Casting", img: fo("p03"), texto: "El papel principal siempre fue tuyo, Joana." },
    { titulo: "Reparto", img: fo("p07"), texto: "Tú, tu esposo y tus 2 hijos con tus ojazos color café." },
    { titulo: "Banda sonora", img: fo("p16"), texto: M.canciones.join(" · ") },
    { titulo: "Escenas eliminadas", img: fo("p09"), texto: "En esta vida y en la siguiente. Lo demás está por escribirse. ✨" }
  ];

  /* 7. TEMPORADA FINAL */
  const final = {
    titulo: "El Final: Tu Turno",
    sinopsis: `Después de 4 películas y 1 serie, la historia sigue. En este final, tú escribes el siguiente capítulo.`,
    imagen: F.final,
    preguntas: [
      "¿Cuál es tu película o serie favorita de este regalo y por qué?",
      "¿Cuál es tu recuerdo favorito de estos 7 años?",
      "¿Qué es lo que más te gusta de nuestra familia?",
      "¿Qué deseo quieres cumplir en tus 25?",
      "Escribe algo que nunca nos hayas dicho."
    ],
    carta: (r) =>
`Para Joana, nuestra reina:

Llegaste al final del catálogo, pero no de nuestra historia.

Dices que tu título favorito es "${r[0]}". El nuestro es cualquiera en el que sales tú.

Tu recuerdo favorito de estos 7 años: ${r[1]}. Prometemos hacer muchos más.

Lo que más te gusta de nuestra familia: ${r[2]}. A nosotros nos gusta todo de tenerte.

Y el deseo de tus 25: ${r[3]}. Cuenta con nosotros, lo vamos a lograr juntos.

${P.mensajeFinal}

Con todo nuestro amor,
Tus hijos y tu querido esposo`
  };

  /* 8. CRÉDITOS Y POST-CRÉDITOS */
  const creditos = [
    ["Una producción original de", "Tu esposo y tus hijos"],
    ["Protagonizada por", "Joana, nuestra reina"],
    ["Dirección", "Tu esposo, que está loco enamorado de ti"],
    ["Guion", "Una historia sin final, cuento tras cuento"],
    ["Banda sonora", M.canciones.join(" · ")],
    ["Locaciones", "Todos los lugares donde fuimos felices"],
    ["Efectos especiales", "Tus ojazos color café"],
    ["Elenco infantil", "Nuestros 2 hijos, herederos de tus ojos"],
    ["Dobles de riesgo", "Ninguno. Todo lo que sentimos es real."],
    ["Agradecimientos especiales", "A ti, Joana, por la familia que nos diste"],
    ["", "Ningún corazón fue dañado durante la filmación de estas películas y series."],
    ["", `© ${new Date().getFullYear()} Para Joana. Todos los derechos reservados (para nosotros).`]
  ];

  const postCreditos = {
    imagen: F.postCreditos,
    etiqueta: "ESCENA POST-CRÉDITOS",
    texto: "Esta historia acaba de ser renovada… en esta vida y en la siguiente.",
    anuncio: "Nueva temporada",
    subtitulo: "Próximamente: tus 26, y muchos cumpleaños más a tu lado. ✨",
    sorpresa: "¡Felices 25, Joana! Te amamos, reina ❤"
  };

  // Paquete de $79: solo el memorama de fotos en Juegos
  const arcades = ["memory"];

  return { pareja: P, fotos: F, media: M, acceso, notificacion, sitio, temporadas, extras, final, creditos, postCreditos, arcades };
})();
