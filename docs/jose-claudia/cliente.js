/* Pedido exclusivo: Jose para Claudia. Casi veinte años juntos. */
(() => {
const c=window.TDN,A='Jose',B='Claudia';
const foto=n=>`assets/fotos/foto-${String(n).padStart(2,'0')}.webp`;
const portada=n=>`assets/fotos/portada-${String(n).padStart(2,'0')}.webp`;
const ambiente=n=>`assets/ambiente/${n}.webp`;
const sunset={img:'assets/ambiente/atardecer.mp4',poster:ambiente('atardecer')};
const olas={img:'assets/ambiente/olas.mp4',poster:ambiente('olas')};
const tracks=[['No Te Esperaba — Grupo Arriesgado','no-te-esperaba'],['Can’t Help Falling in Love — Elvis Presley','cant-help-falling-in-love'],['Just the Way You Are — Bruno Mars','just-the-way-you-are'],['You & I — One Direction','you-and-i'],['Lover — Taylor Swift','lover']].map(([titulo,slug])=>({titulo,src:`assets/audio/${slug}.mp3`}));
const historia='Gracias por estos casi 20 años que vamos a cumplir';
Object.assign(c.pareja,{nombreA:A,nombreB:B,nombreCompletoA:A,nombreCompletoB:B,apodos:[B,'mi amor'],apodo:B,fechaInicio:'',anioInicio:'',anios:0,aniosManual:0,fechaCodigo:'',ciudad:'',primeraCita:'',cancion:tracks[0].titulo,artista:'Grupo Arriesgado',viajes:[],dificiles:[],anecdota:'Casi veinte años de una historia que sigue escribiéndose.',culpableAnecdota:2,gustosB:[],suenos:['Seguir eligiéndonos cada día','Compartir más tiempo y nuevos recuerdos','Cuidar lo que hemos construido'],mensajeFinal:historia});
Object.assign(c.fotos,{hero:'assets/fotos/hero.webp',perfilB:foto(2),perfilPareja:foto(1),t0:foto(1),t1:foto(4),t2:foto(6),t3:foto(11),t4:foto(18),t5:foto(24),t6:foto(26),t7:foto(28),final:portada(1),puzzle:foto(1),puzzle2:foto(4),postCreditos:foto(1)});
Object.assign(c.media,{intro:'assets/audio/intro.mp3',temporadas:tracks.map(t=>t.src),canciones:tracks.map(t=>t.titulo),musica:'',videoFinal:'assets/video/para-claudia.mp4',audioRemitente:''});
Object.assign(c.acceso,{demo:false,password:'35f85825b9016fcc7818aca22298dc88a92ba6e4f029366ff8acbb3f823152d4',pistaPassword:'Tu nombre, mi amor.',estreno:''});
Object.assign(c.notificacion,{whatsapp:'524811152662',email:'',endpoint:''});
Object.assign(c.sitio,{titulo:'Casi 20 años contigo',url:'https://streaming-us-2.rotfstudio.com/jose-claudia/index.html?compartir=1',coincidencia:100,clasificacion:'TP',clasificacionTexto:'Una vida de recuerdos',heroTag:'EXCLUSIVO PARA CLAUDIA',heroTop:'Jose presenta · Casi 20 años contigo',sinopsis:'Claudia, gracias por estos casi 20 años que vamos a cumplir. Cuatro películas y una serie para celebrar lo vivido, agradecer tu compañía y soñar con todos los capítulos que todavía nos esperan.',generos:['Nuestra historia','Gratitud','Lo que viene'],filaRecomendada:'Una historia que seguiría eligiendo'});
const scene=(m,texto)=>typeof m==='number'?{img:foto(m),poster:foto(m),texto}:typeof m==='string'?{img:ambiente(m),poster:ambiente(m),texto}:{...m,texto};
const scenes=rows=>rows.map(([m,...t])=>scene(m,t));
const film=(num,titulo,n,track,sinopsis,rows)=>({num,tipo:'pelicula',titulo,anio:2026,clasificacion:'TP',imagen:portada(n),musica:track.src,cancion:track.titulo,top10:num===0,sinopsis,creditos:[['Para',B],['Con todo mi amor',A],['Nuestra historia','Casi veinte años juntos'],['Banda sonora',track.titulo]],episodios:[{titulo,duracion:88,descripcion:sinopsis,escenas:scenes(rows),interaccion:null,recompensa:''}]});
const films=[
film(0,'Casi 20 años contigo',1,tracks[0],'El mensaje de Jose para Claudia: un gracias que abraza casi veinte años de historia y las ganas de seguir juntos.',[
 [1,'Claudia, esta historia','lleva tu nombre y el mío.'],
 [4,'Gracias por estos casi 20 años','que vamos a cumplir.'],
 [5,'Lo escribo y me detengo a pensar','en todo lo que cabe en ese tiempo.'],
 [6,'En las fotografías que guardamos,','en las versiones de nosotros que sonríen en ellas.'],
 [7,'En lo bonito de poder mirar atrás','y encontrarte en tantos recuerdos.'],
 ['horizonte','Hay historias que merecen','contarse despacio y con el corazón.'],
 [8,'La nuestra es una de ellas.','Y hoy quería regalarte este momento.'],
 [9,'Un gracias por tu compañía,','por ser parte de mi vida.'],
 [sunset,'Casi veinte años después,','quiero seguir escribiendo contigo.'],
 [1,'Para ti, Claudia.','Con todo mi amor, Jose.']]),
film(1,'Las fotos que hablan de nosotros',10,tracks[1],'Una mirada a sus fotografías: instantes diferentes unidos por la misma historia, sin necesidad de ponerles fecha.',[
 [10,'Hay fotos que no necesitan','una explicación larga.'],
 [11,'Basta mirarlas para recordar','que ahí estuvimos, tú y yo.'],
 [12,'Cada imagen guarda','una pequeña parte de nuestro camino.'],
 [13,'A veces es una sonrisa,','a veces estar cerca de ti.'],
 [14,'A veces es solo un instante','que quisimos conservar.'],
 [15,'Me gusta vernos así:','siendo parte de la vida del otro.'],
 ['cielo','El tiempo sigue adelante,','pero estas imágenes nos dejan volver.'],
 [16,'A mirarnos con cariño,','a reconocer cuánto hemos compartido.'],
 [olas,'Quiero seguir reuniendo recuerdos','que un día miremos de la misma manera.'],
 [10,'Porque esta historia','también vive en lo que guardamos.']]),
film(2,'Todo lo que quiero agradecerte',18,tracks[2],'Palabras de gratitud por su compañía y por el valor de una historia que se acerca a veinte años.',[
 [17,'Hoy quiero decirte gracias','sin esperar una ocasión perfecta.'],
 [18,'Gracias por compartir conmigo','tantas páginas de tu vida.'],
 [19,'Por tener un lugar','en esta historia que hemos construido.'],
 [20,'Por los recuerdos que hoy','puedo mirar con tanto cariño.'],
 [21,'A veces una palabra sencilla','necesita todo el corazón para decirse.'],
 ['horizonte','La mía hoy es gracias.','Y lleva casi veinte años dentro.'],
 [22,'Quiero aprender a demostrártelo','también en los días comunes.'],
 [23,'Con más atención,','con más tiempo para nosotros.'],
 [sunset,'Que nunca dé por hecho','lo valioso de tenerte en mi vida.'],
 [18,'Gracias, Claudia.','Por formar parte de mi historia.']]),
film(3,'Los años que nos faltan',24,tracks[4],'Un deseo de Jose: seguir cuidando lo construido, hacer espacio para sus sueños y compartir nuevos recuerdos.',[
 [24,'Todavía quiero','muchos capítulos contigo.'],
 [25,'Más fotografías','y más motivos para sonreír.'],
 [26,'Más tiempo para escucharte','y saber qué sueñas hoy.'],
 [27,'Quiero que tus metas','tengan espacio en nuestro camino.'],
 ['cielo','Y que podamos hablar','de lo que queremos construir juntos.'],
 [28,'Sueño con seguir compartiendo','las cosas sencillas de la vida.'],
 [29,'Con buscar nuevos recuerdos','y disfrutar los que ya tenemos.'],
 [3,'Con aprender a cuidarnos','en cada etapa que venga.'],
 [olas,'Lo que sigue no está escrito.','Me ilusiona imaginarlo a tu lado.'],
 [1,'Casi veinte años contigo…','y tantas ganas de continuar.']])
];
const ep=(titulo,descripcion,track,rows)=>({titulo,descripcion,duracion:66,musica:track.src,cancion:track.titulo,escenas:scenes(rows),interaccion:null,recompensa:''});
const serie={num:4,tipo:'serie',titulo:'Seguir eligiéndonos',anio:2026,clasificacion:'TP',imagen:portada(26),musica:tracks[3].src,cancion:tracks[3].titulo,sinopsis:'Tres episodios para mirar lo vivido, decir gracias y abrirle espacio a lo que viene.',creditos:[['Para',B],['De',A],['Nuestra canción principal',tracks[0].titulo]],episodios:[
 ep('Lo que guardo de nosotros','Una pausa para mirar su historia con cariño.',tracks[3],[
  [4,'Hay algo que me conmueve','al mirar estas fotos.'],
  [8,'Reconocer que el tiempo','también se volvió recuerdos contigo.'],
  [12,'Que cada imagen forma parte','de un camino que compartimos.'],
  ['horizonte','Casi veinte años caben','en una frase, pero no en una sola foto.'],
  [16,'Por eso quise reunirlas','y regalarte esta mirada a lo nuestro.'],
  [20,'Claudia, gracias','por ser parte de tantos recuerdos.']]),
 ep('Decírtelo más seguido','La gratitud también necesita palabras y pequeños gestos.',tracks[2],[
  [21,'Quiero decirte más seguido','lo que significas para mí.'],
  [23,'Hacer una pausa','para mirarte y escucharte.'],
  [25,'Que mi cariño se note','en el tiempo que te dedico.'],
  ['cielo','Que nunca nos falte espacio','para contarnos cómo estamos.'],
  [sunset,'Quiero cuidar esta historia','también en lo cotidiano.'],
  [27,'Y seguir encontrando maneras','de hacerte sentir querida.']]),
 ep('Nuestra próxima temporada','Los deseos de Jose para los capítulos que faltan.',tracks[0],[
  [26,'Nuestra historia','todavía tiene páginas en blanco.'],
  [28,'Me gustaría llenarlas','con más tiempo para nosotros.'],
  [29,'Con sueños que podamos compartir','y metas que podamos acompañar.'],
  [olas,'Con nuevos recuerdos','y ganas de seguir aprendiendo.'],
  [2,'Gracias por estos casi 20 años','que vamos a cumplir.'],
  [1,'Claudia, esta historia continúa.','Con amor, Jose.']])
]};
c.temporadas.splice(0,c.temporadas.length,...films,serie);
c.extras=[{titulo:'Las palabras de Jose',img:foto(1),texto:historia},{titulo:'Un lugar para los recuerdos',img:foto(10),texto:'Las fotografías reúnen distintas etapas de una historia que se acerca a veinte años.'},{titulo:'Gracias por tu compañía',img:foto(18),texto:'Hoy quiero detenerme a valorar el lugar que tienes en mi vida, Claudia.'},{titulo:'Todo lo que viene',img:foto(26),texto:'Deseo seguir cuidando lo nuestro, compartir tiempo y acompañar los sueños de cada uno.'}];
const carta=['Claudia, mi amor:',
'Gracias por estos casi 20 años que vamos a cumplir. Esa es la razón de este regalo: detenerme un momento y decirte cuánto significa para mí compartir esta historia contigo.',
'Al mirar nuestras fotografías pienso en todo el tiempo que hemos compartido. Cada una guarda un instante diferente; juntas me recuerdan que nuestra vida tiene muchos capítulos que vale la pena mirar con cariño.',
'Hoy quiero agradecerte tu compañía y el lugar que tienes en mi vida. Quiero que estas palabras lleguen hasta ti con la misma intención con la que preparé este detalle: hacerte sentir querida y celebrar lo nuestro.',
'Para lo que viene, deseo tener más tiempo para escucharte, conocer los sueños que hoy te ilusionan y encontrar maneras de acompañarte. Quiero que sigamos cuidando lo que hemos construido y que hagamos espacio para nuevos recuerdos.',
'Me ilusiona pensar en más fotografías juntos, en más momentos sencillos y en todo lo que todavía podemos compartir. No sé cómo será cada capítulo, pero sí sé que quiero poner de mi parte para seguir escribiendo contigo.',
'Gracias por estos casi veinte años, Claudia. Por todo lo vivido y por la ilusión de lo que viene. Esta historia todavía tiene mucho por contar.',
'Con todo mi amor,\nJose'].join('\n\n');
Object.assign(c.final,{titulo:'Claudia, una carta para ti',imagen:portada(1),sinopsis:'Mis palabras para ti y un espacio para escuchar lo que tú sientes.',preguntas:['¿Qué sentiste al recorrer nuestra historia?','¿Qué recuerdo de estos casi veinte años guardarías para siempre?','¿Qué detalle de nosotros te hace sonreír?','¿Qué sueño te gustaría que compartiéramos?','¿Qué te gustaría vivir conmigo en nuestra próxima temporada?'],carta:()=>carta});
c.creditos=[['Para',B],['Con todo mi amor',A],['Nuestra historia','Casi veinte años juntos'],['Mi mensaje para ti',historia],['Banda sonora',tracks.map(t=>t.titulo).join(' · ')],['Lo que deseo','Seguir cuidando lo nuestro'],['','Continuará ♡']];
c.postCreditos={imagen:foto(1),etiqueta:'NUESTRA HISTORIA CONTINÚA',texto:'Claudia, todavía nos quedan recuerdos por crear…',anuncio:'Por todos los capítulos que vienen',subtitulo:'Gracias por estos casi 20 años que vamos a cumplir.',sorpresa:'Con todo mi amor, Jose. ♡'};
})();
