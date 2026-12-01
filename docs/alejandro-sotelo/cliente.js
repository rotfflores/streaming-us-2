/* Dedicatoria exclusiva para Alejandro Sotelo. */
(() => {
  const c=window.TDN, tracks=window.CLIENT_TRACKS;
  const foto=n=>`assets/fotos/foto-${String(n).padStart(2,'0')}.webp`;
  const portada=n=>`assets/fotos/portada-${String(n).padStart(2,'0')}.webp`;
  const ph=(n,...texto)=>({img:foto(n),texto});
  const pa=(n,...texto)=>({img:`assets/ambiente/${n}.webp`,texto});
  const av=(n,...texto)=>({img:`assets/ambiente/${n}.mp4`,poster:`assets/ambiente/${n}-poster.webp`,texto});
  const carta=`Mi querido Alejandro:

Quiero que sepas que tienes un lugar muy bonito en mis pensamientos. Me encanta tu manera de ser, esa forma tan tuya de hacerme sonreír y de despertar en mí sentimientos tan lindos. No sé cómo lo haces, pero tienes algo que me encanta.

Me gusta tenerte en mi vida, pensarte y sentir esa cosita bonita en el corazón cuando apareces. A veces faltan palabras para explicar lo que alguien nos hace sentir; por eso hoy quise regalarte un espacio lleno de las cosas que quiero decirte.

Nunca dudes de lo especial que eres para mí. No sé si te lo digo lo suficiente, pero eres alguien a quien quiero cuidar, consentir y llenar de cariño. Quiero que mis palabras también se vuelvan detalles: escucharte con atención, preguntarte cómo estás y hacerte sentir acompañado.

Gracias por tu manera de ser y por las sonrisas que despiertas en mí. Gracias por ocupar ese rincón de mis pensamientos al que siempre me gusta volver. Me alegra poder sentir algo tan bonito por ti y encontrar una manera de compartirlo contigo.

Si pudiera pedir un deseo ahora mismo, sería tenerte cerquita, abrazarte fuerte y recordarte lo mucho que significas para mí. Quisiera que ese abrazo dijera todo lo que a veces se queda dando vueltas en mi corazón.

También hay cosas que deseo para lo que viene: hacer tiempo para estar cerca, conocerte cada día un poquito más y encontrar detalles sencillos que nos hagan sonreír. Me gustaría escuchar tus metas, celebrar tus avances y acompañarte con cariño en lo que sea importante para ti.

No necesito adivinar el futuro para saber lo que quiero ofrecerte hoy: atención, ternura, respeto y muchas ganas de cuidarte. Que cuando pienses en estas palabras recuerdes que hay alguien que sonríe por ti y que desea verte bien.

Te quiero muchísimo, Alejandro Sotelo. Mi vida eres tú.

Con todo mi cariño. ❤️`;
  Object.assign(c.pareja,{nombreA:'Alguien que te quiere',nombreB:'Alejandro Sotelo',apodos:['Con cariño','Alejandro'],apodo:'Alejandro',fechaInicio:'',anioInicio:null,anios:null,aniosManual:0,fechaCodigo:'',ciudad:'Un lugar en mi corazón',primeraCita:'',cancion:tracks[0].titulo,artista:'Río Roma',viajes:[],dificiles:[],anecdota:'Tu manera de hacerme sonreír',culpableAnecdota:2,gustosB:[],suenos:['Tenerte cerquita','Cuidarte con detalles','Compartir más momentos contigo'],mensajeFinal:carta});
  Object.assign(c.fotos,{hero:portada(1),perfilB:foto(2),perfilPareja:foto(1),t0:foto(1),t1:foto(2),t2:foto(1),t3:foto(2),t4:foto(1),t5:foto(2),t6:foto(1),t7:foto(2),final:portada(1),puzzle:foto(2),puzzle2:foto(1),postCreditos:foto(2)});
  Object.assign(c.media,{intro:'assets/audio/intro.mp3',temporadas:tracks.map(t=>t.src),canciones:tracks.map(t=>t.titulo),musica:'',videoFinal:'',audioRemitente:''});
  Object.assign(c.acceso,{demo:false,password:'a9010fd21a93c687b3c4c506313993b5a2ade87b719d09792b120a27b852f749',pistaPassword:'Tu primer nombre, en minúsculas.',estreno:''});
  Object.assign(c.notificacion,{whatsapp:'523322471906',email:'',endpoint:''});
  Object.assign(c.sitio,{url:'https://streaming-us-2.rotfstudio.com/alejandro-sotelo/',coincidencia:100,clasificacion:'TP',clasificacionTexto:'Una dedicatoria para ti',heroTag:'UNA HISTORIA PARA ALEJANDRO',heroTop:'Tienes un lugar muy bonito en mi corazón',titulo:'Qué bonito que seas tú',sinopsis:'Alejandro Sotelo: tu manera de ser, la sonrisa que despiertas en mí y ese deseo de tenerte cerquita. Ocho películas y dos series para recordarte cuánto te quiero, agradecer tu presencia y soñar con lo que podemos compartir.',generos:['Romance','Cariño','Para ti'],filaRecomendada:'Cada palabra lleva tu nombre'});
  const quiz={tipo:'quiz',titulo:'Un deseo para ti',pregunta:'¿Cuál es el deseo que te dedico en esta historia?',opciones:['Tenerte cerquita y abrazarte fuerte','Un viaje que ya hicimos','Una fecha de aniversario'],correcta:0,ok:'Tenerte cerquita y recordarte lo especial que eres para mí.'};
  const puzzle={tipo:'puzzle',titulo:'Esa persona especial',imagen:foto(2),ok:'Alejandro, qué bonito que seas tú.'};
  const memory={tipo:'memory',titulo:'Pequeñas formas de quererte',pares:[foto(1),foto(2),'❤️','🤗','✨','💌'],ok:'Sonrisas, abrazos y cariño: pequeños detalles con mucho significado.'};
  const film=(num,titulo,n,track,sinopsis,escenas,interaccion=null)=>({num,tipo:'pelicula',titulo,anio:2026,clasificacion:'TP',imagen:portada(n),musica:tracks[track].src,cancion:tracks[track].titulo,top10:num<3,sinopsis,creditos:[['Para','Alejandro Sotelo'],['Dedicatoria','Con todo mi cariño'],['Música',tracks[track].titulo]],episodios:[{titulo,duracion:74,descripcion:sinopsis,escenas,interaccion,recompensa:''}]});
  const peliculas=[
    film(0,'Qué bonito que seas tú',1,0,'Hay algo en tu manera de ser que despierta en mí sentimientos muy lindos.',[
      pa('cielo','Hay personas que se vuelven','un pensamiento muy bonito.'),
      ph(1,'Alejandro, tú tienes ese lugar','en mi vida y en mi corazón.'),
      av('olas','Me encanta tu manera de ser,','esa forma tan tuya de hacerme sonreír.'),
      ph(2,'No sé cómo lo haces,','pero tienes algo que me encanta.'),
      pa('atardecer','Quise encontrar una forma de decirte','todo lo que despiertas en mí.'),
      ph(1,'Y esta historia empieza con eso:','qué bonito que seas tú.')],quiz),
    film(1,'Cuando apareces',2,1,'Pensarte, sonreír por ti y sentir esa cosita bonita en el corazón.',[
      pa('mar','A veces basta un pensamiento','para que cambie mi día.'),
      ph(2,'Pensarte y sonreír','se me hacen cosas muy cercanas.'),
      av('atardecer','Me encanta sentir esa cosita bonita','en el corazón cuando apareces.'),
      ph(1,'Tu manera de ser tiene algo','que me invita a seguir conociéndote.'),
      pa('cielo','Quiero que sepas lo lindo','que es tenerte en mi vida.'),
      ph(2,'Alejandro, me alegra mucho','que mis pensamientos te encuentren.')]),
    film(2,'Un abrazo pendiente',1,2,'Si pudiera pedir un deseo ahora mismo, sería tenerte cerquita.',[
      av('olas','Si pudiera pedir un deseo','ahora mismo…'),
      ph(1,'Sería tenerte cerquita.','Abrazarte fuerte.'),
      pa('atardecer','Dejar que un abrazo diga','lo que a veces no sé explicar.'),
      ph(2,'Recordarte, sin prisa,','lo especial que eres para mí.'),
      pa('mar','Mientras llega ese momento,','te dejo estas palabras de cariño.'),
      ph(1,'Para que las sientas cerquita','cada vez que quieras volver.')]),
    film(3,'El cariño también se cuida',2,2,'Los detalles que deseo regalarte para que sepas cuánto me importas.',[
      ph(2,'No sé si te lo digo','lo suficiente.'),
      pa('cielo','Pero eres alguien a quien quiero','cuidar, consentir y llenar de cariño.'),
      ph(1,'Quiero escucharte con atención','y saber cómo estuvo tu día.'),
      av('atardecer','Tener detalles contigo','sin esperar una ocasión especial.'),
      pa('mar','Que mis palabras se conviertan','en una forma bonita de acompañarte.'),
      ph(2,'Porque eres importante para mí,','Alejandro. Muchísimo.')],puzzle),
    film(4,'Gracias por tu manera de ser',1,0,'Una pausa para agradecer las sonrisas y los sentimientos que despiertas.',[
      pa('atardecer','Hoy quiero detenerme','en una palabra: gracias.'),
      ph(1,'Gracias por esa forma tan tuya','de despertar una sonrisa en mí.'),
      ph(2,'Por ser alguien a quien','me hace ilusión pensar.'),
      av('olas','Por darle a mis pensamientos','un lugar bonito al que volver.'),
      pa('cielo','Quiero que sepas que valoro','lo que tu presencia me hace sentir.'),
      ph(1,'Qué alegría tenerte en mi vida.','Gracias por ser tú.')]),
    film(5,'Mi pensamiento favorito',2,1,'Hay palabras que nacen de pensarte y terminan convertidas en una dedicatoria.',[
      ph(2,'Entre los pensamientos del día,','hay uno que lleva tu nombre.'),
      pa('mar','Aparece una sonrisa','y sé que estoy pensando en ti.'),
      ph(1,'Me gusta esta emoción bonita','de tener algo que decirte.'),
      av('atardecer','Volver a estas palabras','es volver a lo que siento.'),
      pa('cielo','Quiero que nunca dudes','de lo especial que eres para mí.'),
      ph(2,'Alejandro Sotelo,','te quiero muchísimo.')],memory),
    film(6,'Lo que deseo contigo',1,0,'Tiempo, cercanía y pequeños planes que me gustaría compartir contigo.',[
      pa('cielo','Cuando pienso en lo que viene,','me ilusionan las cosas sencillas.'),
      ph(1,'Encontrar tiempo para vernos','y conversar sin tanta prisa.'),
      av('olas','Compartir una canción, una caminata,','un momento que nos haga sonreír.'),
      ph(2,'Escuchar tus metas','y celebrar lo que vayas logrando.'),
      pa('atardecer','Conocerte un poquito más','y cuidar este cariño con respeto.'),
      ph(1,'Son deseos que me ilusionan.','Me gustaría vivirlos contigo.')]),
    film(7,'Mi vida eres tú',2,2,'La dedicatoria que reúne todo lo que quiero que recuerdes de esta historia.',[
      av('atardecer','Si te llevas algo','de estas películas…'),
      ph(2,'Que sea la certeza','de que eres muy especial para mí.'),
      pa('mar','Que me encanta tenerte en mi vida','y sonreír cuando pienso en ti.'),
      ph(1,'Que quiero cuidarte, consentirte','y llenarte de cariño.'),
      pa('cielo','Que mi deseo es tenerte cerquita','y abrazarte muy fuerte.'),
      ph(2,'Te quiero muchísimo.','Mi vida eres tú, Alejandro Sotelo. ❤️')])
  ];
  const serie=(num,titulo,n,track,sinopsis,episodios)=>({num,tipo:'serie',titulo,anio:2026,clasificacion:'TP',imagen:portada(n),musica:tracks[track].src,cancion:tracks[track].titulo,sinopsis,creditos:[['Para','Alejandro Sotelo'],['Escrito con','Mucho cariño']],episodios:episodios.map(([titulo,escenas])=>({titulo,duracion:74,descripcion:titulo,escenas,interaccion:null,recompensa:''}))});
  const series=[
    serie(8,'Un lugar en mis pensamientos',1,1,'Tres capítulos para contarte lo que siento cuando pienso en ti.',[
      ['Tu forma de hacerme sonreír',[pa('cielo','Hay una sonrisa','que empieza cuando te pienso.'),ph(1,'Me encanta tu manera de ser,','lo que hace que seas tú.'),pa('mar','No necesito explicarlo todo','para saber que me hace bien sentirlo.'),ph(2,'Despiertas en mí','sentimientos muy lindos.'),av('olas','Quise convertir esa emoción','en palabras que puedas guardar.'),ph(1,'Alejandro, me encanta','tenerte en mi vida.')]],
      ['Eso que me encanta de ti',[ph(2,'Hay algo en ti','que no sé explicar del todo.'),pa('atardecer','Lo noto cuando te pienso,','cuando mi corazón se llena de cariño.'),ph(1,'Es esa manera tan tuya','de ser alguien especial para mí.'),av('atardecer','Me gustaría seguir descubriendo','las cosas que te hacen sonreír.'),pa('cielo','Escucharte con curiosidad,','con atención y con ternura.'),ph(2,'Y recordarte lo bonito','que es coincidir contigo.')]],
      ['Palabras para tener cerquita',[pa('mar','Estas palabras son para ti.','Para cuando quieras volver a ellas.'),ph(1,'Para recordarte que hay alguien','que piensa en ti con cariño.'),av('olas','Que sonríe por ti','y desea tenerte cerquita.'),ph(2,'Que quiere abrazarte fuerte','y hacerte sentir especial.'),pa('atardecer','Guárdalas como un abrazo','al que puedes regresar.'),ph(1,'Te quiero muchísimo,','mi querido Alejandro.')]]
    ]),
    serie(9,'Los detalles que quiero regalarte',2,0,'Cuidado, gratitud y deseos para lo que nos gustaría compartir.',[
      ['Que el cariño se note',[ph(2,'Quiero que el cariño','se note en mis detalles.'),pa('cielo','En preguntarte cómo estás','y escuchar de verdad la respuesta.'),ph(1,'En hacer espacio','para compartir un momento contigo.'),av('atardecer','En palabras amables,','en respeto y en atención.'),pa('mar','En recordarte que tus sentimientos','también me importan.'),ph(2,'Quiero cuidarte bonito,','Alejandro.')]],
      ['Gracias por estar en mi vida',[pa('atardecer','Hay agradecimientos','que quiero decir en voz alta.'),ph(1,'Gracias por las sonrisas','que despiertas en mí.'),ph(2,'Por esa forma tan tuya','de quedarte en mis pensamientos.'),av('olas','Por inspirarme estas ganas','de dar cariño y de estar cerca.'),pa('cielo','Me alegra poder regalarte','algo que nace de lo que siento.'),ph(1,'Hoy mi agradecimiento','lleva tu nombre.')]],
      ['Deseos para lo que viene',[pa('cielo','Me gustaría seguir conociéndote','con calma y con ilusión.'),ph(2,'Escuchar lo que sueñas','y lo que quieres alcanzar.'),av('atardecer','Encontrar momentos para estar cerca,','sin necesitar un gran plan.'),ph(1,'Sumar sonrisas, canciones','y abrazos que aún están por llegar.'),pa('mar','Cuidar lo bonito de este cariño','con atención y respeto.'),ph(2,'Y que sepas, cada día,','lo especial que eres para mí. ❤️')]]
    ])
  ];
  peliculas[2].imagen='assets/ambiente/atardecer.webp';
  peliculas[4].imagen='assets/ambiente/cielo.webp';
  peliculas[6].imagen='assets/ambiente/mar.webp';
  series[1].imagen='assets/ambiente/atardecer.webp';
  c.temporadas.push(...peliculas,...series);
  c.extras=[{titulo:'Tu manera de ser',img:foto(1),texto:'Eso tan tuyo que me hace sonreír y despierta en mí sentimientos lindos.'},{titulo:'Mi deseo de hoy',img:foto(2),texto:'Tenerte cerquita, abrazarte fuerte y recordarte lo especial que eres para mí.'},{titulo:'Gracias, Alejandro',img:foto(1),texto:'Me encanta tenerte en mi vida y poder regalarte estas palabras de cariño.'},{titulo:'Lo que deseo contigo',img:foto(2),texto:'Conocerte más, hacer tiempo para estar cerca y acompañarte con ternura.'}];
  Object.assign(c.final,{titulo:'Mi querido Alejandro',imagen:portada(1),sinopsis:'Una carta para recordarte lo especial que eres para mí.',preguntas:['¿Qué parte de esta dedicatoria te hizo sonreír?','¿Qué detalle te hace sentir más querido?','¿Qué te gustaría que compartiéramos cuando estemos cerquita?','¿Qué meta tuya te gustaría contarme?','¿Qué palabras te gustaría regalarme después de ver esta historia?'],carta:()=>carta});
  c.creditos=[['Para','Alejandro Sotelo'],['Dedicatoria','Con todo mi cariño'],['Historia','Inspirada en los dos mensajes recibidos'],['Banda sonora',tracks.map(t=>t.titulo).join(' · ')],['Fotografías','Dos imágenes proporcionadas para esta dedicatoria'],['Paisajes y clips','Unsplash y Pexels · escenas de ambiente'],['Fuentes de ambiente','unsplash.com · pexels.com/video/ocean-sunset-view-854999/ · pexels.com/video/ocean-waves-during-sunset-1093650/'],['','Te quiero muchísimo. Mi vida eres tú.']];
  c.postCreditos={imagen:foto(2),etiqueta:'TODAVÍA HAY ALGO PARA TI',texto:'Alejandro, nunca dudes de lo especial que eres.',anuncio:'Mi deseo sigue siendo el mismo',subtitulo:'Tenerte cerquita y abrazarte fuerte.',sorpresa:'Te quiero muchísimo, mi vida. ❤️'};
  document.addEventListener('DOMContentLoaded',()=>{
    if(['player','splash','password','profiles'].includes(document.body.dataset.page))return;
    [['canciones.html','♫','Nuestras canciones','16px','#e50914'],['recuerdos.html','▣','Tus fotografías','62px','#303030']].forEach(([href,icon,label,bottom,background])=>{
      const x=document.createElement('a');x.className='tdn-float';x.href=href;x.setAttribute('aria-label',label);x.innerHTML=`<b>${icon}</b><span>${label}</span>`;
      Object.assign(x.style,{position:'fixed',right:'16px',bottom,zIndex:1000,background,color:'white',padding:'9px 14px',borderRadius:'999px',fontWeight:700,textDecoration:'none',boxShadow:'0 4px 20px #0009',fontSize:'14px'});document.body.append(x);
    });
  });
})();
