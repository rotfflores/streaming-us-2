/* Julio César para Laura Reyes. Contenido exclusivo, paquete 149. */
(() => {
  const c=window.TDN,A='Julio César',B='Laura Reyes',tracks=window.CLIENT_TRACKS;
  const foto=n=>`assets/fotos/foto-${String(n).padStart(2,'0')}.webp`;
  const portada=n=>`assets/fotos/portada-${String(n).padStart(2,'0')}.webp`;
  const ph=(n,...texto)=>({img:foto(n),poster:foto(n),texto});
  const epFoto=(ep,n)=>`assets/episodios/ep${ep}/foto-${String(n).padStart(2,'0')}.webp`;
  const pe=(ep,n,...texto)=>({img:epFoto(ep,n),poster:epFoto(ep,n),texto});
  const debate=(n,...texto)=>({img:`assets/episodios/ep2/discusion-${n}.webp`,texto});
  const pa=(n,...texto)=>({img:`assets/ambiente/${n}.webp`,texto});
  const av=(n,...texto)=>({img:`assets/ambiente/${n}.mp4`,poster:`assets/ambiente/${n}-poster.webp`,texto});
  const carta=`Mi Laura:

Nuestra historia empieza mucho antes de esta casa y de nuestra familia. Empieza cuando te conocí a los nueve años, cuando te mandaba cartas y buscaba la manera de verte afuera de aquella tienda de abarrotes. Entre 1999 y 2001 comenzó algo que yo todavía no sabía explicar, pero que ya me hacía buscarte con ilusión.

Fuimos novios hasta mediados de 2003. Después tomamos caminos distintos. En 2006 intenté acercarme otra vez; salimos una sola vez y todavía no era nuestro momento. Hoy miro atrás y pienso en cuánto cambió nuestra vida antes de volver a encontrarnos.

En 2014 llegó aquel mensaje por Facebook. Al principio creí que hablaba con tu prima, hasta que me dijiste la verdad: eras tú. En abril de ese año volvimos a elegirnos, y en 2015 empezamos a vivir juntos. Aquella niña de las cartas se convirtió en mi compañera de vida.

Después llegó lo más hermoso que hemos construido: nuestra familia. El 26 de abril de 2017 nació Cristofer. El 18 de septiembre de 2021 llegó Laura Isabel. Y un 16 de diciembre nació Óscar. Nuestros tres hijos son parte de esta historia y una razón enorme para querer cuidar lo que somos.

El 14 de febrero de 2023 nos casamos por el civil. Y el 21 de noviembre nos casamos por la Iglesia. Guardo esos dos sí con cariño, porque me recuerdan la decisión de caminar contigo y de seguir haciendo equipo.

Gracias por ser mi compañera y por todo el amor que compartes con nuestra familia. Gracias por lo que haces, por tu esfuerzo y por los momentos que muchas veces pasan deprisa, pero que llenan nuestra vida. Quiero aprender a agradecerte también con hechos: escucharte, estar presente y compartir contigo las responsabilidades de nuestro hogar.

Quiero que sigamos teniendo tiempo para nosotros, que podamos hablar con calma y que nuestros hijos crezcan sintiéndose queridos. Quiero celebrar tus alegrías, acompañarte cuando lo necesites y seguir haciendo recuerdos contigo. Que nuestras metas tengan espacio para tus sueños, para los míos y para la familia que formamos.

No quiero que estas palabras se queden en una pantalla. Quiero llevarlas a nuestros días. Desde aquel niño que te escribía cartas hasta el hombre que hoy te llama su esposa, hay algo que me sigue emocionando: tenerte en mi vida.

Te amo, Laura. Gracias por regresar, por quedarte y por construir esta historia conmigo. Quiero seguir eligiéndote.

Con todo mi amor,
Julio César`;
  Object.assign(c.pareja,{nombreA:A,nombreB:B,apodos:['Laura','mi amor'],apodo:'Laura',fechaInicio:'',anioInicio:2014,anios:0,aniosManual:0,fechaCodigo:'',ciudad:'Nuestra historia',primeraCita:'Afuera de una tienda de abarrotes',cancion:'Laura Reyes · Nuestra canción',artista:'Una canción para nuestra familia',viajes:[],dificiles:['Los años en que seguimos caminos distintos'],anecdota:'El mensaje de Facebook de 2014 que parecía ser de tu prima',culpableAnecdota:2,gustosB:[],suenos:['Cuidar nuestra familia','Hacer tiempo para los dos','Seguir creciendo juntos'],mensajeFinal:carta});
  Object.assign(c.fotos,{hero:portada(1),perfilB:foto(2),perfilPareja:foto(1),t0:foto(3),t1:foto(5),t2:foto(7),t3:foto(9),t4:foto(12),t5:foto(16),t6:foto(20),t7:foto(24),final:portada(1),puzzle:foto(1),puzzle2:foto(24),postCreditos:foto(1)});
  Object.assign(c.media,{intro:'assets/audio/intro.mp3',temporadas:tracks.map(x=>x.src),canciones:tracks.map(x=>x.titulo),musica:'',videoFinal:'',audioRemitente:''});
  Object.assign(c.acceso,{demo:false,password:'0048a973df331dcc6fa69755734c1956f94f9183922e577dcfb808f7a7d496a9',pistaPassword:'Lo que nos une, en cuatro letras.',estreno:''});
  Object.assign(c.notificacion,{whatsapp:'527151238862',email:'',endpoint:''});
  Object.assign(c.sitio,{url:'https://streaming-us-2.rotfstudio.com/julio-laura/',coincidencia:100,clasificacion:'TP',clasificacionTexto:'Amor, reencuentro y familia',heroTag:'UNA VIDA VOLVIENDO A ELEGIRNOS',heroTop:'De Julio César, para Laura Reyes',titulo:'Desde aquellas cartas, contigo',sinopsis:'Te conocí a los nueve años. Te escribí cartas, la vida nos llevó por caminos distintos y un mensaje volvió a encontrarnos. Laura: estas ocho películas y dos series cuentan cómo llegamos a ser la familia que somos hoy.',generos:['Romance','Nuestra familia','Basada en nuestra historia'],filaRecomendada:'De las cartas a nuestra familia'});
  const quiz={tipo:'quiz',titulo:'El mensaje que nos reencontró',pregunta:'¿Por dónde llegó el mensaje con el que volvimos a encontrarnos en 2014?',opciones:['Por Facebook','Por una carta','Por una llamada'],correcta:0,ok:'Por Facebook. Pensé que era tu prima, pero eras tú.'};
  const puzzle={tipo:'puzzle',titulo:'Nuestra foto, pieza a pieza',imagen:foto(1),ok:'Juntos, una vez más. Así me gusta nuestra historia.'};
  const memory={tipo:'memory',titulo:'Un álbum de nosotros',pares:[foto(1),foto(4),foto(8),foto(12),foto(18),foto(24)],ok:'Cada recuerdo encuentra su lugar en nuestra historia.'};
  const film=(num,titulo,n,track,sinopsis,escenas,interaccion=null)=>({num,tipo:'pelicula',titulo,anio:'',clasificacion:'TP',imagen:portada(n),musica:tracks[track].src,cancion:tracks[track].titulo,top10:num<3,sinopsis,creditos:[['De',A],['Para',B],['Música',tracks[track].titulo]],episodios:[{titulo,duracion:74,descripcion:sinopsis,escenas,interaccion,recompensa:''}]});
  const peliculas=[
    film(0,'Amor a primera vista',8,2,'Te conocí a los nueve años. Una mirada, unas cartas y las ganas de volver a verte: así comenzó nuestra historia.',[
      pe(1,4,'Te conocí a los nueve años.','Todavía recuerdo la ilusión de verte.'),
      pe(1,2,'Entre 1999 y 2001','comenzó nuestra primera historia.'),
      pe(1,1,'Buscaba la manera de encontrarte','afuera de aquella tienda de abarrotes.'),
      pe(1,3,'Te mandaba cartas.','Era mi forma de decirte que pensaba en ti.'),
      pe(1,1,'Cuando me dijiste que sí,','empezó nuestro primer noviazgo.'),
      pe(1,2,'Hoy lo miro y lo llamo así:','amor a primera vista.')]),
    film(1,'Te perdí',13,10,'En 2003 pensé que era el final. En 2006 quise intentarlo otra vez, pero nuestros caminos todavía iban por separado.',[
      pe(2,1,'Fuimos novios','hasta mediados de 2003.'),
      debate(1,'En 2003 te perdí.','Sentí que sería el fin de nuestra historia.'),
      debate(2,'Lo que había empezado con tanta ilusión','se convirtió en una despedida.'),
      pe(2,2,'Me tocó aprender','a seguir sin ti.'),
      pe(2,5,'Pero en 2006','lo intenté una vez más.'),
      pe(2,7,'Salimos una sola vez.','Tú tenías otros planes.'),
      pe(2,6,'Otra historia por escribir.','Todavía no era nuestro momento.'),
      pe(2,4,'Y yo continué mi vida.'),
      pe(2,3,'Cada uno siguió su camino.','Pasaron años antes de volver a hablar.'),
      pe(2,1,'Entonces no lo sabíamos,','pero a nuestra historia le faltaban capítulos.')]),
    film(2,'Me devolviste la fe',11,11,'Un mensaje de Facebook en 2014 abrió de nuevo la puerta. Eras tú, Laura, y me devolviste la ilusión de un nosotros.',[
      pe(3,10,'En 2014 llegó un mensaje','por Facebook.'),
      pe(3,4,'Al principio pensé','que estaba hablando con tu prima.'),
      pe(3,5,'Hasta que me dijiste la verdad.','Eras tú, Laura.'),
      pe(3,8,'Después de tantos años,','volvías a aparecer en mi vida.'),
      pe(3,11,'La conversación nos acercó otra vez.','Y volvió la ilusión de encontrarnos.'),
      pe(3,12,'En abril de 2014','volvimos a elegirnos.'),
      pe(3,7,'Me devolviste la fe','en lo que todavía podíamos ser.'),
      pe(3,1,'Quise volver a estar cerca de ti.','Esta vez, para construir algo juntos.'),
      pe(3,9,'Nuestra historia encontró','una nueva oportunidad.'),
      pe(3,3,'Volvieron los pequeños detalles','que hacen compañía.'),
      pe(3,6,'Después vendrían más recuerdos,','más fotos y una vida compartida.'),
      pe(3,2,'Aquel mensaje abrió el camino','a la familia que hoy somos.')],quiz),
    film(3,'Contigo empezó mi hogar',9,4,'En 2015 dejamos de vivir solo de encuentros: empezamos a compartir una casa y a construir nuestra vida juntos.',[
      pe(4,2,'En 2015 empezamos','a vivir juntos.'),
      pe(4,3,'Ya no era solamente','esperar el momento de vernos.'),
      pe(4,5,'Era compartir el día a día.','Hacer espacio para los dos.'),
      pe(4,4,'Convertir lo cotidiano','en parte de nuestra historia.'),
      pe(4,1,'Con el tiempo, nuestro nosotros','se convirtió en una familia.'),
      pe(4,6,'Cada recuerdo me devuelve','a la alegría de tenerte cerca.'),
      pe(4,7,'Gracias por lo que compartes','y por el cariño que das a nuestra familia.'),
      pe(4,8,'Quiero estar presente,','acompañarte y hacer equipo contigo.'),
      pe(4,9,'Laura, contigo empezó mi hogar.','Quiero seguir cuidándolo a tu lado.')],puzzle),
    film(4,'Tres nombres, una familia',5,0,'Cristofer, Laura Isabel y Óscar: los tres hijos que llenan esta historia.',[
      ph(5,'Nuestra historia creció','y aprendimos a ser familia.'),
      pa('cielo','26 de abril de 2017.','Nació nuestro primer hijo: Cristofer.'),
      pa('atardecer','18 de septiembre de 2021.','Llegó nuestra hija Laura Isabel.'),
      pa('mar','Un 16 de diciembre','nació nuestro tercer hijo: Óscar.'),
      ph(5,'Tres nombres que llevamos','en el corazón.'),
      ph(4,'Laura, gracias por compartir conmigo','la familia que formamos.')]),
    film(5,'Dos sí para una vida',2,9,'La boda civil del 14 de febrero de 2023 y el sí ante la Iglesia un 21 de noviembre.',[
      ph(1,'14 de febrero de 2023.','Nos casamos por el civil.'),
      ph(2,'Aquel amor que empezó con cartas','nos llevó a ser esposos.'),
      pa('cielo','Y el 21 de noviembre','nos casamos por la Iglesia.'),
      ph(4,'Dos momentos que guardo','con todo mi cariño.'),
      av('atardecer','Hoy quiero cuidar esos sí','en la forma de acompañarte.'),
      ph(2,'Laura Reyes, mi esposa.','Qué bonito poder decirlo.')]),
    film(6,'Gracias por tanto, Laura',12,1,'Una dedicatoria por su compañía, su esfuerzo y el amor que comparten como familia.',[
      ph(12,'Gracias por tu compañía, Laura.'),
      ph(2,'Por el cariño que compartes','con nuestra familia.'),
      ph(4,'Por tu esfuerzo y por todo eso','que merece un gracias más seguido.'),
      av('olas','Quiero que mi gratitud se note','en mis acciones de cada día.'),
      ph(15,'Escucharte. Estar presente.','Hacer equipo contigo.'),
      ph(1,'Gracias por construir esta vida','a mi lado.')],memory),
    film(7,'Te elijo en lo que viene',1,0,'De aquel niño que escribía cartas al esposo que quiere seguir eligiéndola.',[
      ph(3,'El niño que te escribía cartas','no sabía todo lo que nos esperaba.'),
      ph(7,'Hoy miro nuestra historia','y me alegra que volviéramos a encontrarnos.'),
      av('atardecer','Quiero hacer tiempo para ti,','para escucharnos y seguir creciendo.'),
      ph(16,'Quiero que Cristofer, Laura Isabel y Óscar','se sientan amados cada día.'),
      ph(24,'Quiero seguir compartiendo contigo','los años y los sueños que vienen.'),
      ph(1,'Te amo, Laura.','Desde aquellas cartas, contigo. — Julio César')])
  ];
  peliculas[0].imagen=epFoto(1,1); peliculas[0].episodios[0].duracion=80;
  peliculas[1].imagen=epFoto(2,2); peliculas[1].episodios[0].duracion=104;
  peliculas[2].imagen=epFoto(3,12); peliculas[2].episodios[0].duracion=114;
  peliculas[3].imagen=epFoto(4,4); peliculas[3].episodios[0].duracion=96;
  const serie=(num,titulo,n,track,sinopsis,episodios)=>({num,tipo:'serie',titulo,anio:'',clasificacion:'TP',imagen:portada(n),musica:tracks[track].src,cancion:tracks[track].titulo,sinopsis,creditos:[['Protagonistas','Julio César y Laura Reyes'],['Con amor de',A]],episodios:episodios.map(([titulo,escenas])=>({titulo,duracion:74,descripcion:titulo,escenas,interaccion:null,recompensa:''}))});
  const series=[
    serie(8,'Las vueltas que nos trajeron aquí',8,5,'Tres capítulos para recorrer el primer amor, el reencuentro y las decisiones que hicieron una familia.',[
      ['Aquellas cartas',[pa('cielo','Hay recuerdos que siguen cerca','aunque pasen los años.'),ph(3,'Yo guardo el de conocerte','cuando tenía nueve años.'),ph(5,'El de escribirte cartas','y querer verte otra vez.'),pa('atardecer','El de buscarte afuera','de aquella tienda de abarrotes.'),ph(8,'Ahí empieza esta historia, Laura.','Con la ilusión de encontrarte.')]],
      ['Un nombre detrás de la pantalla',[ph(7,'En 2006 lo intentamos','y solo salimos una vez.'),pa('mar','Pasaron años','antes de que volviéramos a hablar.'),ph(10,'En 2014 un mensaje de Facebook','me puso otra vez frente a ti.'),ph(11,'No era tu prima.','Eras tú.'),ph(12,'Y en abril volvimos a elegirnos.','Nuestra historia tenía más por contar.')]],
      ['De nosotros a una familia',[ph(13,'En 2015 empezamos','a compartir nuestro hogar.'),ph(9,'En 2017 llegó Cristofer.'),ph(5,'En 2021 llegó Laura Isabel.'),pa('mar','Un 16 de diciembre','Óscar se sumó a nuestra familia.'),ph(2,'Después llegaron nuestros sí.','Y aquí seguimos, escribiendo nuestra vida.')]]
    ]),
    serie(9,'Todo lo que quiero cuidar',14,6,'Gratitud, metas y promesas para la vida que Julio César quiere seguir compartiendo con Laura.',[
      ['Que se note el amor',[ph(2,'Laura, quiero que sepas','lo importante que eres para mí.'),ph(4,'Que mi cariño llegue','también a los días sencillos.'),av('olas','Preguntarte cómo estás','y escuchar de verdad.'),ph(14,'Compartir las responsabilidades','y hacer espacio para descansar.'),ph(1,'Quiero ser un compañero','con el que puedas contar.')]],
      ['El equipo que formamos',[ph(16,'Tenemos una historia','que lleva cinco nombres.'),pa('cielo','Cristofer.'),pa('atardecer','Laura Isabel.'),pa('mar','Óscar.'),pa('cielo','Y nosotros, Laura,','aprendiendo a cuidar de nuestra familia.'),ph(20,'Quiero que el respeto y el cariño','se sientan en nuestro hogar.')]],
      ['Más años para elegirnos',[ph(21,'Quiero seguir haciendo recuerdos','que un día miremos con una sonrisa.'),av('atardecer','Darnos tiempo para conversar','y también para disfrutar juntos.'),ph(22,'Celebrar tus logros','y acompañarte en tus sueños.'),ph(23,'Ver crecer a nuestros hijos','y seguir creciendo nosotros.'),ph(1,'Lo que viene quiero escribirlo contigo.','Te amo, Laura. — Julio César')]]
    ])
  ];
  // Cada selección original acompaña al menos un capítulo; las tres recibidas encabezan el catálogo musical.
  series[0].episodios[1].musica=tracks[7].src;
  series[0].episodios[1].cancion=tracks[7].titulo;
  series[1].episodios[1].musica=tracks[8].src;
  series[1].episodios[1].cancion=tracks[8].titulo;
  c.temporadas.push(...peliculas,...series);
  c.extras=[{titulo:'Nuestra primera historia',img:foto(3),texto:'A los nueve años, las cartas y los encuentros afuera de una tienda de abarrotes.'},{titulo:'El mensaje de 2014',img:foto(10),texto:'Parecía ser tu prima. Eras tú, y en abril volvimos a encontrarnos.'},{titulo:'Nuestra familia',img:foto(16),texto:'Cristofer, Laura Isabel y Óscar: tres nombres que llenan nuestro corazón.'},{titulo:'Lo que quiero contigo',img:foto(24),texto:'Hacer equipo, cuidar nuestro hogar y seguir eligiéndonos.'}];
  Object.assign(c.final,{titulo:'Laura, esta carta es para ti',imagen:portada(1),sinopsis:'Desde las primeras cartas hasta la familia que hoy compartimos. Con amor, Julio César.',preguntas:['¿Qué recuerdas de nuestras primeras cartas?','¿Qué sentiste cuando volvimos a hablar en 2014?','¿Qué momento de nuestra familia guardas con más cariño?','¿Qué te gustaría que hiciéramos más seguido como pareja?','¿Qué sueño quieres que construyamos juntos?'],carta:()=>carta});
  c.creditos=[['De',A],['Para',B],['Nuestra familia','Cristofer · Laura Isabel · Óscar'],['Nuestro comienzo','A los nueve años, entre cartas y ganas de vernos'],['Nuestro reencuentro','Abril de 2014'],['Boda civil','14 de febrero de 2023'],['Boda por la Iglesia','21 de noviembre'],['Banda sonora',tracks.map(x=>x.titulo).join(' · ')],['Fotografías e ilustraciones','Recuerdos e imágenes proporcionados para cada capítulo'],['Ambiente','Paisajes de Unsplash y Pexels; escenas simbólicas de discusión por Timur Weber y cottonbro studio (Pexels)'],['','Desde aquellas cartas, contigo.']];
  c.postCreditos={imagen:foto(1),etiqueta:'NUESTRA HISTORIA CONTINÚA',texto:'Laura, todavía me hace ilusión encontrarte.',anuncio:'Tenemos mucho por vivir.',subtitulo:'Más tiempo juntos, más cariño y más recuerdos en familia.',sorpresa:'Te amo. Hoy y en los capítulos que vienen. — Julio César ♡'};
  document.addEventListener('DOMContentLoaded',()=>{
    if(document.body.dataset.page==='player' && ['0','1','2','3'].includes(new URLSearchParams(location.search).get('t'))) document.body.classList.add('relato-clasico');
    if(['player','splash','password','profiles'].includes(document.body.dataset.page))return;
    [['canciones.html','♫','Nuestras canciones','16px','#e50914'],['recuerdos.html','▣','Nuestros recuerdos','62px','#303030']].forEach(([href,icon,label,bottom,background])=>{
      const x=document.createElement('a');x.className='tdn-float';x.href=href;x.setAttribute('aria-label',label);x.innerHTML=`<b>${icon}</b><span>${label}</span>`;
      Object.assign(x.style,{position:'fixed',right:'16px',bottom,zIndex:1000,background,color:'white',padding:'9px 14px',borderRadius:'999px',fontWeight:700,textDecoration:'none',boxShadow:'0 4px 20px #0009',fontSize:'14px'});document.body.append(x);
    });
  });
})();
