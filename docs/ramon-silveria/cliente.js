/* Dedicatoria de Ramon para Silveria. Texto creado para el regalo, sin cronología biográfica. */
(() => {
  const c=window.TDN,tracks=window.CLIENT_TRACKS;
  const foto=n=>`assets/fotos/foto-${String(n).padStart(2,'0')}.webp`;
  const portada=n=>`assets/fotos/portada-${String(n).padStart(2,'0')}.webp`;
  const ph=(n,...texto)=>({img:foto(n),texto});
  const vd=(...texto)=>({img:'assets/video/recuerdo-01.mp4',poster:'assets/fotos/video-01.webp',texto});
  const carta=`Silveria:

Quise regalarte algo que pudieras abrir con calma. Un lugar para mirar nuestras fotos, escuchar estas canciones y encontrar palabras que a veces no digo con la frecuencia que quisiera.

Me gusta vernos juntos. Me gusta que existan estas imágenes, porque me permiten detenerme y pensar en lo mucho que significa compartir momentos contigo. Hay una forma muy bonita de volver a estar cerca cuando miramos un recuerdo.

Gracias por tu compañía, por el cariño que compartimos y por el espacio que tienes en mi vida. Gracias por los ratitos que se vuelven especiales sin necesidad de un gran plan. Hoy quiero que sepas que los valoro y que me alegra tener recuerdos contigo.

También quiero agradecerte por ser tú. Admiro a la mujer que aparece en estas fotografías y quiero seguir conociendo tus ideas, escuchar tus sueños y saber qué te hace feliz. Ojalá nunca nos falten las ganas de conversar de verdad.

Quiero cuidar lo nuestro con acciones sencillas: escucharte con atención, hablarte con respeto, hacer tiempo para los dos y expresar mi cariño en los detalles. Que estar juntos también signifique sentirnos en confianza y poder ser nosotros mismos.

Cuando pienso en lo que me gustaría compartir contigo, imagino nuevas fotos, canciones que podamos volver a escuchar, algún paseo por descubrir y tardes tranquilas sin prisa. Son deseos que me ilusionan; me encantaría saber cuáles quisieras sumar tú.

No necesitamos una fecha especial para decirnos algo bonito. Hoy estas películas, estas series y esta carta llevan tu nombre porque quería dedicarte un momento entero.

Gracias por acompañarme hasta aquí, Silveria. Me gustaría que, al cerrar esta pantalla, te quedaras con una certeza sencilla: eres muy importante para mí.

Con todo mi cariño,
Ramon`;
  Object.assign(c.pareja,{nombreA:'Ramon',nombreB:'Silveria',apodos:['Ramon','Silveria'],apodo:'Silveria',fechaInicio:'',anioInicio:null,anios:null,aniosManual:0,fechaCodigo:'',ciudad:'Nuestros momentos',primeraCita:'',cancion:tracks[8].titulo,artista:'Ed Sheeran',viajes:[],dificiles:[],anecdota:'',culpableAnecdota:2,gustosB:[],suenos:['Hacer tiempo para nosotros','Conocer nuevos lugares juntos','Cuidarnos en los detalles'],mensajeFinal:carta});
  Object.assign(c.fotos,{hero:portada(2),perfilB:foto(12),perfilPareja:foto(2),t0:foto(2),t1:foto(18),t2:foto(29),t3:foto(34),t4:foto(35),t5:foto(41),t6:foto(42),t7:foto(49),final:portada(18),puzzle:foto(2),puzzle2:foto(18),postCreditos:foto(35)});
  Object.assign(c.media,{intro:'assets/audio/intro.mp3',temporadas:tracks.map(x=>x.src),canciones:tracks.map(x=>x.titulo),musica:'',videoFinal:'assets/video/recuerdo-01.mp4',audioRemitente:''});
  Object.assign(c.acceso,{demo:false,password:'25f9b3ab7e7d3634a79eab88d59a0b4592d42384900dfc10ecc481af5b8dfd3d',pistaPassword:'Son cuatro números: empieza con 25.',estreno:''});
  Object.assign(c.notificacion,{whatsapp:'525648951428',email:'',endpoint:''});
  Object.assign(c.sitio,{url:'https://streaming-us-2.rotfstudio.com/ramon-silveria/',coincidencia:100,clasificacion:'TP',clasificacionTexto:'Una dedicatoria para ti',heroTag:'UNA HISTORIA CON NUESTROS NOMBRES',heroTop:'De Ramon, para Silveria',titulo:'Qué bonito compartir contigo',sinopsis:'Silveria: nuestras fotos, nueve canciones y muchas palabras que quiero dedicarte. Ocho películas y dos series para recordar, agradecer tu compañía y soñar con todo lo que me gustaría compartir contigo.',generos:['Romance','Recuerdos','Sueños juntos'],filaRecomendada:'Cada capítulo, para ti'});
  const quiz={tipo:'quiz',titulo:'Una dedicatoria para ti',pregunta:'¿Quién preparó esta historia para Silveria?',opciones:['Ramon','El destino','Un admirador misterioso'],correcta:0,ok:'De Ramon, con mucho cariño para Silveria.'};
  const puzzle={tipo:'puzzle',titulo:'Una foto, muchas sonrisas',imagen:foto(2),ok:'Qué bonito vernos juntos.'};
  const memory={tipo:'memory',titulo:'Las fotos que nos unen',pares:[foto(2),foto(18),foto(29),foto(35),foto(41),foto(42)],ok:'Cada imagen tiene un lugar en este regalo.'};
  const film=(num,titulo,n,track,sinopsis,escenas,interaccion=null)=>({num,tipo:'pelicula',titulo,anio:2026,clasificacion:'TP',imagen:portada(n),musica:tracks[track].src,cancion:tracks[track].titulo,top10:num<3,sinopsis,creditos:[['De','Ramon'],['Para','Silveria'],['Música',tracks[track].titulo]],episodios:[{titulo,duracion:70,descripcion:sinopsis,escenas,interaccion,recompensa:''}]});
  c.temporadas=[
    film(0,'Estas fotos llevan tu nombre',2,8,'Una invitación a detenernos y mirar lo bonito que es compartir momentos.',[
      ph(2,'Silveria, este regalo','empieza con nosotros.'),ph(3,'Con las fotos que guardamos','y las ganas de volver a mirarlas.'),ph(4,'Hay imágenes que dicen mucho','sin necesitar una explicación.'),ph(18,'Me gusta encontrarnos aquí,','cerquita, compartiendo el mismo cuadro.'),ph(51,'Y dejar que una canción','nos acompañe un momento.'),vd('Un instante nuestro,','para volver a sonreír.'),ph(34,'Esta historia es para ti.','Con cariño, Ramon.')],quiz),
    film(1,'Gracias por tu compañía',18,1,'Palabras de gratitud por tenerte cerca y compartir un pedacito de la vida.',[
      ph(24,'Hoy quiero empezar','con una palabra: gracias.'),ph(25,'Por tu compañía','y por los instantes que compartimos.'),ph(31,'Por darle un significado especial','a las fotos donde estamos juntos.'),ph(52,'Quiero detenerme a valorar','las cosas bonitas que tenemos.'),ph(35,'Y que mi agradecimiento','se note también en los detalles.'),ph(42,'Gracias por tener un lugar','tan importante en mi vida, Silveria.')]),
    film(2,'Lo bonito de ser tú',12,0,'Una dedicatoria a Silveria, a su sonrisa y a todo lo que Ramon quiere seguir conociendo.',[
      ph(5,'Este capítulo tiene','tu nombre completo: Silveria.'),ph(9,'Tu forma de mirar,','tu sonrisa, tu presencia.'),ph(12,'Me gusta detenerme en estas fotos','y dedicarte un pensamiento bonito.'),ph(15,'Quiero seguir conociendo tus ideas,','lo que te emociona y lo que sueñas.'),ph(19,'Que tengas espacio para ser tú','es algo que quiero cuidar.'),ph(27,'Hoy quería recordarte','lo importante que eres para mí.')]),
    film(3,'Sin prisa, contigo',29,4,'Una pausa entre canciones para hacer tiempo para nosotros.',[
      ph(29,'A veces quisiera que un momento','durara un poquito más.'),ph(37,'Quedarnos conversando,','sin mirar tanto el reloj.'),ph(38,'Escuchar cómo estuvo tu día','y compartirte el mío.'),ph(53,'Hacer una pausa','y disfrutar de estar presentes.'),ph(40,'Me gustaría seguir encontrando','ese tiempo para los dos.'),ph(41,'Porque tu compañía merece','un lugar en mis días.')],puzzle),
    film(4,'Cuidarnos en los detalles',34,3,'Una intención de escuchar, respetar y expresar el cariño con acciones.',[
      ph(34,'El cariño también puede estar','en una acción pequeña.'),ph(14,'En prestar atención','cuando el otro necesita hablar.'),ph(32,'En preguntar cómo estás','y escuchar de verdad.'),ph(54,'En respetar nuestros tiempos','y acompañar nuestros sueños.'),ph(36,'Eso es lo que quiero cuidar','cuando pienso en nosotros.'),ph(18,'Que el cariño encuentre','muchas formas de hacerse presente.')]),
    film(5,'Un álbum para volver',41,6,'Fotografías que podemos recorrer con calma, una canción y una sonrisa a la vez.',[
      ph(1,'Un álbum nos regala algo bonito:','la posibilidad de volver a mirar.'),ph(16,'Encontrar detalles','que quizá habían pasado de largo.'),ph(21,'Ver cómo una fotografía','guarda tantas cosas en silencio.'),ph(26,'Detenernos en las sonrisas','y disfrutar de recordar.'),ph(43,'Me alegra tener estas imágenes','para compartirlas contigo.'),ph(49,'Ojalá sigamos llenando','nuestro álbum de buenos momentos.')],memory),
    film(6,'Los sueños que me ilusionan',35,2,'Deseos para el futuro: nuevas fotos, conversaciones y lugares por descubrir juntos.',[
      ph(35,'Cuando pienso en lo que viene,','hay cosas que me ilusionan.'),ph(55,'Imagino algún lugar nuevo','que podamos conocer juntos.'),ph(22,'Otra foto para el álbum,','otra canción para recordar.'),ph(39,'También una tarde sencilla,','de esas que no necesitan un gran plan.'),ph(56,'Son deseos que quiero compartirte,','sin prisa por escribir el final.'),ph(42,'Me gustaría escuchar los tuyos','y elegir juntos lo que sigue.')]),
    film(7,'No hace falta una fecha',42,7,'Un cierre para recordar que cualquier día puede ser bueno para dedicarte algo especial.',[
      ph(2,'No hace falta una fecha','para dedicarte algo bonito.'),ph(44,'Hoy quise regalarte palabras,','música y tiempo para ti.'),ph(45,'Que estas fotos te acompañen','con una sonrisa.'),ph(57,'Que encuentres aquí un ratito','de calma y de cariño.'),ph(48,'Y que recuerdes, Silveria,','cuánto valoro tenerte en mi vida.'),ph(35,'Gracias por llegar hasta aquí.','Este regalo es tuyo. — Ramon')])
  ];
  const serie=(num,titulo,n,track,sinopsis,episodes)=>({num,tipo:'serie',titulo,anio:2026,clasificacion:'TP',imagen:portada(n),musica:tracks[track].src,cancion:tracks[track].titulo,sinopsis,creditos:[['Protagonistas','Ramon y Silveria'],['Con cariño de','Ramon']],episodios:episodes.map(([titulo,escenas])=>({titulo,duracion:70,descripcion:titulo,escenas,interaccion:null,recompensa:''}))});
  c.temporadas.push(
    serie(8,'Las pequeñas cosas',24,5,'Tres capítulos para disfrutar las fotos, la compañía y las palabras que nos acercan.',[
      ['Una sonrisa para ti',[ph(6,'Hay muchos motivos','para dedicarte una sonrisa.'),ph(8,'Hoy elegí comenzar','mirando tus fotografías.'),ph(11,'Cada una me invita','a detenerme un momento.'),ph(33,'A pensar en lo que significa','tenerte en mi vida.'),ph(50,'Y a decirte algo sencillo:','me alegra compartir contigo.')]],
      ['El valor de estar cerca',[ph(23,'Estar cerca puede ser','tan sencillo como hacer tiempo.'),ph(28,'Escuchar con atención,','mirarnos al conversar.'),ph(46,'Preguntar por lo que te emociona','y celebrar tus alegrías.'),ph(58,'Quiero seguir aprendiendo','a acompañarte con cariño.'),ph(24,'Y que podamos disfrutar','de los pequeños momentos.')]],
      ['Lo que guardan las fotos',[ph(17,'Una imagen nos invita','a mirar otra vez.'),ph(20,'A descubrir un detalle,','a reconocer una sonrisa.'),ph(30,'Hay recuerdos que se vuelven','un pequeño tesoro personal.'),ph(34,'Estas fotos tienen un lugar','en el regalo que preparé para ti.'),ph(41,'Y ojalá nos esperen muchas más','que podamos guardar juntos.')]]
    ]),
    serie(9,'Lo que quiero compartir contigo',18,8,'Tres episodios de gratitud, intenciones y deseos para los próximos capítulos.',[
      ['Palabras que quiero decirte',[ph(7,'Silveria, hay palabras','que merecen decirse más seguido.'),ph(10,'Gracias por tu compañía.','Me alegra tenerte cerca.'),ph(13,'Quiero saber qué sueñas,','qué te ilusiona y qué te hace sonreír.'),ph(47,'Quiero que sientas','el cariño con el que hice este regalo.'),ph(18,'Porque eres importante para mí','y hoy quería recordártelo.')]],
      ['Que se note en mis acciones',[ph(2,'Me gustaría que el cariño','estuviera presente en nuestros días.'),ph(25,'En hablar con respeto','y escuchar con paciencia.'),ph(31,'En hacer espacio','para nuestros planes y nuestras ideas.'),ph(59,'En disfrutar de la calma','sin necesitar llenar cada silencio.'),ph(35,'Son intenciones que quiero cuidar','un detalle a la vez.')]],
      ['La próxima foto',[ph(60,'Quizá la próxima foto','nazca de un paseo por descubrir.'),ph(37,'Quizá de una comida,','una charla o una tarde cualquiera.'),ph(40,'Me ilusionan esos momentos','que todavía podemos compartir.'),ph(61,'Quiero escuchar qué imaginas tú','para nuestros próximos capítulos.'),ph(42,'Este regalo termina aquí.','Las ganas de compartir contigo, siguen.')]]
    ])
  );
  c.extras=[{titulo:'Qué bonito vernos',img:foto(2),texto:'Silveria, me alegra tener estas fotos para mirarlas contigo.'},{titulo:'Gracias por tu compañía',img:foto(18),texto:'Quiero que mi cariño también se note en cómo te acompaño.'},{titulo:'Un ratito para nosotros',img:foto(41),texto:'Hacer tiempo para conversar, escuchar y disfrutar de estar cerca.'},{titulo:'Sueños por compartir',img:foto(35),texto:'Nuevas fotos, nuevas canciones y planes que podamos elegir juntos.'}];
  Object.assign(c.final,{titulo:'Silveria, estas palabras son para ti',imagen:portada(18),sinopsis:'Una carta de Ramon, escrita con cariño para cerrar este regalo.',preguntas:['¿Qué fotografía de este regalo te hizo sonreír más?','¿Cuál de estas canciones te gustaría volver a escuchar conmigo?','¿Qué pequeño detalle te hace sentir querida?','¿Qué lugar te ilusiona conocer juntos?','¿Qué te gustaría compartir en nuestro próximo capítulo?'],carta:()=>carta});
  c.creditos=[['De','Ramon'],['Para','Silveria'],['Fotografías','61 imágenes proporcionadas para esta dedicatoria'],['Banda sonora',tracks.map(x=>x.titulo).join(' · ')],['Nuestro video','Un recuerdo proporcionado por Ramon'],['','Gracias por compartir este momento conmigo.']];
  c.postCreditos={imagen:foto(35),etiqueta:'QUEDAN MUCHOS MOMENTOS POR COMPARTIR',texto:'Silveria, qué bonito compartir contigo.',anuncio:'¿Qué te gustaría que viniera después?',subtitulo:'Podemos empezar por una conversación y una nueva foto.',sorpresa:'Con todo mi cariño, Ramon ♡'};
  document.addEventListener('DOMContentLoaded',()=>{
    if(['player','splash','password','profiles'].includes(document.body.dataset.page))return;
    if(document.body.dataset.page==='home'){const row=document.querySelector('#rows');if(row){const a=document.createElement('a');a.className='btn btn-gray';a.href='recuerdos.html';a.textContent='Ver todas nuestras fotos (61) y el video';a.style.margin='20px 4%';row.prepend(a);}}
    [['canciones.html','♫','Nuestras canciones','16px','#e50914'],['recuerdos.html','▣','Ver las 61 fotos y el video','62px','#303030']].forEach(([href,icon,label,bottom,background])=>{
      const x=document.createElement('a');x.className='tdn-float';x.href=href;x.setAttribute('aria-label',label);x.innerHTML=`<b>${icon}</b><span>${label}</span>`;Object.assign(x.style,{position:'fixed',right:'16px',bottom,zIndex:1000,background,color:'white',padding:'9px 14px',borderRadius:'999px',fontWeight:700,textDecoration:'none',boxShadow:'0 4px 20px #0009',fontSize:'14px'});document.body.append(x);
    });
  });
})();
