/* Pedido independiente: Diego para Zara. */
(() => {
 const c=window.TDN,A='Diego',B='Zara';
 const foto=n=>`assets/fotos/foto-${String(n).padStart(2,'0')}.webp`;
 const portada=n=>`assets/fotos/portada-${String(n).padStart(2,'0')}.webp`;
 const video=n=>({img:`assets/video/recuerdo-${String(n).padStart(2,'0')}.mp4`,poster:`assets/fotos/video-${String(n).padStart(2,'0')}.webp`});
 const tracks=[['Ojitos Lindos — Bad Bunny y Bomba Estéreo','ojitos-lindos'],['Es Por Ti — Juanes','es-por-ti'],['Sabes Una Cosa — Luis Miguel','sabes-una-cosa'],['Solamente Tú — Pablo Alborán','solamente-tu']].map(([titulo,slug])=>({titulo,src:`assets/audio/${slug}.mp3`}));
 Object.assign(c.pareja,{nombreA:A,nombreB:B,nombreCompletoA:A,nombreCompletoB:B,apodos:[B],apodo:B,fechaInicio:'',anioInicio:'',anios:0,aniosManual:0,fechaCodigo:'',ciudad:'',primeraCita:'',cancion:tracks[0].titulo,artista:'Bad Bunny y Bomba Estéreo',viajes:[],dificiles:[],anecdota:'',culpableAnecdota:2,gustosB:[],suenos:['Cuidar nuestro amor con hechos','Ver crecer a nuestro bebé rodeado de amor','Construir una vida juntos con paciencia y confianza'],mensajeFinal:'Zara, siempre serás tú la persona con la que quiero estar y con la que quiero quedarme. Lo que viene será mejor, y quiero construirlo contigo. Te amo. — Diego'});
 Object.assign(c.fotos,{hero:'assets/fotos/hero.webp',perfilB:foto(16),perfilPareja:foto(14),t0:foto(2),t1:foto(11),t2:foto(23),t3:foto(21),t4:foto(17),t5:foto(15),t6:foto(20),t7:foto(22),final:portada(14),puzzle:foto(15),puzzle2:foto(20),postCreditos:foto(23)});
 Object.assign(c.media,{intro:'assets/audio/intro.mp3',temporadas:tracks.map(t=>t.src),canciones:tracks.map(t=>t.titulo),musica:'',videoFinal:'assets/video/siempre-nosotros-con-video-06.mp4',audioRemitente:''});
 Object.assign(c.acceso,{demo:false,password:'zara',pistaPassword:'Tu nombre, en minúsculas.',estreno:''});
 Object.assign(c.notificacion,{whatsapp:'525548758752',email:'',endpoint:''});
 Object.assign(c.sitio,{url:'https://streaming-us-2.rotfstudio.com/diego-zara/index.html?compartir=1',coincidencia:100,clasificacion:'TP',clasificacionTexto:'Nuestra historia de amor',heroTag:'HECHO PARA ZARA',heroTop:'Una historia de Diego para Zara',sinopsis:'Desde que nos conocimos hasta la familia que hoy formamos. Cuatro películas y una serie para decirte lo que no me cabe en palabras: siempre serás tú con quien quiero quedarme.',generos:['Nuestro amor','Nuestra familia','Lo mejor está por venir'],filaRecomendada:'Cada recuerdo me lleva a ti'});
 const scenes=rows=>rows.map(([m,...texto])=>typeof m==='number'?{img:foto(m),poster:foto(m),texto}:{...m,texto});
 const film=(num,titulo,n,track,sinopsis,rows)=>({num,tipo:'pelicula',titulo,anio:2026,clasificacion:'TP',imagen:portada(n),musica:track.src,cancion:track.titulo,top10:num===0,sinopsis,creditos:[['Para',B],['Con todo mi amor',A],['Nuestra historia','Siempre tú. Siempre nosotros.'],['Banda sonora',track.titulo]],episodios:[{titulo,duracion:96,descripcion:sinopsis,escenas:scenes(rows),interaccion:null,recompensa:''}]});
 const films=[
 film(0,'Desde que llegaste',2,tracks[0],'Un recorrido por nuestros primeros recuerdos y por todas las pequeñas cosas que hicieron que quisiera seguir a tu lado.',[
 [2,'Zara, miro estas fotos','y vuelvo a elegir nuestra historia.'],
 [1,'Desde que nos conocimos,','empezamos a llenar la vida de nosotros.'],
 [3,'No sabía todo lo que venía.','Sí sé lo que siento hoy por ti.'],
 [4,'Entre miradas y sonrisas,','fuiste volviéndote parte de mis días.'],
 [5,'Hay momentos sencillos','que contigo guardo como un tesoro.'],
 [video(1),'Y recuerdos que merecen','vivirse una vez más.'],
 [6,'Me gusta lo que somos','cuando nos reímos juntos.'],
 [7,'Cuando el mundo sigue pasando','y yo solo quiero estar contigo.'],
 [8,'También amo nuestras ocurrencias,','esa forma tan nuestra de divertirnos.'],
 [9,'Gracias por cada pequeño instante','que hoy se siente enorme al recordarlo.'],
 [10,'Por los planes más sencillos,','por la alegría de compartirlos contigo.'],
 [11,'Si hoy pudiera decirte algo al principio,','sería: quiero quedarme contigo.']]),
 film(1,'Siempre serás tú',21,tracks[1],'Lo que siento por ti no me cabe en una sola frase. Esta película guarda mis razones para seguir eligiéndote.',[
 [11,'Zara, hay algo que tengo claro:','eres tú con quien quiero estar.'],
 [12,'Tú en nuestras fotos favoritas.','Tú en nuestros días más normales.'],
 [13,'Tú en esos detalles pequeños','que también forman parte de nuestra vida.'],
 [14,'Tú cuando un abrazo','parece poner todo en su lugar.'],
 [video(2),'Tú en los recuerdos que vuelvo a mirar','con una sonrisa que no puedo evitar.'],
 [15,'Quiero seguir dejando huellas contigo.','Hacer de lo nuestro algo que cuidamos.'],
 [16,'No hay palabras suficientes','para decirte cuánto te amo.'],
 [17,'Pero quiero que lo sientas','en cómo te acompaño cada día.'],
 [18,'En tener tiempo para nosotros.','En buscarte y escucharte de verdad.'],
 [19,'En reírnos, incluso de nosotros,','y sentir que podemos ser quienes somos.'],
 [20,'En construir algo bonito,','paso a paso y con nuestras manos.'],
 [21,'Siempre serás tú, Zara.','La persona con la que quiero quedarme.']]),
 film(2,'El amor que ahora somos',23,tracks[2],'Nuestra historia creció. Hoy tenemos un bebé y un motivo más para cuidar el hogar y el amor que compartimos.',[
 [2,'Todo empezó siendo nosotros dos.','Dos vidas que comenzaron a encontrarse.'],
 [14,'Con recuerdos, abrazos','y muchas ganas de seguir juntos.'],
 [17,'Hoy miro lo que hemos vivido','y me emociona lo que ahora somos.'],
 [23,'Tenemos un bebé.','Nuestra historia también se escribe en familia.'],
 [video(3),'Hay pedacitos de nuestra vida','que quiero conservar para siempre.'],
 [22,'Gracias por compartir conmigo','esta etapa tan grande de nuestras vidas.'],
 [15,'Quiero que nuestro hogar tenga','paciencia, ternura y espacio para crecer.'],
 [20,'Que nuestro bebé vea en nosotros','amor que se demuestra con acciones.'],
 [23,'Que nunca le falten abrazos,','cuidado y dos personas dispuestas a aprender.'],
 [video(4),'Y que sigamos guardando momentos','de esta vida que compartimos.'],
 [18,'Quiero acompañarte y hacer equipo.','Que sientas que cuentas conmigo.'],
 [14,'Zara, te amo a ti','y a esta familia que estamos formando.']]),
 film(3,'Lo que viene será mejor',18,tracks[3],'Una promesa de presencia y de acciones: cuidar lo nuestro, hacer equipo y construir juntos una etapa todavía más bonita.',[
 [video(6),'Quiero seguir caminando contigo,','hacia todo lo bonito que nos espera.'],
 [21,'Quiero quedarme contigo.','Y quiero que estemos cada vez mejor.'],
 [7,'No será como antes.','Quiero construir algo mejor contigo.'],
 [10,'Con más tiempo para escucharnos,','más ternura en las cosas pequeñas.'],
 [video(5),'Con momentos que nos recuerden','por qué vale tanto lo que tenemos.'],
 [15,'Quiero cuidar lo nuestro','con hechos que puedas sentir.'],
 [20,'Darnos ánimo para nuestras metas,','sin olvidarnos de disfrutarnos en el camino.'],
 [23,'Ver crecer a nuestro bebé','en una casa llena de amor.'],
 [16,'Seguir admirándote como persona.','Hacer espacio también para tus sueños.'],
 [17,'Siento que todo está a nuestro favor.','Quiero poner de mi parte cada día.'],
 [14,'Lo mejor que deseo para mañana','es seguir construyéndolo contigo.'],
 [21,'Siempre tú. Siempre nosotros.','Te amo, Zara. — Diego']])];
 const ep=(titulo,descripcion,track,rows)=>({titulo,descripcion,duracion:72,musica:track.src,cancion:track.titulo,escenas:scenes(rows),interaccion:null,recompensa:''});
 const serie={num:4,tipo:'serie',titulo:'La vida que quiero contigo',anio:2026,clasificacion:'TP',imagen:portada(17),musica:tracks[3].src,cancion:tracks[3].titulo,sinopsis:'Tres capítulos sobre lo que agradezco, lo que quiero cuidar y el futuro que sueño para nuestra familia.',creditos:[['Protagonistas','Diego y Zara'],['Nuestra razón','El amor y nuestra familia']],episodios:[
 ep('Gracias por nuestra historia','Un gracias por lo vivido y por la familia que hoy compartimos.',tracks[0],[
 [1,'Gracias por aquel principio','que hoy forma parte de nuestra historia.'],[4,'Por cada momento compartido,','por cada foto que nos devuelve una sonrisa.'],[8,'Por la complicidad y las ocurrencias,','por esa alegría que aparece contigo.'],[video(1),'Por estos recuerdos en movimiento,','que guardan algo tan nuestro.'],[11,'Por dejarme compartir tu vida.','Por todo lo que hemos ido construyendo.'],[23,'Por la familia que hoy tenemos.','Por este amor que también aprendemos a cuidar.'],[22,'Gracias, Zara.','Qué bonito que nuestra historia siga.']]),
 ep('Cuidarte también es amarte','El amor que quiero demostrar con escucha, tiempo y compañía.',tracks[1],[
 [16,'Amarte también es escucharte.','Preguntarte cómo estás y quedarme a oírte.'],[14,'Es cuidar nuestros abrazos,','aunque el día haya sido largo.'],[video(2),'Es hacer tiempo para compartir','sin dejar siempre lo bonito para después.'],[15,'Es recordar que somos un equipo.','Que podemos hablar con cariño y respeto.'],[19,'Es seguir riendo contigo,','sin perder esa parte tan nuestra.'],[video(4),'Es valorar los momentos reales,','los que van haciendo nuestra vida.'],[18,'Quiero que sepas que cuentas conmigo.','Quiero demostrarte mi amor así.']]),
 ep('Nuestro mejor capítulo','Los deseos de Diego para una vida en familia, con amor, confianza y nuevos recuerdos.',tracks[3],[
 [video(6),'Sueño con seguir caminando contigo.','Una vida que se sienta nuestra.'],[23,'Ver crecer a nuestro bebé,','acompañarle con paciencia y amor.'],[video(3),'Seguir guardando recuerdos','que un día podamos mirar juntos.'],[17,'Que también haya tiempo para ti,','para tus ilusiones y para nosotros dos.'],[video(5),'Que no nos falten ganas','de encontrar alegría en lo cotidiano.'],[21,'Tenemos mucho por vivir, Zara.','Quiero vivirlo contigo.'],[14,'Lo que viene será mejor.','Y quiero poner mi corazón en hacerlo posible.']])
 ]};
 c.temporadas.splice(0,c.temporadas.length,...films,serie);
 c.extras=[{titulo:'El principio de nosotros',img:foto(2),texto:'Desde que nos conocimos hasta hoy: cada foto guarda una parte de nuestro camino.'},{titulo:'Lo que más quiero decirte',img:foto(21),texto:'Siempre serás tú con quien quiero estar y con quien quiero quedarme. No hay palabras para todo el amor que te tengo.'},{titulo:'Ahora somos familia',img:foto(23),texto:'Nuestro bebé forma parte de esta historia. Quiero cuidar el amor, la compañía y el hogar que compartimos.'},{titulo:'Todo lo que viene',img:foto(20),texto:'Quiero que estemos mejor, hacer equipo contigo y demostrarte mi amor con hechos. Todavía nos esperan muchos recuerdos.'}];
 const carta=[
 'Zara:',
 'Miro estas fotos y me doy cuenta de cuánto ha crecido nuestra historia. Desde que nos conocimos hasta este presente en el que ya tenemos un bebé, hay tantos pedacitos de nosotros que quisiera poder guardar para siempre. Por eso hice esto: para detener un momento la vida y decirte cuánto te amo.',
 'Siempre serás tú con quien quiero estar. Tú con quien quiero quedarme, con quien quiero compartir lo bonito y también aprender a hacer más llevaderos los días que pesan. No encuentro palabras que alcancen para explicarte el amor que te tengo, pero quiero que lo puedas sentir en la vida que construimos.',
 'Gracias por todos los recuerdos que hoy podemos mirar. Por las risas, por las fotos, por los pequeños momentos que quizá parecían uno más y que ahora son parte de algo enorme para mí: nuestra historia. Me emociona pensar que todavía tenemos muchas páginas por escribir.',
 'Hoy tenemos un bebé y una familia que merece todo nuestro cuidado. Quiero acompañarte de verdad en esta etapa, hacer equipo y aprender contigo. Quiero que nuestro bebé crezca rodeado de amor y que tú sientas que cuentas conmigo, en lo grande y en las pequeñas cosas de cada día.',
 'También quiero seguir viéndote a ti, Zara: a la mujer que amo, a la persona que tiene sus propias ilusiones y sus sueños. Deseo escucharte más, apoyarte y cuidar nuestros espacios juntos. Que entre todo lo que la vida nos pide, nunca dejemos de tener tiempo para nosotros.',
 'Quiero decirte que ya no será como antes: quiero que sea mejor. Con más paciencia, más escucha y más maneras de demostrarte lo mucho que me importas. Quiero construirlo con acciones pequeñas y constantes: estar presente, hablar con cariño y cumplir lo que prometo.',
 'Siento que todo está a nuestro favor, y eso me llena de ilusión. Tenemos nuestra historia y una vida por delante. Me gustaría que sigamos haciendo planes, dándonos ánimo y celebrando cada paso que demos como pareja y como familia, sin olvidarnos de disfrutar lo que ya tenemos.',
 'No necesito una fecha especial para recordártelo. Te amo hoy. Te elijo hoy. Quiero quedarme contigo y poner de mi parte para que este amor se sienta cada vez más bonito, más tranquilo y más nuestro.',
 'Gracias por ser parte de mi vida, por nuestra historia y por la familia que estamos formando. Si después de todas estas imágenes y canciones pudiera dejarte una sola certeza, sería esta: siempre serás tú, Zara. Mi deseo es seguir caminando a tu lado.',
 'Con todo mi amor,\nDiego'
 ].join('\n\n');
 Object.assign(c.final,{titulo:'Zara, siempre serás tú',imagen:portada(14),sinopsis:'Lo que siento por ti, una carta y cinco preguntas para seguir escribiendo nuestra historia.',preguntas:['¿Qué recuerdo de nosotros te hizo sonreír más?','¿Qué sentiste al ver nuestra historia hasta hoy?','¿Qué te gustaría que cuidáramos más como pareja?','¿Qué sueño te ilusiona para nuestra familia?','¿Qué te gustaría decirme después de ver este regalo?'],carta:()=>carta});
 c.creditos=[['Para','Zara'],['Con todo mi amor','Diego'],['Nuestra historia','Desde que nos conocimos hasta nuestra familia'],['Banda sonora',tracks.map(t=>t.titulo).join(' · ')],['Lo que más deseo','Quedarme contigo y construir algo cada vez mejor'],['','Siempre tú. Siempre nosotros. ♡']];
 c.postCreditos={imagen:foto(23),etiqueta:'NUESTRA HISTORIA CONTINÚA',texto:'Zara, todavía nos queda lo más bonito…',anuncio:'Una vida por compartir',subtitulo:'Tú, yo y nuestra familia. Quiero seguir construyendo contigo.',sorpresa:'Siempre serás tú. Te amo. — Diego ♡'};
})();
