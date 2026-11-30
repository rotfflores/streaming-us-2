/* Richard → Dudu. Guion de aniversario de bodas; copia exclusiva del paquete 149. */
(() => {
  const c=window.TDN,A='César Morales',B='Eduviges Rivera';
  const foto=n=>`assets/fotos/foto-${String(n).padStart(2,'0')}.webp`;
  const portada=n=>`assets/fotos/portada-${String(n).padStart(2,'0')}.webp`;
  const ph=(n,...texto)=>({img:foto(n),poster:foto(n),texto});
  const pa=(n,...texto)=>({img:`assets/ambiente/${n}.webp`,texto});
  const av=(n,...texto)=>({img:`assets/ambiente/${n}.mp4`,poster:`assets/ambiente/${n}-poster.webp`,texto});
  const vd=(...texto)=>({img:'assets/video/momento-01.mp4',poster:'assets/fotos/momento-01.webp',texto});
  const tracks=window.CLIENT_TRACKS;
  const carta=`Mi Dudu:

Hoy quiero celebrar nuestro matrimonio contigo. Mirar nuestras fotos de boda es volver a ese momento en el que nos elegimos y decidimos compartir la vida.

Nuestra canción guarda el recuerdo de aquel viaje de estudiantes y celebra doce años de amor. Me gusta pensar en todo lo que vino después de encontrarnos: el cariño, los momentos compartidos y la decisión de caminar juntos. Un viaje terminó convirtiéndose en una historia que sigo queriendo vivir contigo.

También guarda nuestra promesa de diciembre y la alegría de nuestro bebé. Me emociona pensar que aquel encuentro nos llevó a formar una familia. Gracias por compartir conmigo una parte tan hermosa de la vida.

Gracias por ser mi compañera. Por las alegrías que hemos compartido y por todo lo que significa tenerte en mi vida. Gracias por tu cariño y por los recuerdos que hoy puedo mirar con una sonrisa.

Quiero seguir cuidando lo nuestro con hechos: escucharte con atención, hablarte con cariño, hacer espacio para nosotros y recordar que somos un equipo. Quiero que los días sencillos también tengan algo bonito, que sigamos tomándonos fotos y que encontremos nuevos lugares para caminar juntos.

No sé cómo será cada capítulo que venga, pero sí sé cómo quiero vivirlo: a tu lado, aprendiendo a ser un mejor compañero y disfrutando lo que vamos construyendo.

Feliz aniversario de bodas, mi Dudu. Gracias por aquel sí y por la historia que lleva nuestros nombres. Hoy vuelvo a elegirte.

Te amo.
Tu Richard`;
  Object.assign(c.pareja,{nombreA:A,nombreB:B,apodos:['Richard','Dudu'],apodo:'Dudu',fechaInicio:'',anioInicio:null,anios:null,aniosManual:0,fechaCodigo:'',ciudad:'Nuestra historia',primeraCita:'Aquel viaje de estudiantes',cancion:'Desde aquel viaje · Nuestra canción',artista:'Nuestra canción personalizada',viajes:[],dificiles:[],anecdota:'El viaje de estudiantes que recuerda nuestra canción',culpableAnecdota:2,gustosB:[],suenos:['Seguir eligiéndonos','Conocer nuevos lugares juntos','Cuidar nuestro matrimonio cada día'],mensajeFinal:carta});
  Object.assign(c.fotos,{hero:portada(17),perfilB:foto(19),perfilPareja:foto(17),t0:foto(18),t1:foto(1),t2:foto(9),t3:foto(12),t4:foto(14),t5:foto(16),t6:foto(19),t7:foto(17),final:portada(9),puzzle:foto(17),puzzle2:foto(18),postCreditos:foto(18)});
  Object.assign(c.media,{intro:'assets/audio/intro.mp3',temporadas:tracks.map(x=>x.src),canciones:tracks.map(x=>x.titulo),musica:'',videoFinal:'assets/video/momento-01.mp4',audioRemitente:''});
  Object.assign(c.acceso,{demo:false,password:'4fc75659c5daf27dbe58301c1eaaf4bfc97a026ed5319e87a36a9e65f44b8cc6',pistaPassword:'Tu apodo, en cuatro letras.',estreno:''});
  Object.assign(c.notificacion,{whatsapp:'522821283438',email:'',endpoint:''});
  Object.assign(c.sitio,{url:'https://streaming-us-2.rotfstudio.com/richard-dudu/',coincidencia:100,clasificacion:'TP',clasificacionTexto:'Un aniversario para volver a elegirnos',heroTag:'ESPECIAL DE ANIVERSARIO DE BODAS',heroTop:'De Richard, para Dudu',titulo:'Desde aquel viaje, contigo',sinopsis:'Un viaje de estudiantes, un encuentro y una vida para compartir. Dudu: estas ocho películas y dos series celebran nuestra boda, lo que agradezco de ti y todo lo que sueño seguir construyendo a tu lado.',generos:['Romance','Nuestro matrimonio','Recuerdos'],filaRecomendada:'Hoy vuelvo a elegirte'});
  const memory={tipo:'memory',titulo:'Nuestros recuerdos',pares:[foto(1),foto(9),foto(12),foto(17),foto(18),foto(19)],ok:'Cada foto guarda un pedacito de nuestra historia.'};
  const puzzle={tipo:'puzzle',titulo:'El día de nuestro sí',imagen:foto(17),ok:'La foto está completa. Qué bonito volver a vernos juntos.'};
  const quiz={tipo:'quiz',titulo:'Así comienza nuestra canción',pregunta:'¿En qué viaje empieza la historia que cuenta nuestra canción?',opciones:['Un viaje de estudiantes','Un viaje de trabajo','Un vuelo de vacaciones'],correcta:0,ok:'Aquel viaje de estudiantes fue el comienzo que guarda nuestra canción.'};
  const film=(num,titulo,n,track,sinopsis,escenas,interaccion=null)=>({num,tipo:'pelicula',titulo,anio:2026,clasificacion:'TP',imagen:portada(n),musica:tracks[track].src,cancion:tracks[track].titulo,top10:num<3,sinopsis,creditos:[['De','César Morales · Richard'],['Para','Eduviges Rivera · Dudu'],['Música',tracks[track].titulo]],episodios:[{titulo,duracion:70,descripcion:sinopsis,escenas,interaccion,recompensa:''}]});
  const peliculas=[
    film(0,'Desde aquel viaje',18,0,'La canción que nos devuelve al comienzo y el amor que seguimos celebrando.',[
      pa('cielo','Hay comienzos que se quedan','para siempre con nosotros.'),
      ph(18,'Nuestra canción recuerda','aquel viaje de estudiantes.'),
      pa('atardecer','Un encuentro que abrió el camino','a una historia con nuestros nombres.'),
      ph(19,'Dudu, me alegra que la vida','nos haya puesto en el mismo camino.'),
      vd('Después vinieron tantos momentos','que hoy son nuestros recuerdos.'),
      ph(17,'Y aquí estamos, celebrando','la vida que elegimos compartir.')],quiz),
    film(1,'El día de nuestro sí',1,2,'Un vestido, dos miradas y la decisión de caminar juntos.',[
      ph(1,'Aquel día teníamos frente a nosotros','un nuevo comienzo.'),
      ph(7,'Miro estas fotos','y vuelvo a nuestra boda.'),
      ph(9,'A la emoción de estar a tu lado','y compartir ese momento contigo.'),
      ph(16,'A la decisión de unir nuestras vidas','y empezar una nueva etapa.'),
      ph(15,'Ese sí merece recordarse','con todo el cariño del mundo.'),
      ph(17,'Feliz aniversario de bodas, Dudu.','Hoy vuelvo a elegirte.')],puzzle),
    film(2,'Nada se compara contigo',19,1,'Las palabras que Richard quiere regalarle a su esposa en su aniversario.',[
      ph(19,'Entre tantas cosas bonitas de la vida,','hay una que tiene tu nombre.'),
      ph(18,'Tu compañía hace especiales','los momentos que compartimos.'),
      av('olas','No necesito una ocasión perfecta','para recordarte cuánto te quiero.'),
      ph(14,'Pero hoy sí quiero detenerme','y decirte lo importante que eres para mí.'),
      ph(12,'Gracias por ser parte','de mis alegrías y mis recuerdos.'),
      ph(17,'Dudu, qué bonito','compartir la vida contigo.')]),
    film(3,'Gracias por caminar conmigo',14,3,'Un agradecimiento por el cariño, la compañía y el camino compartido.',[
      ph(14,'Gracias por ser mi compañera.'),ph(12,'Por los instantes felices','que puedo guardar contigo.'),
      ph(18,'Por las fotos que me recuerdan','lo bonito que es estar cerca de ti.'),
      pa('mar','Quiero que mi agradecimiento','también se note en cómo te cuido.'),
      vd('En escucharte, en acompañarte','y en hacer tiempo para nosotros.'),
      ph(9,'Gracias por aquel sí.','Gracias por nuestra historia.')]),
    film(4,'Un baile para nosotros',12,4,'Una invitación a seguir disfrutando los pequeños momentos juntos.',[
      ph(12,'Qué bonito es volver a mirarnos','en un día tan nuestro.'),
      ph(14,'Sonreír por una foto,','recordar un instante, estar cerquita.'),
      av('atardecer','Quiero seguir encontrando motivos','para celebrar contigo.'),
      ph(19,'Que no nos falten conversaciones','ni ganas de compartir el día.'),
      vd('Que una canción nos regale','otro momento para recordar.'),
      ph(17,'Y que sigamos bailando la vida','a nuestro propio ritmo.')]),
    film(5,'La alegría de recordarnos',17,5,'Un recorrido por las fotografías de su boda y los recuerdos que siguen sumando.',[
      ph(2,'Hay fotos que al mirarlas','nos devuelven una sonrisa.'),
      ph(5,'Personas que nos acompañaron','en un día muy especial.'),
      ph(8,'Detalles que quedaron guardados','junto a nuestra felicidad.'),
      ph(11,'Un día que hoy podemos','volver a recorrer juntos.'),
      ph(18,'Y otros momentos que se sumaron','a nuestro álbum.'),
      ph(19,'Lo bonito de nuestra historia','es que todavía podemos seguirla llenando.')],memory),
    film(6,'Del primer encuentro a una familia',18,6,'Nuestra canción celebra el camino que empezó en un autobús y se convirtió en una familia.',[
      pa('cielo','Nuestra canción guarda','mucho más que aquel primer encuentro.'),
      ph(18,'Celebra doce años de amor,','de recuerdos y de camino compartido.'),
      ph(9,'Recuerda nuestra promesa de diciembre','y la decisión de caminar juntos.'),
      av('olas','Y un capítulo que nos cambió la vida:','la llegada de nuestro bebé.'),
      ph(19,'De aquel viaje a nuestra familia,','cuánto cariño cabe en esta historia.'),
      ph(17,'Gracias por construirla conmigo.','Quiero seguir cuidando lo que somos.')]),
    film(7,'Hoy vuelvo a elegirte',9,0,'La promesa que Richard quiere renovar en este aniversario.',[
      ph(1,'Hoy celebramos nuestra boda','y todo lo que significa para nosotros.'),
      ph(16,'No quiero dejar el amor','guardado únicamente en una fecha.'),
      ph(15,'Quiero llevarlo a nuestros días,','a mis palabras y a mis acciones.'),
      av('atardecer','Que sigamos encontrando','razones para elegirnos.'),
      ph(18,'Desde aquel viaje hasta hoy,','me alegra compartir el camino contigo.'),
      ph(9,'Feliz aniversario, mi Dudu.','Te amo. — Tu Richard')])
  ];
  const serie=(num,titulo,n,track,sinopsis,episodios)=>({num,tipo:'serie',titulo,anio:2026,clasificacion:'TP',imagen:portada(n),musica:tracks[track].src,cancion:tracks[track].titulo,sinopsis,creditos:[['Protagonistas','Richard y Dudu'],['Con amor de','César Morales']],episodios:episodios.map(([titulo,escenas])=>({titulo,duracion:70,descripcion:titulo,escenas,interaccion:null,recompensa:''}))});
  const series=[
    serie(8,'Nuestro álbum de amor',17,7,'Tres capítulos para volver a la boda y disfrutar los recuerdos que guardamos.',[
      ['Los preparativos del corazón',[pa('atardecer','Cada vez que miro nuestras fotos,','me detengo un momento.'),ph(1,'Vuelvo a vernos juntos','en el día de nuestra boda.'),ph(3,'A recordar la emoción','de empezar esa etapa.'),ph(7,'A sonreír por los detalles','que quedaron en estas imágenes.'),ph(17,'Y a agradecer que fueras tú','con quien compartí ese día.')]],
      ['Quienes estuvieron cerca',[ph(4,'Nuestra boda también guarda','las caras de quienes nos acompañaron.'),ph(6,'Personas que compartieron','un momento tan importante.'),ph(10,'Cada fotografía conserva','una parte de aquel día.'),ph(13,'Hoy las miramos con cariño','y celebramos tener estos recuerdos.'),ph(20,'Qué bonito volver a recorrer','nuestro álbum juntos.')]],
      ['Más allá de aquel día',[ph(18,'Nuestra historia no se quedó','en las fotos de la boda.'),ph(19,'Siguió en otros paseos,','otras miradas y más momentos juntos.'),vd('En instantes que hoy podemos','volver a mirar.'),pa('mar','Y en todos los recuerdos','que todavía quiero sumar contigo.'),ph(17,'Este álbum sigue abierto.','Vamos a llenarlo de vida.')]]
    ]),
    serie(9,'Los capítulos que vienen',18,8,'Tres episodios de gratitud, cuidado y sueños para Richard y Dudu.',[
      ['Que se note el cariño',[ph(9,'Te quiero en nuestras fotos,','pero también en lo cotidiano.'),ph(14,'Quiero escuchar cómo estuvo tu día','y compartirte el mío.'),pa('cielo','Recordar que el cariño crece','cuando le hacemos espacio.'),ph(12,'Seguir encontrando detalles','que nos hagan sonreír.'),ph(19,'Que el amor se note, Dudu,','en la forma de acompañarnos.')]],
      ['Un equipo de dos',[ph(16,'El día de nuestra boda','elegimos un camino compartido.'),ph(17,'Quiero seguir honrando esa elección','con respeto y con paciencia.'),av('olas','Hablar con calma,','escuchar con atención.'),ph(18,'Alegrarme por tus sueños','y compartir los míos contigo.'),ph(9,'Quiero que siempre recordemos','que somos un equipo.')]],
      ['Nuestra próxima aventura',[ph(18,'Sueño con nuevos lugares','que podamos conocer juntos.'),ph(19,'Con más fotos, más sonrisas','y tiempo para los dos.'),av('atardecer','También con días tranquilos,','de esos que se disfrutan sin grandes planes.'),vd('No sé cómo será lo que viene.','Sí sé que quiero compartirlo contigo.'),ph(17,'Feliz aniversario de bodas.','Lo que sigue, contigo, mi Dudu.')]]
    ])
  ];
  c.temporadas.push(...peliculas,...series);
  c.extras=[{titulo:'Nuestro comienzo',img:foto(18),texto:'Nuestra canción recuerda un viaje de estudiantes. Hoy celebramos el camino que hemos compartido.'},{titulo:'El día de nuestro sí',img:foto(9),texto:'Una boda, una decisión y una historia que seguimos escribiendo.'},{titulo:'Gracias por tu compañía',img:foto(14),texto:'Dudu, gracias por los momentos que guardamos y por compartir la vida conmigo.'},{titulo:'Lo que quiero contigo',img:foto(19),texto:'Seguir cuidándonos, escucharnos mejor y sumar nuevos recuerdos juntos.'}];
  Object.assign(c.final,{titulo:'Dudu, hoy vuelvo a elegirte',imagen:portada(9),sinopsis:'Una carta de Richard para celebrar nuestro aniversario de bodas.',preguntas:['¿Qué recuerdo de nuestra boda te hace sonreír más?','¿Qué momento nuestro te gustaría volver a vivir?','¿Qué detalle te hace sentir más querida?','¿Qué lugar te gustaría que conociéramos juntos?','¿Qué sueño quieres que construyamos en nuestro próximo capítulo?'],carta:()=>carta});
  c.creditos=[['De','César Morales · Richard'],['Para','Eduviges Rivera · Dudu'],['Celebramos','Nuestro aniversario de bodas'],['Nuestro comienzo','El viaje de estudiantes que recuerda nuestra canción'],['Banda sonora',tracks.map(x=>x.titulo).join(' · ')],['Fotografías y video','Recuerdos proporcionados para esta historia'],['Imágenes de ambiente','Paisajes simbólicos de Unsplash y Pexels'],['','Hoy vuelvo a elegirte.']];
  c.postCreditos={imagen:foto(18),etiqueta:'NUESTRA HISTORIA CONTINÚA',texto:'Dudu, qué bonito coincidir contigo.',anuncio:'¿Qué aventura escribimos ahora?',subtitulo:'Con cariño, paciencia y muchas ganas de seguir juntos.',sorpresa:'Te amo. Feliz aniversario de bodas. — Tu Richard ♡'};
  document.addEventListener('DOMContentLoaded',()=>{
    if(['player','splash','password','profiles'].includes(document.body.dataset.page))return;
    [['canciones.html','♫','Nuestras canciones','16px','#e50914'],['recuerdos.html','▣','Nuestros recuerdos','62px','#303030']].forEach(([href,icon,label,bottom,background])=>{
      const x=document.createElement('a');x.className='tdn-float';x.href=href;x.setAttribute('aria-label',label);x.innerHTML=`<b>${icon}</b><span>${label}</span>`;
      Object.assign(x.style,{position:'fixed',right:'16px',bottom,zIndex:1000,background,color:'white',padding:'9px 14px',borderRadius:'999px',fontWeight:700,textDecoration:'none',boxShadow:'0 4px 20px #0009',fontSize:'14px'});document.body.append(x);
    });
  });
})();
