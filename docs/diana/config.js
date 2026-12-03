/* Diana · Pedido independiente del paquete Nuestro capítulo ($79). */
window.TDN = (() => {
const foto=n=>`assets/fotos/foto-${String(n).padStart(2,'0')}.webp`;
const portada=n=>`assets/fotos/portada-${String(n).padStart(2,'0')}.webp`;
const ambiente=n=>`assets/ambiente/${n}.webp`;
const video=n=>({img:`assets/video/recuerdo-${String(n).padStart(2,'0')}.mp4`,poster:`assets/fotos/video-${String(n).padStart(2,'0')}.webp`});
const cascada={img:'assets/ambiente/cascada.mp4',poster:'assets/ambiente/cascada-poster.webp'};
const atardecer={img:'assets/ambiente/atardecer.mp4',poster:'assets/ambiente/atardecer-poster.webp'};
const pistas=[['Darte un Beso — Prince Royce','darte-un-beso'],['Corazón Sin Cara — Prince Royce','corazon-sin-cara'],['Incondicional — Prince Royce','incondicional'],['Stand By Me — Prince Royce','stand-by-me'],['Las Cosas Pequeñas — Prince Royce','las-cosas-pequenas'],['Te Comparto — La Arrolladora Banda El Limón','te-comparto'],['Sobre Mis Pies — La Arrolladora Banda El Limón','sobre-mis-pies'],['Como Pez En El Agua — La Arrolladora Banda El Limón','como-pez-en-el-agua'],['Media Naranja — La Arrolladora Banda El Limón','media-naranja'],['Niña De Mi Corazón — La Arrolladora Banda El Limón','nina-de-mi-corazon']].map(([titulo,slug])=>({titulo,src:`assets/audio/${slug}-climax.mp3`}));
const pareja={nombreA:'Tu amor',nombreB:'Diana',nombreCompletoA:'',nombreCompletoB:'Diana',apodo:'Diana',apodos:['Diana'],fechaInicio:'',fechaAniversario:'',anioInicio:'',anios:1.5,aniosManual:1.5,fechaCodigo:'',ciudad:'',primeraCita:'',cancion:'Darte un Beso',artista:'Prince Royce',viajes:[],dificiles:['Los momentos buenos y malos que hemos compartido juntos'],anecdota:'Un año y medio de momentos compartidos y de seguir juntos.',culpableAnecdota:2,gustosB:['Volar','Naturaleza','Cascadas','Alturas','Oscuridad','Flores','Campo','Lectura','Arte','Bibliotecas','Museos','Teatro','Cine','Películas de terror','Psicología'],suenos:['Seguir construyendo nuestra historia de amor','Acompañarnos en nuestras metas','Esperar con paciencia el hijo que deseamos'],mensajeFinal:'Diana, gracias por este año y medio. Desde que estás a mi lado, cada día tiene algo especial. Quiero seguir construyendo esta historia contigo y cuidar, con paciencia y amor, el sueño que compartimos de tener un hijo.'};
const fotos={hero:'assets/fotos/hero.webp',perfilB:foto(10),perfilPareja:foto(23),t0:foto(8),t1:foto(9),t2:foto(6),t3:foto(17),t4:foto(15),t5:foto(21),t6:foto(11),t7:foto(23),final:portada(23),puzzle:foto(23),postCreditos:foto(8)};
const media={intro:'assets/audio/intro.mp3',temporadas:pistas.map(p=>p.src),canciones:pistas.map(p=>p.titulo),musica:pistas[0].src,videoFinal:'assets/video/seguimos-escribiendo.mp4',audioRemitente:''};
const acceso={demo:false,cualquierClave:false,password:'diana',pistaPassword:'Tu nombre, en minúsculas.',estreno:''};
const notificacion={whatsapp:'527151315172',email:'',endpoint:''};
const sitio={url:'https://streaming-us-2.rotfstudio.com/diana/',coincidencia:100,clasificacion:'TP',clasificacionTexto:'Un año y medio de amor',heroTag:'SOLO PARA DIANA',heroTop:'Un año y medio contigo',sinopsis:'Gracias por los días buenos, por atravesar juntos los difíciles y por hacer especial lo cotidiano. Cuatro películas y una serie sobre lo que somos y todo lo que sueño construir contigo.',generos:['Nuestra historia','Amor y gratitud','Sueños compartidos'],filaRecomendada:'Desde que estás a mi lado'};
const escena=([m,...texto])=>typeof m==='number'?{img:foto(m),poster:foto(m),texto}:typeof m==='string'?{img:ambiente(m),poster:ambiente(m),texto}:{...m,texto};
const film=(num,titulo,n,sinopsis,rows)=>({num,tipo:'pelicula',titulo,anio:2026,clasificacion:'TP',imagen:portada(n),musica:`assets/audio/pelicula-${num+1}.mp3`,cancion:pistas.slice(num*2,num*2+2).map(p=>p.titulo).join(' · '),top10:num===0,sinopsis,creditos:[['Para','Diana'],['Nuestra historia','Un año y medio juntos'],['Con todo mi amor','Para ti, siempre']],episodios:[{titulo,descripcion:sinopsis,duracion:104,escenas:rows.map(escena),interaccion:null,recompensa:''}]});
const temporadas=[
film(0,'Desde que estás a mi lado',8,'Un año y medio de momentos que hoy quiero agradecerte. Lo cotidiano se volvió especial porque lo comparto contigo.',[
 [8,'Diana, este regalo empieza con un gracias.','Por este año y medio a mi lado.'],
 [1,'Hay días que parecen sencillos.','Contigo, hasta esos días guardan algo especial.'],
 [2,'Tu presencia fue llenando mi vida','de razones para sonreír.'],
 [3,'Hoy quiero detenerme un momento','para decirte lo mucho que significas para mí.'],
 [9,'A veces una mano junto a la mía','dice más que cualquier discurso.'],
 [video(1),'Estos segundos también son parte','de la historia que seguimos construyendo.'],
 [4,'Me gusta volver a mirarte','y recordar por qué quiero estar aquí.'],
 ['flores','Me dan ganas de cuidar los detalles.','De que te sientas amada en lo cotidiano.'],
 [5,'Lo que compartimos tiene un lugar','que nadie más ocupa en mi vida.'],
 [13,'Gracias por las miradas, las sonrisas','y por cada instante juntos.'],
 [23,'No necesito una fecha especial','para celebrar que eres parte de mi vida.'],
 [8,'Un año y medio después, aquí estamos.','Y yo quiero seguir contigo.']]),
film(1,'También en los días difíciles',11,'Porque nuestra historia tiene momentos buenos y malos. Gracias por seguir compartiendo el camino conmigo.',[
 [11,'No todos nuestros días han sido fáciles.','También hemos compartido momentos difíciles.'],
 [12,'Y aun así, miro nuestra historia','con amor y agradecimiento.'],
 ['bosque','Quiero que podamos encontrar calma','cuando el mundo se sienta demasiado ruidoso.'],
 [14,'Escucharnos con atención.','Hacer espacio para lo que siente el otro.'],
 [19,'Quiero aprender a decir mejor lo que siento,','sin dejar de cuidar lo que tú sientes.'],
 [video(2),'También merecemos volver a sonreír','con nuestros recuerdos más bonitos.'],
 [10,'No doy por sentado tenerte cerca.','Valoro que sigamos compartiendo la vida.'],
 [22,'Quiero acompañarte con hechos,','con tiempo y con cariño.'],
 [cascada,'Que el amor tenga movimiento:','hablar, comprender y volver a intentarlo.'],
 [21,'Estar juntos también significa','aprender a caminar al mismo paso.'],
 [9,'Gracias por lo bueno que hemos vivido.','Y por todo lo que aún podemos cuidar mejor.'],
 [11,'Diana, mi deseo sigue siendo este:','seguir construyendo contigo.']]),
film(2,'Tu forma de mirar el mundo',6,'Volar, leer, descubrir y sentir. Una película para la persona que eres, tus gustos y los sueños que quiero acompañar.',[
 [6,'Hay algo tuyo que me encanta:','esas ganas de volar y mirar desde lo alto.'],
 ['montanas','Ojalá sigas encontrando lugares','que te hagan sentir libre.'],
 [7,'Te gusta la naturaleza.','El campo y la vida que se abre lejos del ruido.'],
 [cascada,'Las cascadas tienen esa fuerza','que invita a detenerse y mirar.'],
 [15,'Me emociona seguir descubriendo','lo que despierta tu curiosidad.'],
 ['biblioteca','Los libros, las bibliotecas, las historias.','Me gusta que tengas tantos mundos por conocer.'],
 [24,'El arte, los museos y el teatro.','Tu manera de encontrar belleza en lo que miras.'],
 [16,'El cine, el terror y la oscuridad.','También quiero compartir tus historias favoritas.'],
 [18,'Y las flores.','Pequeñas formas de decirte que pienso en ti.'],
 [10,'Estás estudiando psicología.','Quiero acompañar el esfuerzo y las metas que son tuyas.'],
 [17,'Que tengas espacio para crecer,','para crear y para seguir siendo tú.'],
 [6,'Diana, que nunca te falten alas.','Me ilusiona seguir compartiendo el camino contigo.']]),
film(3,'El futuro que soñamos',23,'Una historia que aún tiene páginas por escribir. El amor que cuidamos hoy y la ilusión de algún día tener un hijo.',[
 [23,'Cuando pienso en lo que viene,','me ilusiona imaginarlo contigo.'],
 [20,'Quiero seguir compartiéndote mis sueños','y conocer cada vez mejor los tuyos.'],
 [atardecer,'Construir una vida necesita tiempo.','También paciencia, cuidado y muchas conversaciones.'],
 [8,'Deseo que nos sigamos eligiendo','en las decisiones de todos los días.'],
 [11,'Hay un sueño que compartimos:','algún día tener un hijo.'],
 ['flores','Hoy es una ilusión que guardamos con amor.','Quiero acompañarte también en esta espera.'],
 [21,'Sin ponerle una fecha a la vida.','Cuidando lo que ya estamos construyendo.'],
 [video(2),'Mientras tanto, seguimos teniendo','momentos nuestros por disfrutar.'],
 [18,'Deseo un hogar donde quepan','la ternura, las preguntas y los abrazos.'],
 [9,'Que aprendamos a hacer equipo','y a darnos ánimo en nuestras metas.'],
 [23,'Lo que más quiero del mañana','es poder seguir compartiéndolo contigo.'],
 [8,'Diana, gracias por este año y medio.','Nuestra historia todavía tiene tanto por vivir.']]),
{num:4,tipo:'serie',titulo:'Lo bonito de seguir juntos',anio:2026,clasificacion:'TP',imagen:portada(15),musica:pistas[8].src,cancion:pistas[8].titulo,sinopsis:'Tres capítulos para agradecer lo que tenemos, cuidar nuestro presente y seguir soñando con paciencia.',creditos:[['Para','Diana'],['Nuestra historia','Un año y medio juntos']],episodios:[
 {titulo:'Gracias por quedarte en mi vida',descripcion:'Las pequeñas cosas que hacen grande este año y medio.',duracion:80,musica:pistas[8].src,cancion:pistas[8].titulo,interaccion:null,recompensa:'',escenas:[
 [1,'Hoy quiero agradecer lo que a veces','se queda guardado entre las prisas.'],[2,'El tiempo que compartimos.','Las miradas que me alegran el día.'],[3,'Lo especial que se vuelve la vida','desde que estás a mi lado.'],[video(1),'Estos recuerdos que ahora podemos','volver a vivir por un instante.'],[4,'Los días buenos que compartimos.','La alegría de saber que existe un nosotros.'],[12,'Y la oportunidad de seguir aprendiendo','cuando las cosas se complican.'],['flores','Quiero que mi gratitud se note','en la manera de cuidar lo nuestro.'],[13,'Gracias por este año y medio, Diana.','Tu presencia importa mucho en mi vida.'],[8,'Me alegra todo lo que ya vivimos.','Y me ilusiona que sigamos juntos.']].map(escena)},
 {titulo:'Un lugar para tus sueños',descripcion:'Admirarte como eres y acompañar tus metas, tus gustos y tu libertad.',duracion:80,musica:pistas[9].src,cancion:pistas[9].titulo,interaccion:null,recompensa:'',escenas:[
 [14,'Amarte también es querer conocerte','más allá de lo que compartimos como pareja.'],[6,'Saber que te encanta volar,','sentir la altura y mirar más lejos.'],[7,'Que el campo y la naturaleza','tienen un lugar especial para ti.'],[cascada,'Que una cascada puede detener','por un rato todas las prisas.'],['biblioteca','Que hay libros, arte y escenarios','que todavía quieres descubrir.'],[24,'Me gustaría escuchar lo que te emociona.','También lo que vas aprendiendo de psicología.'],[17,'Celebrar contigo cada paso','que te acerque a tus propias metas.'],[15,'Compartir el camino sin apagar','las ganas que tienes de explorar.'],[23,'Quiero que a mi lado sientas cariño,','apoyo y espacio para ser tú.']].map(escena)},
 {titulo:'La historia que aún nos espera',descripcion:'Más días nuestros, un hogar con amor y el hijo que deseamos, cuando llegue su momento.',duracion:80,musica:pistas[0].src,cancion:pistas[0].titulo,interaccion:null,recompensa:'',escenas:[
 [21,'No sé todas las páginas que vienen.','Sí sé que deseo seguir escribiéndolas contigo.'],[22,'Con tiempo para conversar','y ganas de escucharnos de verdad.'],[atardecer,'Con planes que podamos construir','paso a paso y entre los dos.'],[11,'Con paciencia para esperar','ese hijo que tanto deseamos.'],['flores','Y amor para disfrutar la vida','que ya compartimos mientras tanto.'],[video(2),'Más recuerdos que nos hagan sonreír','cuando volvamos a mirarlos.'],[18,'Más detalles que te recuerden','lo importante que eres para mí.'],[9,'Un presente que cuidemos juntos.','Un futuro que podamos soñar con calma.'],[23,'Diana, esta historia continúa.','Y quiero seguir viviéndola contigo.']].map(escena)}]}
];
const extras=[{titulo:'Un año y medio de nosotros',img:foto(8),texto:'Gracias por los momentos buenos y por seguir compartiendo el camino cuando las cosas se complican.'},{titulo:'Tu espíritu libre',img:foto(6),texto:'Volar, la naturaleza, las cascadas y las alturas. Me gusta conocer lo que te hace sentir viva.'},{titulo:'Los mundos que te esperan',img:ambiente('biblioteca'),texto:'Libros, museos, teatro, cine y psicología. Quiero acompañar tus metas y seguir escuchando lo que te apasiona.'},{titulo:'Nuestro sueño compartido',img:foto(11),texto:'Seguimos construyendo esta historia de amor, con la ilusión de tener un hijo algún día y paciencia para vivir el presente.'}];
const carta=[
 'Diana:',
 'Quiero empezar con algo sencillo: gracias. Gracias por este año y medio que hemos estado juntos, por los momentos buenos y también por compartir conmigo aquellos que han sido difíciles. Al mirar lo que llevamos recorrido, siento cuánto significa tenerte a mi lado y cuánto deseo seguir cuidando esta historia.',
 'Desde que estás conmigo, cada día se ha vuelto especial de una manera distinta. A veces lo especial cabe en una sonrisa, en tomarnos de la mano o en tener un momento para nosotros. Son esas pequeñas cosas las que terminan dándole sentido a lo que compartimos. Hoy quise reunir algunas aquí para que sepas que las valoro.',
 'Me gusta la persona que eres, Diana. Esa parte de ti que disfruta volar, las alturas y la naturaleza. La que encuentra algo bonito en las cascadas, en el campo y en las flores. Me ilusiona pensar en todo lo que aún puedes descubrir y en las ocasiones en que podamos disfrutarlo juntos.',
 'También me gustan esos otros mundos tuyos: los libros, las bibliotecas, el arte, los museos, el teatro y el cine. Hasta esa fascinación por la oscuridad y las películas de terror tiene un lugar en lo que quiero seguir conociendo de ti. Quiero escuchar qué te emociona de una historia y qué se queda contigo cuando termina.',
 'Ahora que estás estudiando psicología, deseo que encuentres en ese camino motivos para sentirte orgullosa de ti. Quiero acompañarte con ánimo, con interés y con respeto por las metas que elijas. Tu vida, tus ilusiones y tu crecimiento me importan. Me gustaría que sintieras ese apoyo en mi forma de estar a tu lado.',
 'Sé que nuestra historia también tiene momentos malos. No quiero olvidarlos al agradecerte lo bonito, porque seguir juntos merece que aprendamos a escucharnos y a cuidarnos mejor. Deseo que podamos hablar de lo que nos duele con cariño y que encontremos maneras de hacer más llevaderos los días difíciles.',
 'De todo corazón quiero que sigamos construyendo esta bonita historia de amor. Con tiempo para compartir, con detalles que nazcan de conocernos y con la disposición de poner de nuestra parte. Me ilusiona pensar en un amor que siga creciendo mientras nosotros también crecemos.',
 'Y hay un sueño que me llena de ternura: ese hijo que tanto deseamos. Hoy lo guardo como una ilusión compartida, con paciencia y sin ponerle una fecha. Deseo acompañarte en esa espera, disfrutar lo que tenemos y seguir construyendo un hogar lleno de cuidado, confianza y amor.',
 'Mientras llegan las páginas que aún no conocemos, quiero disfrutar las que estamos viviendo. Seguir haciendo recuerdos contigo, descubrir más de lo que te gusta y encontrar maneras de que lo cotidiano siga teniendo algo especial. También quiero que cuidemos el espacio para nuestras propias metas y que podamos celebrarlas juntos.',
 'Gracias por este año y medio, Diana. Por los instantes que ya forman parte de nosotros y por la oportunidad de imaginar lo que viene. Esta dedicatoria tiene un final, pero mi deseo es que nuestra historia siga creciendo con muchas páginas más, escritas entre los dos.',
 'Con todo mi amor.'
].join('\n\n');
const final={titulo:'Diana, gracias por nuestra historia',imagen:portada(23),sinopsis:'Una carta para ti y cinco preguntas para seguir compartiendo lo que sentimos y lo que soñamos.',preguntas:['¿Qué recuerdo de este año y medio guardas con más cariño?','¿Qué cosas pequeñas hacen especial tu vida a mi lado?','¿Qué te gustaría que cuidáramos más cuando llegan los días difíciles?','¿Qué sueño personal o compartido te ilusiona para lo que viene?','¿Qué te gustaría decirme después de recorrer nuestra historia?'],carta:()=>carta};
const creditos=[['Para','Diana'],['Nuestra historia','Un año y medio juntos'],['Banda sonora',pistas.map(p=>p.titulo).join(' · ')],['Fotos y videos personales','Recuerdos compartidos para esta dedicatoria'],['Imágenes de ambiente','Unsplash · Escenas simbólicas de naturaleza, flores y lectura'],['Video de cascada','Taryn Elliott · Pexels · 4046351'],['Video de atardecer','Pexels · 854999'],['Lo que deseo','Seguir construyendo esta historia contigo'],['','Con todo mi amor ♡']];
const postCreditos={imagen:foto(8),etiqueta:'NUESTRA HISTORIA CONTINÚA',texto:'Diana, antes de irte, una cosa más…',anuncio:'Todavía nos queda tanto',subtitulo:'Más recuerdos, más sueños y muchas páginas por escribir entre los dos.',sorpresa:'Gracias por este año y medio. Quiero seguir caminando contigo y esperar con amor ese futuro que soñamos. ♡'};
return {pareja,fotos,media,acceso,notificacion,sitio,temporadas,extras,final,creditos,postCreditos,arcades:['memory']};
})();
