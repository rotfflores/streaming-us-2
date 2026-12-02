/* Pedido independiente · Delia · Nuestro Capítulo ($79). */
(() => {
 const c=window.TDN, B='Delia', A='Quien te quiere';
 const foto=n=>`assets/fotos/foto-${String(n).padStart(2,'0')}.webp`;
 const portada=n=>`assets/fotos/portada-${String(n).padStart(2,'0')}.webp`;
 const ambiente=n=>`assets/ambiente/${n}.webp`;
 const sunset={img:'assets/ambiente/atardecer.mp4',poster:ambiente('atardecer')};
 const olas={img:'assets/ambiente/olas.mp4',poster:ambiente('olas')};
 const tracks=[['Sin avisar llegaste tú','sin-avisar'],['Espero con ansias · Remmy Valenzuela','espero-con-ansias'],['El color de tus ojos · Banda MS','el-color-de-tus-ojos'],['Tatuajes · Joan Sebastian','tatuajes'],['Un idiota · Joan Sebastian','un-idiota']].map(([titulo,slug])=>({titulo,src:`assets/audio/${slug}.mp3`}));
 const dedicatoria='Delia, quiero que sepas que siempre estaré para ti, en las buenas y en las malas. Para celebrar tus alegrías, escucharte cuando algo te preocupe y acompañarte cuando el camino se vuelva difícil. No tienes que tener todas las respuestas ni ser fuerte a cada momento para merecer cariño. Quiero cuidar de lo nuestro con respeto, paciencia y hechos. Gracias por formar parte de mi vida. Te quiero y deseo que, al ver este regalo, recuerdes que puedes contar conmigo.';
 Object.assign(c.pareja,{nombreA:A,nombreB:B,apodos:[B,'mi amor'],apodo:B,fechaInicio:'',anioInicio:'',anios:0,aniosManual:0,fechaCodigo:'',ciudad:'',primeraCita:'',cancion:tracks[0].titulo,artista:'',viajes:[],dificiles:[],anecdota:'',culpableAnecdota:2,gustosB:[],suenos:['Acompañarte en lo que sueñes lograr','Cuidar nuestra confianza y nuestro cariño','Hacer tiempo para disfrutar juntos'],mensajeFinal:dedicatoria});
 Object.assign(c.fotos,{hero:'assets/fotos/hero.webp',perfilB:foto(13),perfilPareja:foto(1),t0:foto(1),t1:foto(2),t2:foto(3),t3:foto(4),t4:foto(5),t5:foto(6),t6:foto(8),t7:foto(10),final:portada(5),puzzle:foto(1),puzzle2:foto(5),postCreditos:foto(10)});
 Object.assign(c.media,{intro:'assets/audio/intro.mp3',temporadas:tracks.map(t=>t.src),canciones:tracks.map(t=>t.titulo),musica:'',videoFinal:'assets/video/para-delia.mp4',audioRemitente:''});
 Object.assign(c.acceso,{demo:false,cualquierClave:false,password:'delia',pistaPassword:'Tu nombre, en minúsculas.',estreno:''});
 Object.assign(c.notificacion,{whatsapp:'527621113558',email:'',endpoint:''});
 Object.assign(c.sitio,{url:'https://streaming-us-2.rotfstudio.com/delia/',coincidencia:100,clasificacion:'TP',clasificacionTexto:'Hecho con cariño para ti',heroTag:'EXCLUSIVO PARA DELIA',heroTop:'En las buenas y en las malas',sinopsis:'Delia, este regalo guarda algo que quiero que recuerdes siempre: puedes contar conmigo. Cuatro películas y una serie para decirte cuánto te quiero y cuánto deseo acompañarte.',estrenoTexto:'Una dedicatoria especial, solo para ti',generos:['Para ti','Amor','Siempre a tu lado'],filaRecomendada:'Palabras que quiero dedicarte'});
 const scene=(media,texto)=>typeof media==='number'?{img:foto(media),texto}:typeof media==='string'?{img:ambiente(media),texto}:{...media,texto};
 const scenes=rows=>rows.map(([m,...t])=>scene(m,t));
 const film=(num,titulo,n,track,sinopsis,rows)=>({num,tipo:'pelicula',titulo,anio:2026,clasificacion:'TP',imagen:portada(n),musica:track.src,cancion:track.titulo,top10:num===0,sinopsis,creditos:[['Para',B],['Con todo mi cariño',A],['Banda sonora',track.titulo]],episodios:[{titulo,duracion:96,descripcion:sinopsis,escenas:scenes(rows),interaccion:null,recompensa:''}]});
 const films=[
 film(0,'Qué bonito que seas tú',1,tracks[0],'Hay sentimientos que merecen convertirse en palabras. Delia, hoy quiero dedicarte las mías y recordarte lo especial que eres para mí.',[
  [1,'Delia, este regalo tiene tu nombre.','Y todo mi cariño en cada palabra.'],
  [3,'A veces una foto dice mucho.','Hoy quiero decirte un poquito más.'],
  ['cielo','Qué bonito tener a alguien','a quien dedicarle una canción.'],
  [4,'Qué bonito que al pensar en ti','me nazcan ganas de cuidarte.'],
  [5,'Quiero hacerte sentir querida,','también en los días más sencillos.'],
  [sunset,'Sin esperar una fecha especial.','Sin necesitar una ocasión perfecta.'],
  [6,'Hoy quiero detenerme','y recordarte que me importas.'],
  [7,'Deseo que mi cariño se note','en mi forma de escucharte y tratarte.'],
  [8,'Que estas imágenes te regalen','una sonrisa y un ratito bonito.'],
  [1,'Delia, qué bonito que seas tú.','Te quiero, y quería que lo supieras.']]),
 film(1,'En las buenas y en las malas',5,tracks[1],'Mi promesa para ti: compartir tus alegrías y acompañarte cuando las cosas cuesten, con paciencia, respeto y ganas de escucharte.',[
  [5,'Hay algo que quiero decirte claro:','siempre estaré para ti, Delia.'],
  [10,'En las buenas, para reír contigo','y celebrar lo que te haga feliz.'],
  [olas,'En las malas, para escucharte','sin exigirte que todo esté bien.'],
  [11,'No tienes que encontrar','las palabras perfectas para hablarme.'],
  [2,'Puedes contarme lo que te preocupe,','o pedirme compañía en silencio.'],
  ['horizonte','Quiero estar cerca cuando necesites','calma, un abrazo o un poco de ánimo.'],
  [12,'Acompañarte también es respetar','tus tiempos y lo que sientes.'],
  [sunset,'Si un día el camino pesa,','quiero ayudarte a hacerlo más ligero.'],
  [4,'Mi deseo es cuidar esta promesa','con hechos, además de palabras.'],
  [5,'En las buenas y en las malas.','Cuenta conmigo, Delia.']]),
 film(2,'Gracias por ser parte de mi vida',4,tracks[2],'Una pausa para agradecerte y decirte lo mucho que significa poder compartir este cariño contigo.',[
  [4,'Hoy quiero decirte gracias.','Sin prisas y con todo mi corazón.'],
  [6,'Gracias por ser parte de mi vida.','Por ser tú, Delia.'],
  ['rosas','Hay cariños que merecen','cuidarse con pequeños detalles.'],
  [13,'Este es uno de ellos:','unas palabras pensadas solo para ti.'],
  [7,'Me gusta poder dedicarte','algo que te haga sonreír.'],
  [olas,'Deseo que sientas tranquilidad','al pensar en lo que compartimos.'],
  [9,'Que podamos mirarnos con cariño','y hablarnos con sinceridad.'],
  [14,'Quiero seguir encontrando formas','de hacerte sentir importante.'],
  [3,'Y no dejar para después','las cosas bonitas que quiero decirte.'],
  [10,'Gracias por estar en mi vida.','Estas canciones y palabras son para ti.']]),
 film(3,'Todo lo bonito que deseo contigo',10,tracks[3],'Deseos para lo que viene: tiempo juntos, confianza y apoyo para que cada uno pueda perseguir sus sueños.',[
  [10,'Pensar en lo que viene contigo','me llena de ilusión.'],
  ['horizonte','No necesito tener un plan perfecto','para querer acompañarte.'],
  [2,'Deseo que hagamos tiempo','para conversar y escucharnos.'],
  [8,'Que podamos reír de cosas sencillas','y disfrutar de nuestra compañía.'],
  [sunset,'Que tus metas tengan espacio,','y que sientas mi apoyo al perseguirlas.'],
  [13,'Quiero alegrarme por tus logros','y darte ánimo cuando algo cueste.'],
  [6,'Deseo que cuidemos la confianza','con respeto y sinceridad.'],
  ['cielo','Que aprendamos a decir lo que sentimos','sin miedo a ser escuchados.'],
  [5,'Y que sigamos creando momentos','que nos dé gusto recordar.'],
  [1,'Delia, quiero construir algo bonito contigo.','Un día y un detalle a la vez.']])
 ];
 const ep=(titulo,descripcion,rows)=>({titulo,descripcion,duracion:72,musica:tracks[4].src,cancion:tracks[4].titulo,escenas:scenes(rows),interaccion:null,recompensa:''});
 const serie={num:4,tipo:'serie',titulo:'Puedes contar conmigo',anio:2026,clasificacion:'TP',imagen:portada(3),musica:tracks[4].src,cancion:tracks[4].titulo,sinopsis:'Tres capítulos sobre lo que quiero ofrecerte: escucha, compañía y un cariño que se cuide cada día.',creditos:[['Para',B],['Una promesa','Estar para ti, en las buenas y en las malas']],episodios:[
  ep('Cuando tengas motivos para sonreír','Quiero compartir tus alegrías y celebrar lo que te ilusione.',[
   [7,'Cuando algo te haga feliz,','quiero escucharte contarlo.'],
   [4,'Celebrar lo que para ti importa,','aunque a otros les parezca pequeño.'],
   ['rosas','Darte ánimo cuando empieces algo','y alegrarme cuando lo consigas.'],
   [13,'Que sepas que tus sueños','merecen atención y cariño.'],
   [sunset,'Deseo compartir contigo','muchas razones para sonreír.'],
   [1,'En tus días bonitos, Delia,','también quiero estar para ti.']]),
  ep('Cuando necesites un abrazo','No tienes que estar bien todo el tiempo para contar conmigo.',[
   [11,'Y si un día no te sientes bien,','no tienes que disimular conmigo.'],
   [olas,'Quiero escucharte con calma,','sin apresurar lo que estés sintiendo.'],
   [14,'A veces no hacen falta consejos:','hace falta alguien que se quede cerca.'],
   [2,'Quiero preguntarte qué necesitas','y respetar tu manera de vivirlo.'],
   ['cielo','Ojalá mi compañía te recuerde','que no tienes que cargar sola con todo.'],
   [5,'En los días difíciles, Delia,','también puedes contar conmigo.']]),
  ep('Mi promesa, cada día','El cariño también se demuestra: escuchando, respetando y haciendo tiempo.',[
   [3,'Prometer estar es bonito.','Cuidar esa promesa es lo que quiero.'],
   [6,'Con atención cuando me hables.','Con respeto cuando pensemos distinto.'],
   ['horizonte','Con ganas de hacer tiempo','para lo que es importante para los dos.'],
   [9,'Con sinceridad para decir lo que siento','y disposición para escucharte.'],
   [sunset,'Quiero acompañarte con cariño,','en lo sencillo y en lo que cueste.'],
   [10,'Siempre estaré para ti, Delia.','En las buenas y en las malas.']])
 ]};
 c.temporadas.splice(0,c.temporadas.length,...films,serie);
 c.extras=[{titulo:'Una dedicatoria para ti',img:foto(1),texto:dedicatoria},{titulo:'Lo que quiero agradecerte',img:foto(4),texto:'Gracias por ser parte de mi vida. Deseo que este regalo te haga sentir querida y te recuerde que me importas.'},{titulo:'Lo que deseo contigo',img:foto(5),texto:'Hacer tiempo para nosotros, cuidar la confianza y acompañarte en las metas que te ilusionen. Son deseos que quiero construir contigo.'},{titulo:'Mi promesa',img:foto(10),texto:'Estar para ti en las buenas y en las malas: celebrar tus alegrías, escuchar tus preocupaciones y acompañarte con respeto.'}];
 const carta=[
  'Delia:',
  'Hoy quiero dedicarte algo que puedas volver a mirar cuando necesites una sonrisa o un poquito de compañía. Estas fotos, estas canciones y cada palabra tienen un mismo propósito: hacerte sentir lo mucho que te quiero.',
  'A veces cuesta encontrar cómo decir algo que se siente tan grande. Por eso hoy quiero empezar por lo más importante: siempre estaré para ti, en las buenas y en las malas. Quiero compartir tus alegrías y celebrar contigo lo que te haga feliz. También quiero acompañarte cuando las cosas no salgan como esperabas, cuando tengas dudas o cuando simplemente necesites que alguien te escuche.',
  'No tienes que ser fuerte todo el tiempo. Conmigo puedes decir que estás cansada, que algo te preocupa o que hoy necesitas un abrazo. Y si prefieres un momento de silencio, quiero respetarlo. Acompañarte también significa aprender a escuchar lo que necesitas, sin apresurarte ni decidir por ti.',
  'Gracias por ser parte de mi vida, Delia. Este regalo es una manera de detenerme y decirte algo que no quiero dejar para después: me importas. Quiero que mi cariño se note en cómo te trato, en la atención que te doy y en las ganas de cuidar lo que compartimos.',
  'Me ilusiona pensar en todo lo bonito que podemos seguir construyendo: hacer tiempo para conversar, disfrutar de cosas sencillas, reír juntos y apoyarnos en nuestras metas. Deseo que tus sueños encuentren ánimo en mí, que puedas contarme lo que quieres lograr y que yo sepa acompañarte respetando tu camino.',
  'También quiero poner de mi parte cuando tengamos que entendernos mejor. Hablar con sinceridad, escuchar con paciencia y cuidar el respeto. Quiero que estar juntos nos haga bien y que podamos decir lo que sentimos con confianza.',
  'No hacen falta una fecha especial ni un motivo enorme para recordarte que te quiero. Hoy lo hago con este pequeño mundo preparado para ti. Ojalá cada imagen y cada canción te hagan sentir el cariño con el que está pensado.',
  'Guarda estas palabras, Delia: en tus días felices y en los que cuesten un poco más, puedes contar conmigo. Quiero estar, escucharte y demostrarte con hechos que esta promesa tiene un lugar en mi vida.',
  'Con todo mi cariño,\nquien te quiere.'
 ].join('\n\n');
 Object.assign(c.final,{titulo:'Delia, siempre estaré para ti',imagen:portada(5),sinopsis:'Una carta y cinco preguntas para seguir hablando con el corazón.',preguntas:['¿Qué sentiste al ver este regalo?','¿Qué parte de la dedicatoria te gustaría guardar?','¿Cómo te gusta que te acompañe cuando tienes un día difícil?','¿Qué te gustaría que hiciéramos para cuidar nuestro cariño?','¿Qué sueño o meta te ilusiona y cómo puedo apoyarte?'],carta:()=>carta});
 c.creditos=[['Para',B],['Con todo mi cariño',A],['Mi promesa','En las buenas y en las malas'],['Banda sonora',tracks.map(t=>t.titulo).join(' · ')],['Imágenes de ambiente','Pexels · paisajes para acompañar esta dedicatoria'],['','Esta historia continúa contigo ♡']];
 c.postCreditos={imagen:foto(10),etiqueta:'UNA ÚLTIMA COSA',texto:'Delia, si alguna vez necesitas recordarlo…',anuncio:'Puedes contar conmigo',subtitulo:'Para celebrar tus alegrías y acompañarte en los días difíciles.',sorpresa:'Siempre estaré para ti. En las buenas y en las malas. ♡'};
})();
