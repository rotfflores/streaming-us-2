/* Pedido Ángel: gratitud y acompañamiento. Sin nombres ni aniversario inventados. */
(() => {
 const c=window.TDN;
 const foto=n=>`assets/fotos/foto-${String(n).padStart(2,'0')}.webp`;
 const portada=n=>`assets/fotos/portada-${String(n).padStart(2,'0')}.webp`;
 const tracks=[['Algo se enciende — Jósean Log','algo-se-enciende-46'],['Angel — Sarah McLachlan','angel-sarah'],['Ángel — Yuridia','angel-yuridia'],['Angel of Harlem — U2','angel-of-harlem'],['En vez de huir — Jósean Log','en-vez-de-huir']].map(([titulo,slug])=>({titulo,src:`assets/audio/${slug}.mp3`}));
 const clip={img:'assets/video/recuerdo.mp4',poster:'assets/fotos/video.webp'};
 const olas={img:'assets/ambiente/olas.mp4',poster:'assets/ambiente/olas.webp'};
 const sunset={img:'assets/ambiente/atardecer.mp4',poster:'assets/ambiente/atardecer.webp'};
 const historia='Todavía no nos conocemos en persona. Ella es mi ángel: se comunica conmigo para platicar de lo que sea, me escucha sin juzgar y ha estado para mí durante mi proceso de transformación. Entré a un programa de inteligencia emocional y liderazgo de cinco etapas. Desde el PL1, el tercer nivel, me ha acompañado con sus mensajes y con todos estos regalos. El 11 de diciembre llegaré a mi quinto nivel y a mi graduación; hasta entonces podré conocerla en persona. Este regalo es mi forma de agradecerle por angelarme.';
 Object.assign(c.pareja,{nombreA:'Quien acompañas',nombreB:'Mi ángel',nombreCompletoA:'Quien acompañas',nombreCompletoB:'Mi ángel',apodos:['mi ángel','angelito'],apodo:'Mi ángel',fechaInicio:'',anioInicio:null,anios:0,aniosManual:0,fechaCodigo:'',ciudad:'',primeraCita:'Aún no nos conocemos en persona',cancion:tracks[0].titulo,artista:'Jósean Log',viajes:[],dificiles:['El proceso de transformación personal'],anecdota:'Desde el PL1, sus mensajes y regalos me acompañan.',culpableAnecdota:2,gustosB:[],suenos:['Llegar a mi graduación el 11 de diciembre','Seguir creciendo con inteligencia emocional y liderazgo','Conocer en persona a quien me ha acompañado'],mensajeFinal:historia});
 Object.assign(c.fotos,{hero:'assets/fotos/hero.webp',perfilB:foto(21),perfilPareja:foto(24),t0:foto(6),t1:foto(7),t2:foto(8),t3:foto(13),t4:foto(19),t5:foto(21),t6:foto(24),t7:foto(26),final:portada(21),puzzle:foto(21),puzzle2:foto(19),postCreditos:foto(27)});
 Object.assign(c.media,{intro:'assets/audio/intro.mp3',temporadas:tracks.map(t=>t.src),canciones:tracks.map(t=>t.titulo),musica:'',videoFinal:'assets/video/gracias-por-angelarme.mp4',audioRemitente:''});
 Object.assign(c.acceso,{demo:false,password:'angel',pistaPassword:'Así llamo a quien me acompaña y me cuida en este proceso.',estreno:''});
 Object.assign(c.notificacion,{whatsapp:'526641884418',email:'',endpoint:''});
 Object.assign(c.sitio,{url:'https://streaming-us-2.rotfstudio.com/angel/index.html?compartir=1',coincidencia:100,clasificacion:'TP',clasificacionTexto:'Una historia de gratitud',heroTag:'PARA MI ÁNGEL',heroTop:'Gracias por angelarme',sinopsis:'Todavía no nos conocemos en persona, pero tu compañía ya es parte de mi historia. Por tus mensajes, por tus regalos y por estar durante mi transformación: gracias por angelarme.',generos:['Gratitud','Acompañamiento','Transformación'],filaRecomendada:'Gracias por angelarme'});
 const sc=(m,...texto)=>typeof m==='number'?{img:foto(m),poster:foto(m),texto}:typeof m==='string'?{img:`assets/ambiente/${m}.webp`,texto}:{...m,texto};
 const scenes=rows=>rows.map(r=>sc(...r));
 const film=(num,titulo,n,track,sinopsis,rows)=>({num,tipo:'pelicula',titulo,anio:2026,clasificacion:'TP',imagen:portada(n),musica:track.src,cancion:track.titulo,top10:num===0,sinopsis,creditos:[['Para','Mi ángel'],['Una dedicatoria','Gracias por acompañar mi transformación'],['Banda sonora',track.titulo]],episodios:[{titulo,duracion:100,descripcion:sinopsis,escenas:scenes(rows),interaccion:null,recompensa:''}]});
 const films=[
 film(0,'Un ángel al otro lado',21,tracks[0],'Una conversación puede acercar a dos personas antes de un primer encuentro. Así comenzó este acompañamiento: con mensajes, escucha y ganas de estar.',[
 [28,'Todavía no nos conocemos en persona.','Y aun así, ya has estado para mí.'],
 ['cielo','Entré a un camino de transformación:','inteligencia emocional y liderazgo.'],
 [3,'Son cinco etapas para aprender,','para mirarme y seguir creciendo.'],
 [4,'Después del PL1, el tercer nivel,','apareciste en mi camino.'],
 [5,'Te comunicas conmigo','para saber cómo estoy.'],
 [9,'Puedo platicarte de lo que sea,','dentro y fuera de este proceso.'],
 [1,'Me escuchas sin juzgar.','Qué valioso es poder hablar así.'],
 [10,'Tu compañía me recuerda','que puedo encontrar apoyo.'],
 [sunset,'No hace falta haber coincidido en persona','para que tu presencia signifique tanto.'],
 [21,'Mi ángel, esto es para ti.','Gracias por estar al otro lado.']]),
 film(1,'Los regalos también hablan',19,tracks[3],'Hay detalles que se pueden guardar y otros que se quedan por dentro. Un recorrido por los regalos que llegaron durante este proceso.',[
 [6,'Me mandaste todos estos regalos.','Y quiero darte las gracias por cada uno.'],
 [7,'Los miro y pienso en tu manera','de hacerte presente desde lejos.'],
 [8,'Hay detalles pequeños','que acompañan días enteros.'],
 [11,'También hay palabras','a las que puedo volver con calma.'],
 [12,'Cartas, mensajes y detalles:','cada uno tiene un lugar en esta historia.'],
 [13,'Raíces para recordar de dónde vengo.','Alas para pensar en lo que sigue.'],
 [14,'Gracias por pensar en mí','a lo largo de este camino.'],
 [15,'Guardo los regalos.','Y agradezco la compañía que expresan.'],
 [16,'No es solamente lo que recibí:','es saber que alguien está pendiente.'],
 [17,'Hay palabras que merecen','una segunda lectura.'],
 [18,'Hoy mi detalle para ti','está hecho de recuerdos y gratitud.'],
 [21,'Gracias por todo lo que me has enviado.','Esto también es una forma de abrazar.']]),
 film(2,'Gracias por angelarme',24,tracks[2],'Angelarme es estar para mí: escuchar, acompañar y dar apoyo durante mi transformación. Esta película intenta ponerle palabras a lo que agradezco.',[
 [2,'Hay fotografías que dialogan entre sí.','Y detalles que encuentran su lugar.'],
 [29,'Las guardo juntas,','como pedacitos de este proceso.'],
 [19,'Después llegaron las sudaderas,','las alas y más motivos para sonreír.'],
 [20,'Poder llevar conmigo un detalle tuyo','también me recuerda tu compañía.'],
 [24,'Tu trabajo es angelarme.','Para mí, eso significa estar.'],
 [25,'Ser apoyo y soporte','mientras atravieso mi transformación.'],
 [26,'Dejar que te cuente cómo voy,','sin tener que esconder lo que siento.'],
 [clip,'Gracias por lo que has acompañado.','Por tu tiempo y por tu disposición.'],
 [olas,'En este camino estoy aprendiendo','a reconocer lo que necesito.'],
 [21,'Y hoy necesito decirte algo sencillo:','gracias por angelarme.']]),
 film(3,'Hasta el día de conocerte',23,tracks[1],'El 11 de diciembre llegará la graduación y, con ella, la ilusión de conocernos. Un cierre para agradecer el camino y mirar lo que sigue.',[
 [22,'Mi proceso continúa.','Todavía hay cosas que quiero aprender.'],
 [23,'El 11 de diciembre llegará','mi quinto nivel y mi graduación.'],
 ['montana','Quiero llegar reconociendo','cada paso de mi transformación.'],
 [24,'Me has acompañado en estos últimos','fines de semana del proceso.'],
 [25,'Hasta mi graduación podré','conocerte en persona.'],
 [26,'Me ilusiona poder agradecerte','también frente a frente.'],
 [sunset,'Mientras llega ese día,','quiero seguir aprendiendo a escucharme.'],
 [clip,'A poner en práctica lo aprendido.','A crecer y también a agradecer.'],
 [21,'Esta es mi forma de darte','un regalo fuera de lo común.'],
 [27,'Por tus mensajes, tus regalos y tu apoyo:','gracias, mi ángel.']])
 ];
 const ep=(titulo,descripcion,track,rows)=>({titulo,descripcion,duracion:72,musica:track.src,cancion:track.titulo,escenas:scenes(rows),interaccion:null,recompensa:''});
 const serie={num:4,tipo:'serie',titulo:'Lo que se enciende en mí',anio:2026,clasificacion:'TP',imagen:portada(26),musica:tracks[4].src,cancion:tracks[4].titulo,sinopsis:'Tres capítulos sobre escuchar sin juzgar, reconocer el apoyo y convertir la gratitud en intención para lo que viene.',creditos:[['Para','Mi ángel'],['Con gratitud','Por acompañar este proceso']],episodios:[
 ep('Hablar sin miedo','Un espacio para platicar de lo que sea y sentir que alguien escucha.',tracks[4],[
 [28,'A veces una conversación','abre un espacio que necesitábamos.'],[9,'Contigo puedo platicar','de lo que yo quiera.'],[1,'Me escuchas sin juzgar.','Gracias por esa confianza.'],['mar','Deseo aprender a decir lo que siento','con más claridad y calma.'],[10,'Y reconocer cuándo necesito apoyo,','sin exigirme resolver todo a solas.'],[21,'Gracias por ofrecerme tu escucha.','Tu tiempo tiene valor para mí.']]),
 ep('Aprender a recibir','Reconocer los mensajes, regalos y gestos que acompañan la transformación.',tracks[0],[
 [6,'Quiero aprender a detenerme','y agradecer los detalles.'],[7,'A recibir con cariño','lo que alguien hace por mí.'],[8,'A decir gracias por los regalos,','y también por las conversaciones.'],[17,'A guardar las palabras','que me ayudan a pensar.'],[olas,'Quiero que mi gratitud','también se note en mis acciones.'],[19,'Este regalo es una forma','de empezar a expresarlo.']]),
 ep('Seguir creciendo','Metas para llevar lo aprendido más allá de la graduación.',tracks[1],[
 [22,'Quiero seguir creciendo','después de esta etapa.'],['montana','Practicar lo que aprendo','sobre mis emociones y mi liderazgo.'],[23,'Llegar a la graduación','con gratitud por el camino recorrido.'],[clip,'Aprender a escuchar a otros','con la atención que he recibido.'],[26,'Y recordar que acompañar','puede significar muchísimo.'],[27,'Mi ángel, gracias por ser parte','de lo que se enciende en mí.']])
 ]};
 c.temporadas=[...films,serie];
 c.extras=[{titulo:'Por qué este regalo',img:foto(21),texto:'Quería darte un detalle fuera de lo común para agradecerte que hayas estado acompañándome. Este recorrido nace de esa intención.'},{titulo:'El camino hasta aquí',img:foto(22),texto:historia},{titulo:'Angelarme',img:foto(19),texto:'Estar para mí y ser apoyo y soporte durante mi transformación. Gracias por escucharme sin juzgar, por tus mensajes y por todos esos regalos.'},{titulo:'Lo que deseo',img:foto(26),texto:'Seguir practicando lo aprendido, llegar a mi graduación el 11 de diciembre y conocerte en persona. Lo que viene todavía está por escribirse.'}];
 const carta=[
 'Mi ángel:',
 'Todavía no nos conocemos en persona, pero ya tengo mucho que agradecerte. Quería regalarte algo fuera de lo común, algo que te dejara recorrer un poquito de lo que tu compañía significa para mí. Por eso están aquí estos mensajes, las fotos de tus regalos y estas canciones.',
 'Entré a un proceso de inteligencia emocional y liderazgo de cinco etapas. Después del PL1, el tercer nivel, apareciste tú. Desde entonces has estado pendiente de mí y te has comunicado conmigo para saber cómo estoy. Entre reuniones y fines de semana del programa, tu acompañamiento ha formado parte de este camino.',
 'Puedo platicarte de lo que yo quiera. De lo que vivo dentro del proceso y de lo que sucede fuera de él. Me escuchas sin juzgar, y eso es algo que agradezco mucho. Poder hablar y encontrar apoyo tiene un valor que a veces cuesta poner en palabras.',
 'También me has enviado todos esos regalos. Cada foto de este recorrido guarda uno de esos detalles o una parte de esta etapa. Quiero agradecer lo que recibí y el tiempo, la atención y el cariño con los que te has hecho presente.',
 'Tu trabajo es angelarme: estar para mí y ser apoyo y soporte durante mi transformación. Hoy quiero que sepas que lo veo y lo agradezco. Mi proceso lo camino yo, pero tu compañía ha tenido un lugar muy especial mientras lo atravieso.',
 'El 11 de diciembre llegará mi quinto nivel y mi graduación. Me ilusiona pensar que hasta entonces podremos conocernos en persona. Mientras llega ese momento, quiero seguir aprendiendo, poner en práctica lo que descubro y reconocer cada paso que voy dando.',
 'Deseo llevarme de esta etapa más claridad para expresar mis emociones, más disposición para escuchar y más gratitud por quienes están presentes. También quiero aprender a ofrecer a otros la atención que he encontrado contigo.',
 'Este regalo es mi manera de devolverte un poquito de todo eso. Gracias por tus mensajes, por los regalos, por escuchar y por estar. Gracias por acompañarme sin juzgar. Gracias por angelarme.',
 'Con mucha gratitud,\nquien has acompañado en este camino.'
 ].join('\n\n');
 c.final={titulo:'Mi ángel, esta carta es para ti',imagen:portada(21),sinopsis:'Hay una palabra detrás de todo este recorrido: gracias.',preguntas:['¿Qué sentiste al recorrer este regalo?','¿Qué significa para ti acompañar a alguien durante su transformación?','¿Qué detalle de este camino guardarás con más cariño?','¿Qué consejo te gustaría que me llevara después de graduarme?','¿Qué te gustaría decirme cuando nos conozcamos en persona?'],carta:()=>carta};
 c.creditos=[['Para','Mi ángel'],['Con gratitud','Quien acompañas en este camino'],['Nuestra historia','Compañía antes del primer encuentro'],['El proceso','Inteligencia emocional y liderazgo'],['Lo que viene','La graduación del 11 de diciembre'],['Banda sonora',tracks.map(t=>t.titulo).join(' · ')],['Gracias','Por escuchar sin juzgar, por tus regalos y por estar'],['','Gracias por angelarme ♡']];
 c.postCreditos={imagen:foto(27),etiqueta:'UN ÚLTIMO MENSAJE',texto:'Todavía falta conocernos en persona…',anuncio:'Gracias por angelarme',subtitulo:'Tu compañía ya tiene un lugar en mi historia.',sorpresa:'Que este regalo te recuerde cuánto agradezco tu apoyo. ♡'};
 c.peliculasYoutube=[{titulo:'Angel-A',url:'https://youtu.be/FpxML94OWY0?si=d91mKw9wYLonGvcE',imagen:portada(13)},{titulo:'Un ángel enamorado',url:'https://www.youtube.com/playlist?list=PLYjGE-oaocuI',imagen:'assets/ambiente/cielo.webp'},{titulo:'Amigos intocables',url:'https://youtube.com/playlist?list=PLioJRLHDCPReLlalZIT-HjYmqMQ57m3l-&si=fCo9uMSw3Yyn_Tuy',imagen:portada(21)}];
})();
