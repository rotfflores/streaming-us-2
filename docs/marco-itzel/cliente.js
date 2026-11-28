/* Pedido independiente: Marco Aguirre para Itzel. */
(() => {
const c=window.TDN;
const foto=n=>`assets/fotos/foto-${String(n).padStart(2,'0')}.webp`;
const portada=n=>`assets/fotos/portada-${String(n).padStart(2,'0')}.webp`;
const video=n=>({img:`assets/video/recuerdo-${String(n).padStart(2,'0')}.mp4`,poster:`assets/fotos/video-${String(n).padStart(2,'0')}.webp`});
const amb=n=>`assets/ambiente/${n}.webp`;
const olas={img:'assets/ambiente/olas.mp4',poster:amb('olas')};
const atardecer={img:'assets/ambiente/atardecer.mp4',poster:amb('atardecer')};
const tracks=[['Hechizo — Ana Gabriel','hechizo'],['Aunque el mundo se oponga — Jovanny Cadena y Su Estilo Privado','aunque-el-mundo-se-oponga'],['Sabes una cosa — Luis Miguel','sabes-una-cosa']].map(([titulo,slug])=>({titulo,src:`assets/audio/${slug}.mp3`}));
Object.assign(c.pareja,{nombreA:'Marco',nombreB:'Itzel',nombreCompletoA:'Marco Aguirre',nombreCompletoB:'Itzel',apodos:['Itzel'],apodo:'Itzel',fechaInicio:'2025-04-09',fechaAniversario:'2025-04-09',aniversarioTexto:'9 de abril de 2025',anioInicio:2025,fechaCodigo:'090425',ciudad:'',primeraCita:'',cancion:tracks[0].titulo,artista:'Ana Gabriel',viajes:['Nuestro primer viaje juntos'],dificiles:[],anecdota:'El primer cumpleaños de Itzel con mariachi y nuestra pedida de matrimonio.',culpableAnecdota:0,gustosB:[],suenos:['Seguir viajando juntos','Cuidar nuestra historia con amor y respeto','Construir el futuro que elijamos juntos'],mensajeFinal:'Itzel, gracias por los recuerdos que ya son nuestros. Quiero seguir eligiéndote en los pequeños detalles de cada día. Te amo. — Marco'});
Object.assign(c.fotos,{hero:portada(1),perfilB:foto(4),perfilPareja:foto(2),t0:foto(1),t1:foto(2),t2:foto(3),t3:foto(4),t4:foto(6),t5:foto(9),t6:foto(10),t7:foto(11),final:portada(11),puzzle:foto(1),puzzle2:foto(9),postCreditos:foto(11)});
Object.assign(c.media,{intro:'assets/audio/intro.mp3',temporadas:[tracks[0].src,tracks[2].src,tracks[1].src,tracks[2].src,tracks[0].src],canciones:tracks.map(t=>t.titulo),musica:'',videoFinal:'assets/video/para-itzel.mp4',audioRemitente:''});
Object.assign(c.acceso,{demo:false,password:'090425',pistaPassword:'Nuestra fecha especial: día, mes y los dos últimos dígitos del año.',estreno:''});
Object.assign(c.notificacion,{whatsapp:'523347219359',email:'',endpoint:''});
Object.assign(c.sitio,{url:'https://streaming-us-2.rotfstudio.com/marco-itzel/index.html?compartir=1',coincidencia:100,clasificacion:'TP',clasificacionTexto:'Una historia de amor',heroTag:'SOLO PARA ITZEL',heroTop:'Marco & Itzel · Desde el 9 de abril de 2025',sinopsis:'Itzel, nuestro primer viaje, los abrazos, una pregunta para toda la vida y aquel cumpleaños con mariachi. Volvamos a mirar lo que hemos vivido y a soñar con lo que viene. Con todo mi amor, Marco.',generos:['Nuestro amor','Recuerdos de verdad','Contigo'],filaRecomendada:'Nuestra historia, una escena a la vez'});
const scene=(m,...texto)=>typeof m==='number'?{img:foto(m),poster:foto(m),texto}:typeof m==='string'?{img:amb(m),poster:amb(m),texto}:{...m,texto};
const scenes=rows=>rows.map(([m,...t])=>scene(m,...t));
const film=(num,titulo,n,k,sinopsis,rows)=>({num,tipo:'pelicula',titulo,anio:2025,clasificacion:'TP',imagen:portada(n),musica:tracks[k].src,cancion:tracks[k].titulo,top10:num===0,sinopsis,creditos:[['Para','Itzel'],['Con todo mi amor','Marco Aguirre'],['Nuestra fecha','9 de abril de 2025'],['Banda sonora',tracks[k].titulo]],episodios:[{titulo,duracion:94,descripcion:sinopsis,escenas:scenes(rows),interaccion:null,recompensa:''}]});
const films=[
film(0,'Donde el mar nos abrazó',1,0,'Nuestro primer viaje juntos y esas imágenes que me recuerdan lo bonito que es tenerte cerca.',[
 [1,'Nuestro primer viaje juntos.','El mar de fondo y tú en mis brazos.'],
 [olas,'Hay lugares que se vuelven especiales','por la persona que está a nuestro lado.'],
 [2,'Itzel, volver a este abrazo','es volver a una de mis partes favoritas de nosotros.'],
 [3,'Amo encontrarnos así,','guardando un momento entre tantas cosas del día.'],
 ['rosas','Quiero seguir teniendo detalles contigo.','Que siempre puedas sentir cuánto te amo.'],
 [4,'Estas fotos guardan una mirada,','una cercanía que no quiero dar por sentada.'],
 [video(1),'Hasta entre luces y chispas,','mi lugar favorito sigue siendo junto a ti.'],
 [atardecer,'Desde el 9 de abril de 2025,','hay una fecha que siempre me lleva a nosotros.']]),
film(1,'Lo bonito de tenerte cerca',5,2,'Abrazos, sonrisas y pequeños instantes que merecen una película propia. Gracias por compartirlos conmigo.',[
 [video(2),'Hay abrazos que no necesitan explicación.','Solo quedarse un ratito más.'],
 [video(3),'Me gusta reconocernos','en los recuerdos que vamos guardando.'],
 ['rosas','Gracias por cada rato compartido,','por las pequeñas maneras de estar cerca.'],
 [video(4),'A veces basta mirarte','para querer detener un momento.'],
 [video(5),'Y a veces una sonrisa nuestra','dice todo lo que me cuesta poner en palabras.'],
 [5,'Quiero seguir arreglándome para salir contigo,','seguir haciendo espacio para nosotros.'],
 [video(6),'No quiero acostumbrarme a lo bonito.','Quiero agradecerlo y cuidarlo.'],
 [atardecer,'Itzel, gracias por estar en estos recuerdos.','Te amo en los detalles de cada día. — Marco']]),
film(2,'Todo lo que quiero cuidar',6,1,'Celebraciones, ternura y manos que se buscan. Una dedicatoria para agradecer lo vivido y cuidar lo que somos.',[
 [6,'Hay celebraciones que guardo','porque tú estás en ellas.'],
 [7,'Hay luces que se apagan,','pero estos recuerdos siguen encendidos.'],
 [8,'Y hay imágenes llenas de ternura','que merecen mirarse con el corazón.'],
 ['rosas','Gracias por todo lo que estas fotos me hacen sentir.','Por lo mucho que significa compartir la vida.'],
 [9,'Volver al mar en una fotografía','también es volver a abrazarte.'],
 [10,'Quiero seguir encontrando motivos','para acercarme, escucharte y hacerte sonreír.'],
 [11,'Nuestras manos juntas.','Un gesto pequeño que para mí dice muchísimo.'],
 [olas,'Mi deseo es que sigamos del mismo lado,','hablando con amor y cuidándonos con respeto.']]),
film(3,'Una pregunta, mil mañanas',11,2,'La pedida de matrimonio y el primer cumpleaños de Itzel con mariachi: dos recuerdos para volver a emocionarnos.',[
 ['rosas','Hay preguntas que llevan dentro','todo un futuro que uno desea compartir.'],
 [video(7),'Este es el recuerdo de cuando te pedí matrimonio.','Un momento enorme dentro de nuestra historia.'],
 ['horizonte','Al imaginar lo que viene,','me ilusiona construirlo contigo, paso a paso.'],
 [atardecer,'Quiero que mis palabras se vuelvan acciones:','escucharte, acompañarte y cuidar de nosotros.'],
 [video(8),'En tu primer cumpleaños te llevé mariachi.','Quería regalarte un recuerdo que nos hiciera sonreír.'],
 ['rosas','Y quiero seguir celebrándote,','haciendo tiempo para decirte cuánto te amo.'],
 [olas,'Ojalá vengan muchos viajes, conversaciones','y días sencillos que también se vuelvan favoritos.'],
 ['horizonte','La siguiente escena todavía nos espera.','Me ilusiona vivirla a tu lado. — Marco']])];
const ep=(titulo,descripcion,k,rows)=>({titulo,descripcion,duracion:72,musica:tracks[k].src,cancion:tracks[k].titulo,escenas:scenes(rows),interaccion:null,recompensa:''});
const serie={num:4,tipo:'serie',titulo:'Seguir eligiéndonos',anio:2025,clasificacion:'TP',imagen:portada(2),musica:tracks[0].src,cancion:tracks[0].titulo,sinopsis:'Tres capítulos para decirte lo que siento, agradecer nuestros recuerdos y compartir los sueños que quisiera construir contigo.',creditos:[['Para','Itzel'],['De','Marco Aguirre']],episodios:[
 ep('Gracias por lo que somos','Una pausa para agradecerte los momentos que ya son parte de nosotros.',0,[
  [1,'Gracias por aquel primer viaje,','por el recuerdo de tenerte entre mis brazos.'],[2,'Gracias por la cercanía','que encuentro al volver a estas fotos.'],[3,'Por las sonrisas y el tiempo','que hemos podido compartir.'],[4,'Por cada ocasión que hoy','puedo volver a mirar contigo.'],['rosas','Quiero agradecerte también en lo cotidiano,','con tiempo, atención y pequeños detalles.'],[atardecer,'Itzel, qué bonito guardar esta historia contigo.','Con todo mi amor, Marco.']]),
 ep('Lo que siento por ti','Palabras de amor para acompañar los gestos que más quiero cuidar.',2,[
  [video(2),'Te amo en un abrazo','que quisiera hacer durar más.'],[video(3),'En las ganas de mirarte','y sentirte cerquita.'],[video(4),'En lo bonito de compartir','un momento sin necesitar nada más.'],[video(5),'En las sonrisas que quedan','incluso cuando el video se termina.'],[11,'Quiero que nuestras manos juntas','también signifiquen confianza y respeto.'],[olas,'Y que nunca nos falten palabras','para decirnos lo que sentimos.']]),
 ep('Las mañanas que nos esperan','Deseos para seguir viajando, acompañarnos y construir nuestros próximos capítulos.',1,[
  [9,'Me ilusiona pensar en nuevos viajes.','Elegir juntos el siguiente destino.'],[10,'Seguir teniendo tiempo para nosotros,','sin dejar que las prisas se lo lleven todo.'],[11,'Acompañar tus metas','y contarte también las mías.'],[video(7),'Construir el futuro que deseemos,','con acuerdos y pasos de los dos.'],[video(8),'Celebrarte muchas veces más,','con detalles que nazcan del corazón.'],['horizonte','Lo que viene todavía lo escribimos juntos.','Y quiero escribirlo con amor. — Marco']])
]};
c.temporadas.splice(0,c.temporadas.length,...films,serie);
c.extras=[{titulo:'Nuestro primer viaje',img:foto(1),texto:'Ese primer viaje juntos ya tiene un lugar en nuestra historia. Volver a esta foto es volver al mar y a tu abrazo.'},{titulo:'Nuestra fecha',img:foto(2),texto:'9 de abril de 2025. Una fecha nuestra para volver a recordar todo lo que significa compartir esta historia.'},{titulo:'La pregunta más grande',img:video(7).poster,texto:'El recuerdo de cuando te pedí matrimonio. Un momento que hoy quiero volver a mirar contigo.'},{titulo:'Una celebración para ti',img:video(8).poster,texto:'En tu primer cumpleaños te llevé mariachi. Esta escena guarda ese detalle y las ganas de hacerte sentir amada.'}];
const carta=[
 'Itzel:',
 'Quise hacerte este regalo para detener por un momento las prisas y volver a mirar nuestra historia contigo. El 9 de abril de 2025 es una fecha muy especial para nosotros. Hoy quiero acompañarla con algo más que un mensaje: con nuestros recuerdos, las canciones que elegí para ti y las palabras que a veces no digo con toda la calma que merecen.',
 'Vuelvo a nuestro primer viaje juntos y a esa foto en el mar. Te tengo entre mis brazos y pienso en lo bonito que es compartir un lugar contigo. No necesito ponerle un nombre al destino para saber lo que significa para mí: es uno de esos recuerdos a los que quiero regresar cada vez que necesite sonreír.',
 'Después están los abrazos, las fotos de los dos, los videos y las celebraciones. Algunas escenas duran apenas unos segundos, pero lo que me hacen sentir dura mucho más. Me gusta reconocernos en ellas. Me gusta que existan esas pequeñas pruebas de que estuvimos ahí, compartiendo algo que ahora ya es parte de nosotros.',
 'Gracias, Itzel, por los momentos que hemos compartido. Por estar en estas imágenes y en esta historia que quiero cuidar. Quisiera que mi agradecimiento también se note fuera de esta pantalla: al escucharte con atención, al hacer tiempo para nosotros y al recordar que los detalles sencillos también son una forma de decir te amo.',
 'Hay un video que guarda el momento en que te pedí matrimonio. Volver a él me recuerda lo grande que puede sentirse una pregunta cuando uno imagina compartir el futuro con alguien. No quiero dejar todo el amor en un solo instante. Quiero que también viva en las conversaciones de cada día, en los acuerdos y en las acciones con las que vamos construyendo lo nuestro.',
 'También está tu primer cumpleaños, cuando te llevé mariachi. Me gusta que ese recuerdo tenga música. Quería celebrarte y hoy vuelvo a sentir esas ganas: buscar maneras de hacerte sonreír, sorprenderte con cariño y recordarte lo especial que eres para mí. Ojalá siempre encuentre tiempo y palabras para hacértelo sentir.',
 'Para lo que viene tengo deseos que me ilusionan: seguir viajando juntos, conocer nuevos lugares, crear más recuerdos y encontrar alegría también en los días tranquilos. Quiero acompañarte en las metas que tú elijas, compartirte las mías y descubrir cuáles queremos construir entre los dos. Paso a paso, con respeto y con ganas de escucharnos.',
 'Mi deseo para nosotros es cuidar la confianza, hablar de lo que sentimos y no dejar para después las cosas importantes. Quiero seguir aprendiendo a amarte de una manera que también se sienta en lo cotidiano. Que un abrazo, una pregunta sobre tu día o un momento de atención te recuerden que me importas.',
 'Estas películas terminan, pero lo que siento por ti no cabe en sus últimos segundos. Gracias por cada recuerdo que hoy podemos volver a mirar. Gracias por esta historia que lleva nuestros nombres. Quiero seguir eligiéndote y seguir haciendo espacio para todo lo bonito que aún podamos vivir.',
 'Te amo, Itzel.\nCon todo mi amor,\nMarco Aguirre'
].join('\n\n');
Object.assign(c.final,{titulo:'Itzel, quiero seguir contigo',imagen:portada(11),sinopsis:'Una carta de Marco para ti y cinco preguntas para seguir escribiendo nuestra historia.',preguntas:['¿Qué recuerdo te emocionó más al ver nuestras películas?','¿Qué es lo que más te gusta de nuestra historia?','¿Qué sentiste al volver a mirar la pedida y el cumpleaños con mariachi?','¿Qué viaje o sueño te gustaría que planeáramos juntos?','¿Qué te gustaría decirme para nuestro siguiente capítulo?'],carta:()=>carta});
c.creditos=[['Protagonistas','Marco & Itzel'],['Con todo mi amor','Marco Aguirre'],['Nuestra fecha','9 de abril de 2025'],['Un recuerdo','Nuestro primer viaje juntos'],['Una pregunta','Cuando te pedí matrimonio'],['Una celebración','Tu primer cumpleaños con mariachi'],['Banda sonora',tracks.map(t=>t.titulo).join(' · ')],['Paisajes y detalles','Escenas de ambiente · Pexels'],['Lo que viene','Seguir eligiéndonos'],['','Te amo, Itzel. ♡']];
c.postCreditos={imagen:foto(11),etiqueta:'NUESTRA HISTORIA CONTINÚA',texto:'Itzel, todavía nos quedan muchas escenas por vivir…',anuncio:'Contigo, otra vez',subtitulo:'Más recuerdos, más abrazos y un futuro que elijamos juntos.',sorpresa:'Mi deseo es seguir haciendo espacio para nosotros. Te amo. — Marco'};
// Capítulo añadido a pedido de Marco: gratitud por su hija, sin retirar escenas previas.
const nuevaFoto=n=>`assets/fotos/bebe-${String(n).padStart(2,'0')}.webp`;
const nuevoVideo={img:'assets/video/bebe-01.mp4',poster:'assets/fotos/bebe-video-01.webp'};
c.temporadas[3].episodios[0].escenas.push(
 scene({img:nuevaFoto(1),poster:nuevaFoto(1)},'Itzel, gracias por la bebé que me diste.','Verlas juntas es un regalo inmenso para mí.'),
 scene({img:nuevaFoto(2),poster:nuevaFoto(2)},'Nuestra hija también llena de amor','los momentos que compartimos.'),
 scene({img:nuevaFoto(3),poster:nuevaFoto(3)},'Su carita dormida me recuerda','todo lo hermoso que estamos viviendo.'),
 scene({img:nuevaFoto(4),poster:nuevaFoto(4)},'Gracias por traerla a nuestras vidas.','Quiero cuidar y agradecer este regalo cada día.'),
 scene({img:nuevaFoto(5),poster:nuevaFoto(5)},'Verte con ella me conmueve, Itzel.','Las amo con todo mi corazón.'),
 scene({img:nuevaFoto(6),poster:nuevaFoto(6)},'Nuestra bebé, entre tus brazos y los míos.','Una nueva parte de nuestra historia.'),
 scene(nuevoVideo,'Y este video guarda un instante más','de nuestra pequeña. Gracias por ella. — Marco')
);
c.temporadas[4].episodios[0].escenas.push(
 scene({img:nuevaFoto(1),poster:nuevaFoto(1)},'Hoy quiero darte las gracias también','por nuestra bebé, Itzel.'),
 scene({img:nuevaFoto(5),poster:nuevaFoto(5)},'Verlas juntas llena de ternura','cada parte de nuestra historia.'),
 scene(nuevoVideo,'Gracias por la hija que me diste.','Las amo y quiero estar presente para ustedes. — Marco')
);
c.temporadas[4].episodios[2].escenas.push(
 scene({img:nuevaFoto(6),poster:nuevaFoto(6)},'Entre mis sueños para lo que viene','está acompañarlas a las dos con amor.'),
 scene({img:nuevaFoto(3),poster:nuevaFoto(3)},'Cuidar de nuestra bebé','y seguir construyendo nuestra familia contigo.')
);
c.extras.push({titulo:'Gracias por nuestra bebé',img:nuevaFoto(1),texto:'Itzel, gracias por la bebé que me diste. Estas fotos y este video guardan una parte nueva y preciosa de nuestra historia.'});
const cartaAnterior=c.final.carta;
c.final.carta=()=>cartaAnterior()+'\n\nItzel, quiero darte gracias por nuestra bebé. Al ver estas fotos de ustedes juntas y mirar su carita, siento una ternura que me cuesta explicar. Gracias por la hija que me diste y por todo el amor que hoy llena nuestra historia. Quiero estar presente para las dos, cuidarlas y acompañarlas cada día. Las amo con todo mi corazón. — Marco';
c.creditos.push(['Nuestra hija','Gracias por nuestra bebé, Itzel']);

})();
