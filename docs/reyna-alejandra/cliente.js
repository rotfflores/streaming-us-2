/* Regalo independiente de Reyna para Alejandra. Sin fechas o biografía inferidas. */
(() => {
 const c=window.TDN,A='Reyna',B='Alejandra',nombre='Alejandra Rodríguez conde';
 const foto=n=>`assets/fotos/foto-${String(n).padStart(2,'0')}.webp`;
 const portada=n=>`assets/fotos/portada-${String(n).padStart(2,'0')}.webp`;
 const ambiente=n=>`assets/ambiente/${n}.webp`;
 const sunset={img:'assets/ambiente/atardecer.mp4',poster:ambiente('atardecer')};
 const olas={img:'assets/ambiente/olas.mp4',poster:ambiente('olas')};
 const recuerdo1={img:'assets/video/recuerdo-01.mp4',poster:'assets/fotos/video-01.webp'};
 const recuerdo2={img:'assets/video/recuerdo-02.mp4',poster:'assets/fotos/video-02.webp'};
 const tracks=[['Vibra Perfecta — Julión Álvarez y su Norteño Banda','vibra-perfecta'],['Me Hace Tanto Bien — Yuridia y Edén Muñoz','me-hace-tanto-bien'],['Regalo de Dios — Julión Álvarez y su Norteño Banda','regalo-de-dios']].map(([titulo,slug])=>({titulo,src:`assets/audio/${slug}.mp3`}));
 Object.assign(c.pareja,{nombreA:A,nombreB:B,nombreCompletoA:A,nombreCompletoB:nombre,apodos:[B],apodo:B,fechaInicio:'',anioInicio:'',anios:0,aniosManual:0,fechaCodigo:'',ciudad:'',primeraCita:'',cancion:tracks[0].titulo,artista:'Julión Álvarez y su Norteño Banda',viajes:[],dificiles:[],anecdota:'',culpableAnecdota:2,gustosB:[],suenos:['Compartir más momentos con calma','Darnos ánimo para nuestras metas','Cuidar los detalles y la compañía'],mensajeFinal:'Alejandra, este regalo es una forma de decirte que te quiero y de desearte cosas bonitas. Con cariño, Reyna.'});
 Object.assign(c.fotos,{hero:'assets/fotos/hero.webp',perfilB:foto(1),perfilPareja:foto(2),t0:foto(1),t1:foto(4),t2:foto(7),t3:foto(8),t4:foto(11),t5:foto(12),t6:foto(15),t7:foto(16),final:portada(15),puzzle:foto(2),puzzle2:foto(8),postCreditos:foto(15)});
 Object.assign(c.media,{intro:'assets/audio/intro.mp3',temporadas:tracks.map(t=>t.src),canciones:tracks.map(t=>t.titulo),musica:'',videoFinal:'assets/video/para-alejandra-con-videos.mp4',audioRemitente:''});
 Object.assign(c.acceso,{demo:false,password:'alejandra',pistaPassword:'Tu primer nombre, en minúsculas.',estreno:''});
 Object.assign(c.notificacion,{whatsapp:'525628407234',email:'',endpoint:''});
 Object.assign(c.sitio,{url:'https://streaming-us-2.rotfstudio.com/reyna-alejandra/index.html?compartir=1',coincidencia:100,clasificacion:'TP',clasificacionTexto:'Un regalo de cariño',heroTag:'SOLO PARA ALEJANDRA',heroTop:'Una dedicatoria de Reyna',sinopsis:'Alejandra Rodríguez conde, hoy la protagonista eres tú. Fotos, canciones y palabras para recordarte cuánto te quiero. Cuatro películas y una serie hechas para regalarte un momento bonito.',generos:['Para ti','Con cariño','Momentos que guardo'],filaRecomendada:'Un detalle para alegrarte el día'});
 const scene=(m,texto)=>typeof m==='number'?{img:foto(m),poster:foto(m),texto}:typeof m==='string'?{img:ambiente(m),poster:ambiente(m),texto}:{...m,texto};
 const scenes=rows=>rows.map(([m,...t])=>scene(m,t));
 const film=(num,titulo,n,track,sinopsis,rows)=>({num,tipo:'pelicula',titulo,anio:2026,clasificacion:'TP',imagen:portada(n),musica:track.src,cancion:track.titulo,top10:num===0,sinopsis,creditos:[['Para',nombre],['Con cariño',A],['Un regalo','Para alegrarte el día'],['Banda sonora',track.titulo]],episodios:[{titulo,duracion:88,descripcion:sinopsis,escenas:scenes(rows),interaccion:null,recompensa:''}]});
 const films=[
 film(0,'Qué bonito coincidir',2,{...tracks[0],src:'assets/audio/vibra-perfecta-entrada-limpia.mp3'},'Hay personas a quienes queremos dedicarles algo especial. Alejandra, estas imágenes y palabras son mi manera de hacerlo.',[
 [1,'Alejandra, este momento es para ti.','Quiero regalarte una sonrisa.'],
 [2,'Entre tantas cosas de cada día,','hoy quiero detenerme a decirte algo.'],
 ['cielo','Te quiero.','Y me alegra poder expresártelo así.'],
 [3,'Hay fotos que invitan','a quedarse un ratito mirando.'],
 [4,'Estas las elegí para acompañar','unas palabras con mucho cariño.'],
 [recuerdo1,'También quería guardar estas risas.','Un momento para volver a sonreír.'],
 [5,'No hace falta una fecha especial','para tener un detalle contigo.'],
 [6,'Ni una ocasión enorme','para decir que alguien nos importa.'],
 [sunset,'Ojalá, mientras ves esto,','sientas cerca mi cariño.'],
 [7,'Que esta canción y estas imágenes','te regalen un momento bonito.'],
 [8,'Qué bonito poder dedicarte esto.','Con cariño, Reyna.']]),
 film(1,'Gracias por ser tú',5,tracks[1],'Una pausa para agradecer tu presencia y celebrar que seas tú, sin pedirte que cambies para merecer cariño.',[
 [5,'Hoy quiero decirte gracias, Alejandra.','Por ser parte de mi vida.'],
 [7,'Por ser tú,','con tu forma de mirar el mundo.'],
 ['rosas','Quiero que este detalle te recuerde','que eres alguien muy especial para mí.'],
 [8,'No necesitas hacer algo extraordinario','para merecer palabras bonitas.'],
 [9,'Mereces cariño en los días alegres','y también en los que cuestan más.'],
 [10,'Mereces tiempo para respirar,','para descansar y sentirte bien.'],
 [recuerdo2,'Hay detalles que alegran el día.','Como volver a mirar este video.'],
 [olas,'Deseo que encuentres compañía','que te escuche con respeto.'],
 [11,'Y que nunca te falten motivos','para sonreír con ganas.'],
 [12,'Gracias por estar en estas fotos','y en esta dedicatoria.'],
 [15,'Este regalo lleva tu nombre','y todo mi cariño. — Reyna']]),
 film(2,'Lo bonito de compartir',8,tracks[2],'Fotos que acompañan un deseo sencillo: seguir encontrando tiempo para compartir, conversar y crear nuevos recuerdos.',[
 [8,'Lo bonito de compartir','también está en lo sencillo.'],
 [11,'En hacer un espacio','para escuchar cómo estuvo el día.'],
 [12,'En una conversación tranquila,','sin tener que mirar el reloj.'],
 ['horizonte','En tener ganas de estar presentes','y disfrutar la compañía.'],
 [13,'Quiero que haya más momentos','que nos dé gusto recordar.'],
 [14,'Más razones para reír,','más tiempo para conversar.'],
 [recuerdo1,'Estas risas también tienen','su lugar en este regalo.'],
 [15,'Más pequeños detalles','que digan: me importas.'],
 [sunset,'No sé qué traerá el mañana.','Hoy te deseo cosas bonitas.'],
 [16,'Y me ilusiona que podamos','seguir compartiendo buenos momentos.'],
 [2,'Sin prisa, con cariño','y con ganas de estar bien.']]),
 film(3,'Que la vida te abrace',15,tracks[0],'Buenos deseos para Alejandra: tranquilidad, ánimo para sus metas y espacio para disfrutar de lo que la hace feliz.',[
 [15,'Alejandra, deseo que la vida','te regale días de mucha calma.'],
 [16,'Que tengas espacio para tus sueños','y tiempo para disfrutarlos.'],
 ['cielo','Que puedas avanzar a tu ritmo,','sin compararte con nadie.'],
 [1,'Que cada paso, por pequeño que sea,','te acerque a lo que tú deseas.'],
 [4,'Quiero darte ánimo','para lo que decidas intentar.'],
 [6,'Que no te falten descanso,','compañía y motivos para reír.'],
 [recuerdo2,'Ojalá este recuerdo te regale','otra sonrisa hoy.'],
 [olas,'Que puedas pedir apoyo','cuando lo necesites.'],
 [7,'Que reconozcas lo valiosa que eres,','también en los días de duda.'],
 [13,'Y que este detalle te recuerde','que te tengo mucho cariño.'],
 [15,'Que la vida te abrace bonito.','Con cariño, Reyna.']])];
 const ep=(titulo,descripcion,track,rows)=>({titulo,descripcion,duracion:66,musica:track.src,cancion:track.titulo,escenas:scenes(rows),interaccion:null,recompensa:''});
 const serie={num:4,tipo:'serie',titulo:'Todavía hay cosas bonitas',anio:2026,clasificacion:'TP',imagen:portada(4),musica:tracks[1].src,cancion:tracks[1].titulo,sinopsis:'Tres capítulos con palabras de cariño, gratitud y buenos deseos para lo que viene.',creditos:[['Para',nombre],['Con cariño',A]],episodios:[
 ep('Un momento para ti','Una pausa entre las prisas para recordarte que mereces cariño y calma.',tracks[1],[
 [3,'Por un momento,','deja las prisas afuera.'],[6,'Este pequeño espacio','lo preparé pensando en ti.'],['rosas','Quiero que te sientas apreciada,','sin tener que demostrar nada.'],[recuerdo1,'Hay momentos que dan ganas','de volver a mirar.'],[9,'Que puedas disfrutar la música','y quedarte con las palabras bonitas.'],[10,'Ojalá esta pausa te acompañe','con una sonrisa.'],[15,'Te quiero, Alejandra.','Eso es lo que hoy quería decirte.']]),
 ep('Detalles que quiero cuidar','Deseos sencillos para compartir tiempo, escucharnos y acompañarnos con respeto.',tracks[2],[
 [1,'Quiero cuidar los detalles.','Esos que nacen de poner atención.'],[7,'Hacer tiempo para escuchar,','para preguntar y conversar.'],[recuerdo2,'Que sigamos encontrando','motivos para sonreír.'],[12,'Tener presente que el cariño','también se expresa con acciones.'],[sunset,'Que podamos compartir','con confianza y respeto.'],[14,'Y que nunca se vuelva costumbre','dejar para después lo bonito.'],[16,'Esta dedicatoria es un detalle.','El cariño con que va es enorme.']]),
 ep('Lo que deseo para mañana','Ánimo para tus metas y ganas de crear nuevos recuerdos, paso a paso.',tracks[0],[
 [4,'Para mañana te deseo ilusión.','De esa que da ganas de empezar.'],[8,'Que encuentres tus propias metas','y disfrutes cada pequeño avance.'],['horizonte','Que podamos darnos ánimo','sin imponer un camino.'],[11,'Me gustaría seguir compartiendo','momentos que nos hagan bien.'],[recuerdo1,'Más videos, más risas,','más momentos para guardar.'],[13,'Y guardar nuevas fotos,','nuevas risas y nuevas conversaciones.'],[2,'Todavía hay cosas bonitas por vivir.','Con mucho cariño, Reyna.']])
 ]};
 c.temporadas.splice(0,c.temporadas.length,...films,serie);
 c.extras=[{titulo:'Un detalle con tu nombre',img:foto(1),texto:'Alejandra Rodríguez conde: estas fotos, canciones y palabras son una dedicatoria de Reyna para ti.'},{titulo:'Sin esperar una fecha',img:foto(4),texto:'No hace falta un aniversario para regalarte un momento de cariño. Hoy simplemente quise tener este detalle contigo.'},{titulo:'Fotos para volver a mirar',img:foto(8),texto:'Una selección de imágenes compartidas para acompañar lo que quiero decirte: te quiero y deseo que estés bien.'},{titulo:'Mis buenos deseos',img:foto(15),texto:'Que encuentres calma, compañía y ánimo para las metas que tú elijas. Que haya muchos momentos bonitos por delante.'}];
 const carta=[
 'Alejandra:',
 'Quise preparar este regalo para ti porque a veces un detalle puede decir algo que entre las prisas dejamos pendiente: te quiero y me importa que estés bien. Hoy quería que tuvieras un momento para escuchar música, mirar estas fotos y recibir unas palabras bonitas.',
 'No hace falta una fecha especial. A veces basta con pensar en alguien y tener ganas de alegrarle el día. Eso es lo que hay detrás de estas películas: un gesto de cariño, hecho para ti y con tu nombre.',
 'Gracias por formar parte de mi vida. Deseo que al recorrer estas imágenes sientas el cariño con el que elegí acompañarlas. Ojalá encuentres una frase que quieras guardar y una canción que te deje sonriendo.',
 'Quiero que recuerdes que mereces respeto, tranquilidad y compañía. Que puedes descansar sin sentir que tienes que resolverlo todo. Que tus días difíciles también merecen ternura, y que no necesitas tener todas las respuestas para seguir adelante.',
 'Para lo que viene, te deseo ánimo para tus metas, sean las que sean. Que puedas elegir tu propio camino y avanzar a tu ritmo. Que cada paso te acerque a algo que te haga bien, y que sepas reconocer lo mucho que vale lo que vas logrando.',
 'Me gustaría que sigamos encontrando tiempo para compartir: conversar con calma, reír, tener detalles y crear nuevos momentos para recordar. Son deseos sencillos, pero creo que ahí caben muchas cosas bonitas.',
 'De mi parte, quiero cuidar las palabras y también los gestos. Que el cariño pueda sentirse en escuchar con atención, en dar ánimo y en hacer espacio para la compañía. Ojalá este regalo sea una pequeña muestra de esa intención.',
 'Alejandra, gracias por recibir estas palabras. Deseo que la vida te trate con cariño y que nunca te falten motivos para ilusionarte. Hoy mi detalle para ti es este: unas fotos, tres canciones y muchas ganas de regalarte una sonrisa.',
 'Con mucho cariño,\nReyna'
 ].join('\n\n');
 Object.assign(c.final,{titulo:'Alejandra, unas palabras para ti',imagen:portada(15),sinopsis:'Una carta de Reyna y un espacio para contar lo que sentiste.',preguntas:['¿Qué sentiste al ver este regalo?','¿Qué foto o momento te gustó más?','¿Qué canción te gustaría volver a escuchar?','¿Qué te gustaría que compartiéramos próximamente?','¿Qué meta te ilusiona y cómo te gustaría que te acompañara?'],carta:()=>carta});
 c.creditos=[['Para',nombre],['Con cariño',A],['El motivo','Regalarte una sonrisa'],['Banda sonora',tracks.map(t=>t.titulo).join(' · ')],['Un deseo','Que la vida te abrace bonito'],['','Todavía hay cosas bonitas por vivir ♡']];
 c.postCreditos={imagen:foto(15),etiqueta:'UNA ÚLTIMA DEDICATORIA',texto:'Alejandra, todavía queda algo por decir…',anuncio:'Te quiero mucho',subtitulo:'Que este pequeño detalle te acompañe con una sonrisa.',sorpresa:'Con todo mi cariño, Reyna. ♡'};
})();
