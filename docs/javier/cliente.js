/* Javier · Nuestro capítulo ($79) · Dedicatoria sin datos biográficos inventados. */
(() => {
 const c=window.TDN, B='Javier';
 const foto=n=>`assets/fotos/foto-${String(n).padStart(2,'0')}.webp`;
 const portada=n=>`assets/fotos/portada-${String(n).padStart(2,'0')}.webp`;
 const ambiente=n=>`assets/ambiente/${n}.webp`;
 const atardecer={img:'assets/ambiente/atardecer.mp4',poster:ambiente('atardecer')};
 const olas={img:'assets/ambiente/olas.mp4',poster:ambiente('olas')};
 const video=n=>({img:`assets/video/momento-0${n}.mp4`,poster:`assets/video/momento-0${n}.webp`});
 const tracks=[['Atrevida — Grupo Niche','atrevida'],['Todo Lo Fue — Lenin Ramirez','todo-lo-fue'],['Un Alto En El Camino — Grupo Niche','un-alto-en-el-camino'],['Hermoso Cariño — Vicente Fernández','hermoso-carino'],['Si Nos Dejan — Vicente Fernández','si-nos-dejan']].map(([titulo,slug])=>({titulo,src:`assets/audio/${slug}.mp3`}));
 Object.assign(c.pareja,{nombreA:'Con cariño',nombreB:B,nombreCompletoA:'Con cariño',nombreCompletoB:B,apodos:[B],apodo:B,fechaInicio:'',anioInicio:'',anios:0,aniosManual:0,fechaCodigo:'',ciudad:'',primeraCita:'',cancion:tracks[3].titulo,artista:'Vicente Fernández',viajes:[],dificiles:[],anecdota:'',culpableAnecdota:2,gustosB:[],suenos:['Compartir más momentos bonitos','Cuidar lo que nos hace bien','Encontrar nuevos motivos para sonreír'],mensajeFinal:'Javier, deseo que esta dedicatoria te recuerde cuánto cariño puede caber en los detalles. Que nunca te falten motivos para sonreír ni ilusión para lo que viene.'});
 Object.assign(c.fotos,{hero:'assets/fotos/hero.webp',perfilB:foto(4),perfilPareja:foto(5),t0:foto(1),t1:foto(5),t2:foto(10),t3:foto(16),t4:foto(22),t5:foto(28),t6:foto(12),t7:foto(24),final:portada(10),puzzle:foto(1),puzzle2:foto(5),postCreditos:foto(28)});
 Object.assign(c.media,{intro:'assets/audio/intro.mp3',temporadas:[tracks[3],tracks[0],tracks[2],tracks[4],tracks[1]].map(t=>t.src),canciones:[tracks[3],tracks[0],tracks[2],tracks[4],tracks[1]].map(t=>t.titulo),musica:'',videoFinal:'assets/video/para-javier.mp4',audioRemitente:''});
 Object.assign(c.acceso,{demo:false,cualquierClave:false,password:'384dac3368de6f658d7bc66e8fd4c8206b91c17a9084498948c7dd6e44d4a055',pistaPassword:'Tu nombre, Javier.',estreno:''});
 Object.assign(c.notificacion,{whatsapp:'525568669110',email:'',endpoint:''});
 Object.assign(c.sitio,{titulo:'Javier, lo bonito de tenerte',url:'https://streaming-us-2.rotfstudio.com/javier/',coincidencia:100,clasificacion:'TP',clasificacionTexto:'Un regalo hecho con cariño',heroTag:'EXCLUSIVO PARA JAVIER',heroTop:'Hoy el protagonista eres tú',sinopsis:'Hay personas que merecen una pausa, una canción y unas palabras bonitas. Javier, este espacio reúne tus imágenes, cinco canciones y todo el cariño de una dedicatoria preparada para ti.',estrenoTexto:'4 películas y 1 serie originales para ti',generos:['Cariño','Gratitud','Nuevos sueños'],filaRecomendada:'Historias para regalarte una sonrisa'});
 const scene=(m,texto)=>typeof m==='number'?{img:foto(m),poster:foto(m),texto}:typeof m==='string'?{img:ambiente(m),poster:ambiente(m),texto}:{...m,texto};
 const scenes=rows=>rows.map(([m,...t])=>scene(m,t));
 const film=(num,titulo,n,track,sinopsis,rows)=>({num,tipo:'pelicula',titulo,anio:2026,clasificacion:'TP',imagen:portada(n),musica:track.src,cancion:track.titulo,top10:num===0,sinopsis,creditos:[['Para',B],['Una dedicatoria','Hecha con cariño'],['Banda sonora',track.titulo]],episodios:[{titulo,duracion:88,descripcion:sinopsis,escenas:scenes(rows),interaccion:null,recompensa:''}]});
 const films=[
  film(0,'Lo bonito de tenerte',1,tracks[3],'Una pausa para decirte algo sencillo y valioso: Javier, hay cariño para ti en cada detalle de este regalo.',[
   [1,'Javier, este momento es para ti.','Sin prisa. Con mucho cariño.'],
   [2,'A veces una canción dice','lo que cuesta poner en palabras.'],
   [3,'Y una imagen nos invita','a mirar con un poco más de ternura.'],
   ['cielo','Hoy quiero regalarte eso:','una pausa que te haga sonreír.'],
   [4,'Que sientas el cariño','con el que fue pensado cada detalle.'],
   [5,'Tu presencia tiene valor.','También en los días más sencillos.'],
   [video(1),'Hay momentos que merecen','volver a mirarse con calma.'],
   [6,'Ojalá estas imágenes te acerquen','a todo lo que te hace bien.'],
   [atardecer,'Y que esta música te acompañe','como un abrazo que se queda.'],
   [7,'Javier, disfruta tu película.','Hoy el protagonista eres tú.']]),
  film(1,'Una razón para sonreír',8,tracks[0],'La alegría de los pequeños detalles y las ganas de seguir encontrando momentos que hagan bien.',[
   [8,'Hay días que piden música.','Y otros, una razón para sonreír.'],
   [9,'Que este sea uno de esos regalos','que alegran un ratito el corazón.'],
   [10,'No todo lo bonito necesita','una fecha señalada.'],
   [11,'El cariño también se celebra','en un día cualquiera.'],
   [olas,'Como una canción que empieza','y de pronto cambia el ánimo.'],
   [12,'Como mirar una fotografía','y encontrar algo que quieres cuidar.'],
   [13,'Javier, deseo para ti','muchas alegrías de esas sencillas.'],
   [14,'De las que se comparten','y hacen más ligero el camino.'],
   ['horizonte','Que nunca falte espacio','para disfrutar lo que llega.'],
   [video(2),'Y que siempre haya un motivo','para volver a sonreír.']]),
  film(2,'Gracias por estar aquí',15,tracks[2],'Un alto en el camino para expresar cariño, gratitud y buenos deseos, sin dejar lo importante para después.',[
   [15,'Hagamos un alto en el camino.','Solo un momento, Javier.'],
   ['horizonte','A veces vamos tan deprisa','que olvidamos decir lo que sentimos.'],
   [16,'Hoy quiero dejar aquí','unas palabras de agradecimiento.'],
   [17,'Gracias por darle un lugar','a este regalo y a su intención.'],
   [18,'Gracias por estar aquí,','por detenerte a mirar y escuchar.'],
   [atardecer,'Ojalá el cariño encuentre siempre','la manera de llegar hasta ti.'],
   [19,'Y que sepas reconocerlo','también en los detalles pequeños.'],
   [20,'No hacen falta palabras perfectas','cuando el deseo es sincero.'],
   [21,'Quiero que te vaya bonito.','Que haya calma y alegría para ti.'],
   [olas,'Javier, que este momento','te deje una sensación bonita.']]),
  film(3,'Lo bonito que viene',22,tracks[4],'Deseos para el futuro: sueños propios, momentos compartidos y tiempo para cuidar lo que importa.',[
   [22,'Todavía hay páginas en blanco.','Eso también puede ser hermoso.'],
   [23,'Quiero imaginar para ti','un futuro con motivos para ilusionarte.'],
   [24,'Que tus metas encuentren','pasos pequeños y constantes.'],
   ['cielo','Que tengas paciencia contigo','mientras descubres tu camino.'],
   [25,'Ojalá haya más tiempo','para compartir cosas que hagan bien.'],
   [26,'Más conversaciones con calma,','más música, más sonrisas.'],
   [video(1),'Que nunca te falten ganas','de crear recuerdos nuevos.'],
   [27,'Y que lo que venga','te encuentre rodeado de cariño.'],
   [atardecer,'Sin prometer un destino escrito:','con ilusión por lo que puede llegar.'],
   [28,'Javier, que lo mejor','siga teniendo espacio en tu historia.']])
 ];
 const ep=(titulo,descripcion,track,rows)=>({titulo,descripcion,duracion:66,musica:track.src,cancion:track.titulo,escenas:scenes(rows),interaccion:null,recompensa:''});
 const serie={num:4,tipo:'serie',titulo:'Pequeñas cosas, mucho cariño',anio:2026,clasificacion:'TP',imagen:portada(10),musica:tracks[1].src,cancion:tracks[1].titulo,sinopsis:'Tres capítulos para mirar con cariño, agradecer el presente e imaginar lo que viene.',creditos:[['Para',B],['Tres capítulos','Cariño, gratitud e ilusión']],episodios:[
  ep('Lo que vale la pena cuidar','El cariño también vive en la atención y los detalles.',tracks[1],[
   [3,'Hay cosas que valen la pena cuidar.','Los detalles son una de ellas.'],
   [7,'La atención que ponemos','en hacer sentir bien a alguien.'],
   [11,'El tiempo para escuchar','una canción de principio a fin.'],
   [video(2),'Una imagen que decidimos guardar.','Una sonrisa que queremos compartir.'],
   ['cielo','Ojalá esta dedicatoria te recuerde','que mereces cariño y tiempo.'],
   [15,'Javier, que lo bonito','tenga siempre un lugar en tus días.']]),
  ep('Un momento de calma','Un respiro para disfrutar y recibir unas palabras bonitas.',tracks[3],[
   [18,'No tienes que correr ahora.','Este capítulo puede esperar contigo.'],
   [20,'Respira. Mira estas imágenes.','Deja que suene la música.'],
   [atardecer,'A veces una pausa pequeña','hace mucho bien.'],
   [22,'Que encuentres tranquilidad','para disfrutar el presente.'],
   [25,'Que recibas con alegría','lo que nace del cariño.'],
   [28,'Este ratito también es un regalo.','Disfrútalo, Javier.']]),
  ep('Más motivos para seguir','Buenos deseos para tus metas y para los próximos capítulos.',tracks[4],[
   [2,'Hay sueños que empiezan','con una idea pequeña.'],
   [9,'Deseo que tengas ánimo','para darles su oportunidad.'],
   ['horizonte','Que puedas avanzar a tu ritmo','sin olvidar lo que te hace bien.'],
   [16,'Ojalá vengan más momentos','que quieras guardar en imágenes.'],
   [video(1),'Más canciones que te alegren','y más historias por compartir.'],
   [26,'Javier, el siguiente capítulo','todavía tiene mucho por contar.']])
 ]};
 c.temporadas.splice(0,c.temporadas.length,...films,serie);
 c.extras=[{titulo:'Un regalo para Javier',img:foto(1),texto:'Una dedicatoria hecha con tus fotografías, tus videos y cinco canciones para regalarte un momento bonito.'},{titulo:'Palabras que abrigan',img:foto(10),texto:'Que nunca te falten cariño, calma y una razón para sonreír.'},{titulo:'Gracias por este momento',img:foto(18),texto:'Hay detalles que nacen de una intención sencilla: hacerte sentir especial.'},{titulo:'Lo que viene',img:foto(28),texto:'Deseos de alegría, nuevas metas y momentos que valga la pena compartir.'}];
 const carta=['Javier:','Este regalo nace de una idea sencilla: dedicarte tiempo y reunir unas palabras, unas imágenes y unas canciones que te hagan sentir cariño. No hace falta esperar una fecha especial para desearte algo bonito.','Quiero que sepas que mereces detalles que te alegren, conversaciones que te den calma y momentos en los que puedas disfrutar sin prisa. Ojalá encuentres aquí un poquito de todo eso.','Gracias por detenerte a recibir esta dedicatoria. A veces dejamos las palabras bonitas para después; hoy prefiero que tengan su propio espacio, acompañadas de música y de las imágenes que forman parte de este regalo.','Deseo que tus metas encuentren camino, que tengas paciencia para avanzar a tu ritmo y que la ilusión siga acompañándote. Que también haya tiempo para descansar, compartir y cuidar aquello que te hace bien.','Ojalá vengan más motivos para sonreír, más canciones que quieras escuchar y más momentos que quieras guardar. Son deseos de corazón para ti, Javier.','Que este no sea solo un enlace que se abre y se cierra, sino un lugar al que puedas volver cuando quieras recibir unas palabras bonitas.','Con mucho cariño.'].join('\n\n');
 Object.assign(c.final,{titulo:'Javier, estas palabras son para ti',imagen:portada(10),sinopsis:'Una carta con cariño y cinco preguntas para ponerle tus propias palabras a este regalo.',preguntas:['¿Qué sentiste al recibir esta dedicatoria?','¿Qué imagen de este regalo te gustó más?','¿Cuál de estas canciones te gustaría volver a escuchar?','¿Qué sueño o meta te ilusiona en este momento?','¿Qué palabras te gustaría compartir con quien te dedicó este regalo?'],carta:()=>carta});
 c.creditos=[['Para',B],['Hecho con','Cariño, gratitud e ilusión'],['Las imágenes','Tus fotografías y videos'],['Banda sonora',tracks.map(t=>t.titulo).join(' · ')],['Imágenes de ambiente','Paisajes simbólicos de Pexels'],['','Que nunca te falten motivos para sonreír.']];
 c.postCreditos={imagen:foto(28),etiqueta:'UN ÚLTIMO DETALLE',texto:'Javier, hay cariño esperándote cada vez que vuelvas.',anuncio:'Tu historia sigue…',subtitulo:'Que lo que venga te traiga alegría y momentos bonitos.',sorpresa:'Este regalo siempre tendrá un lugar para ti.'};
})();
