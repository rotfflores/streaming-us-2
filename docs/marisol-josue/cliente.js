/* Una dedicatoria independiente de Marisol para Josué. */
(() => {
 const c=window.TDN,A='Marisol',B='Josué';
 const foto=n=>`assets/fotos/foto-${String(n).padStart(2,'0')}.webp`;
 const portada=n=>`assets/fotos/portada-${String(n).padStart(2,'0')}.webp`;
 const ambiente=n=>({img:`assets/ambiente/${n}.webp`,poster:`assets/ambiente/${n}.webp`});
 const clip=n=>({img:`assets/ambiente/${n}.mp4`,poster:`assets/ambiente/${n}.webp`});
 const tracks=[['Can’t Help Falling in Love — Elvis Presley','elvis'],['Just the Way You Are — Bruno Mars','bruno'],['Your Song — Rita Ora','rita'],['you! — LANY','lany'],['Lover — Taylor Swift','taylor']].map(([titulo,slug])=>({titulo,src:`assets/audio/${slug}.mp3`}));
 const mensaje='Josué, este regalo es una forma de decirte cuánto te quiero. Deseo que sigamos cuidando nuestro cariño, escuchándonos y encontrando momentos para nosotros. Con amor, Marisol.';
 Object.assign(c.pareja,{nombreA:A,nombreB:B,nombreCompletoA:A,nombreCompletoB:B,apodos:[B],apodo:B,fechaInicio:'',anioInicio:'',anios:0,aniosManual:0,fechaCodigo:'',ciudad:'',primeraCita:'',cancion:tracks[0].titulo,artista:'Elvis Presley',viajes:[],dificiles:[],anecdota:'',culpableAnecdota:2,gustosB:[],suenos:['Cuidar nuestro cariño con pequeños detalles','Escucharnos y apoyarnos en nuestras metas','Compartir momentos que queramos recordar'],mensajeFinal:mensaje});
 Object.assign(c.fotos,{hero:'assets/fotos/hero.webp',perfilB:foto(1),perfilPareja:foto(3),t0:foto(1),t1:foto(2),t2:foto(3),t3:foto(4),t4:foto(5),t5:'assets/ambiente/rosas.webp',t6:foto(2),t7:foto(5),final:portada(3),puzzle:foto(1),puzzle2:foto(5),postCreditos:foto(5)});
 Object.assign(c.media,{intro:'assets/audio/intro.mp3',temporadas:tracks.map(t=>t.src),canciones:tracks.map(t=>t.titulo),musica:'',videoFinal:'assets/video/para-josue.mp4',audioRemitente:''});
 Object.assign(c.acceso,{demo:false,cualquierClave:false,password:'marisol',pistaPassword:'El nombre de quien preparó este regalo para ti.',estreno:''});
 Object.assign(c.notificacion,{whatsapp:'527228958870',email:'',endpoint:''});
 Object.assign(c.sitio,{url:'https://streaming-us-2.rotfstudio.com/marisol-josue/index.html?compartir=1',coincidencia:100,clasificacion:'TP',clasificacionTexto:'Un regalo para ti',heroTag:'HECHO PARA JOSUÉ',heroTop:'Marisol presenta · Con todo mi cariño',sinopsis:'Josué, hay cosas que quiero decirte sin prisa. Estas películas y capítulos reúnen cariño, gratitud y sueños que me gustaría compartir contigo. Un regalo para mirar nuestras fotos y dejar que la música diga un poquito más.',generos:['Para ti','Cariño','Sueños por compartir'],filaRecomendada:'Cada canción tiene algo que decirte'});
 const scenes=rows=>rows.map(([m,...texto])=>typeof m==='number'?{img:foto(m),poster:foto(m),texto}:{...m,texto});
 const film=(num,titulo,n,track,sinopsis,rows)=>({num,tipo:'pelicula',titulo,anio:2026,clasificacion:'TP',imagen:portada(n),musica:track.src,cancion:track.titulo,top10:num===0,sinopsis,creditos:[['Para',B],['Con cariño',A],['Banda sonora',track.titulo]],episodios:[{titulo,duracion:90,descripcion:sinopsis,escenas:scenes(rows),interaccion:null,recompensa:''}]});
 const films=[
 film(0,'Todo lo que quiero decirte',3,tracks[0],'Una pausa para mirar nuestras fotos y decirte, con calma y con música, cuánto te quiero.',[
 [3,'Josué, este regalo es para ti.','Lo preparé pensando en nosotros.'],
 [1,'A veces una foto me ayuda','a decir lo que siento.'],
 [ambiente('cielo'),'Otras veces hace falta una canción,','un poquito de calma y el corazón abierto.'],
 [2,'Hoy quiero que tengas un espacio','lleno de cariño, hecho para ti.'],
 [4,'Sin buscar palabras perfectas,','solo palabras que se sientan cercanas.'],
 [clip('atardecer'),'Quiero dedicarte tiempo,','mirarte y escucharte con atención.'],
 [5,'Me gusta poder regalarte','esta pequeña pausa entre tantas cosas.'],
 [ambiente('rosas'),'Que estas imágenes te acompañen','como un detalle que puedes volver a abrir.'],
 [3,'Y que recuerdes algo muy sencillo:','te quiero, Josué. — Marisol']]),
 film(1,'Así, como eres tú',1,tracks[1],'Una dedicatoria sobre el cariño que quiero darte y la libertad de sentirte querido siendo tú.',[
 [1,'Josué, quiero que te sientas querido','siendo tú mismo.'],
 [ambiente('horizonte'),'Que tengas espacio para tus ideas,','tus ilusiones y tu manera de ver la vida.'],
 [2,'Quiero conocerte con atención,','preguntarte cómo estás y escuchar la respuesta.'],
 [4,'Hacer tiempo para lo que te importa,','para lo que sueñas y lo que te hace sonreír.'],
 [clip('olas'),'Deseo acompañarte con paciencia,','sin querer tener todas las respuestas.'],
 [5,'Decirte lo que siento','y darte espacio para decir lo tuyo.'],
 [ambiente('rosas'),'Que el cariño se note en los detalles,','en la forma de hablarnos y de cuidarnos.'],
 [3,'Hoy esta canción y estas fotos','son mi manera de acercarme a ti.'],
 [1,'Con todo mi cariño, Josué.','Así, como eres tú. — Marisol']]),
 film(2,'Gracias por ser parte',4,tracks[3],'Palabras de gratitud por el lugar que tienes en mi vida y deseos de corresponder con cariño y atención.',[
 [4,'Gracias por ser parte de mi vida.','Hoy quería decirlo de una forma especial.'],
 [2,'Por tener un lugar','en mis pensamientos y en este regalo.'],
 [ambiente('cielo'),'Quiero detenerme a valorar','lo bonito de compartir cariño.'],
 [3,'No dejar para después','las palabras que podemos decir hoy.'],
 [clip('atardecer'),'Por eso te dedico este momento:','para que lo disfrutes a tu ritmo.'],
 [5,'Deseo que también encuentres en mí','atención y ganas de escucharte.'],
 [1,'Que podamos decirnos gracias,','pedir lo que necesitamos y tratarnos bien.'],
 [ambiente('horizonte'),'Que sigamos encontrando razones','para compartir tiempo y sonrisas.'],
 [4,'Gracias por recibir este pedacito','de mi corazón. — Marisol']]),
 film(3,'Lo que sueño contigo',5,tracks[4],'Una mirada hacia adelante: deseos de compañía, pequeños planes y metas que me ilusiona imaginar a tu lado.',[
 [5,'Si pienso en lo que viene,','me gusta imaginar momentos contigo.'],
 [ambiente('horizonte'),'No necesito tener cada paso escrito.','Quiero que podamos decidirlo juntos.'],
 [1,'Sueño con hacer tiempo para nosotros,','aunque sea para conversar sin prisa.'],
 [2,'Con escuchar tus metas','y contarte las que me ilusionan a mí.'],
 [clip('olas'),'Con acompañarnos con respeto,','celebrando que cada uno siga creciendo.'],
 [3,'Me gustaría que encontremos planes','que a los dos nos den alegría.'],
 [ambiente('cielo'),'Desde una tarde tranquila','hasta un lugar que soñemos conocer.'],
 [4,'Que el futuro se construya','con acuerdos, confianza y detalles.'],
 [5,'Josué, me ilusiona lo que podemos vivir.','Con cariño, Marisol.']])
 ];
 const ep=(titulo,descripcion,track,rows)=>({titulo,descripcion,duracion:66,musica:track.src,cancion:track.titulo,escenas:scenes(rows),interaccion:null,recompensa:''});
 const serie={num:4,tipo:'serie',titulo:'Pequeñas formas de quererte',anio:2026,clasificacion:'TP',imagen:portada(2),musica:tracks[2].src,cancion:tracks[2].titulo,sinopsis:'Tres capítulos de sentimientos, agradecimiento y deseos para cuidar el cariño cada día.',creditos:[['Para',B],['De',A]],episodios:[
 ep('Un ratito para nosotros','El deseo de compartir tiempo y prestar atención a lo que sentimos.',tracks[2],[
 [2,'Quiero que tengamos ratitos','que se sientan nuestros.'],[ambiente('rosas'),'Para platicar, reír','o simplemente estar presentes.'],[1,'Para preguntarnos cómo va el día','y escuchar de verdad.'],[clip('atardecer'),'Que haya calma para decir','lo que llevamos dentro.'],[3,'Deseo cuidar esos espacios','con cariño y atención.'],[5,'Este regalo es uno de ellos.','Un ratito para ti, de Marisol.']]),
 ep('Cuidarnos con detalles','Formas sencillas de expresar cariño: respeto, atención y palabras a tiempo.',tracks[1],[
 [4,'Quiero que el cariño','también se pueda sentir en lo sencillo.'],[1,'En preguntar, escuchar','y respetar lo que cada uno necesita.'],[ambiente('cielo'),'En poder hablar con confianza,','con palabras que nos hagan bien.'],[2,'En decir gracias a tiempo','y tener un detalle porque sí.'],[clip('olas'),'Deseo que aprendamos','a acompañarnos cada vez mejor.'],[3,'Que cuidarnos sea una intención','que llevemos a nuestros días.']]),
 ep('Planes que me ilusionan','Metas abiertas para imaginar y elegir juntos, sin prisa.',tracks[4],[
 [5,'Me ilusiona imaginar planes contigo.','También quiero saber cuáles sueñas tú.'],[ambiente('horizonte'),'Un paseo, una tarde de películas,','un lugar que nos dé curiosidad.'],[2,'Escuchar tus ideas','y encontrar las que nos emocionen a ambos.'],[4,'Apoyar nuestros proyectos','y celebrar cada pequeño avance.'],[clip('atardecer'),'Que sigamos creando momentos','que queramos guardar.'],[3,'Josué, el siguiente capítulo','podemos imaginarlo juntos. — Marisol']])
 ]};
 c.temporadas.splice(0,c.temporadas.length,...films,serie);
 c.extras=[{titulo:'Para ti, Josué',img:foto(3),texto:mensaje},{titulo:'Una canción, un sentimiento',img:foto(1),texto:'Elegí esta música para acompañar las palabras que quiero dedicarte. Ojalá encuentres en ella un poquito de lo que siento por ti.'},{titulo:'Deseos por compartir',img:foto(5),texto:'Quiero escucharte, conocer tus metas y encontrar planes que nos hagan ilusión a los dos.'}];
 const carta=[
 'Josué:',
 'Preparé este regalo para decirte, con fotos, música y palabras, cuánto te quiero. Me gusta imaginar que puedes abrirlo con calma y encontrar aquí un espacio de cariño pensado para ti.',
 'Al mirar estas imágenes, quiero detenerme en algo sencillo: el lugar que tienes en mi vida. A veces dejamos pasar el día sin poner en palabras lo que sentimos. Hoy quería hacer esa pausa y dedicarte mi atención.',
 'Gracias por ser parte de mi vida y por recibir este detalle. Deseo corresponder al cariño con tiempo, con respeto y con ganas de escucharte. Que puedas hablarme de lo que te alegra, de lo que te preocupa y de lo que esperas del futuro.',
 'Quiero que encontremos formas de cuidarnos en lo cotidiano. Preguntarnos cómo estamos, hacer espacio para una conversación, tener un detalle sin esperar una ocasión especial. Me ilusiona que sigamos aprendiendo a decir lo que necesitamos y a tratar nuestras diferencias con paciencia.',
 'Cuando pienso en lo que viene, sueño con compartir planes que nos hagan felices a los dos. Tal vez una tarde tranquila, un paseo o un lugar que queramos conocer. También quiero escuchar tus metas, contarte las mías y encontrar maneras de apoyarnos sin dejar de ser nosotros mismos.',
 'Este regalo guarda mis ganas de compartir cariño contigo. Ojalá las canciones te hagan sonreír y que, al volver a estas fotos, recuerdes que pensé en ti con mucho amor.',
 'Josué, te quiero. Me ilusiona seguir encontrando momentos para nosotros y escribir nuevos capítulos con atención, respeto y ternura.',
 'Con todo mi cariño,\nMarisol'
 ].join('\n\n');
 Object.assign(c.final,{titulo:'Josué, una carta para ti',imagen:portada(3),sinopsis:'Cinco preguntas para escucharte y una carta escrita con cariño.',preguntas:['¿Qué sentiste al ver este regalo?','¿Cuál de nuestras fotos te gustó más y por qué?','¿Qué detalle te hace sentir más querido?','¿Qué plan te gustaría que compartiéramos?','¿Qué sueño te ilusiona y cómo te gustaría que te acompañara?'],carta:()=>carta});
 c.creditos=[['Para',B],['Con todo mi cariño',A],['Nuestra banda sonora',tracks.map(t=>t.titulo).join(' · ')],['Un deseo','Seguir cuidando nuestro cariño'],['','Nuestra historia continúa ♡']];
 c.postCreditos={imagen:foto(5),etiqueta:'UNA ÚLTIMA DEDICATORIA',texto:'Josué, todavía queda algo por decirte…',anuncio:'Me ilusiona lo que viene',subtitulo:'Que encontremos tiempo, palabras bonitas y nuevos planes para compartir.',sorpresa:'Con todo mi cariño, Marisol. ♡'};
})();
