/* Edición independiente de Isaiah para Lizeth · Nuestro capítulo, $79. */
(() => {
 const c=window.TDN, A='Isaiah', B='Lizeth';
 const foto=n=>`assets/fotos/foto-${String(n).padStart(2,'0')}.webp`;
 const portada=n=>`assets/fotos/portada-${String(n).padStart(2,'0')}.webp`;
 const ambiente=n=>`assets/ambiente/${n}.webp`;
 const video=n=>({img:`assets/video/recuerdo-${String(n).padStart(2,'0')}.mp4`,poster:`assets/fotos/video-${String(n).padStart(2,'0')}.webp`});
 const sunset={img:'assets/ambiente/atardecer.mp4',poster:ambiente('atardecer')};
 const olas={img:'assets/ambiente/olas.mp4',poster:ambiente('olas')};
 const tracks=[['Amarla es un placer · Edición Especial','amarla'],['Quiéreme como te quiero','quiereme'],['Todo cambió · Edición Especial','todo-cambio']].map(([titulo,slug])=>({titulo,src:`assets/audio/${slug}.mp3`}));
 const historia=`Aún recuerdo el día que te conocí, en el lejano 2022 y te hablé por primera ocasión ♥️. Sin imaginar que te volverías muy especial para mí , mi persona favorita y con quien más tiempo compartía . Como todo y sin previo aviso el tiempo pasó su curso natural y tú te volviste una persona muy importante en mi vida eras más que mi amiga eras quien más conocía de mí mi, mis gustos, mis sueños, mis miedos , y sin darme cuenta una noche de julio de 2025 depues de durar días sin hablarte por una discusión sin sentido. Mi corazón y mi yo no pudo más y acepto que me había enamorado de ti. Que mi vida se había vuelto un espiral desastroso al saber que te amaba de una manera más allá de una forma más allá de una amistad y me había alejado de ti por un disgusto que yo mismo ocasione. Depues de volver a ti y hablarte con mucho miedo y tristeza no podía sacarme de mi mente la idea de confesarte mi amor pero también tenía miedo de perderte por completo. Hasta que lo hice ese 28 de noviembre de 2025 aunque de manera desastrosa y poco linda me hizo muy feliz haber sacado todo de mi corazón y que lo aceptaras . El resto lo conoces y te pido perdón por todos los problemas que te causaron mis actitudes inmaduras, me dolió mucho el tiempo sin ti las veces que lloré pensando en ti y como te extrañaba y que lo único que deseaba era estar contigo y cumplir todas las promesas que te he echo 🥺me dolió muchísimo todo el tiempo que estuve sin saber de ti por mi inmadurez y mi orgullo y .. en fin el tiempo continuó y sabemos que lo que pasó , solo en nosotros está la verdad de lo que ha pasado estos años. Eres lo mejor que me ha pasado en mi vida y no hay ni existe cosa que yo no aria por ti mi amor . Quiero que sepas que hoy , mañana y siempre seguirás siendo el amor de mi vida y esta vez vengo con mi corazón en la mano para dártelo y cumplir mis promesas contigo, casarnos en un futuro sercano, vivir juntos, formar una familia tú , yo y un bebé  y llegar hasta viejos juntos y seguir amándonos`;
 Object.assign(c.pareja,{nombreA:A,nombreB:B,apodos:['mi amor','Lizeth'],apodo:'mi amor',fechaInicio:'',anioInicio:2022,anios:0,aniosManual:0,fechaCodigo:'',ciudad:'',primeraCita:'',cancion:tracks[0].titulo,artista:'Edición Especial',viajes:[],dificiles:['El orgullo y la distancia que causaron mis actitudes inmaduras'],anecdota:'En julio de 2025 acepté que me había enamorado de ti. El 28 de noviembre de 2025 te lo confesé.',culpableAnecdota:0,gustosB:[],suenos:['Casarnos en un futuro cercano','Vivir juntos y formar una familia, tú, yo y un bebé','Llegar a viejitos juntos y seguir amándonos'],mensajeFinal:historia});
 Object.assign(c.fotos,{hero:'assets/fotos/hero.webp',perfilB:foto(11),perfilPareja:foto(10),t0:foto(10),t1:foto(2),t2:foto(3),t3:foto(7),t4:foto(8),t5:foto(9),t6:foto(12),t7:foto(13),final:portada(10),puzzle:foto(10),puzzle2:'',postCreditos:foto(10)});
 Object.assign(c.media,{intro:'assets/audio/intro.mp3',temporadas:tracks.map(t=>t.src),canciones:tracks.map(t=>t.titulo),musica:'',videoFinal:'assets/video/para-lizeth.mp4',audioRemitente:''});
 Object.assign(c.acceso,{demo:false,cualquierClave:false,password:'lizeth',pistaPassword:'Tu nombre, mi amor.',estreno:''});
 Object.assign(c.notificacion,{whatsapp:'526621152362',email:'',endpoint:''});
 Object.assign(c.sitio,{url:'https://streaming-us-2.rotfstudio.com/isaiah-lizeth/index.html?compartir=1',coincidencia:100,clasificacion:'TP',clasificacionTexto:'Una historia para ti',heroTag:'EXCLUSIVO PARA LIZETH',heroTop:'Isaiah presenta · Con el corazón en la mano',sinopsis:'Te conocí en 2022. Te volviste mi persona favorita, mi confidente y el amor que un día me atreví a confesarte. Hoy quiero regalarte nuestra historia y los sueños que deseo construir contigo.',generos:['Nuestra historia','Amistad y amor','Un futuro contigo'],filaRecomendada:'Con el corazón en la mano'});
 const scene=(media,texto)=>typeof media==='number'?{img:foto(media),poster:foto(media),texto}:typeof media==='string'?{img:ambiente(media),poster:ambiente(media),texto}:{...media,texto};
 const scenes=rows=>rows.map(([m,...t])=>scene(m,t));
 const film=(num,titulo,n,track,sinopsis,rows)=>({num,tipo:'pelicula',titulo,anio:2026,clasificacion:'TP',imagen:portada(n),musica:track.src,cancion:track.titulo,top10:num===0,sinopsis,creditos:[['Para',B],['Con amor de',A],['Una historia','Desde 2022'],['Banda sonora',track.titulo]],episodios:[{titulo,duracion:96,descripcion:sinopsis,escenas:scenes(rows),interaccion:null,recompensa:''}]});
 const films=[
  film(0,'Sin imaginar que serías tú',10,tracks[0],'En 2022 te hablé por primera vez. Sin saberlo, estaba conociendo a quien se volvería mi persona favorita.',[
   [10,'Lizeth, aún recuerdo cuando te conocí.','Fue en aquel lejano 2022. ♥️'],
   ['cielo','Te hablé por primera ocasión','sin imaginar todo lo que llegarías a ser.'],
   [1,'Poco a poco te volviste muy especial.','Mi persona favorita.'],
   [5,'Eras con quien más tiempo compartía.','Contigo podía ser yo.'],
   [video(1),'Llegaste a conocer mis gustos,','mis sueños y mis miedos.'],
   [4,'Eras mi amiga y mi confidente.','Alguien muy importante en mi vida.'],
   [sunset,'El tiempo siguió su curso.','Y mi corazón comenzó a sentir algo más.'],
   [9,'Hoy miro todo ese camino','y agradezco haberte conocido. — Isaiah']]),
  film(1,'Aquella noche de julio',4,tracks[2],'Una discusión, días de silencio y una verdad que ya no pude ocultarme: me había enamorado de ti.',[
   ['horizonte','Una noche de julio de 2025','tuve que aceptar lo que sentía.'],
   [12,'Llevábamos días sin hablarnos','por una discusión sin sentido.'],
   [olas,'Me había alejado por un disgusto','que yo mismo había ocasionado.'],
   [13,'Mi corazón ya no pudo más.','Me había enamorado de ti.'],
   [11,'Te amaba más allá de una amistad.','Y estar lejos de ti me dolía.'],
   ['cielo','Cuando volví a hablarte,','tenía miedo y tristeza.'],
   [video(3),'Quería decirte lo que sentía,','pero temía perderte por completo.'],
   [4,'Hoy sé lo importante que eres.','Y quiero aprender a cuidarte mejor.']]),
  film(2,'28 de noviembre: te lo dije',3,tracks[1],'El 28 de noviembre de 2025 saqué lo que llevaba en el corazón. No salió como soñaba, pero me hizo feliz que lo recibieras.',[
   [3,'El 28 de noviembre de 2025','por fin te confesé mi amor.'],
   ['rosas','No fue de la manera más linda.','Me ganaron los nervios y el miedo.'],
   [8,'Pero me hizo muy feliz','haberlo sacado todo de mi corazón.'],
   [video(2),'Y me hizo feliz que lo aceptaras.','Esa parte de nosotros siempre la guardo.'],
   [2,'Gracias por lo que hemos compartido,','por haber sido tan importante para mí.'],
   ['horizonte','También reconozco mis errores.','Mis actitudes inmaduras te causaron problemas.'],
   [video(4),'Te pido perdón, mi amor.','Quiero que mis hechos acompañen mis palabras.'],
   [10,'Lo que vivimos lo sabemos nosotros.','Yo sé cuánto te amo.']]),
  film(3,'Con el corazón en la mano',7,tracks[0],'Hoy vuelvo con amor, con responsabilidad por mis errores y con el deseo de cumplir mis promesas contigo.',[
   [7,'Hoy vengo con mi corazón en la mano,','para dártelo a ti.'],
   [video(5),'Quiero cumplir mis promesas contigo.','Dar pasos reales hacia lo que soñamos.'],
   [sunset,'Sueño con casarnos','en un futuro cercano.'],
   [6,'Con vivir juntos','y construir un hogar lleno de cariño.'],
   ['cielo','Con formar una familia:','tú, yo y un bebé.'],
   [olas,'Con llegar hasta viejitos juntos','y seguir amándonos.'],
   [10,'Eres lo mejor que me ha pasado.','Quiero cuidarte con amor y respeto.'],
   [11,'Hoy, mañana y siempre,','seguirás siendo el amor de mi vida. ♥️']])
 ];
 const ep=(titulo,descripcion,track,rows)=>({titulo,descripcion,duracion:78,musica:track.src,cancion:track.titulo,escenas:scenes(rows),interaccion:null,recompensa:''});
 const serie={num:4,tipo:'serie',titulo:'Hoy, mañana y siempre',anio:2026,clasificacion:'TP',imagen:portada(10),musica:tracks[1].src,cancion:tracks[1].titulo,sinopsis:'Tres capítulos para agradecerte, hablarte sin orgullo y soñar con una vida a tu lado.',creditos:[['Para',B],['De',A]],episodios:[
  ep('Gracias por conocerme así','Por conocer mis gustos, mis miedos y mis sueños; por volverte mi persona favorita.',tracks[0],[
   [9,'Gracias por haber llegado a mi vida,','por todo lo que significas para mí.'],
   [2,'Conociste mis gustos','y los sueños que guardaba.'],
   ['rosas','También conociste mis miedos.','Eso hacía muy especial nuestra amistad.'],
   [5,'Contigo compartía tanto tiempo','que te volviste mi persona favorita.'],
   ['cielo','Quiero saber escucharte también,','conocer lo que hoy sueñas tú.'],
   [8,'Acompañarte en tus metas','y hacerte sentir querida.'],
   [10,'Gracias, Lizeth.','Me alegra que nuestros caminos se encontraran.']]),
  ep('Lo que quiero hacer mejor','Pedir perdón también es comprometerme a hablar con respeto, escuchar y actuar con madurez.',tracks[2],[
   ['horizonte','Me dolió mucho el tiempo sin ti.','Lloré pensando en cuánto te extrañaba.'],
   [12,'Reconozco mi inmadurez','y el orgullo que nos hizo daño.'],
   [olas,'Quiero aprender a hablar a tiempo,','sin convertir un disgusto en distancia.'],
   [13,'A escucharte con calma','y hacerme responsable de mis actos.'],
   ['cielo','A respetar lo que sientes','y el tiempo que tú necesites.'],
   [4,'El amor que te digo sentir','quiero demostrarlo con hechos.'],
   [10,'Que cuidarnos sea parte','de cada capítulo que venga.']]),
  ep('El hogar que sueño contigo','Casarnos, vivir juntos, formar una familia y llegar a viejitos: deseos para construir paso a paso.',tracks[1],[
   [7,'Me emociona pensar en un futuro','que podamos construir los dos.'],
   [sunset,'Sueño con el día de casarnos,','con elegirnos con alegría.'],
   [2,'Con un hogar donde podamos hablar,','descansar y sentirnos acompañados.'],
   ['cielo','Con una familia: tú, yo y un bebé.','Un sueño que quiero cuidar contigo.'],
   [1,'Con aprender a ser un equipo','en las cosas pequeñas de cada día.'],
   [olas,'Con llegar a viejitos juntos,','sin dejar de decirnos cuánto nos amamos.'],
   [10,'Lizeth, mi amor:','mi ilusión más bonita sigue siendo contigo.']])
 ]};
 c.temporadas.splice(0,c.temporadas.length,...films,serie);
 c.extras=[{titulo:'2022 · El comienzo',img:foto(10),texto:'Te hablé por primera ocasión sin imaginar que serías tan especial para mí.'},{titulo:'Julio de 2025 · Lo entendí',img:ambiente('cielo'),texto:'Después de días sin hablarnos, acepté que me había enamorado de ti.'},{titulo:'28 de noviembre de 2025 · Mi confesión',img:foto(3),texto:'Saqué lo que llevaba en mi corazón. Aunque no salió de la forma más linda, me hizo feliz que lo aceptaras.'},{titulo:'Lo que sueño contigo',img:foto(7),texto:'Casarnos, vivir juntos, formar una familia y llegar a viejitos amándonos.'}];
 Object.assign(c.final,{titulo:'Lizeth, mi corazón es para ti',imagen:portada(10),sinopsis:'Quiero escucharte y regalarte estas palabras, con todo mi amor.',preguntas:['¿Qué sentiste al recorrer nuestra historia?','¿Qué recuerdo de nosotros guardas con más cariño?','¿Qué te gustaría que aprendiera para cuidarte mejor?','¿Cómo imaginas el hogar que podríamos construir juntos?','¿Qué sueño te gustaría compartir conmigo en el próximo capítulo?'],carta:()=>`Lizeth, mi amor:\n\n${historia}\n\nCon todo mi amor,\nIsaiah ♥️`});
 c.creditos=[['Para',B],['Con todo mi amor',A],['Nuestro encuentro','2022'],['Cuando lo comprendí','Julio de 2025'],['Mi confesión','28 de noviembre de 2025'],['Banda sonora',tracks.map(t=>t.titulo).join(' · ')],['Mi deseo','Cuidarte mejor y construir un futuro contigo'],['Imágenes de ambiente','Pexels · paisajes para acompañar nuestros sueños'],['','Hoy, mañana y siempre ♥️']];
 c.postCreditos={imagen:foto(10),etiqueta:'ESCENA POST-CRÉDITOS',texto:'Lizeth, aún nos quedan sueños por escribir…',anuncio:'Mi próximo capítulo lo sueño contigo',subtitulo:'Un hogar, una familia y el amor que quiero seguir cuidando, paso a paso.',sorpresa:'Te amo, hoy, mañana y siempre. — Isaiah ♥️'};
})();
