window.TDN = (() => {
  const titulo = 'Sabes una cosa, Fernanda';
  const foto = n => `assets/fotos/foto-${String(n).padStart(2, '0')}.webp`;
  const portada = n => `assets/fotos/portada-${n}.webp`;
  const ambiente = nombre => ({ img: `assets/ambiente/${nombre}.webp`, ambientacion: true });
  const video = nombre => ({ img: `assets/ambiente/${nombre}.mp4`, poster: `assets/ambiente/${nombre}.webp`, ambientacion: true });
  const temas = { sabes: 'Sabes una cosa · Luis Miguel', serenata: 'Serenata huasteca · Luis Miguel' };
  const musica = tema => ({ musica: `assets/audio/${tema}-climax.mp3`, cancion: temas[tema] });
  const creditos = [['Protagonista', 'Fernanda'], ['Dedicatoria', 'Con mucho cariño']];
  const episodio = (titulo, descripcion, tema, imagen, escenas) => ({
    titulo, descripcion, imagen, duracion: escenas.length * 14, ...musica(tema),
    escenas: escenas.map(([medio, texto]) => ({ ...(typeof medio === 'number' ? { img: foto(medio) } : medio), texto }))
  });
  const pelicula = (num, titulo, tema, sinopsis, escenas) => ({
    num, tipo: 'pelicula', titulo, sinopsis, imagen: portada(num), anio: 2026,
    clasificacion: 'TP', top10: num === 0, ...musica(tema), creditos,
    episodios: [episodio(titulo, sinopsis, tema, portada(num), escenas)]
  });
  const temporadas = [
    pelicula(0, 'Sabes una cosa', 'sabes',
      'Hay cosas que merecen decirse con calma. Este estreno tiene tu nombre, Fernanda.', [
        [15, ['Fernanda, quería regalarte un momento que fuera solo para ti.', 'Un lugar para detenerte y recibir todo este cariño.']],
        [2, ['A veces una canción encuentra las palabras que uno tarda en decir.', 'Hoy estas palabras y esta música son para ti.']],
        [ambiente('rosas'), ['Te mereces detalles que te hagan sonreír sin tener que pedirlos.', 'Ojalá este sea uno de esos pequeños regalos que guardas con gusto.']],
        [4, ['Al mirar estas fotos, me dan ganas de cuidar mejor cada momento.', 'De hacer espacio para estar cerca, escuchar y disfrutar.']],
        [11, ['Quiero que aquí encuentres una razón para sonreír.', 'Y la certeza de que eres alguien muy especial.']],
        [1, ['Sabes una cosa, Fernanda: me da mucha alegría dedicarte este regalo.', 'Puedes volver a él cada vez que quieras recibir un poquito de cariño.']]
      ]),
    pelicula(1, 'Tu sonrisa tiene música', 'serenata',
      'Una serenata para mirar tus fotos, sonreír y disfrutar de lo sencillo.', [
        [6, ['Esta película empieza con ganas de celebrar tu sonrisa.', 'Y con una serenata que acompaña todo lo que quiero desearte.']],
        [3, ['Ojalá haya muchas ocasiones para reír sin mirar el reloj.', 'Y días que terminen con una canción que te ponga de buenas.']],
        [8, ['Me gusta pensar que también se puede regalar un rato bonito.', 'Sin prisa, con música y con toda la atención puesta en ti.']],
        [video('atardecer'), ['Que nunca te falten momentos para respirar y disfrutar.', 'Aunque sea una pausa pequeña en medio de la semana.']],
        [18, ['Cuando vuelvas a ver estas imágenes, ojalá te saquen otra sonrisa.', 'Hay mucho cariño en la intención de reunirlas aquí.']],
        [5, ['Hoy la serenata tiene destinataria: tú, Fernanda.', 'Que esta canción te acompañe y te deje el corazón contento.']]
      ]),
    pelicula(2, 'Gracias por ser tú', 'sabes',
      'Palabras de gratitud para una persona que merece sentirse querida y valorada.', [
        [13, ['Fernanda, gracias por ser tú.', 'Quería decirlo con tiempo, sin dejar que se perdiera entre pendientes.']],
        [7, ['Gracias por darme la oportunidad de dedicarte algo bonito.', 'Por inspirar estas palabras y este pequeño estreno.']],
        [12, ['Hay sentimientos que a veces se quedan esperando el momento perfecto.', 'Hoy prefiero decirte cuánto valoro tenerte presente.']],
        [ambiente('libreta'), ['Quisiera que hubiera más oportunidades de agradecer las cosas sencillas.', 'De decir con claridad lo que sentimos y escuchar con atención.']],
        [16, ['Ojalá te sientas querida al mirar estas fotos.', 'Ese es el propósito de cada escena y cada canción.']],
        [17, ['Gracias, Fernanda, por ocupar un lugar tan bonito en estas palabras.', 'Este regalo está hecho para que lo disfrutes a tu manera.']]
      ]),
    pelicula(3, 'Todo lo bonito que mereces', 'serenata',
      'Buenos deseos para tus planes, tus días tranquilos y las alegrías que todavía vienen.', [
        [10, ['Te deseo días en los que tengas ganas de salir a descubrir algo nuevo.', 'Y otros en los que puedas descansar sin sentir culpa.']],
        [14, ['Ojalá encuentres tiempo para lo que de verdad te importa.', 'Para tus personas, tus proyectos y también para ti.']],
        [video('olas'), ['Que tus planes tengan espacio para crecer a tu ritmo.', 'No hace falta resolverlo todo de una sola vez.']],
        [19, ['Me gustaría verte contenta con lo que vas construyendo.', 'Celebrando los pasos pequeños tanto como las grandes noticias.']],
        [20, ['Que haya conversaciones bonitas, compañía y muchas razones para reír.', 'Y que siempre puedas elegir lo que te hace bien.']],
        [21, ['Fernanda, te deseo cosas buenas que todavía ni te imaginas.', 'Ojalá el futuro te encuentre con ilusión y mucho cariño alrededor.']]
      ]),
    {
      num: 4, tipo: 'serie', titulo: 'Los capítulos que vienen', imagen: portada(4),
      anio: 2026, clasificacion: 'TP', ...musica('sabes'), creditos,
      sinopsis: 'Tres capítulos para hacer una pausa, pensar en tus sueños y recibir un abrazo en palabras.',
      episodios: [
        episodio('Un momento para ti', 'Una pausa con música y cariño.', 'sabes', foto(22), [
          [22, ['Este capítulo es una invitación a tomar un momento para ti.', 'Deja que la canción suene y disfruta sin tener que hacer nada más.']],
          [video('atardecer'), ['Ojalá encuentres ratitos así cuando los necesites.', 'Para respirar, mirar alrededor y volver a sentir calma.']],
          [9, ['Hay espacio para lo que te emociona y también para lo que te preocupa.', 'Mereces que te escuchen con paciencia.']],
          [4, ['Quiero que este regalo se sienta como una compañía cercana.', 'Como unas palabras bonitas que llegan justo cuando las quieres leer.']],
          [2, ['Por hoy, disfruta este ratito, Fernanda.', 'Todo lo demás puede esperar a que termine la canción.']]
        ]),
        episodio('Lo que sueñas', 'Buenos deseos para las metas que tú elijas.', 'serenata', foto(10), [
          [ambiente('libreta'), ['Tus sueños merecen tener un lugar en tus días.', 'Sean grandes, pequeños o todavía difíciles de explicar.']],
          [10, ['Ojalá puedas dar un primer paso hacia algo que te ilusione.', 'Y reconocer todo el valor que tiene intentarlo.']],
          [14, ['Te deseo ánimo para seguir y libertad para cambiar de rumbo.', 'Lo que quieres para tu vida también puede ir creciendo contigo.']],
          [19, ['Me gustaría que llegaras a tus metas sintiéndote acompañada.', 'Con personas que se alegren por ti y respeten tus decisiones.']],
          [6, ['Que pronto tengas una buena noticia que te haga sonreír, Fernanda.', 'Y muchas oportunidades de celebrar a tu manera.']]
        ]),
        episodio('Un abrazo para después', 'Palabras a las que puedes volver cuando quieras.', 'sabes', foto(15), [
          [3, ['Este capítulo se queda aquí para cuando quieras regresar.', 'No hace falta una ocasión especial para recibir cariño.']],
          [video('olas'), ['Si hoy necesitas calma, ojalá estas imágenes te den un respiro.', 'Si hoy estás feliz, ojalá la canción te ayude a celebrarlo.']],
          [16, ['Me gustaría que estas palabras conservaran algo de la intención con que las preparé.', 'Hacerte sentir querida, escuchada y tomada en cuenta.']],
          [8, ['Todavía hay muchas cosas bonitas que puedes vivir.', 'Te deseo ilusión para recibirlas y tiempo para disfrutarlas.']],
          [15, ['Hasta aquí llega este capítulo, Fernanda. El cariño se queda.', 'Te mando un abrazo de esos que se dan con todo el corazón.']]
        ])
      ]
    }
  ];
  return {
    pareja: { nombreA: '', nombreB: 'Fernanda', apodo: 'Fernanda', apodos: ['Fernanda'], fechaInicio: '', ciudad: '', viajes: [] },
    fotos: { hero: 'assets/fotos/hero.webp', perfilB: 'assets/fotos/perfil.webp', t0: foto(3), t1: foto(7), t2: foto(8), t3: foto(11), t4: foto(14), t5: foto(15) },
    media: { intro: 'assets/audio/intro.mp3', temporadas: temporadas.map(t => t.musica), canciones: Object.values(temas), videoFinal: 'assets/video/para-fernanda.mp4', audioRemitente: '' },
    acceso: { demo: false, cualquierClave: false, password: '92c778ed016379a4bb64f46d261dee6575c054785204d7f8c8cef9b77c414aa6', pistaPassword: 'Tu nombre, en minúsculas.', estreno: '' },
    notificacion: { whatsapp: '525578134510', email: '', endpoint: '' },
    sitio: { titulo, url: 'https://streaming-us-2.rotfstudio.com/fernanda/', coincidencia: 100, clasificacion: 'TP', clasificacionTexto: 'Cariño, gratitud y buenos deseos', heroTag: 'PARA FERNANDA', heroTop: 'Un estreno con tu nombre', sinopsis: 'Dos canciones, tus fotos y muchas cosas bonitas que quiero decirte. Cuatro películas y una serie preparadas con cariño para ti, Fernanda.', generos: ['Dedicatorias', 'Música', 'Recuerdos'], filaRecomendada: temporadas[0].titulo },
    temporadas,
    extras: [
      { titulo: 'Un detalle para ti', img: foto(1), texto: 'Fernanda, ojalá este regalo te saque una sonrisa cada vez que vuelvas a abrirlo.' },
      { titulo: 'Flores y buenos deseos', img: 'assets/ambiente/rosas.webp', texto: 'Un detalle ilustrativo para acompañar un deseo sincero: que tengas muchos días bonitos.' }
    ],
    final: {
      titulo: 'Una carta para Fernanda', imagen: portada(5), sinopsis: 'Unas palabras con cariño y un montaje con tus fotografías.',
      preguntas: ['¿Qué foto de este regalo te hizo sonreír?', '¿Qué te gustaría decir después de escuchar estas canciones?', '¿Qué detalle te hace sentir querida?', '¿Qué sueño o meta te ilusiona hoy?', '¿Qué momento bonito te gustaría vivir próximamente?'],
      carta: () => [
        'Fernanda,',
        'Quería prepararte algo que pudieras abrir con calma, escuchar y guardar. Un regalo con tus fotos, dos canciones y unas palabras que a veces merecen más espacio del que les damos en un mensaje.',
        'Sabes una cosa: me da mucha alegría dedicarte este momento. Ojalá al recorrerlo hayas sentido el cariño con que fue preparado. Cada película tiene la intención de hacerte sonreír y recordarte que mereces atención, detalles y palabras bonitas.',
        'Gracias por ser tú y por inspirar este regalo. Quiero que aquí encuentres gratitud y buenos deseos. Que tengas tiempo para lo que disfrutas, personas que te escuchen y motivos para sentirte orgullosa de ti.',
        'No sé qué planes elegirás para lo que viene, pero te deseo que puedas acercarte a ellos a tu ritmo. Ojalá haya alegrías que te sorprendan, momentos tranquilos y muchas oportunidades de compartir lo que te hace feliz.',
        'Estas canciones y estas fotos se quedan aquí para ti. Vuelve cuando quieras escuchar la serenata o recibir otra vez este abrazo en palabras.',
        'Con mucho cariño.'
      ].join('\n\n')
    },
    creditos: [...creditos, ['Banda sonora', Object.values(temas).join(' · ')], ['Fotografías', 'Material proporcionado para este regalo'], ['Escenas ilustrativas', 'Pexels · Natalie Bond, Maxyne Barcel, Pixabay y Peter Fowler']],
    postCreditos: { imagen: foto(15), etiqueta: 'ESCENA POST-CRÉDITOS', texto: 'Sabes una cosa, Fernanda: siempre será bonito encontrar una razón para hacerte sonreír.', anuncio: 'Lo bonito todavía viene', subtitulo: 'Que no te falten canciones, sueños y cariño.', sorpresa: 'Este abrazo se queda contigo.' }
  };
})();
