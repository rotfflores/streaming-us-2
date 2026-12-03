/* Ampliación exclusiva de Diana. Conserva los títulos e identificadores anteriores. */
(() => {
const c=window.TDN;
const foto=n=>`assets/fotos/foto-${String(n).padStart(2,'0')}.webp`;
const portada=n=>`assets/fotos/portada-${String(n).padStart(2,'0')}.webp`;
const amb=n=>`assets/ambiente/${n}.webp`;
const vid=n=>({img:`assets/video/recuerdo-${String(n).padStart(2,'0')}.mp4`,poster:`assets/fotos/video-${String(n).padStart(2,'0')}.webp`});
const cascada={img:'assets/ambiente/cascada.mp4',poster:'assets/ambiente/cascada-poster.webp'};
const atardecer={img:'assets/ambiente/atardecer.mp4',poster:'assets/ambiente/atardecer-poster.webp'};
const track=n=>({musica:c.media.temporadas[n],cancion:c.media.canciones[n]});
const escena=([m,...texto])=>typeof m==='number'?{img:foto(m),poster:foto(m),texto}:typeof m==='string'?{img:amb(m),poster:amb(m),texto}:{...m,texto};
const film=(num,titulo,n,k,sinopsis,rows)=>({num,tipo:'pelicula',titulo,anio:2026,clasificacion:'TP',imagen:portada(n),...track(k),top10:true,sinopsis,creditos:[['Para','Diana'],['Nuestra historia','Un año y medio juntos'],['Con todo mi amor','Para ti, siempre']],episodios:[{titulo,descripcion:sinopsis,duracion:92,...track(k),escenas:rows.map(escena),interaccion:null,recompensa:''}]});
const nuevos=[
film(5,'Las cosas que hacen hogar',9,4,'La vida que deseo compartir contigo también se construye en las cosas pequeñas: tiempo, atención y cariño.',[
 [9,'A veces pienso en la palabra hogar.','Y me dan ganas de construirla contigo.'],
 [11,'Que empiece en una mano que busca a la otra.','En hacernos compañía sin tantas prisas.'],
 [1,'En preguntarte cómo estuvo tu día','y quedarme de verdad a escuchar la respuesta.'],
 ['campo','Me gustaría compartir tardes sencillas,','de esas que no necesitan un gran plan.'],
 [13,'Hacer espacio para reírnos,','para descansar y para conversar.'],
 [vid(1),'Seguir guardando pequeños momentos','que después nos guste volver a mirar.'],
 [23,'Que el cariño también viva en los detalles.','En acordarme de lo que te hace bien.'],
 [17,'En darte un motivo para sonreír','un día que parecía como cualquier otro.'],
 [8,'Deseo que juntos encontremos un lugar','donde podamos sentirnos escuchados.'],
 [9,'Diana, quiero cuidar lo cotidiano contigo.','Ahí también crece nuestra historia.']]),
film(6,'Donde el mundo se queda en calma',11,3,'Un deseo de compañía tranquila: escucharnos, respetar nuestros tiempos y hacer más llevaderos los días que pesan.',[
 ['bosque','Hay momentos en que hace bien detenerse.','Respirar y dejar un poco de espacio.'],
 [10,'Quisiera que puedas contarme cómo estás','sin sentir que tienes que estar bien siempre.'],
 [14,'Que podamos hablar sin apresurarnos','a tener todas las respuestas.'],
 [19,'Y que yo también aprenda a compartir','lo que siento con más claridad.'],
 [cascada,'Que acompañarnos tenga la calma','de escuchar el agua y dejar pasar las prisas.'],
 [12,'A veces hará falta una conversación.','Otras veces, tiempo para ordenar las ideas.'],
 [22,'Quiero respetar esos espacios','y seguir estando presente con cariño.'],
 [8,'No espero que resolvamos todo de inmediato.','Deseo que encontremos cómo hacer equipo.'],
 [atardecer,'Que al terminar un día difícil','todavía podamos tratarnos con ternura.'],
 [11,'Diana, ojalá sepas que me importas','también cuando te cuesta encontrar palabras.']]),
film(7,'Flores para tus días',18,9,'Una dedicatoria a tus gustos y a los detalles con los que quiero recordarte que pienso en ti.',[
 [18,'Hay flores que se guardan en una fotografía.','Y detalles que se quedan en el corazón.'],
 [5,'Sé que las flores te gustan.','Me gusta conocer esas pequeñas cosas tuyas.'],
 ['flores','Hoy quisiera que estas palabras','se sintieran como un ramo preparado para ti.'],
 [2,'Una flor por cada sonrisa','que hemos compartido en este año y medio.'],
 [3,'Otra por los días en que tu presencia','ha hecho especial lo más sencillo.'],
 [17,'Otra por las ganas que tengo','de seguir conociendo tus ilusiones.'],
 [13,'Y una por lo que quiero agradecerte','aunque a veces no encuentre cómo decirlo.'],
 ['campo','Ojalá sigas encontrando belleza','en el campo, en la naturaleza y en tus días.'],
 [24,'Quiero prestar atención a lo que te alegra.','Aprender a cuidarlo sin darlo por sentado.'],
 [18,'Diana, este detalle lleva algo sencillo:','mis ganas de que te sientas querida.']]),
film(8,'Las páginas que quiero leerte',24,5,'Tus libros, tu curiosidad y las conversaciones que me gustaría compartir. Una historia también se construye escuchando.',[
 ['biblioteca','Te encanta leer.','Me gusta imaginar los mundos que encuentras entre páginas.'],
 [24,'Quisiera saber qué historia te está acompañando.','Qué personaje te hizo detenerte a pensar.'],
 [14,'Escucharte contar una escena favorita','y conocer un poquito más de tu mirada.'],
 ['arte','El arte también abre conversaciones.','Me gustaría compartirlas contigo, sin mirar el reloj.'],
 [16,'Que una visita a un museo','pueda volverse un plan que disfrutemos los dos.'],
 [23,'O una función de teatro, una película,','algo que después nos deje mucho por contar.'],
 ['biblioteca','Quiero hacer espacio para tus gustos.','Para los que compartimos y los que voy conociendo.'],
 [10,'También para lo que vas descubriendo','ahora que estudias psicología.'],
 [9,'Que nuestras conversaciones tengan curiosidad.','Que sigamos preguntándonos cosas con cariño.'],
 [24,'Entre tantos libros e historias posibles,','me ilusiona seguir escribiendo la nuestra contigo.']]),
film(9,'A la altura de tus sueños',6,6,'Que nunca te falten las ganas de descubrir. Quiero acompañar tus metas y celebrar los pasos que elijas dar.',[
 [6,'Esta imagen tiene algo muy tuyo:','la emoción de volar y mirar desde lo alto.'],
 ['montanas','Me gusta saber que hay cosas','que despiertan tantas ganas de explorar en ti.'],
 [15,'Deseo que puedas seguir buscando','lo que te hace sentir libre y viva.'],
 [7,'Que disfrutes el campo y la naturaleza.','Que encuentres tiempo para lo que te apasiona.'],
 [cascada,'Que la vida todavía te sorprenda','con paisajes y momentos que quieras recordar.'],
 [10,'También sueño con verte avanzar','en el camino que elegiste al estudiar psicología.'],
 [20,'Quiero animarte sin decidir por ti.','Escuchar tus planes y respetar tus tiempos.'],
 [21,'Celebrar cada paso que tenga valor para ti.','Acompañarte cuando el esfuerzo se sienta más grande.'],
 [16,'Que compartir nuestra vida','también deje espacio para crecer como personas.'],
 [6,'Diana, deseo que sigas volando.','Y que sepas cuánto me ilusiona verte crecer.']]),
film(10,'Entre luces y sombras',23,7,'Tu gusto por la oscuridad, el cine y las historias de terror también forma parte de lo que me encanta descubrir de ti.',[
 ['noche','Hay historias que empiezan','cuando se apagan las luces.'],
 [4,'A ti te gustan la oscuridad','y las películas de terror.'],
 [16,'Me gustaría compartir una función contigo','y después escuchar qué fue lo que más te gustó.'],
 ['arte','El teatro, el cine y el arte','tienen muchas formas de hacernos sentir.'],
 [23,'Quiero conocer esas escenas','que se quedan dando vueltas en tu cabeza.'],
 [vid(2),'Y seguir guardando nuestras propias escenas,','con su luz y su manera de hacernos sonreír.'],
 [3,'Que podamos disfrutar de lo que te apasiona.','También cuando descubrimos cosas distintas.'],
 ['noche','Que haya espacio para el misterio,','para la curiosidad y para una buena historia.'],
 [8,'Y después de los créditos,','tiempo para quedarnos conversando.'],
 [23,'Diana, me ilusiona seguir descubriéndote.','Todavía tienes tantos mundos por mostrarme.']]),
film(11,'La paciencia de lo bonito',11,8,'El hijo que deseamos es una ilusión compartida. Mientras esperamos, quiero cuidar contigo la vida que ya tenemos.',[
 [11,'Hay un sueño que compartimos','y que me da mucha ternura imaginar.'],
 ['flores','Algún día, tener un hijo.','Hoy es una ilusión que guardamos con amor.'],
 [12,'Quiero vivir esa espera contigo','con paciencia y con espacio para hablar.'],
 [9,'Escuchar lo que ese sueño significa para ti.','Contarte lo que también despierta en mí.'],
 ['campo','Sin dejar de disfrutar nuestros días.','Lo que ya compartimos también merece cuidado.'],
 [19,'Me gustaría prepararnos haciendo equipo,','aprendiendo a acompañarnos mejor.'],
 [18,'Imaginar un hogar con ternura,','con respeto y con ganas de seguir aprendiendo.'],
 [atardecer,'No conozco los tiempos de lo que viene.','Quiero seguir construyendo contigo el presente.'],
 [21,'Que podamos hablar de nuestras ilusiones','sin convertirlas en una carrera.'],
 [8,'Diana, deseo ese futuro contigo.','Y también quiero cuidar este hoy que es nuestro.']]),
film(12,'Un nosotros que se cuida',8,2,'Elegir cómo queremos acompañarnos: con palabras que cuidan, tiempo compartido y pequeños pasos hacia nuestras metas.',[
 [8,'Este año y medio tiene muchos momentos.','Quiero agradecerlos y aprender de ellos.'],
 [9,'Deseo que cuidemos la manera','en que nos hablamos y nos escuchamos.'],
 [14,'Que podamos preguntar antes de suponer.','Hablar con claridad de lo que necesitamos.'],
 ['bosque','Darnos tiempo para pensar','cuando una conversación se vuelva difícil.'],
 [20,'Volver a encontrarnos con calma.','Buscar soluciones que tengan espacio para los dos.'],
 [13,'Que también sepamos disfrutar','los momentos buenos que van llegando.'],
 [vid(1),'Hacer lugar para más recuerdos,','para la risa y para la compañía.'],
 [10,'Darnos ánimo en nuestras metas.','Recordar que seguimos creciendo y aprendiendo.'],
 [11,'Mi deseo es seguir poniendo de mi parte.','Que el cariño se note en mis acciones.'],
 [23,'Diana, gracias por nuestra historia.','Quiero seguir cuidándola contigo.']])
];
const juegos=[
 {tipo:'quiz',pregunta:'¿Cuánto tiempo llevamos compartiendo esta historia?',opciones:['Un año y medio','Seis meses','Tres años'],correcta:0,pista:'Es el tiempo que celebramos en esta dedicatoria.',ok:'Un año y medio de nosotros. ♡'},
 {tipo:'puzzle',titulo:'Una fotografía de nosotros',imagen:'assets/fotos/puzzle-199.webp'},
 {tipo:'sopa',titulo:'Los mundos de Diana',palabras:['DIANA','AMOR','FLORES','LIBROS','CASCADAS','JUNTOS']},
 {tipo:'completar',frase:'Quiero seguir construyendo esta historia ___ .',opciones:['contigo','sin escucharnos','sin compartir'],correcta:0,ok:'Contigo, Diana. Así quiero escribir lo que viene.'},
 {tipo:'adivinanza',texto:'Caigo entre las rocas, mi agua sigue su camino y mi sonido acompaña al bosque. Soy una de las cosas que te encantan. ¿Qué soy?',respuestas:['cascada','una cascada','la cascada'],pista:'Naturaleza, agua y una caída que invita a detenerse a mirar.',ok:'Una cascada. Otro de esos lugares que te hacen sentir viva.'},
 {tipo:'ordenar',titulo:'Un plan para nuestros sueños',eventos:['Escuchar lo que nos ilusiona a los dos','Elegir una meta compartida','Dar juntos un primer paso','Celebrar lo que vamos construyendo'],ok:'Paso a paso, con tiempo para escucharnos y disfrutar.'}
];
nuevos.slice(0,6).forEach((s,i)=>{s.episodios[0].interaccion=juegos[i];});
const ep=(titulo,descripcion,k,rows)=>({titulo,descripcion,duracion:76,...track(k),escenas:rows.map(escena),interaccion:null,recompensa:''});
const series=[
 {num:13,tipo:'serie',titulo:'Un mundo por descubrir',anio:2026,clasificacion:'TP',imagen:portada(6),...track(4),sinopsis:'Naturaleza, arte y curiosidad. Tres capítulos para todo lo que despierta tu manera de mirar la vida.',creditos:[['Para','Diana'],['Lo que admiro','Tu curiosidad y tus ganas de descubrir']],episodios:[
 ep('La libertad de mirar más lejos','Volar, descubrir la naturaleza y encontrar tiempo para lo que te hace sentir viva.',4,[
 [6,'Volar tiene algo de asomarse','a un mundo que todavía sorprende.'],['montanas','Me gusta que las alturas','despierten tanta emoción en ti.'],[7,'Que el campo y la naturaleza','tengan un lugar especial en tus gustos.'],[cascada,'Que una cascada pueda invitarte','a dejar las prisas por un momento.'],['campo','Deseo que tengas tiempo','para disfrutar de lo que te hace bien.'],[15,'Y que podamos compartir planes','que nos llenen de buenos recuerdos.'],[21,'Descubrir sin querer hacerlo todo de golpe.','Disfrutar también el camino.'],[vid(2),'Guardar algunos de esos momentos','y volver a sentirlos al recordarlos.'],[6,'Diana, que sigan llegando cosas','que te den ganas de mirar más lejos.']]),
 ep('Historias dentro de otras historias','Libros, museos, teatro y cine: planes que me gustaría compartir contigo.',5,[
 ['biblioteca','Dentro de un libro caben mundos.','Me gustaría conocer cuáles te acompañan.'],[24,'Escucharte hablar de una lectura','que te haya dejado pensando.'],['arte','Compartir una visita a un museo,','detenernos frente a algo que nos llame la atención.'],[16,'Ir al teatro o elegir una película.','Darnos tiempo para disfrutar la función.'],['noche','También una de terror,','de esas que tanto te gustan.'],[23,'Después, conversar sobre lo que sentimos.','Saber qué viste tú en esa misma historia.'],[14,'Me gusta que podamos tener','miradas distintas y ganas de compartirlas.'],[9,'Que nuestros gustos nos regalen','más formas de pasar tiempo juntos.'],['biblioteca','Y que entre tantas historias','la nuestra siga encontrando sus propias páginas.']]),
 ep('La persona que estás construyendo','Tu camino en psicología, tus metas y el apoyo que quiero ofrecerte.',1,[
 [10,'Estás estudiando psicología.','Ese camino también es parte de tus sueños.'],[14,'Quiero conocer lo que vas aprendiendo','y escuchar lo que te resulta interesante.'],['biblioteca','Que tengas espacio para concentrarte,','para leer y para seguir descubriendo.'],[24,'Y tiempo para descansar','cuando el día haya pedido mucho de ti.'],[20,'Deseo animarte con respeto.','Que sientas interés por las metas que elijas.'],[13,'Celebrar tus avances contigo.','Preguntarte cómo puedo acompañarte mejor.'],['campo','Que crecer también deje lugar','para disfrutar las cosas que te gustan.'],[8,'Me importa la persona que eres,','tus ideas, tus gustos y tus ilusiones.'],[10,'Diana, deseo que encuentres motivos','para sentirte orgullosa de tu propio camino.']])]},
 {num:14,tipo:'serie',titulo:'Nuestro mañana se escribe hoy',anio:2026,clasificacion:'TP',imagen:portada(23),...track(8),sinopsis:'Agradecer, hacer equipo y soñar con paciencia. El futuro que deseamos también empieza en cómo cuidamos nuestros días.',creditos:[['Para','Diana'],['Lo que deseo','Seguir construyendo contigo']],episodios:[
 ep('Lo que quiero agradecerte hoy','Una pausa para reconocer lo que este año y medio significa en mi vida.',9,[
 [1,'Hoy quiero decir gracias','sin esperar otra fecha especial.'],[2,'Por este año y medio','de momentos compartidos contigo.'],[3,'Por lo especial que se vuelve el día','cuando encuentro un instante para nosotros.'],[8,'Por las sonrisas de los días buenos.','Por lo mucho que disfruto tenerte cerca.'],[12,'También por la oportunidad de aprender','de los momentos que nos han costado.'],[vid(1),'Por los recuerdos que hoy puedo mirar','y que siguen teniendo algo nuestro.'],[18,'Deseo que ese agradecimiento','se note en mis detalles y en mi tiempo.'],[9,'En escucharte con atención.','En hacer espacio para compartir.'],[23,'Gracias, Diana.','Valoro mucho esta historia que estamos viviendo.']]),
 ep('Una meta, dos manos','Hablar de nuestros planes y avanzar con pequeños pasos que los dos elijamos.',6,[
 [11,'Me gustaría que conversemos','sobre lo que queremos para nosotros.'],[19,'Que haya espacio para tus ideas','y también para lo que yo imagino.'],['campo','Sin tener que resolver todo hoy.','Con calma para descubrir lo que compartimos.'],[21,'Elegir una meta que nos ilusione.','Pensar qué primer paso podemos dar.'],[20,'Reconocer nuestros esfuerzos.','Darnos ánimo cuando algo tome más tiempo.'],[15,'Respetar las metas personales','que también forman parte de nuestras vidas.'],[vid(2),'Y no olvidarnos de disfrutar','mientras vamos haciendo planes.'],[9,'Quiero hacer equipo contigo.','Que nuestras decisiones tengan lugar para los dos.'],[23,'El mañana se va construyendo','con los pequeños pasos de hoy.']]),
 ep('Un sueño que cuidamos juntos','La ilusión de tener un hijo y la paciencia para seguir disfrutando nuestra vida de pareja.',8,[
 [11,'Hay un futuro que nos ilusiona:','algún día tener un hijo.'],['flores','Me da ternura pensar en ese sueño','que hoy compartimos con amor.'],[12,'Quiero que podamos hablar de él','con paciencia y con confianza.'],[8,'Y que también disfrutemos de nosotros,','de la vida que ya estamos compartiendo.'],['campo','Seguir haciendo recuerdos,','cuidando nuestras metas y nuestros días.'],[18,'Imaginar un hogar donde haya','ternura, escucha y ganas de aprender.'],[atardecer,'Vivir esta espera sin ponerle una fecha.','Hacerle lugar a la ilusión y al presente.'],[9,'Diana, quiero seguir caminando contigo.','Cuidar lo que somos y lo que deseamos ser.'],[23,'Nuestra historia todavía tiene páginas abiertas.','Me ilusiona seguir escribiéndolas entre los dos.']])]}];
c.temporadas.push(...nuevos,...series);
c.fotos.puzzle='assets/fotos/puzzle-199.webp';
c.sitio.sinopsis='Un año y medio contigo, Diana. Doce películas, tres series y siete juegos para agradecer nuestra historia, acompañar tus sueños y seguir construyendo lo que viene. También nuestras fotos, videos y canciones, en un lugar para volver a ellos.';
c.paquete=199;
c.creditos.splice(-1,0,['Más escenarios simbólicos','Unsplash · Campo, arte y cielo nocturno']);
})();
