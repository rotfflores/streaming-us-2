/* Experiencia independiente de Mauricio Tellez. */
(() => {
  const foto=n=>`assets/fotos/foto-${String(n).padStart(2,'0')}.webp`;
  const portada=n=>`assets/fotos/portada-${String(n).padStart(2,'0')}.webp`;
  const ph=(n,...texto)=>({img:foto(n),texto});
  const vd=(n,...texto)=>({img:`assets/video/recuerdo-${String(n).padStart(2,'0')}.mp4`,poster:`assets/fotos/video-${String(n).padStart(2,'0')}.webp`,texto});
  const paisaje=(nombre,...texto)=>({img:`assets/ambiente/${nombre}.webp`,texto});
  const clip=(nombre,...texto)=>({img:`assets/ambiente/${nombre}.mp4`,poster:`assets/ambiente/${nombre}-poster.webp`,texto});
  const tracks=window.YAI_TRACKS;
  const ep=(titulo,descripcion,track,escenas,duracion=88)=>({titulo,descripcion,duracion,musica:tracks[track].src,cancion:tracks[track].titulo,escenas,interaccion:null,recompensa:''});
  const pelicula=(num,titulo,n,track,sinopsis,escenas)=>({num,tipo:'pelicula',titulo,anio:'Para ti',clasificacion:'TP',imagen:portada(n),musica:tracks[track].src,cancion:tracks[track].titulo,top10:true,sinopsis,creditos:[['Protagonistas','Yai y Mau'],['Con amor de','Mauricio Tellez']],episodios:[ep(titulo,sinopsis,track,escenas)]});
  const peliculas=[
    pelicula(0,'Mi lugar favorito eres tú',13,0,'Las imágenes que me hacen sonreír y las palabras que quiero regalarte, Yai.',[
      ph(13,'Yai, hay lugares a los que siempre quiero volver.','Y luego estás tú.'),
      ph(3,'Contigo, una fotografía','se convierte en algo que quiero guardar.'),
      vd(1,'Un instante juntos.','Una razón más para sonreír.'),
      ph(4,'Me gusta mirarnos así:','cerca, compartiendo un pedacito de la vida.'),
      clip('atardecer','Si pudiera regalarte un momento de calma,','lo llenaría de estas palabras.'),
      ph(5,'Te quiero, Yai.','Y quería encontrar otra manera de decírtelo.'),
      ph(7,'Por eso reuní nuestras fotos','y las canciones que hoy te dedico.'),
      paisaje('mar','Para que cuando abras esta historia,','sientas mi cariño cerquita.'),
      ph(8,'Entre todo lo que quiero seguir viviendo,','me ilusiona que estés tú.'),
      ph(13,'Yai y Mau.','Siempre juntos, desde el corazón.')]),
    pelicula(1,'Gracias por estar en mi vida',7,1,'Un gracias que merece su propia película: por tu compañía y por lo que significas para mí.',[
      ph(7,'A veces, una palabra pequeña','necesita una película entera.'),
      ph(2,'Gracias, Yai.','Por formar parte de mi vida.'),
      ph(11,'Por los instantes que hoy puedo mirar','con tanto cariño.'),
      vd(2,'Por tu compañía.','Por ese lugar tan tuyo que tienes en mi corazón.'),
      clip('olas','Quiero que este gracias','también viva fuera de la pantalla.'),
      ph(6,'En escucharte con atención.','En darte tiempo y hacerte espacio.'),
      ph(8,'En preguntarte cómo estás','y quedarme a escuchar la respuesta.'),
      paisaje('atardecer','En cuidar las palabras','con las que nos acercamos cada día.'),
      ph(4,'Que nunca falten ocasiones','para decirnos lo que sentimos.'),
      ph(13,'Hoy empiezo por aquí:','gracias por estar, Yai. — Mau')]),
    pelicula(2,'Lo bonito de nosotros',9,2,'Sonrisas, música y recuerdos para volver a mirarnos con cariño.',[
      ph(1,'Lo bonito de nosotros','también está en estas imágenes.'),
      ph(9,'En salir juntos en una foto','y querer guardarla una vez más.'),
      ph(10,'En nuestras sonrisas.','En esa cercanía que me gusta tanto.'),
      vd(1,'En los momentos que tienen movimiento','y se sienten vivos al volver a verlos.'),
      ph(12,'No necesito ponerle fecha a cada recuerdo','para saber que me importa.'),
      clip('atardecer','Basta detenerme un ratito','y mirarnos con el corazón.'),
      ph(2,'Hoy quiero celebrar lo sencillo:','tu compañía, una canción, nosotros.'),
      ph(6,'Y darte este pequeño lugar','al que puedas volver cuando quieras.'),
      ph(11,'Que cada imagen te deje una sonrisa.','Y cada palabra, un abrazo.'),
      ph(3,'Yai, qué bonito','compartir recuerdos contigo.')]),
    pelicula(3,'Todo lo que quiero contigo',12,3,'Una dedicatoria al futuro: escuchar tus sueños, acompañarnos y seguir eligiendo lo nuestro.',[
      ph(12,'Cuando pienso en lo que viene,','me ilusiona imaginarte cerca.'),
      paisaje('montanas','Hay muchos caminos por descubrir.','Quiero que elijamos los nuestros juntos.'),
      ph(10,'Quiero conocer tus sueños.','Escuchar qué te hace ilusión.'),
      ph(9,'Acompañarte en tus metas','sin dejar de cuidar las mías.'),
      vd(2,'Celebrar cada paso','que te haga sentir orgullo de ti.'),
      ph(5,'Aprender a escucharnos mejor.','Hablar con confianza y con cariño.'),
      clip('olas','Hacer tiempo para nosotros,','incluso entre las cosas de cada día.'),
      ph(1,'Compartir planes sencillos','y atrevernos a imaginar otros grandes.'),
      ph(7,'El futuro no está escrito.','Me gustaría ir descubriéndolo contigo.'),
      ph(13,'Yai y Mau, siempre juntos.','Ese es el deseo que guarda este regalo.')])
  ];
  const episodios=[
    ep('Lo que siento por ti','Un capítulo para decirte, sin prisas, lo importante que eres para mí.',0,[
      ph(4,'Hay cosas que quiero decirte','aunque a veces me falten las palabras.'),
      ph(3,'Me importas, Yai.','Me alegra que estés en mi vida.'),
      vd(1,'Me gusta volver a estos momentos','y encontrar una razón para sonreír.'),
      paisaje('mar','Quiero que el cariño se note','en la forma de estar presentes.'),
      ph(8,'En escucharnos.','En tratarnos con atención.'),
      ph(11,'En decir lo que sentimos','sin esperar una ocasión perfecta.'),
      ph(13,'Este es mi capítulo de hoy:','te quiero, Yai. — Mau')],66),
    ep('Gracias por lo que compartimos','Las fotos, la compañía y las ganas de seguir cuidando nuestros recuerdos.',1,[
      ph(2,'Estas fotografías son una manera','de volver un ratito a nosotros.'),
      ph(6,'De agradecer lo que compartimos','y darle un lugar especial.'),
      ph(9,'Gracias por los instantes','que hoy me alegra recordar.'),
      vd(2,'Por aparecer en esta historia','que quiero seguir cuidando.'),
      clip('atardecer','Que el agradecimiento','también se convierta en detalles.'),
      ph(7,'En tiempo para estar juntos.','En palabras que nos hagan bien.'),
      ph(5,'Y en muchas ganas','de seguir sumando recuerdos.')],66),
    ep('Nuestro siguiente capítulo','Los deseos de Mau para un futuro que se elige entre los dos.',3,[
      ph(1,'Todavía hay páginas en blanco.','Eso también me hace ilusión.'),
      paisaje('montanas','No quiero decidir el futuro por los dos.','Quiero escucharte y construirlo contigo.'),
      ph(12,'Que haya espacio para tus sueños,','para los míos y para los nuestros.'),
      ph(10,'Que sepamos celebrar las alegrías','y acompañarnos con paciencia.'),
      clip('olas','Que no se nos olvide','cuidar las cosas pequeñas.'),
      ph(13,'Y que sigamos encontrando razones','para elegirnos cada día.'),
      ph(3,'Yai y Mau.','Siempre juntos. Continuará…')],66)
  ];
  window.TDN={
    pareja:{nombreA:'Mau',nombreCompletoA:'Mauricio Tellez',nombreB:'Yai',nombreCompletoB:'',apodo:'Yai',apodos:['Yai'],fechaInicio:'',fechaAniversario:'',aniversarioTexto:'Siempre juntos',anioInicio:'',anios:0,aniosManual:0,fechaCodigo:'',ciudad:'',primeraCita:'',viajes:[],dificiles:[],anecdota:'',culpableAnecdota:2,gustosB:[],suenos:[],cancion:tracks[0].titulo,artista:'',mensajeFinal:'Yai y Mau, siempre juntos. Con todo mi amor, Mau.'},
    fotos:{hero:'assets/fotos/hero.webp',perfilB:foto(13),perfilPareja:foto(9),t0:foto(1),t1:foto(3),t2:foto(5),t3:foto(7),t4:foto(9),t5:foto(12),t6:foto(11),t7:foto(13),final:portada(13),puzzle:foto(12),puzzle2:foto(9),postCreditos:foto(13)},
    media:{intro:'assets/audio/intro.mp3',temporadas:tracks.map(t=>t.src),canciones:tracks.map(t=>t.titulo),musica:tracks[0].src,videoFinal:'assets/video/siempre-juntos.mp4',audioRemitente:''},
    acceso:{demo:false,cualquierClave:false,password:'0048a973df331dcc6fa69755734c1956f94f9183922e577dcfb808f7a7d496a9',pistaPassword:'Cuatro letras que unen esta historia.',estreno:''},
    notificacion:{whatsapp:'527203317494',email:'',endpoint:''},
    sitio:{url:'https://streaming-us-2.rotfstudio.com/yai-mau/index.html?compartir=1',titulo:'Yai y Mau (siempre juntos)',coincidencia:100,clasificacion:'TP',clasificacionTexto:'Amor, música y recuerdos',heroTag:'PARA TI, YAI',heroTop:'Nuestra historia favorita',sinopsis:'Hay fotos que guardan un instante y canciones que dicen lo que sentimos. Yai, reuní nuestros recuerdos para darte las gracias, decirte cuánto te quiero y soñar con lo que viene. Con amor, Mau.',generos:['Romance','Nuestros recuerdos','Siempre juntos'],filaRecomendada:'Mi lugar favorito eres tú'},
    temporadas:[...peliculas,{num:4,tipo:'serie',titulo:'Yai y Mau: siempre juntos',anio:'Para ti',clasificacion:'TP',imagen:portada(3),musica:tracks[0].src,cancion:'Nuestra banda sonora',sinopsis:'Tres capítulos: lo que siento, lo que agradezco y lo que deseo seguir construyendo contigo.',creditos:[['Protagonistas','Yai y Mau'],['Con amor de','Mauricio Tellez']],episodios}],
    extras:peliculas.map(p=>({titulo:p.titulo,img:p.imagen,texto:p.sinopsis})),
    final:{titulo:'Todo mi amor, para ti',imagen:portada(13),sinopsis:'Una carta de Mau para Yai y un espacio para compartir lo que sientes.',preguntas:['¿Qué sentiste al ver este regalo?','¿Qué recuerdo te gustaría que volviéramos a vivir?','¿Cuál de estas canciones te gustaría escuchar conmigo?','¿Qué te hace sentir acompañada y querida?','¿Qué sueño te gustaría que construyéramos juntos?'],carta:()=>`Yai:\n\nQuise regalarte un lugar donde cupieran nuestras fotos, la música y esas palabras que merecen decirse con calma. Un lugar al que puedas volver cuando tengas ganas de una sonrisa o de sentir un abrazo mío, aunque sea a través de esta pantalla.\n\nAl mirar estas imágenes pienso en lo bonito que es tener recuerdos contigo. No necesito inventar una historia perfecta: me basta vernos, reconocer nuestras sonrisas y saber que hay instantes que quiero guardar con mucho cariño.\n\nGracias por formar parte de mi vida, Yai. Por tu compañía y por todo lo que significas para mí. Quiero que este gracias también se vuelva tiempo para escucharte, atención a lo que sientes y detalles que te recuerden lo importante que eres.\n\nTe quiero. Me gusta poder decírtelo de distintas maneras: con una canción, con una fotografía y con este regalo. Ojalá en cada película encuentres algo de lo que guardo en el corazón.\n\nCuando pienso en el futuro, me ilusiona seguir descubriendo cosas contigo. Quiero conocer tus sueños, entender qué deseas para tu vida y acompañarte de una forma que te haga sentir querida. Celebrar lo que logres y aprender a estar presente cuando necesites calma.\n\nTambién quiero cuidar lo sencillo: cómo nos hablamos, el tiempo que nos damos y la confianza para contarnos lo que sentimos. Que haya espacio para tus metas y las mías, y para los planes que decidamos hacer juntos.\n\nNo quiero escribir el futuro por los dos. Me gustaría que lo fuéramos eligiendo, paso a paso, con cariño y paciencia. Con más recuerdos por guardar, canciones por dedicar y razones para volver a sonreír.\n\nYai y Mau (siempre juntos). Eso quiero que encuentres al volver aquí: un deseo bonito, mucho amor y mis ganas de seguir compartiendo la vida contigo.\n\nCon todo mi amor,\nMau`},
    creditos:[['Protagonistas','Yai y Mau'],['Con amor de','Mauricio Tellez'],['Nuestros recuerdos','13 fotografías y 2 videos personales'],['Banda sonora',tracks.map(t=>t.titulo).join(' · ')],['Paisajes de ambiente','Unsplash y Pexels · Escenas simbólicas'],['Nuestro deseo','Siempre juntos'],['','Continuará ♡']],
    postCreditos:{imagen:foto(13),etiqueta:'UN ÚLTIMO MENSAJE',texto:'Yai, todavía me quedan canciones por dedicarte…',anuncio:'Siempre juntos',subtitulo:'Y muchos recuerdos que me ilusiona seguir compartiendo contigo.',sorpresa:'Con todo mi amor, Mau. ♡'}
  };
})();
