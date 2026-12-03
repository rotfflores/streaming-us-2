(() => {
 const c=window.TDN;
 const foto=n=>`assets/fotos/foto-${String(n).padStart(2,'0')}.webp`;
 const portada=n=>`assets/fotos/portada-${String(n).padStart(2,'0')}.webp`;
 const ambiente=n=>`assets/ambiente/${n}.webp`;
 const clip=n=>n===1?{img:'assets/video/serenata-01-sin-telefono.mp4',poster:'assets/fotos/serenata-01-sin-telefono.webp'}:{img:`assets/video/serenata-${String(n).padStart(2,'0')}.mp4`,poster:`assets/fotos/serenata-${String(n).padStart(2,'0')}.webp`};
 const mar={img:'assets/ambiente/olas.mp4',poster:ambiente('olas')};
 const sol={img:'assets/ambiente/atardecer.mp4',poster:ambiente('atardecer')};
 const tracks=[['Solamente una vez','solamente-una-vez'],['Toda una vida','toda-una-vida'],['A Thousand Years — Christina Perri','a-thousand-years'],['Cuando Estaba Sola','cuando-estaba-sola'],["Can't Help Falling in Love — Elvis Presley",'elvis-cant-help-falling-in-love']].map(([titulo,slug])=>({titulo,src:`assets/audio/${slug}-climax.mp3`}));
 Object.assign(c.pareja,{nombreA:'Tania',nombreB:'Lulú',nombreCompletoA:'Tania Rodríguez Corona',nombreCompletoB:'Lulú Muñoz',apodos:['Lulú'],apodo:'Lulú',fechaInicio:'',anioInicio:'',anios:0,aniosManual:0,fechaCodigo:'',ciudad:'',primeraCita:'Una comida que se convirtió en el comienzo de nuestra historia',cancion:tracks[0].titulo,artista:'',viajes:[],dificiles:[],anecdota:'Un número de WhatsApp para un grupo terminó acercándonos de una manera hermosa.',culpableAnecdota:2,gustosB:[],suenos:['Seguir juntas toda la vida','Cuidar nuestra compañía y nuestra comunicación','Construir un futuro de amor sincero'],mensajeFinal:'Lulú, le agradezco a Dios que estés conmigo. Mi amor por ti es sincero y quiero compartir contigo toda la vida.'});
 Object.assign(c.fotos,{hero:'assets/fotos/hero.webp',perfilB:foto(14),perfilPareja:foto(2),t0:foto(1),t1:foto(3),t2:foto(6),t3:foto(10),t4:foto(12),t5:foto(13),t6:foto(16),t7:foto(22),final:portada(13),puzzle:foto(13),puzzle2:foto(6),postCreditos:foto(14)});
 Object.assign(c.media,{intro:'assets/audio/intro.mp3',temporadas:tracks.map(t=>t.src),canciones:tracks.map(t=>t.titulo),musica:'',videoFinal:'assets/video/nuestra-promesa-v2.mp4',cierreContinuo:'assets/video/cierre-companera-vida.mp4',audioRemitente:''});
 Object.assign(c.acceso,{demo:false,password:'lulu',pistaPassword:'Tu nombre de cariño, sin acento.',estreno:''});
 Object.assign(c.notificacion,{whatsapp:'525512448875',email:'',endpoint:''});
 Object.assign(c.sitio,{url:'https://streaming-us-2.rotfstudio.com/lulu-munoz/index.html?compartir=1',coincidencia:100,clasificacion:'TP',clasificacionTexto:'Nuestro amor',heroTag:'SOLO PARA LULÚ',heroTop:'Nuestra historia merece volver a verse',sinopsis:'Una comida, una presentación y un mensaje que lo cambiaron todo. Lulú, aquí están nuestros desayunos, nuestras llamadas, tus sonrisas y el amor con el que quiero seguir a tu lado toda la vida.',generos:['Nuestra historia','Amor sincero','Un futuro juntas'],filaRecomendada:'Cada capítulo me lleva a ti'});
 const scenes=rows=>rows.map(([m,...texto])=>typeof m==='number'?{img:foto(m),poster:foto(m),texto}:typeof m==='string'?{img:ambiente(m),poster:ambiente(m),texto}:{...m,texto});
 const ep=(titulo,descripcion,track,rows,duracion=102)=>({titulo,descripcion,duracion,musica:track.src,cancion:track.titulo,escenas:scenes(rows),interaccion:null,recompensa:''});
 const film=(num,titulo,n,track,sinopsis,rows)=>({num,tipo:'pelicula',titulo,anio:2026,clasificacion:'TP',imagen:portada(n),musica:track.src,cancion:track.titulo,top10:num===0,sinopsis,creditos:[['Para','Lulú Muñoz'],['Una historia','Nuestra vida juntas'],['Banda sonora',track.titulo]],episodios:[ep(titulo,sinopsis,track,rows)]});
 const films=[
 film(0,'El día que llegaste',1,tracks[0],'El 22 de mayo de 2025 nos conocimos. Primero fue un saludo amable; el amor llegó después, cuando un beso cambió lo que sentía.',[
 [clip(1),'Antes de seguir, guardemos esta serenata.','Uno de los recuerdos que nos acompañan.'],
 [1,'Lulú, nos conocimos el 22 de mayo de 2025.','Todavía me emociona pensar en aquel encuentro.'],
 [2,'Tú estabas comiendo con dos compañeras.','Yo me acerqué a saludar.'],
 ['cielo','Entre los saludos, quise conocerte.','Y pedí que nos presentaran.'],
 [3,'En ese momento no sentía algo romántico.','Me acerqué con amabilidad, como compañera.'],
 [4,'Te pedí tu número para agregarte a un grupo.','Un detalle sencillo que nos abrió una puerta.'],
 [5,'Después volví a mi mesa y te escribí.','Un saludo amable, de compañera a compañera.'],
 [6,'A partir de ahí empezamos a tratarnos.','Al principio fue compañía; el amor llegaría después.'],
 [sol,'Hay encuentros que parecen pequeños.','Hasta que miras todo lo que nació de ellos.'],
 [1,'Después te pedí un beso.','Fue entonces cuando mis sentimientos cambiaron.'],
 [4,'No planeé enamorarme de ti.','Pero aquel beso abrió algo hermoso en mí.'],
 [6,'Si pudiera volver a aquella mesa,','volvería a presentarme contigo.']]),
 film(1,'La vida se volvió compañía',10,tracks[2],'Los desayunos, las llamadas y esos detalles que hicieron que estar juntas se sintiera cada vez más bonito.',[
 [19,'Entre una conversación y otra,','fuimos encontrando un mundo para las dos.'],
 [20,'También están los detalles pequeños.','Esos que se guardan con mucho cariño.'],
 [21,'Una imagen, un objeto, un recuerdo.','A veces ahí cabe lo que sentimos.'],
 [7,'Después llegaron muchos desayunos.','Y las ganas de volver a compartir la mesa.'],
 [8,'Nos veíamos en el trabajo.','Y siempre encontraba algo que quería contarte.'],
 [9,'Hablábamos por teléfono por la mañana,','por la tarde y entre las cosas del día.'],
 [10,'Lo cotidiano empezó a sentirse distinto.','Porque ahora también estabas tú.'],
 [11,'Me gusta muchísimo estar contigo.','La buena compañía tiene tu nombre.'],
 [12,'No todo lo vemos de la misma manera.','Quiero que podamos escucharnos con cariño.'],
 [13,'Lo que siento por ti es sincero.','Y quiero cuidarlo también con mis acciones.'],
 [mar,'Deseo más tiempo para las dos.','Más calma para hablar y entendernos.'],
 [13,'Gracias por cada momento agradable.','Gracias por dejarme compartir tu vida.']]),
 film(2,'Tu felicidad también es la mía',14,tracks[1],'Tus sonrisas, las flores y las serenatas: recuerdos que me recuerdan lo feliz que me hace verte feliz.',[
 [14,'La más bonita del mundo.','En verdad me hace muy feliz verte feliz.'],
 [15,'Quiero seguir teniendo detalles contigo.','Encontrar maneras de hacerte sonreír.'],
 ['rosas','Hay palabras que quisiera entregarte','con la misma ternura que unas flores.'],
 [17,'Eres una parte muy importante de mi vida.','Y agradezco todo lo que compartimos.'],
 [22,'En los días sencillos también hay amor.','En las ganas de estar y de acompañarnos.'],
 [sol,'Le agradezco a Dios que estés conmigo.','Por tu presencia y por esta historia.'],
 [16,'Y entre nuestros recuerdos más recientes,','también están estas flores de cumpleaños.'],
 [18,'Una serenata con tu nombre.','Un momento preparado para celebrarte.'],
 [clip(2),'Esta serenata también tiene su lugar.','Entre las alegrías que quiero guardar contigo.'],
 [14,'Ojalá nunca te falten motivos para reír.','Quiero seguir compartiendo tus alegrías.'],
 [16,'Que lo bonito no termine en una fecha.','Que sigamos cuidando los detalles cada día.'],
 [18,'Toda una vida me parece una ilusión hermosa','si puedo seguir compartiéndola contigo.']]),
 film(3,'Una promesa para las dos',13,tracks[3],'Lo que siento por ti y lo que deseo para nuestro futuro: seguir juntas, de la mano, con amor sincero.',[
 [1,'Desde aquella comida hasta hoy,','has llegado a ser alguien esencial para mí.'],
 [4,'Me gusta lo que somos cuando compartimos.','Las conversaciones y la compañía.'],
 [6,'Quiero más desayunos juntas.','Más llamadas y momentos para las dos.'],
 [10,'Quiero aprender a cuidarte mejor.','Escucharte y decirte lo que siento.'],
 [12,'Que nuestras diferencias encuentren diálogo.','Que el cariño se note en cómo nos tratamos.'],
 [sol,'No sé cómo será cada día del futuro.','Sí sé que deseo vivirlo contigo.'],
 [13,'Mi amor por ti es sincero.','Y nace de lo más profundo de mi corazón.'],
 [14,'Lulú, eres de lo más hermoso de mi vida.','Le agradezco a Dios que estés aquí.'],
 [12,'Quiero que seas mi compañera de vida.','Nunca planeé este amor, pero hoy quiero cuidarlo.'],
 [13,'En esta vida y en la otra.','¿Quieres seguir construyendo una vida conmigo?'],
 [13,'Quiero estar contigo toda la vida.','Seguir juntas, tomadas de la mano.'],
 [14,'No estás sola: en la vida cuentas conmigo.','Te amo, Lulú Muñoz. Por siempre, Tania.']])];
 const serie={num:4,tipo:'serie',titulo:'Nuestra vida, capítulo a capítulo',anio:2026,clasificacion:'TP',imagen:portada(4),musica:tracks[0].src,cancion:tracks[0].titulo,sinopsis:'Tres capítulos para volver al comienzo, agradecer lo vivido y mirar juntas hacia lo que viene.',creditos:[['Para','Lulú Muñoz'],['Protagonistas','Tú y yo']],episodios:[
 ep('Un mensaje y un comienzo','De aquella mesa al primer WhatsApp: así empezó a acercarnos la vida.',tracks[0],[
 [clip(1),'Volvamos a los primeros recuerdos.','A lo que fuimos guardando para las dos.'],[1,'El 22 de mayo de 2025, entre una comida y un saludo,','apareciste en mi camino.'],[2,'Pedí que nos presentaran.','Me alegra tanto haber dado ese paso.'],[3,'Un número para un grupo de WhatsApp.','Y después un mensaje para saludarte.'],[4,'Empezamos a conversar,','a conocernos y a compartir.'],[5,'No imaginaba cuánto llegarías a importarme.','El amor nació después, cuando te pedí un beso.'],[6,'Aquel principio sigue teniendo su lugar.','Porque fue el comienzo de nosotras.']]),
 ep('Lo que agradezco de nosotras','Desayunos, llamadas y detalles que quiero seguir cuidando.',tracks[2],[
 [19,'Cada historia tiene sus pequeños símbolos.','La nuestra también guarda los suyos.'],[20,'Hay detalles que invitan a sonreír.','Y a pensar con cariño en la otra.'],[21,'Los guardo como parte del camino.','De todo lo que vamos compartiendo.'],[7,'Gracias por los desayunos','y por el tiempo que encontramos para vernos.'],[8,'Gracias por las conversaciones','que se hicieron parte de mis días.'],[10,'Me gusta muchísimo estar contigo.','Disfruto nuestra compañía.'],[12,'Quiero que podamos escucharnos siempre.','Con respeto y ganas de entendernos.'],[13,'Le agradezco a Dios que estés conmigo.','Y quiero cuidar lo que sentimos.']]),
 ep('Todavía nos queda toda una vida','Tus alegrías más recientes y mi deseo de seguir a tu lado.',tracks[3],[
 [14,'Verte feliz también me hace feliz.','Tu sonrisa vale muchísimo para mí.'],[15,'Quiero seguir encontrando detalles','que te hagan sentir querida.'],[17,'Nunca planeé enamorarme de ti.','Pero no puedo cambiar este amor tan sincero.'],[22,'Me haces muy feliz y quiero una vida juntas.','Me ilusiona que las dos compartamos este mismo amor.'],[16,'Estas flores guardan una alegría reciente.','Una forma de celebrar tu vida.'],[18,'Y esta serenata tiene tu nombre.','Como tantas canciones que me llevan a ti.'],[clip(2),'Me gusta pensar que todavía vendrán','muchos recuerdos hermosos para las dos.'],[13,'Aún tengo algo más que decirte.','Nuestro siguiente capítulo lo sueño contigo.']])
 ]};
 c.temporadas.splice(0,c.temporadas.length,...films,serie);
 c.temporadas[3].episodios[0].cierre=c.media.cierreContinuo;
 c.temporadas[4].episodios[2].cierre=c.media.cierreContinuo;
 c.extras=[{titulo:'Nuestra primera conversación',img:foto(1),texto:'Una comida, una presentación y un mensaje de WhatsApp: así comenzó a acercarnos la vida.'},{titulo:'Los desayunos',img:foto(6),texto:'Las ganas de compartir la mesa, conversar y volver a vernos.'},{titulo:'La más bonita del mundo',img:foto(14),texto:'En verdad me hace muy feliz verte feliz.'},{titulo:'Una vida juntas',img:foto(13),texto:'Mi amor es sincero. Quiero seguir construyendo contigo un futuro de compañía y cariño.'}];
 const carta=[
 'Lulú:',
 'Hay un día al que siempre voy a volver con cariño: el 22 de mayo de 2025, cuando te conocí. Tú estabas comiendo con tus compañeras, yo me acerqué a saludar y pedí que nos presentaran. En ese momento todavía no sentía algo romántico por ti: fue un encuentro amable, de compañera a compañera.',
 'Te pedí tu número para agregarte a un grupo de WhatsApp, volví a mi mesa y te mandé un mensaje por amabilidad. Fuimos conversando y conociéndonos. Después, cuando te pedí que me dieras un beso, mis sentimientos cambiaron. Nunca fue mi plan enamorarme de ti, pero pasó. Llegaron los desayunos, las llamadas y los momentos compartidos, y tu lugar en mi vida se volvió cada vez más importante.',
 'Gracias por nuestra compañía y por los momentos agradables que hemos pasado juntas. Me gusta muchísimo estar contigo. Me hacen feliz esas cosas que parecen pequeñas: hablar contigo, compartir una comida y tener algo que contarte. Lo cotidiano también puede ser hermoso cuando puedo vivirlo a tu lado.',
 'Sé que a veces tenemos distintas formas de pensar. Mi deseo es que podamos escucharnos con paciencia, hablar con sinceridad y encontrar maneras de cuidarnos. Quiero que el amor que siento por ti se vea en los detalles, en el respeto y en el tiempo que te dedico.',
 'Para mí eres la más bonita del mundo. En verdad me hace muy feliz verte feliz. Por eso guardo con tanto cariño estas fotos, las flores y las serenatas. Detrás de cada detalle hay ganas de celebrarte y de recordarte cuánto significas para mí.',
 'Le agradezco a Dios que estés conmigo. Eres de lo más hermoso que ha llegado a mi vida. Mi amor por ti es sincero, profundo y nace de todo mi corazón. Quiero que puedas sentirlo en estas palabras y en la forma en que elijo acompañarte.',
 'Para lo que viene deseo más desayunos, más llamadas, más risas y más momentos para las dos. Quiero que podamos seguir siendo buena compañía, apoyarnos en lo que cada una sueña y construir una vida en la que las dos podamos sentirnos queridas y escuchadas.',
 'Este anillo es para ti: una forma de decirte que quiero que seas mi compañera de vida, en esta vida y en la otra. Nunca imaginé sentir este amor, pero no puedo cambiar lo que siento: te amo y quiero pasar el resto de mi vida contigo. Me ilusiona construir una vida juntas y que las dos podamos compartir ese mismo amor y esa misma emoción.',
 'No estás sola, Lulú. Ante los problemas y lo que la vida nos traiga, cuentas conmigo. Quiero acompañarte, apoyarte y que encontremos juntas más momentos de felicidad. Le agradezco a Dios que estés en mi vida. Te amo, Lulú Muñoz, hasta el infinito de todo el universo. Gracias por seguir a mi lado.\n\nTe amo por siempre.\nTania Rodríguez Corona.'
 ].join('\n\n');
 Object.assign(c.final,{titulo:'Lulú, quiero una vida contigo',imagen:portada(13),sinopsis:'Una carta con todo mi corazón y una promesa para nuestro futuro juntas.',preguntas:['¿Qué sentiste al volver a ver nuestra historia?','¿Qué recuerdo de las dos guardarías para siempre?','¿Qué detalle te hace sentir más querida?','¿Qué te ilusiona que construyamos juntas?','¿Quieres ser mi compañera de vida, en esta vida y en la otra?'],carta:()=>carta});
 c.creditos=[['Para','Lulú Muñoz'],['Protagonistas','Tú y yo'],['El comienzo','Una comida y un mensaje de WhatsApp'],['Banda sonora',tracks.map(t=>t.titulo).join(' · ')],['Imágenes de ambiente','Pexels · Paisajes'],['Con todo mi amor','Tania Rodríguez Corona'],['Mi deseo','Toda una vida contigo']];
 c.postCreditos={imagen:'assets/fotos/anillo-real.webp',etiqueta:'MI COMPAÑERA DE VIDA',texto:'Lulú, todavía queda una promesa…',anuncio:'Toda una vida contigo',subtitulo:'En esta vida y en la otra. No estás sola: cuentas conmigo.',sorpresa:'Te amo, Lulú Muñoz, hasta el infinito de todo el universo. Gracias por seguir a mi lado. Por siempre, Tania Rodríguez Corona. ♡'};
})();
