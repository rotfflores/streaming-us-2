/* Mi Niña · Nuestro capítulo · Edición independiente de $79. */
(() => {
const c=window.TDN, foto=n=>`assets/fotos/foto-${String(n).padStart(2,'0')}.webp`, portada=n=>`assets/fotos/portada-${String(n).padStart(2,'0')}.webp`;
const tracks=[['He vuelto por ti — Maelo Ruiz','he-vuelto'],['El amor de mi vida — La Adictiva','amor-de-mi-vida'],['Perfecta — Los Alameños de la Sierra','perfecta'],['Te quiero para mí — La Dinastía de Tuzantla','te-quiero'],['No te apartes de mí — Vicentico','no-te-apartes']].map(([titulo,s])=>({titulo,src:`assets/audio/${s}.mp3`}));
const carta=`Mi Niña:\n\nHay fotos que parecen guardar algo más que una imagen. Guardan una sonrisa, el ruido de una mesa compartida, las ganas de estar cerca. Al volver a mirarlas, quisiera que también volvieras a sentir lo bonito de esos ratitos.\n\nEste regalo es una manera de decirte cuánto significas para mí. De detenerme a mirar tu sonrisa y agradecer los momentos que hemos podido compartir. A veces lo más valioso sucede sin grandes planes: sentarnos juntos, salir un rato, tomarnos una foto más.\n\nMe gusta encontrar ese nosotros entre tantas imágenes. Los momentos de pareja, las reuniones, las sonrisas en familia. Cada uno ocupa su propio lugar y merece ser recordado con cariño.\n\nQuiero aprender a cuidar mejor lo que compartimos: escuchar con calma, decir gracias a tiempo y encontrar más ocasiones para estar presentes. Me ilusiona que todavía podamos sumar conversaciones, paseos y días sencillos que después queramos volver a mirar.\n\nSi alguna de estas escenas te hizo detenerte en un recuerdo, quédate ahí un momento. Ojalá esta historia te abrace de esa manera: despacio, con música y con mucho cariño.\n\nMi Niña, hay recuerdos que vuelven a sentirse. Y hay personas con quienes dan ganas de seguir creando más.\n\nCon todo mi amor.`;
Object.assign(c.pareja,{nombreA:'',nombreB:'Mi Niña',nombreCompletoA:'',nombreCompletoB:'Mi Niña',apodo:'Mi Niña',apodos:['Mi Niña'],fechaInicio:'',anioInicio:'',anios:0,aniosManual:0,fechaCodigo:'',aniversario:'',ciudad:'',primeraCita:'',cancion:tracks[1].titulo,artista:'La Adictiva',viajes:[],dificiles:[],anecdota:'',culpableAnecdota:2,gustosB:[],suenos:['Crear más recuerdos juntos','Cuidarnos con atención y cariño','Compartir más momentos en familia'],mensajeFinal:carta});
Object.assign(c.fotos,{hero:'assets/fotos/hero.webp',perfilB:foto(4),perfilPareja:foto(24),t0:foto(15),t1:foto(29),t2:foto(24),t3:foto(18),t4:foto(35),t5:foto(30),t6:foto(34),final:portada(24),puzzle:foto(4),puzzle2:foto(24),postCreditos:foto(24)});
Object.assign(c.media,{intro:'assets/audio/intro.mp3',temporadas:tracks.map(t=>t.src),canciones:tracks.map(t=>t.titulo),musica:'',videoFinal:'assets/video/para-mi-nina.mp4',audioRemitente:''});
Object.assign(c.acceso,{demo:false,password:'7404e3a51272ecf3dc8944c08df7f7ce1ae7fe98f61702b4d2eb130c552aa4a3',pistaPassword:'Tu apodo, todo junto y en minúsculas, conservando la ñ.',estreno:''});
Object.assign(c.notificacion,{whatsapp:'525551434426',email:'',endpoint:''});
Object.assign(c.sitio,{titulo:'Hay recuerdos que vuelven a sentirse',url:'https://streaming-us-2.rotfstudio.com/mi-nina/index.html?compartir=1',coincidencia:100,clasificacion:'TP',clasificacionTexto:'Para recordar con el corazón',heroTag:'EXCLUSIVO PARA MI NIÑA',heroTop:'Una historia para volver a sentir',sinopsis:'Una mesa compartida. Una sonrisa en una foto. Una canción que hace volver todo. Mi Niña, esta historia es una invitación a recordar lo bonito y a soñar con los momentos que todavía podemos crear.',generos:['Amor','Recuerdos','Familia'],filaRecomendada:'Para volver a sonreír'});
const ambient=n=>({img:`assets/ambiente/${n}.mp4`,poster:`assets/ambiente/${n}.webp`});
const scenes=rows=>rows.map(([m,...texto])=>m==null?{texto:texto.join('\n')}:typeof m==='number'?{img:foto(m),poster:foto(m),texto}:typeof m==='string'?{img:`assets/ambiente/${m}.webp`,texto}:{...m,texto});
const film=(num,titulo,n,tr,sinopsis,rows)=>({num,tipo:'pelicula',titulo,anio:2026,clasificacion:'TP',imagen:portada(n),musica:tr.src,cancion:tr.titulo,top10:num===0,sinopsis,creditos:[['Para','Mi Niña'],['Una dedicatoria','Con todo mi amor'],['Banda sonora',tr.titulo]],episodios:[{titulo,duracion:88,descripcion:sinopsis,escenas:scenes(rows),interaccion:null,recompensa:''}]});
c.temporadas=[
film(0,'Si estas fotos hablaran',15,tracks[0],'Volver a mirar despacio esas imágenes en las que un momento sencillo se quedó para siempre.',[
[null,'Mi Niña, mira estas fotos despacio.','Tal vez recuerdes algo que yo no alcancé a guardar.'],
[5,'Una mesa, una salida, nosotros.','A veces un recuerdo cabe en una sola imagen.'],
[6,'Quizá recuerdes lo que sonaba.','O lo que nos hizo sonreír antes de la foto.'],
[7,'Hay ratitos que parecían cualquier día.','Hoy me alegra que tengamos cómo volver a mirarlos.'],
[8,'No hace falta que la foto lo cuente todo.','Lo demás lo guarda quien estuvo ahí.'],
[ambient('atardecer'),'Deja que esta canción te acompañe.','Que cada imagen encuentre su propio recuerdo.'],
[15,'Mira esa sonrisa. Mira cómo estamos de cerca.','¿A qué momento te llevó?'],
[null,'Hay recuerdos que no necesitan explicarse.','Basta volver a sentirlos.']]),
film(1,'La felicidad tenía tu sonrisa',29,tracks[2],'Una dedicatoria a su sonrisa y a los pequeños momentos de complicidad que aparecen entre las fotos.',[
[2,'Mi Niña, hay algo en tu sonrisa','que hace que quiera detenerme un momento más.'],
[3,'Hasta una imagen distinta de ti','encuentra su lugar en este álbum.'],
[4,'Me gusta mirarte así.','Con esa sonrisa que quiero seguir viendo.'],
[14,'A veces una fotografía basta','para recordarme cuánto significas para mí.'],
['cielo','Quisiera que te vieras con el cariño','con el que estoy escribiendo estas palabras.'],
[16,'Entre tantas luces y tanta gente,','me alegra encontrar una foto de nosotros.'],
[null,'No te dedico una idea de perfección.','Te dedico mi cariño por quien eres.'],
[null,'Y mis ganas de seguir encontrando','motivos para hacerte sonreír.']]),
film(2,'Contigo, lo sencillo se queda',24,tracks[1],'Las comidas, los besos y los ratos compartidos que pueden convertirse en nuestros recuerdos favoritos.',[
[9,'Una salida juntos. Una foto más.','Y otro momento que hoy podemos volver a mirar.'],
[10,'Lo bonito también vive aquí:','en sentarnos cerca y compartir un rato.'],
[11,'En esa manera de acercarnos','para caber los dos en la misma foto.'],
[17,'En una mesa compartida,','sin necesitar que el día fuera extraordinario.'],
[ambient('olas'),'Quiero acordarme de esto más seguido:','hacer tiempo para estar contigo.'],
[24,'Un beso que quedó guardado.','Una sonrisa que todavía se ve en la imagen.'],
[null,'Gracias por estos ratitos de nosotros.','Me gusta poder volver a encontrarlos aquí.'],
[null,'Mi Niña, quiero seguir creando contigo','recuerdos que algún día nos dé gusto repetir.']]),
film(3,'Lo que todavía quiero contigo',22,tracks[3],'Una mirada al futuro: deseos de escucharnos, acompañarnos y hacer espacio para más momentos juntos.',[
[21,'Quiero más ratos sin tanta prisa.','Más ocasiones para sentarnos y conversar.'],
[22,'Que sigamos encontrando tiempo','para compartir una mesa y una sonrisa.'],
[23,'Quiero aprender a escucharte mejor.','Preguntarte cómo estás y quedarme a oírlo.'],
[27,'Me ilusionan los planes pequeños:','una salida, una canción, un día juntos.'],
['horizonte','Y los sueños que podamos elegir entre los dos.','A nuestro ritmo, con cariño y con cuidado.'],
[28,'Quiero darte las gracias más seguido.','Que mi cariño también se note en lo cotidiano.'],
[null,'Estas son mis ganas de seguir contigo.','De sumar momentos a los que queramos volver.'],
[null,'Mi Niña, el siguiente recuerdo','todavía podemos crearlo juntos.']]),
{num:4,tipo:'serie',titulo:'Donde viven nuestros recuerdos',anio:2026,clasificacion:'TP',imagen:portada(18),musica:tracks[4].src,cancion:tracks[4].titulo,sinopsis:'Tres capítulos sobre lo que guardamos, lo que agradezco y lo que deseo seguir compartiendo contigo.',creditos:[['Para','Mi Niña'],['Con cariño','Nuestra historia continúa']],episodios:[
{titulo:'La alegría de estar juntos',duracion:66,descripcion:'Las imágenes en familia también tienen un lugar especial en esta historia.',musica:tracks[4].src,cancion:tracks[4].titulo,interaccion:null,escenas:scenes([
[18,'Hay recuerdos en los que cabemos todos.','Sonrisas que hacen más grande esta historia.'],
[25,'Mira cuántos detalles guarda esta imagen.','Cada quien habrá vivido ese día a su manera.'],
[31,'Una mesa compartida en familia.','Un ratito que hoy podemos volver a mirar juntos.'],
[32,'Estas fotos me recuerdan el valor','de encontrar tiempo para estar presentes.'],
[35,'Me da gusto que también estén aquí.','Porque forman parte de lo que compartimos.'],
[ambient('atardecer'),'Deseo que podamos seguir sumando','momentos de alegría y compañía.']])},
{titulo:'Gracias por estos ratitos',duracion:66,descripcion:'Una pausa para agradecer las cosas sencillas que se quedan en el corazón.',musica:tracks[1].src,cancion:tracks[1].titulo,interaccion:null,escenas:scenes([
[1,'Hay imágenes que alguien decidió guardar.','Hoy también tienen un lugar en este regalo.'],
[12,'Algunas llevan la huella del tiempo.','Por eso quiero mirarlas con especial cariño.'],
[13,'Otras nos traen una sonrisa','antes de que sepamos explicar por qué.'],
[19,'Gracias por formar parte de mis recuerdos.','Por los ratitos que puedo volver a mirar contigo.'],
[20,'Me gusta que tengamos estas imágenes.','Que podamos decir: ahí estuvimos.'],
[null,'Ojalá encuentres en ellas algo bonito.','Algo que todavía te haga sonreír.']])},
{titulo:'Quédate un poquito en este recuerdo',duracion:66,descripcion:'Un último capítulo para volver a sentir y dejar abierta la puerta a nuevos recuerdos.',musica:tracks[4].src,cancion:tracks[4].titulo,interaccion:null,escenas:scenes([
[26,'Si una foto te llevó a un momento,','quédate ahí un poquito, Mi Niña.'],
[29,'Si recordaste una conversación,','ojalá podamos volver a contarla juntos.'],
[30,'Si te dieron ganas de abrazarme,','este regalo ya encontró su mejor respuesta.'],
[33,'Quiero que el cariño de estas palabras','llegue hasta ti, despacio y sin prisa.'],
[34,'Lo que guardamos tiene un lugar aquí.','Lo que viene aún podemos elegirlo juntos.'],
[null,'Hay recuerdos que vuelven a sentirse.','Y contigo quiero seguir creando más.']])}
]}
];
c.extras=[{titulo:'Volver a mirar',img:foto(15),texto:'Una canción, una imagen y un momento para recordar lo bonito.'},{titulo:'Gracias por compartir',img:foto(18),texto:'Los momentos de pareja y en familia que tienen un lugar en este regalo.'},{titulo:'Lo que deseo contigo',img:foto(24),texto:'Más tiempo juntos, más escucha y más recuerdos que nos hagan sonreír.'}];
Object.assign(c.final,{titulo:'Mi Niña, esta carta es para ti',imagen:portada(24),sinopsis:'Unas palabras con cariño y un espacio para contar lo que sentiste.',preguntas:['¿Qué foto te llevó más lejos en tus recuerdos?','¿Qué momento te gustaría que volviéramos a contar juntos?','¿Qué sentiste al escuchar estas canciones?','¿Qué nuevo recuerdo te gustaría que creáramos?','¿Qué te gustaría decirme después de ver esta historia?'],carta:()=>carta});
c.creditos=[['Para','Mi Niña'],['Los protagonistas','Ustedes y sus recuerdos'],['Una dedicatoria','Con todo mi amor'],['Banda sonora',tracks.map(t=>t.titulo).join(' · ')],['Imágenes de ambiente','Paisajes de Pexels · recursos simbólicos'],['','Hay recuerdos que vuelven a sentirse.']];
c.postCreditos={imagen:foto(24),etiqueta:'TODAVÍA QUEDA ALGO BONITO',texto:'Mi Niña, ojalá este ratito te haya hecho sonreír.',anuncio:'Nuestra historia continúa',subtitulo:'El siguiente recuerdo aún está por llegar.',sorpresa:'Quiero seguir creando recuerdos contigo.'};
})();
