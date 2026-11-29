/* Un regalo de David para Paola. */
(()=>{
const c=window.TDN, foto=n=>`assets/fotos/foto-${String(n).padStart(2,'0')}.webp`,portada=n=>`assets/fotos/portada-${String(n).padStart(2,'0')}.webp`;
const video=n=>({img:`assets/video/recuerdo-${String(n).padStart(2,'0')}.mp4`,poster:`assets/fotos/video-${String(n).padStart(2,'0')}.webp`});
const tracks=[['Eres Mi Cenicienta — Voz de Mando','cenicienta'],['El Color de Tus Ojos — Banda MS','tus-ojos'],['Mi Bello Ángel — Los Primos MX','mi-bello-angel'],['Dios Bendiga Nuestro Amor — Luis Ángel El Flaco','dios-bendiga'],['Las Locuras Mías — Omar Chaparro ft. Joey Montana','locuras-mias']].map(([titulo,id])=>({titulo,src:`assets/audio/${id}.mp3`}));
const historia='Si pudiera volver a vivir mi vida, regresaría a aquella sala de urgencias para conocerte nuevamente, enamorarme y volver a elegirte como mi esposa.\n\nGracias por creer en mí, por inspirarme a cambiar y por compartir tu vida conmigo.\n\nQuiero seguir contándote nuestra canción, contemplando el color de tus ojos y tomando tu mano hasta que Dios nos permita llegar a viejitos.\n\nTe amo, mi Cenicienta. Si tuviera mil vidas, en cada una de ellas volvería a casarme contigo.\n\nCon todo mi amor, aquel camillero que se enamoró de ti durante la pandemia y que jamás quiere dejar de conquistar tu corazón.\n\nTu novio, tu esposo, tu eterno enamorado';
Object.assign(c.pareja,{nombreA:'David',nombreB:'Paola',nombreCompletoA:'David',nombreCompletoB:'Paola',apodos:['Mi Cenicienta','Paola'],apodo:'mi Cenicienta',fechaInicio:'',fechaAniversario:'',aniversarioTexto:'',anioInicio:'',anios:0,fechaCodigo:'',ciudad:'',primeraCita:'',cancion:tracks[0].titulo,artista:'Voz de Mando',viajes:[],dificiles:[],anecdota:'Nos conocimos en una sala de urgencias durante la pandemia.',culpableAnecdota:0,gustosB:[],suenos:['Seguir conquistando tu corazón','Tomar tu mano hasta llegar a viejitos','Cuidar nuestro matrimonio cada día'],mensajeFinal:historia});
Object.assign(c.fotos,{hero:portada(13),perfilB:foto(18),perfilPareja:foto(13),t0:foto(1),t1:foto(5),t2:foto(10),t3:foto(15),t4:foto(20),t5:foto(25),t6:foto(27),t7:foto(28),final:portada(28),puzzle:foto(1),puzzle2:foto(20),postCreditos:foto(28)});
Object.assign(c.media,{intro:'assets/audio/intro.mp3',temporadas:tracks.map(t=>t.src),canciones:tracks.map(t=>t.titulo),musica:'',videoFinal:'assets/video/para-paola.mp4',audioRemitente:''});
Object.assign(c.acceso,{demo:false,cualquierClave:false,password:'david',pistaPassword:'El nombre de tu eterno enamorado.',estreno:''});
Object.assign(c.notificacion,{whatsapp:'526692202441',email:'',endpoint:''});
Object.assign(c.sitio,{url:'https://streaming-us-2.rotfstudio.com/david-paola/index.html?compartir=1',coincidencia:100,clasificacion:'TP',clasificacionTexto:'Una historia para toda la vida',heroTag:'SOLO PARA PAOLA',heroTop:'David & Paola · Te elegiría en mil vidas',sinopsis:'Todo comenzó en una sala de urgencias durante la pandemia. Hoy, aquel camillero sigue enamorado de ti. Cuatro películas y una serie para agradecerte, volver a elegirte como su esposa y soñar con llegar juntos a viejitos.',generos:['Nuestro amor','Mi Cenicienta','Mil vidas contigo'],filaRecomendada:'Te volvería a elegir'});
const scene=([m,...texto])=>typeof m==='number'?{img:foto(m),poster:foto(m),texto}:{...m,texto};
const cred=k=>[['Para','Paola, mi Cenicienta'],['Con todo mi amor','David'],['Banda sonora',tracks[k].titulo],['Una promesa','Seguir conquistando tu corazón']];
const film=(num,titulo,n,k,sinopsis,rows)=>({num,tipo:'pelicula',titulo,anio:'',clasificacion:'TP',imagen:portada(n),musica:tracks[k].src,cancion:tracks[k].titulo,top10:num===0,sinopsis,creditos:cred(k),episodios:[{titulo,duracion:96,descripcion:sinopsis,escenas:rows.map(scene),interaccion:null,recompensa:''}]});
c.temporadas=[
film(0,'Volvería a aquella sala',1,2,'En medio de la pandemia, una sala de urgencias fue el comienzo de nuestra historia. Si pudiera vivir otra vez, regresaría para encontrarte.',[
 [1,'Si pudiera volver a vivir mi vida,','hay un lugar al que regresaría sin pensarlo.'],
 [2,'Aquella sala de urgencias,','donde tuve la fortuna de conocerte.'],
 [3,'En medio de la pandemia,','mi historia encontró una razón para cambiar.'],
 [4,'Yo era aquel camillero','que terminó enamorándose de ti.'],
 [5,'No volvería para cambiar nuestro encuentro.','Volvería para vivirlo una vez más.'],
 [6,'Para descubrirte de nuevo,','mirarte y volver a enamorarme.'],
 [7,'Paola, qué bendición coincidir contigo.','Qué regalo que hoy seas mi esposa.'],
 [video(1),'Si el camino me llevara otra vez hasta ti,','volvería a elegirte. — David']]),
film(1,'Gracias por creer en mí',8,3,'Tu confianza y tu amor me inspiran a cambiar. Esta es mi manera de agradecerte que compartas tu vida conmigo.',[
 [8,'Hay un gracias que quiero decirte','con toda la calma que mereces.'],
 [9,'Gracias por creer en mí, Paola.','Tu confianza significa muchísimo para mí.'],
 [10,'Gracias por inspirarme a cambiar,','por despertarme las ganas de ser mejor.'],
 [11,'Quiero honrar ese amor con hechos,','con atención y con tiempo para nosotros.'],
 [12,'Gracias por compartir tu vida conmigo.','Por dejarme caminar a tu lado como tu esposo.'],
 [13,'No quiero acostumbrarme a tu presencia.','Quiero agradecerla cada día.'],
 [14,'Que Dios nos permita cuidar este amor','con paciencia, ternura y respeto.'],
 [video(2),'Lo que somos merece que lo cuide.','Y quiero seguir cuidándolo contigo.']]),
film(2,'Mi Cenicienta',15,0,'Una dedicatoria para la mujer que sigo queriendo conquistar: mi esposa, mi Cenicienta, el amor que volvería a elegir.',[
 [15,'Te amo, mi Cenicienta.','Lo digo hoy con el corazón entero.'],
 [16,'Ser tu esposo no termina mi conquista.','Me da nuevas razones para seguir enamorándote.'],
 [17,'Quiero encontrar detalles que te abracen,','palabras que te hagan sentir amada.'],
 [18,'Seguir contemplando el color de tus ojos,','detener mis prisas para mirarte de verdad.'],
 [19,'Seguir contándote nuestra canción,','hacerle espacio al amor entre tantas cosas del día.'],
 [20,'Quiero que sepas que sigo aquí,','enamorado de la mujer con la que comparto la vida.'],
 [21,'Tu novio, tu esposo,','tu eterno enamorado.'],
 [22,'Aquel camillero todavía quiere','conquistar tu corazón. — David']]),
film(3,'Mil vidas contigo',23,1,'Si tuviera mil vidas, en cada una volvería a casarme contigo. Mi sueño es seguir tomando tu mano hasta llegar a viejitos.',[
 [23,'Si tuviera mil vidas,','en cada una volvería a buscarte.'],
 [24,'Y en cada una de ellas, Paola,','volvería a casarme contigo.'],
 [25,'Me ilusiona imaginar nuestros próximos días,','las conversaciones y las canciones que nos esperan.'],
 [26,'Quiero acompañar tus sueños,','escucharlos y caminar contigo, paso a paso.'],
 [27,'Seguir tomando tu mano','hasta que Dios nos permita llegar a viejitos.'],
 [28,'Cuidar lo pequeño: un abrazo, una mirada,','el tiempo que elegimos compartir.'],
 [video(1),'Que los años nos encuentren del mismo lado,','con ganas de seguir eligiéndonos.'],
 [video(2),'Mi siguiente capítulo favorito','quiero vivirlo contigo. Te amo, mi Cenicienta.']])
];
const ep=(titulo,descripcion,k,rows)=>({titulo,descripcion,duracion:78,musica:tracks[k].src,cancion:tracks[k].titulo,escenas:rows.map(scene),interaccion:null,recompensa:''});
c.temporadas.push({num:4,tipo:'serie',titulo:'Tu eterno enamorado',anio:'',clasificacion:'TP',imagen:portada(20),musica:tracks[4].src,cancion:tracks[4].titulo,sinopsis:'Tres capítulos para agradecer tu confianza, seguir conquistándote y soñar con una vida entera de tu mano.',creditos:cred(4),episodios:[
 ep('Elegirte otra vez','El encuentro al que regresaría y la decisión que volvería a tomar.',4,[[2,'Si pudiera empezar de nuevo,','regresaría a conocerte en aquella sala.'],[5,'La pandemia forma parte de nuestro comienzo.','Tú formas parte de mi vida entera.'],[9,'Gracias por la historia que hoy compartimos.','Gracias por ser mi esposa.'],[13,'Volver a elegirte también es algo de hoy:','hacer espacio para escucharte y estar cerca.'],[18,'Mi amor por ti quiere seguir creciendo,','en los pequeños gestos de cada día.'],[video(1),'Paola, te volvería a elegir.','En esta vida y en todas las que pudiera vivir.']]),
 ep('Lo que despiertas en mí','Gratitud por tu confianza y por la inspiración de cambiar con amor.',2,[[4,'Creer en alguien puede tocarle el corazón.','Tu confianza ha tocado el mío.'],[8,'Gracias por inspirarme a cambiar.','Quiero responderte con acciones llenas de amor.'],[12,'Me gusta pensar que todavía puedo','sorprenderte con un detalle y hacerte sonreír.'],[16,'Quiero conservar las ganas de conquistarte,','de preguntarte cómo estás y escucharte.'],[20,'Mi Cenicienta, que nunca te falten','palabras y gestos que te recuerden cuánto te amo.'],[video(2),'Soy tu novio, tu esposo,','tu eterno enamorado. — David']]),
 ep("Podría ser, alo mejor, quien sabe , tal vez, algún día",'Nuestro juego de palabras y los sueños que quiero seguir compartiendo contigo, hasta llegar a viejitos.',3,[[21,'Quiero seguir tomándote de la mano.','En lo sencillo, en lo importante, en lo que venga.'],[23,'Seguir compartiendo nuestra canción,','y dándonos tiempo para disfrutarla.'],[25,'Acompañar tus metas con respeto,','y hablar juntos de nuestros próximos sueños.'],[26,'Pedirle a Dios que nos permita','seguir construyendo una vida con amor.'],[27,'Llegar a viejitos contigo:','ese es uno de mis sueños más bonitos.'],[28,'Y si tuviera mil vidas,','en cada una volvería a casarme contigo.']])
]});
c.extras=[{titulo:'Donde comenzó todo',img:foto(2),texto:'Aquella sala de urgencias, durante la pandemia: el encuentro al que regresaría para conocerte otra vez.'},{titulo:'Gracias por tu confianza',img:foto(10),texto:'Gracias por creer en mí y por inspirarme a cambiar. Quiero cuidar ese regalo con mis acciones.'},{titulo:'Mi Cenicienta',img:foto(18),texto:'Ser tu esposo es una razón más para seguir conquistando tu corazón.'},{titulo:'Nuestro mañana',img:foto(28),texto:'Tomar tu mano hasta que Dios nos permita llegar a viejitos. Mi sueño es seguir caminando contigo.'}];
Object.assign(c.final,{titulo:'Paola, te elegiría en mil vidas',imagen:portada(28),sinopsis:'Cinco preguntas, una carta de tu eterno enamorado y un último recuerdo para ti.',preguntas:['¿Qué sentiste al recordar cómo comenzó nuestra historia?','¿Qué parte de estas películas te llegó más al corazón?','¿Qué detalle te gustaría que siguiéramos cuidando en nuestro matrimonio?','¿Qué sueño te gustaría que construyéramos juntos?','¿Qué le quieres decir a tu eterno enamorado?'],carta:()=>`Paola, mi Cenicienta:\n\n${historia}\n\nDavid`});
c.creditos=[['Protagonistas','David & Paola'],['Para','Mi Cenicienta'],['De','Aquel camillero que se enamoró de ti'],['Nuestro comienzo','Una sala de urgencias durante la pandemia'],['Gracias','Por creer en mí y por compartir tu vida conmigo'],['Nuestro sueño','Llegar juntos a viejitos'],['Banda sonora',tracks.map(t=>t.titulo).join(' · ')],['Una promesa','En mil vidas volvería a casarme contigo'],['','Tu novio, tu esposo, tu eterno enamorado']];
c.postCreditos={imagen:foto(28),etiqueta:'NUESTRA HISTORIA CONTINÚA',texto:'Mi Cenicienta, todavía quiero seguir conquistando tu corazón…',anuncio:'Mil vidas. Siempre tú.',subtitulo:'Tomando tu mano, hasta que Dios nos permita llegar a viejitos.',sorpresa:'Con todo mi amor, tu novio, tu esposo, tu eterno enamorado. — David'};
})();

/* Nuestra temporada: escenas personales distribuidas sin repetir medios en el catálogo. */
(()=>{
const c=window.TDN;
const f=n=>`assets/fotos/foto-${String(n).padStart(2,'0')}.webp`;
const p=n=>`assets/fotos/portada-${String(n).padStart(2,'0')}.webp`;
const v=n=>`assets/video/recuerdo-${String(n).padStart(2,'0')}.mp4`;
const tracks=c.media.temporadas,songs=c.media.canciones;
const durations={"assets/video/recuerdo-01.mp4": 18.368, "assets/video/recuerdo-02.mp4": 223.133333, "assets/video/recuerdo-03.mp4": 28.582993, "assets/video/recuerdo-04.mp4": 24.148005, "assets/video/recuerdo-05.mp4": 17.2, "assets/video/recuerdo-06.mp4": 15.625, "assets/video/recuerdo-07.mp4": 121.5, "assets/video/recuerdo-08.mp4": 20.697007, "assets/video/recuerdo-09.mp4": 23.181995, "assets/video/recuerdo-10.mp4": 20.673991, "assets/video/recuerdo-11.mp4": 43.063545};
const scene=([m,...texto])=>{
 const src=typeof m==='number'?f(m):m;
 if(!src)return {texto:texto.join('\n'),duracion:12};
 const vid=src.endsWith('.mp4');
 return {img:src,poster:vid?src.replace('video/recuerdo-','fotos/video-').replace('.mp4','.webp'):src,texto,duracion:vid?Math.max(4,Math.min(12,(durations[src]||13)-.15)):12};
};
const episode=(titulo,descripcion,k,rows)=>{
 const escenas=rows.map(scene);
 return {titulo,descripcion,duracion:6+escenas.reduce((n,s)=>n+s.duracion,0),musica:tracks[k],cancion:songs[k],escenas,interaccion:null,recompensa:''};
};
const film=(num,titulo,cover,k,sinopsis,rows)=>({num,tipo:'pelicula',titulo,imagen:p(cover),anio:'',clasificacion:'TP',top10:num===0,musica:tracks[k],cancion:songs[k],sinopsis,creditos:[['Para','Paola, mi Cenicienta'],['De','David, tu eterno enamorado'],['Banda sonora',songs[k]]],episodios:[episode(titulo,sinopsis,k,rows)]});
const movies=[
film(0,'Volvería a aquella sala',1,2,'El encuentro al que regresaría: aquella sala de urgencias durante la pandemia, donde comenzó nuestra historia.',[
 [1,'Si pudiera vivir mi vida otra vez,','hay un encuentro que volvería a buscar.'],
 [2,'Regresaría a aquella sala de urgencias,','al comienzo de nuestra historia.'],
 [3,'Durante la pandemia te conocí.','Y mi vida encontró un nuevo significado.'],
 [4,'Aquel camillero se enamoró de ti.','Hoy sigue agradeciendo haberte encontrado.'],
 [v(1),'Volvería para conocerte de nuevo,','para enamorarme y volver a elegirte.']]),
film(1,'Gracias por creer en mí',5,3,'Tu confianza me inspira a cambiar. Una película para agradecerte que compartas tu vida conmigo.',[
 [5,'Paola, gracias por creer en mí.','No quiero dejar ese gracias para después.'],
 [6,'Tu confianza significa muchísimo.','Quiero honrarla con mis acciones.'],
 [7,'Gracias por inspirarme a cambiar,','por las ganas de ser mejor que despiertas en mí.'],
 [8,'Quiero escucharte con atención,','hacerte sentir acompañada cada día.'],
 [v(3),'Gracias por compartir tu vida conmigo.','Qué bendición poder llamarte mi esposa.']]),
film(2,'Mi Cenicienta',9,0,'La mujer que sigo queriendo conquistar. Una dedicatoria a mi esposa, mi Cenicienta.',[
 [9,'Te amo, mi Cenicienta.','Con la misma ilusión de seguir enamorándote.'],
 [10,'Ser tu esposo me da nuevas razones','para cuidar lo que te hace sonreír.'],
 [11,'Que no nos falten pequeños detalles,','abrazos que lleguen a tiempo.'],
 [12,'Quiero que en mis palabras y mis gestos','puedas sentir lo importante que eres para mí.'],
 [v(4),'Tu novio, tu esposo,','tu eterno enamorado. — David']]),
film(3,'Mil vidas contigo',13,1,'En cada una de mis vidas volvería a casarme contigo. Mi deseo es seguir tomando tu mano.',[
 [13,'Si tuviera mil vidas,','en cada una volvería a elegirte.'],
 [14,'No me cansaría de mirarte,','de contemplar el color de tus ojos.'],
 [15,'De acercarme para decirte te amo,','de hacer espacio para nosotros.'],
 [16,'Quiero seguir tomándote de la mano,','agradeciendo la vida que compartimos.'],
 [v(2),'En cada una de esas mil vidas, Paola,','volvería a casarme contigo.']]),
film(5,'Volvería a casarme contigo',48,0,'Nuestros anillos, nuestras miradas y una elección que quiero renovar en los detalles de cada día.',[
 [48,'Esta imagen guarda nuestros anillos.','Y una elección que volvería a hacer.'],
 [35,'Me emociona volver a mirarnos así,','encontrar el amor en nuestra cercanía.'],
 [36,'No quiero dejarlo todo en una promesa.','Quiero llevar ese amor a lo cotidiano.'],
 [50,'En un beso, en una conversación,','en las ganas de entendernos mejor.'],
 [v(5),'Paola, volvería a casarme contigo.','Y quiero seguir eligiéndote hoy.']]),
film(6,'Los detalles que te dicen te amo',29,4,'Flores, miradas y palabras para seguir conquistando tu corazón.',[
 [29,'Me gusta imaginar detalles para ti,','buscar maneras de hacerte sonreír.'],
 [30,'Estas flores me recuerdan','que el cariño también puede decirse sin palabras.'],
 [43,'Quiero seguir mirándote con atención.','Hacerte sentir amada y escuchada.'],
 [51,'Detener un instante las prisas,','acercarme a ti y regalarte un beso.'],
 [v(6),'No quiero dejar de conquistar tu corazón.','Todavía tengo mucho amor para darte.']]),
film(7,'La vida que compartimos',17,2,'Las fotos y los pequeños momentos que me recuerdan lo bonito de compartir la vida contigo.',[
 [17,'Hay recuerdos que parecen sencillos,','pero guardan mucho de lo que siento por ti.'],
 [18,'Me gusta volver a nuestras imágenes,','reconocernos en una mirada y en un gesto.'],
 [19,'Gracias por cada momento compartido.','Por todo lo que hoy significa decir nosotros.'],
 [20,'Quiero cuidar también los días tranquilos,','los ratitos que podemos dedicarnos.'],
 [v(7),'Que nunca nos falten ganas','de compartir un momento más.']]),
film(8,'Lo que nos falta por vivir',21,3,'Conversaciones, canciones y sueños que quisiera seguir construyendo de tu mano.',[
 [21,'Todavía quiero seguir encontrándote','en un abrazo, en una mirada, en un beso.'],
 [22,'Seguir contándote nuestra canción,','dándonos tiempo para estar cerquita.'],
 [23,'Escuchar los sueños que tú elijas,','y compartir contigo también los míos.'],
 [24,'Quiero que nuestro futuro tenga','paciencia, ternura y respeto.'],
 [v(8),'Hasta que Dios nos permita llegar a viejitos,','mi deseo es caminar a tu lado.']])
];
const serie=c.temporadas.find(t=>t.num===4);
serie.sinopsis='Nuestro encuentro, lo que despiertas en mí y ese juego de palabras que solo nosotros entendemos.';
serie.episodios=[
 episode('Elegirte otra vez','La decisión que quiero seguir cuidando en esta vida y en todas las que pudiera vivir.',4,[
  [25,'Te elegiría otra vez, Paola.','Con las mismas ganas de acercarme a ti.'],
  [26,'Quiero que el tiempo compartido','siga teniendo un lugar en nuestros días.'],
  [27,'Y que nunca demos por hecho','lo bonito de tenernos cerca.'],
  [v(9),'Si la vida volviera a comenzar,','volvería a enamorarme de ti.']]),
 episode('Lo que despiertas en mí','Gratitud, ternura y las ganas de seguir siendo tu eterno enamorado.',2,[
  [28,'Cada recuerdo guarda algo de nosotros.','Cada imagen me invita a agradecerte.'],
  [31,'Gracias por las ganas de acercarme,','por lo bonito que siento al estar contigo.'],
  [32,'Quiero seguir cuidando la confianza,','escucharte y hablarte con amor.'],
  [v(10),'Me inspiras a cambiar y a crecer.','Gracias por creer en mí, mi Cenicienta.']]),
 episode('Podría ser, alo mejor, quien sabe , tal vez, algún día','Nuestro juego de palabras y todos esos sueños que todavía podemos compartir.',3,[
  [33,'Hay palabras que solo nosotros','sabemos decir con nuestra propia complicidad.'],
  [34,'Podría ser, alo mejor,','quien sabe , tal vez, algún día.'],
  [37,'Me gusta que tengamos algo tan nuestro.','Una manera de sonreír y de imaginar lo que viene.'],
  [v(11),'Y entre tantos quizá, hay algo que sí sé:','te amo y quiero seguir a tu lado.']])
];
const second={num:9,tipo:'serie',titulo:'De tu mano, siempre',anio:'',clasificacion:'TP',imagen:p(45),musica:tracks[1],cancion:songs[1],sinopsis:'Tres capítulos sobre lo cotidiano, la cercanía y el deseo de llegar juntos a viejitos.',creditos:[['Para','Paola'],['Con todo mi amor','David']],episodios:[
 episode('Lo bonito de lo cotidiano','Los días sencillos también merecen un lugar en nuestra historia.',1,[
  [38,'Quiero que un gesto pequeño','pueda hacerte sentir cuánto te amo.'],
  [39,'Seguir guardando estos recuerdos,','darle valor a lo que compartimos.'],
  [40,'Encontrarnos también entre las cosas del día,','hacer una pausa para estar juntos.'],
  [41,'Que la cercanía no dependa de una gran ocasión.','Quiero cuidarla en lo sencillo.']]),
 episode('Nuestro lugar para volver','La compañía que quiero agradecer y cuidar contigo.',0,[
  [42,'Me gusta pensar en todo lo que guardamos,','en las imágenes que ya son parte de nuestra vida.'],
  [44,'Encontrarte en estos recuerdos','me devuelve las ganas de abrazarte.'],
  [45,'Quiero que podamos seguir contándonos','lo que sentimos y lo que necesitamos.'],
  [46,'Mi lugar para volver también es este:','un ratito cerquita de ti.']]),
 episode('Hasta llegar a viejitos','Mi deseo es caminar contigo mientras Dios nos permita seguir compartiendo la vida.',3,[
  [47,'Cuando pienso en lo que viene,','me ilusiona seguir teniendo tu mano cerca.'],
  [49,'Quiero acompañarte con amor,','seguir agradeciendo la vida contigo.'],
  [null,'Hasta que Dios nos permita llegar a viejitos,','quiero seguir conquistando tu corazón.'],
  [null,'Con todo mi amor, David.','Tu novio, tu esposo, tu eterno enamorado.']])
]};
c.temporadas=[...movies,serie,second];
c.sitio.sinopsis='Desde aquella sala de urgencias hasta los sueños que seguimos compartiendo. Ocho películas, dos series y nuestros recuerdos para decirte cuánto te amo, mi Cenicienta. — David';
c.sitio.filaRecomendada='Volvería a aquella sala';
c.paquete={nombre:'Nuestra temporada',precio:149,peliculas:8,series:2,juegos:3};
})();
