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
