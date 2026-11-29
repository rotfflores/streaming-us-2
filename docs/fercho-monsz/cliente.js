/* Fercho para monsz. Hechos del pedido; sentimientos y deseos redactados como dedicatoria. */
(() => {
const c=window.TDN, foto=n=>`assets/fotos/foto-${String(n).padStart(2,'0')}.webp`,portada=n=>`assets/fotos/portada-${String(n).padStart(2,'0')}.webp`,amb=n=>`assets/ambiente/${n}.webp`;
const vid=n=>({img:`assets/video/recuerdo-${String(n).padStart(2,'0')}.mp4`,poster:`assets/fotos/video-${String(n).padStart(2,'0')}.webp`});
const olas={img:'assets/ambiente/olas.mp4',poster:amb('olas')},sol={img:'assets/ambiente/atardecer.mp4',poster:amb('atardecer')};
const tracks=[["Can't Help Falling in Love — Elvis Presley",'elvis'],['Just the Way You Are — Bruno Mars','bruno'],['you! — LANY','you'],['You & I — One Direction','you-and-i'],['Tus Latidos — Calibre 50','tus-latidos-inicio']].map(([titulo,slug])=>({titulo,src:`assets/audio/${slug}.mp3`}));
Object.assign(c.pareja,{nombreA:'Fercho',nombreB:'monsz',nombreCompletoA:'Fercho',nombreCompletoB:'monsz',apodo:'monsz',apodos:['monsz'],fechaInicio:'',fechaAniversario:'',aniversarioTexto:'27 de junio',anioInicio:'',anios:0,aniosManual:0,fechaCodigo:'2706',ciudad:'Dos ciudades',primeraCita:'',cancion:tracks[4].titulo,artista:'Calibre 50',viajes:[],dificiles:['La distancia y los obstáculos que hemos seguido enfrentando juntos'],anecdota:'Todo comenzó con indirectas en TikTok. Nos hemos visto en dos ocasiones y esperamos volver a vernos esta Navidad.',culpableAnecdota:2,gustosB:[],suenos:['Volver a vernos esta Navidad','Compartir más tiempo en persona','Seguir escribiendo nuestra historia'],mensajeFinal:'monsz, entre tantos kilómetros, sigo queriendo encontrarte a ti. Gracias por seguir aquí. Te amo. — Fercho'});
Object.assign(c.fotos,{hero:portada(16),perfilB:foto(12),perfilPareja:foto(1),t0:foto(1),t1:foto(3),t2:foto(6),t3:foto(9),t4:foto(12),t5:foto(15),t6:foto(17),t7:foto(19),final:portada(19),puzzle:foto(1),puzzle2:foto(9),postCreditos:foto(19)});
Object.assign(c.media,{intro:'assets/audio/intro.mp3',temporadas:tracks.map(t=>t.src),canciones:tracks.map(t=>t.titulo),musica:'',videoFinal:'assets/video/para-monsz-inicio.mp4',audioRemitente:''});
Object.assign(c.acceso,{demo:false,password:'2706',pistaPassword:'El día y el mes en que comenzó nuestro noviazgo, en cuatro dígitos.',estreno:''});
Object.assign(c.notificacion,{whatsapp:'523311948831',email:'',endpoint:''});
Object.assign(c.sitio,{url:'https://streaming-us-2.rotfstudio.com/fercho-monsz/index.html?compartir=1',coincidencia:100,clasificacion:'TP',clasificacionTexto:'Una historia de amor',heroTag:'SOLO PARA MONSZ',heroTop:'Fercho & monsz · Nuestro 27 de junio',sinopsis:'Dos personas, dos ciudades y miles de kilómetros. Unas indirectas en TikTok, conversaciones que no querían terminar y un 27 de junio que lo cambió todo. Dos encuentros después, seguimos aquí, esperando volver a abrazarnos esta Navidad.',generos:['Amor a distancia','Nuestra historia','Todavía juntos'],filaRecomendada:'Los kilómetros también guardan historias'});
const scene=([m,...texto])=>typeof m==='number'?{img:foto(m),poster:foto(m),texto}:typeof m==='string'?{img:amb(m),poster:amb(m),texto}:{...m,texto};
const film=(num,titulo,n,k,sinopsis,rows)=>({num,tipo:'pelicula',titulo,anio:2026,clasificacion:'TP',imagen:portada(n),musica:tracks[k].src,cancion:tracks[k].titulo,top10:num===0,sinopsis,creditos:[['Para','monsz'],['Con todo mi amor','Fercho'],['Nuestra fecha','27 de junio'],['Banda sonora',tracks[k].titulo]],episodios:[{titulo,duracion:94,descripcion:sinopsis,escenas:rows.map(scene),interaccion:null,recompensa:''}]});
c.temporadas=[
film(0,'Entre indirectas y destino',3,0,'TikTok cruzó nuestros caminos. Lo que parecía una interacción más empezó a sentirse como el principio de algo enorme.',[
 [1,'Dos personas. Dos ciudades.','Y miles de kilómetros entre nosotros.'],
 ['horizonte','No sabíamos que una pantalla','iba a acercarnos de esta manera.'],
 [2,'Un día TikTok cruzó nuestros caminos.','Y comenzaron las indirectas.'],
 [3,'Entre lo que publicábamos','empezó a asomarse lo que sentíamos.'],
 [4,'Una interacción se convirtió en conversación.','Y una conversación nos dejó queriendo otra.'],
 [sol,'De pronto, hablar contigo','se volvió una parte bonita del día.'],
 [5,'Las conversaciones parecían no terminar.','Siempre había algo más que contarnos.'],
 [6,'No lo teníamos planeado, monsz.','Pero lo que sentíamos empezó a crecer.'],
 [vid(1),'Y hoy tenemos recuerdos','que nacieron de aquella coincidencia.'],
 [1,'De unas indirectas en TikTok','a una historia que lleva nuestros nombres.']]),
film(1,'El día que dijimos nosotros',6,1,'Un 27 de junio decidimos intentarlo. Sin saber cómo saldría, pero sintiendo que lo nuestro merecía una oportunidad.',[
 [6,'Hay una fecha que siempre','me devuelve a nosotros.'],
 [7,'27 de junio.','El día en que comenzó nuestro noviazgo.'],
 ['rosas','No teníamos todas las respuestas.','Tampoco sabíamos si iba a funcionar.'],
 [8,'Los kilómetros seguían ahí.','Lo que sentíamos también.'],
 [9,'Y aun con la incertidumbre,','decidimos darle una oportunidad a lo nuestro.'],
 [olas,'Había un camino por descubrir,','con obstáculos que no podíamos anticipar.'],
 [10,'Pero no quería quedarme','con la duda de qué habría pasado contigo.'],
 [11,'Hoy miro estas fotos y agradezco','que nos hayamos animado a empezar.'],
 [12,'monsz, aquel sí sigue importándome.','Quiero cuidarlo con mis acciones.'],
 [sol,'Un 27 de junio comenzó el noviazgo.','Y todavía nos quedan capítulos por escribir.']]),
film(2,'Dos veces cerca, mil ganas más',12,4,'Nos hemos visto en dos ocasiones. Entre nuestros recuerdos y la distancia vive el deseo de volver a encontrarnos.',[
 [12,'Entre tantos kilómetros,','hemos podido vernos en dos ocasiones.'],
 [13,'Dos encuentros que forman parte','de una historia mucho más grande.'],
 [vid(1),'Estos segundos también son nuestros.','Una forma de volver a sentirte cerca.'],
 ['cielo','La distancia hace que desee','tener más tiempo contigo.'],
 [14,'Quisiera que el siguiente abrazo','no tuviera tantas ganas de despedida.'],
 [15,'Que pudiéramos conversar sin una pantalla','y compartir los días más sencillos.'],
 [vid(2),'Guardo estos recuerdos con cariño.','Porque tú estás en ellos.'],
 [16,'No quiero medir lo nuestro solo en kilómetros.','También en las ganas que tenemos de seguir.'],
 [17,'Gracias por cada ocasión compartida.','Por darle un lugar real a esta historia.'],
 [olas,'Dos veces cerca.','Y tantas ganas de volver a estar contigo.']]),
film(3,'Ojalá esta Navidad',19,3,'La ilusión de volver a vernos esta Navidad y el deseo de seguir construyendo una historia que aún merece muchos capítulos.',[
 [18,'Ahora hay una ilusión','que acompaña nuestra espera.'],
 [19,'Volver a vernos esta Navidad.','Poder tenerte cerca otra vez.'],
 ['horizonte','Todavía lo esperamos.','Y me emociona imaginar ese encuentro.'],
 [1,'Quisiera mirarte y sentir','que por un rato sobran los kilómetros.'],
 [vid(2),'Hacer espacio para nuevas fotos,','nuevos videos y nuevos recuerdos.'],
 [sol,'No necesito prometerte un futuro perfecto.','Quiero aprender a cuidar el nuestro.'],
 [9,'Hablar contigo con honestidad.','Escucharte cuando algo nos cueste.'],
 [15,'Acompañar tus metas','y compartirte también mis sueños.'],
 [19,'Si esta Navidad nos vuelve a reunir,','quiero agradecer cada instante a tu lado.'],
 [olas,'monsz, esta historia todavía merece','muchos capítulos contigo. — Fercho']]),
{num:4,tipo:'serie',titulo:'Seguir, a pesar de los kilómetros',anio:2026,clasificacion:'TP',imagen:portada(9),musica:tracks[2].src,cancion:tracks[2].titulo,sinopsis:'Lo que siento, lo que agradezco y lo que deseo para nosotros. Tres capítulos para que mi cariño llegue hasta donde estás.',creditos:[['Para','monsz'],['De','Fercho']],episodios:[
 {titulo:'Lo que siento cuando te pienso',descripcion:'El cariño que nació sin esperarlo y las ganas de hacerlo sentir también a la distancia.',duracion:72,musica:tracks[2].src,cancion:tracks[2].titulo,interaccion:null,recompensa:'',escenas:[
 [2,'No esperaba encontrarte así,','entre indirectas y una pantalla.'],[4,'Mucho menos esperaba','llegar a sentir tanto por ti.'],['rosas','Te amo, monsz.','Quiero que también lo sientas en cómo te trato.'],[8,'En el tiempo que te dedico,','en escucharte con atención.'],[vid(1),'En las ganas de guardar recuerdos','y volver a mirarlos contigo.'],[13,'Te extraño, y al mismo tiempo','me alegra que existas en mi vida.'],[sol,'Aunque hoy estemos lejos,','quiero que estas palabras te hagan compañía.']].map(scene)},
 {titulo:'Gracias por seguir aquí',descripcion:'Una pausa para agradecer que, a pesar de los obstáculos, seguimos eligiendo esta historia.',duracion:72,musica:tracks[4].src,cancion:tracks[4].titulo,interaccion:null,recompensa:'',escenas:[
 [5,'Gracias por las conversaciones','que nos fueron acercando.'],[7,'Por intentar conmigo','aquel 27 de junio.'],[10,'No sabíamos si funcionaría.','Y a pesar de los obstáculos, seguimos juntos.'],['cielo','No quiero dar por sentado','el esfuerzo que implica la distancia.'],[14,'Gracias por los dos encuentros','y por lo que significan para nosotros.'],[vid(2),'Por estar en estos recuerdos','que hoy puedo volver a mirar.'],[17,'Gracias por seguir aquí, monsz.','Quiero seguir cuidando lo nuestro.']].map(scene)},
 {titulo:'Los capítulos que quisiera vivir',descripcion:'Volver a vernos, acompañar nuestras metas y construir más momentos juntos, paso a paso.',duracion:72,musica:tracks[3].src,cancion:tracks[3].titulo,interaccion:null,recompensa:'',escenas:[
 [18,'Me ilusiona volver a verte','esta Navidad.'],['horizonte','Y después, encontrar más oportunidades','para compartir tiempo en persona.'],[11,'Quisiera conocer tus metas','y acompañarte sin decidir por ti.'],[16,'Contarte mis sueños','y descubrir cuáles queremos compartir.'],[olas,'Hablar de lo que necesitamos,','con respeto y ganas de entendernos.'],[19,'Seguir creando recuerdos','que algún día volvamos a mirar juntos.'],[1,'La siguiente página sigue abierta.','Quiero escribirla contigo. — Fercho']].map(scene)}]}
];
c.extras=[{titulo:'El comienzo inesperado',img:foto(2),texto:'Unas indirectas en TikTok dieron paso a conversaciones interminables. Así empezó a acercarse lo que las ciudades mantenían lejos.'},{titulo:'Nuestro 27 de junio',img:foto(7),texto:'Comenzamos un noviazgo sin saber si iba a funcionar. Hoy seguimos juntos, a pesar de cada obstáculo.'},{titulo:'Dos encuentros nuestros',img:foto(13),texto:'Nos hemos visto en dos ocasiones. Estos recuerdos acompañan las ganas de volver a encontrarnos.'},{titulo:'La ilusión de Navidad',img:foto(19),texto:'Esperamos volver a vernos esta Navidad. Todavía es un deseo, y me ilusiona pensar en ese próximo abrazo.'}];
const carta=[
 'monsz:',
 'Dos personas, dos ciudades y miles de kilómetros. Si alguien me hubiera contado que unas indirectas en TikTok iban a acercarnos tanto, habría querido saber cómo. Hoy sé que no fue una sola cosa: fueron las conversaciones, las ganas de seguir hablando y esos sentimientos que aparecieron sin pedir permiso.',
 'Lo que empezó como una interacción sencilla terminó convirtiéndose en una parte importante de mi vida. Me gusta pensar en ese comienzo porque me recuerda que algo enorme puede nacer en un lugar inesperado. Entre tantas personas y tantas pantallas, coincidimos tú y yo.',
 'Un 27 de junio decidimos comenzar nuestro noviazgo. No sabíamos si iba a funcionar. La distancia era real y la incertidumbre también. Aun así, nos dimos una oportunidad, y quiero agradecerte por haberla intentado conmigo. Esa fecha tiene para mí el valor de algo que elegimos los dos.',
 'Hemos enfrentado obstáculos y seguimos juntos. No quiero contar nuestra historia como si todo hubiera sido fácil, porque también vale reconocer lo que cuesta. Quiero que podamos hablar de lo que sentimos, escucharnos cuando algo duela y recordar que cuidar una relación requiere atención de ambos.',
 'Nos hemos visto en dos ocasiones. Esos encuentros tienen un lugar muy especial dentro de lo nuestro. Hoy vuelvo a nuestras fotos y videos con cariño, y con ganas de que existan muchos más. No solo momentos enormes: también una conversación sin prisa, una tarde compartida y la tranquilidad de tenerte cerca.',
 'Ahora esperamos volver a vernos esta Navidad. Me ilusiona imaginarlo, aunque todavía sea algo que esperamos. Quisiera que ese próximo encuentro nos regale tiempo para mirarnos, conversar y sentir que, por un rato, los kilómetros dejan de ocupar tanto espacio.',
 'Gracias por seguir aquí, monsz. Gracias por las conversaciones que nos acercaron y por los recuerdos que ya son nuestros. Quiero que mi agradecimiento también se note en cómo te escucho, en cómo respeto lo que sientes y en los detalles con los que busco hacerte sentir querida.',
 'Para lo que viene deseo que podamos encontrar más momentos juntos. Quiero conocer tus metas, animarte en lo que tú elijas y compartirte también mis sueños. Me gustaría que construyamos nuestros planes con calma, hablando de lo que los dos queremos y de lo que podemos hacer para acercarnos.',
 'Te amo. No quiero que esta frase se quede solo en una pantalla. Quiero seguir aprendiendo a demostrarla con tiempo, honestidad, paciencia y cariño. Que puedas contarme cómo estás de verdad y que yo también pueda abrirte mi corazón.',
 'Estas películas tienen un final, pero nuestra historia todavía merece muchos capítulos. De unas indirectas a un noviazgo; de dos ciudades a dos encuentros; de lo que ya vivimos a todo lo que aún deseamos. Gracias por escribir esta parte conmigo.',
 'Ojalá el siguiente abrazo llegue pronto. Mientras tanto, este regalo lleva mis ganas de verte y todo mi amor.\n\nFercho'
].join('\n\n');
Object.assign(c.final,{titulo:'monsz, todavía nos quedan capítulos',imagen:portada(19),sinopsis:'Una carta de Fercho y cinco preguntas para seguir acercándonos.',preguntas:['¿Qué sentiste al volver a mirar nuestra historia?','¿Qué recuerdas de nuestras primeras conversaciones en TikTok?','¿Qué momento de nuestros dos encuentros guardas con más cariño?','¿Qué te gustaría que compartiéramos si nos vemos esta Navidad?','¿Qué sueño o meta te gustaría que cuidáramos juntos?'],carta:()=>carta});
c.creditos=[['Protagonistas','Fercho & monsz'],['El comienzo','Unas indirectas en TikTok'],['Nuestra fecha','27 de junio'],['Nuestros encuentros','Dos ocasiones para estar cerca'],['La próxima ilusión','Volver a vernos esta Navidad'],['Banda sonora',tracks.map(t=>t.titulo).join(' · ')],['Escenas simbólicas de ambiente','Pexels'],['Con todo mi amor','Fercho'],['','Todavía nos quedan muchos capítulos ♡']];
c.postCreditos={imagen:foto(19),etiqueta:'ESTA HISTORIA CONTINÚA',texto:'monsz, si llegaste hasta aquí, todavía quiero decirte algo…',anuncio:'El próximo abrazo',subtitulo:'No tiene fecha confirmada. Tiene todas mis ganas de volver a verte.',sorpresa:'Ojalá esta Navidad nos encuentre cerquita. Mientras tanto, te sigo eligiendo. — Fercho'};
})();
