/* Declaración de amor para Alejandro Sotelo. */
(() => {
  const c=window.TDN, tracks=window.CLIENT_TRACKS;
  const foto=n=>`assets/fotos/foto-${String(n).padStart(2,'0')}.webp`;
  const portada=n=>`assets/fotos/portada-${String(n).padStart(2,'0')}.webp`;
  const ph=(n,...texto)=>({img:foto(n),texto});
  const pa=(n,...texto)=>({img:`assets/ambiente/${n}.webp`,texto});
  const av=(n,...texto)=>({img:`assets/ambiente/${n}.mp4`,poster:`assets/ambiente/${n}-poster.webp`,texto});
  const carta=`Mi amor, mi Alejandro:

Hoy no quiero guardarme nada. Quiero declararte todo mi amor, sin medias palabras y sin miedo, porque tú eres mi razón de ser.

Eres mi razón de ser, mi casa y mi todo. Cuando pienso en la palabra hogar no pienso en paredes ni en un lugar: pienso en ti. En tus brazos, en tu voz, en la calma que siento cuando estás a mi lado. Contigo descanso, contigo me siento segura, contigo estoy en casa.

Me encanta tu manera de ser, esa forma tan tuya de hacerme sonreír y de despertar en mí el amor más bonito que he sentido. No sé cómo lo haces, pero cada día me enamoras otra vez.

Gracias por elegirme, por caminar a mi lado y por ser el hombre con el que comparto mi vida. Gracias por cada abrazo, por cada palabra, por cada día que construimos juntos. Todo lo que soy y todo lo que sueño tiene tu nombre.

Nunca dudes de lo que significas para mí. No sé si te lo digo lo suficiente, así que hoy te lo digo con todo el corazón: te amo. Te amo como compañera, como cómplice y como la mujer que eligió quedarse contigo para siempre.

Quiero seguir cuidándote, consintiéndote y llenándote de amor. Quiero escucharte, celebrar tus logros y sostenerte en los días difíciles. Quiero que cuando llegues a casa sepas que aquí está alguien que te ama con todo lo que es.

Si pudiera pedir un deseo, sería este: que cada día de mi vida siga empezando y terminando contigo. Porque sin ti nada tendría sentido, y contigo todo lo tiene.

Eres mi razón de ser, mi casa y mi todo. Te amo con toda mi alma, Alejandro Sotelo. Mi vida eres tú.

Quien te ama con toda el alma. ❤️`;
  Object.assign(c.pareja,{nombreA:'Quien te ama',nombreB:'Alejandro Sotelo',apodos:['Mi razón de ser','Mi amor'],apodo:'Mi amor',fechaInicio:'',anioInicio:null,anios:null,aniosManual:0,fechaCodigo:'',ciudad:'Nuestro hogar',primeraCita:'',cancion:tracks[0].titulo,artista:'Río Roma',viajes:[],dificiles:[],anecdota:'Tu manera de hacerme sonreír',culpableAnecdota:2,gustosB:[],suenos:['Envejecer a tu lado','Seguir construyendo nuestro hogar','Amarte cada día de mi vida'],mensajeFinal:carta});
  Object.assign(c.fotos,{hero:portada(1),perfilB:foto(2),perfilPareja:foto(1),t0:foto(1),t1:foto(2),t2:foto(1),t3:foto(2),t4:foto(1),t5:foto(2),t6:foto(1),t7:foto(2),final:portada(1),puzzle:foto(2),puzzle2:foto(1),postCreditos:foto(2)});
  Object.assign(c.media,{intro:'assets/audio/intro.mp3',temporadas:tracks.map(t=>t.src),canciones:tracks.map(t=>t.titulo),musica:'',videoFinal:'',audioRemitente:''});
  Object.assign(c.acceso,{demo:false,password:'a9010fd21a93c687b3c4c506313993b5a2ade87b719d09792b120a27b852f749',pistaPassword:'Tu primer nombre, en minúsculas.',estreno:''});
  Object.assign(c.notificacion,{whatsapp:'523322471906',email:'',endpoint:''});
  Object.assign(c.sitio,{url:'https://streaming-us-2.rotfstudio.com/alejandro-sotelo/',coincidencia:100,clasificacion:'TP',clasificacionTexto:'Una declaración de amor',heroTag:'MI RAZÓN DE SER, ALEJANDRO',heroTop:'Mi razón de ser, mi casa, mi todo',titulo:'Mi razón de ser',sinopsis:'Alejandro Sotelo: mi razón de ser, mi hogar y mi todo. Ocho películas y dos series para declararte todo mi amor y recordarte que tú eres mi razón de ser.',generos:['Romance','Amor eterno','Para mi razón de ser'],filaRecomendada:'Todo mi amor lleva tu nombre'});
  const quiz={tipo:'quiz',titulo:'Mi razón de ser',pregunta:'¿Qué eres tú para mí?',opciones:['Mi razón de ser, mi casa y mi todo','Un buen amigo','Alguien especial, nada más'],correcta:0,ok:'Eres mi razón de ser, mi casa y mi todo.'};
  const puzzle={tipo:'puzzle',titulo:'El hombre de mi vida',imagen:foto(2),ok:'Pieza por pieza, todo en mi vida encaja contigo.'};
  const memory={tipo:'memory',titulo:'Todo lo que eres para mí',pares:[foto(1),foto(2),'❤️','🏡','💍','💌'],ok:'Mi amor, mi hogar, mi razón de ser: todo eres tú.'};
  const film=(num,titulo,n,track,sinopsis,escenas,interaccion=null)=>({num,tipo:'pelicula',titulo,anio:2026,clasificacion:'TP',imagen:portada(n),musica:tracks[track].src,cancion:tracks[track].titulo,top10:num<3,sinopsis,creditos:[['Para','Mi razón de ser, Alejandro Sotelo'],['De','Quien te ama con toda el alma'],['Música',tracks[track].titulo]],episodios:[{titulo,duracion:74,descripcion:sinopsis,escenas,interaccion,recompensa:''}]});
  const peliculas=[
    film(0,'Mi razón de ser',1,0,'Hoy te declaro todo mi amor: tú eres mi razón de ser.',[
      av('c-esc16','Hoy no quiero guardarme nada.','Hoy quiero declararte todo mi amor.'),
      ph(1,'Alejandro, tú eres','mi razón de ser.'),
      pa('c-s07','Eres lo primero en lo que pienso','y lo último antes de dormir.'),
      av('c-n23','Todo lo que soy','encuentra sentido contigo.'),
      pa('c-s22','No hay palabras suficientes','para todo lo que siento por ti.'),
      ph(1,'Pero hoy lo digo sin miedo:','te amo con toda mi alma.')],quiz),
    film(1,'El amor de mi vida',2,1,'El hombre que elegí, el que me elige cada día y el que amo con todo el corazón.',[
      av('c-esc08','De todas las decisiones de mi vida,','elegirte fue la más bonita.'),
      ph(2,'Eres el amor de mi vida,','mi compañero, mi persona favorita.'),
      pa('c-s27','Me encanta caminar a tu lado','y saber que somos un equipo.'),
      av('c-n61','Me siento orgullosa','de ser tuya.'),
      pa('c-s36','Gracias por elegirme','y por quedarte conmigo.'),
      ph(2,'Te elegiría una y mil veces más,','mi amor.')]),
    film(2,'Mi casa eres tú',1,3,'Mi hogar no es un lugar: son tus brazos.',[
      pa('cielo','Cuando pienso en la palabra hogar…'),
      ph(1,'No pienso en paredes.','Pienso en ti.'),
      av('c-esc03','En tus brazos, en tu voz,','en la calma que siento a tu lado.'),
      pa('c-s69','Contigo descanso.','Contigo me siento segura.'),
      av('c-n73','No importa dónde estemos,','si estoy contigo, estoy en casa.'),
      ph(1,'Mi casa eres tú,','Alejandro.')]),
    film(3,'Te cuido, me cuidas',2,4,'El amor que se demuestra en los detalles de cada día.',[
      ph(2,'Amarte también es cuidarte.'),
      pa('c-s65','Quiero consentirte, escucharte','y llenarte de amor todos los días.'),
      av('c-n54','Quiero celebrar tus logros','y sostenerte en los días difíciles.'),
      pa('c-s31','Que cuando llegues a casa','sepas que aquí te espera mi amor.'),
      av('c-esc19b','Porque lo que es importante para ti','es importante para mí.'),
      ph(2,'Siempre voy a estar para ti,','mi razón de ser.')],puzzle),
    film(4,'Gracias por existir',1,5,'Una pausa para agradecerte todo lo que eres y todo lo que me das.',[
      pa('c-s44','Hoy quiero detenerme','en una palabra: gracias.'),
      ph(1,'Gracias por esa forma tan tuya','de hacerme sonreír.'),
      av('olas','Por cada abrazo,','por cada palabra, por cada día.'),
      av('c-n60','Por la vida que construimos','juntos, paso a paso.'),
      pa('c-s25','Por hacerme sentir amada','como nunca imaginé.'),
      ph(1,'Gracias por existir','y por ser mío.')]),
    film(5,'Me enamoras cada día',2,6,'No sé cómo lo haces, pero cada día me enamoro de ti otra vez.',[
      ph(2,'Me encanta tu manera de ser.'),
      av('c-esc11','Tu forma de mirarme,','tu forma de hacerme reír.'),
      pa('c-s63','No sé cómo lo haces,','pero cada día me enamoras otra vez.'),
      av('c-n52','Y aunque pase el tiempo,','te sigo mirando con el mismo amor.'),
      pa('c-s18','Mi corazón sigue latiendo','más fuerte cuando llegas.'),
      ph(2,'Alejandro Sotelo,','estoy perdidamente enamorada de ti.')],memory),
    film(6,'Para toda la vida',1,7,'Lo que sueño a tu lado, hoy y siempre.',[
      av('c-n70','Cuando pienso en el futuro,','siempre te veo a ti.'),
      ph(1,'Quiero seguir construyendo','nuestro hogar contigo.'),
      pa('c-s21','Despertar a tu lado,','compartir cada día y cada sueño.'),
      pa('mar','Celebrar contigo lo bueno','y abrazarnos en lo difícil.'),
      av('c-esc14','Quiero envejecer a tu lado,','tomada de tu mano.'),
      ph(1,'Hoy, mañana y siempre,','quiero que sea contigo.')]),
    film(7,'Mi todo',2,2,'La declaración que reúne todo: tú eres mi razón de ser, mi casa y mi todo.',[
      pa('c-s34','Si te llevas algo','de estas películas…'),
      ph(2,'Que sea esto:','eres mi razón de ser, Alejandro.'),
      av('c-n39','Eres mi casa,','mi refugio, mi lugar seguro.'),
      pa('c-s53','Eres el amor de mi vida,','lo que le da sentido a todo.'),
      av('c-n42','Sin ti nada tendría sentido,','y contigo todo lo tiene.'),
      ph(2,'Eres mi todo.','Mi vida eres tú, Alejandro Sotelo. ❤️')])
  ];
  const serie=(num,titulo,n,track,sinopsis,episodios)=>({num,tipo:'serie',titulo,anio:2026,clasificacion:'TP',imagen:portada(n),musica:tracks[track].src,cancion:tracks[track].titulo,sinopsis,creditos:[['Para','Mi razón de ser, Alejandro Sotelo'],['Escrito con','Todo mi amor']],episodios:episodios.map(([titulo,escenas])=>({titulo,duracion:74,descripcion:titulo,escenas,interaccion:null,recompensa:''}))});
  const series=[
    serie(8,'Declaración de amor',1,8,'Tres capítulos para decirte, sin guardarme nada, cuánto te amo.',[
      ['Te amo',[pa('c-s58','Hay palabras que se dicen poco','y se sienten todo el tiempo.'),ph(1,'Hoy quiero decirla fuerte:','te amo.'),av('c-esc09','Te amo en los días bonitos','y en los días difíciles.'),pa('c-s62','Te amo cuando ríes,','cuando hablas, cuando me miras.'),av('atardecer','Te amo con todo lo que soy','y con todo lo que tengo.'),ph(1,'Te amo, Alejandro.','Hoy y siempre.')]],
      ['Lo que despiertas en mí',[ph(2,'Contigo aprendí','lo que es amar de verdad.'),av('c-n20','Despiertas en mí','el amor más bonito que he sentido.'),pa('c-s50','Me das paz, me das fuerza,','me das alegría.'),av('c-esc07','Haces que mi vida','tenga más luz y más sentido.'),pa('c-s35','Por ti quiero ser','mejor cada día.'),ph(2,'Porque tú me haces','la mujer más feliz.')]],
      ['Siempre tuya',[av('c-esc13','Estas palabras son para ti,','para cuando quieras volver a ellas.'),ph(1,'Para recordarte que hay una mujer','que te ama con toda su alma.'),av('c-n72','Que es tuya','y se siente orgullosa de serlo.'),pa('atardecer','Que te elige cada mañana','y te sueña cada noche.'),av('c-esc12','Que es tuya,','hoy y para siempre.'),ph(1,'Te amo, mi razón de ser.','Siempre tuya.')]]
    ]),
    serie(9,'Nuestro hogar',2,9,'Tú, yo y el hogar que construimos con amor.',[
      ['Tus brazos, mi lugar',[ph(2,'Hay un lugar en el mundo','donde todo está bien.'),av('c-esc16','Ese lugar','son tus brazos.'),pa('c-s07','Ahí se me olvida el cansancio,','ahí se calma todo.'),av('c-n23','Ahí me siento protegida,','amada y en paz.'),pa('c-s22','Ahí quiero quedarme','toda la vida.'),ph(2,'Tus brazos son mi casa,','mi amor.')]],
      ['Gracias por esta vida',[av('c-esc08','Gracias por la vida','que compartimos.'),ph(1,'Por tu esfuerzo,','por tu cariño, por tu paciencia.'),pa('c-s27','Por cada día que construimos','nuestro hogar juntos.'),av('c-n61','Por hacerme sentir','que nunca estoy sola.'),pa('c-s36','Todo lo bonito que tengo','lleva tu nombre.'),ph(1,'Gracias, Alejandro,','por ser mi todo.')]],
      ['Para siempre contigo',[pa('cielo','Que cada día de mi vida','empiece y termine contigo.'),ph(2,'Que sigamos riendo,','soñando y cuidándonos.'),av('c-esc03','Que nuestro amor','siga creciendo con los años.'),pa('c-s69','Que nunca te falte','mi abrazo ni mi amor.'),av('c-n73','Porque tú eres mi razón de ser,','mi casa y mi todo.'),ph(2,'Para siempre contigo,','Alejandro. ❤️')]]
    ])
  ];
  peliculas[2].imagen='assets/ambiente/atardecer.webp';
  peliculas[4].imagen='assets/ambiente/cielo.webp';
  peliculas[6].imagen='assets/ambiente/mar.webp';
  series[1].imagen='assets/ambiente/atardecer.webp';
  c.temporadas.push(...peliculas,...series);
  c.extras=[{titulo:'Mi razón de ser',img:foto(1),texto:'El hombre que elegí y que elegiría una y mil veces más.'},{titulo:'Mi casa',img:foto(2),texto:'Mi hogar no es un lugar: son tus brazos, tu voz y tu amor.'},{titulo:'Mi vida',img:foto(1),texto:'Todo lo que soy y todo lo que sueño tiene tu nombre.'},{titulo:'Mi todo',img:foto(2),texto:'Sin ti nada tendría sentido; contigo todo lo tiene. Te amo.'}];
  Object.assign(c.final,{titulo:'Mi amor, mi Alejandro',imagen:portada(1),sinopsis:'Mi declaración de amor para ti, mi razón de ser, Alejandro.',preguntas:['¿Qué parte de esta declaración te llegó más al corazón?','¿Qué es lo que más te gusta de nuestro hogar?','¿Qué sueño quieres que cumplamos juntos?','¿Cuándo supiste que yo era para ti?','¿Qué me dirías hoy después de ver esto?'],carta:()=>carta});
  c.creditos=[['Para','Mi razón de ser, Alejandro Sotelo'],['De','Quien te ama con toda el alma'],['Historia','Una declaración de amor'],['Banda sonora',tracks.map(t=>t.titulo).join(' · ')],['Fotografías','Nuestras fotos'],['Paisajes y clips','Unsplash, Pexels y Mixkit · escenas de ambiente'],['Fuentes de ambiente','unsplash.com · pexels.com/video/ocean-sunset-view-854999/ · pexels.com/video/ocean-waves-during-sunset-1093650/'],['','Eres mi razón de ser, Alejandro. Mi vida eres tú.']];
  c.postCreditos={imagen:foto(2),etiqueta:'TODAVÍA HAY ALGO PARA TI',texto:'Alejandro, tú eres mi razón de ser.',anuncio:'Nuestra historia continúa',subtitulo:'Hoy, mañana y toda la vida.',sorpresa:'Te amo, mi razón de ser. ❤️'};
  document.addEventListener('DOMContentLoaded',()=>{
    if(['player','splash','password','profiles'].includes(document.body.dataset.page))return;
    [['canciones.html','♫','Nuestras canciones','16px','#e50914'],['recuerdos.html','▣','Tus fotografías','62px','#303030']].forEach(([href,icon,label,bottom,background])=>{
      const x=document.createElement('a');x.className='tdn-float';x.href=href;x.setAttribute('aria-label',label);x.innerHTML=`<b>${icon}</b><span>${label}</span>`;
      Object.assign(x.style,{position:'fixed',right:'16px',bottom,zIndex:1000,background,color:'white',padding:'9px 14px',borderRadius:'999px',fontWeight:700,textDecoration:'none',boxShadow:'0 4px 20px #0009',fontSize:'14px'});document.body.append(x);
    });
  });
})();
