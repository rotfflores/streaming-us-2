window.TDN = (() => {
  const titulo = 'Ojos bonitos';
  const foto = n => `assets/fotos/foto-${String(n).padStart(2,'0')}.webp`;
  const portada = n => `assets/fotos/portada-${n}.webp`;
  const ambiente = n => ({img:`assets/ambiente/${n}.webp`,ambientacion:true});
  const paisaje = n => ({img:`assets/ambiente/${n}.mp4`,poster:`assets/ambiente/${n}.webp`,ambientacion:true});
  const video = n => ({img:`assets/video/momento-${String(n).padStart(2,'0')}.mp4`,poster:`assets/video/momento-${String(n).padStart(2,'0')}.webp`});
  const temas = {coincidencia:'Eres Mi Bonita Coincidencia — Soul Blues',bruno:'Just the Way You Are — Bruno Mars',onedirection:'You & I — One Direction',lany:'you! — LANY',taylor:'Lover — Taylor Swift'};
  const musica = key => ({musica:`assets/audio/${key}.mp3`,cancion:temas[key]});
  const creditos = [['Protagonista','Ojos bonitos'],['Dedicatoria','Con todo mi amor']];
  const episodio = (titulo,descripcion,key,imagen,escenas) => ({titulo,descripcion,imagen,duracion:escenas.length*14,...musica(key),escenas:escenas.map(([medio,texto])=>({...typeof medio==='number'?{img:foto(medio)}:medio,texto}))});
  const pelicula = (num,titulo,key,sinopsis,escenas) => ({num,tipo:'pelicula',titulo,sinopsis,imagen:portada(num),anio:2026,clasificacion:'TP',top10:num===0,...musica(key),creditos,episodios:[episodio(titulo,sinopsis,key,portada(num),escenas)]});
  const temporadas = [
    pelicula(0,'Mi bonita coincidencia','coincidencia','Para ti, ojos bonitos: lo que siento también merece su propia película.',[
      [1,['Ojos bonitos, este pequeño universo está hecho para ti.','Para que puedas mirar, escuchar y sentir todo el amor con que lo preparé.']],
      [2,['Hay algo muy bonito en poder mirarte y sentir ganas de acercarme.','De compartirte mis días y hacerte un espacio en lo que viene.']],
      [video(1),['Quisiera guardar algo más que imágenes.','También la ternura que me despiertas y las ganas de seguir eligiéndote.']],
      [ambiente('cielo'),['Ojalá nunca nos falte tiempo para decir lo que sentimos.','Para un abrazo sin prisa y una conversación que nos acerque.']],
      [4,['Eres mi bonita coincidencia, ojos bonitos.','Te dedico esta canción y un lugar al que puedas volver cuando quieras recordar cuánto te quiero.']],
      [3,['Ojos bonitos, entre tantas cosas que podría pedirle a un día, hay una muy sencilla.','Que tenga un ratito contigo.']]
    ]),
    pelicula(1,'Así, tal como eres','bruno','Una película para celebrar tu sonrisa y todo eso que te hace única.',[
      [8,['No hace falta una ocasión especial para decirte que me encantas.','Quiero que lo sepas también en un día cualquiera.']],
      [2,['Me encanta poder celebrar tu sonrisa con este regalo.','Darte un detalle que te recuerde lo especial que eres para mí.']],
      [video(2),['Ojalá aquí puedas verte con un poquito de la ternura con que te miro.','Y sentirte querida, admirada y tomada en cuenta.']],
      [paisaje('atardecer'),['No quiero esperar al momento perfecto para decirte algo bonito.','Quiero aprender a demostrarlo en los detalles de todos los días.']],
      [4,['Deseo que tengas confianza para ser tú, sin esconder lo que te ilusiona.','Que te sientas libre de reír, soñar y compartir lo que llevas dentro.']],
      [5,['Ojos bonitos, esta canción y estas palabras son para ti.','Porque así, tal como eres, inspiras algo muy bonito en mí.']]
    ]),
    pelicula(2,'Gracias por estar en mi vida','onedirection','Palabras de gratitud, cariño y ganas de cuidar lo nuestro.',[
      [3,['A veces un gracias se queda corto para todo lo que uno siente.','Por eso quise darle una película entera.']],
      [6,['Gracias por darle a mi cariño un nombre tan bonito: ojos bonitos.','Por ser la persona en quien pienso al preparar cada parte de este regalo.']],
      [video(1),['Valoro poder reunir estas imágenes y dedicártelas con amor.','Quiero que tengan un lugar donde podamos volver a disfrutarlas.']],
      [5,['Deseo que lo nuestro tenga siempre espacio para la confianza.','Para hablar con honestidad y escucharnos de verdad.']],
      [ambiente('horizonte'),['Quiero agradecerte con algo más que palabras.','Con disposición para cuidar, comprender y aprender a querer mejor.']],
      [9,['Gracias por ocupar este lugar en mi corazón.','Ojalá este regalo te haga sentir tan especial como lo eres para mí.']]
    ]),
    pelicula(3,'Todo lo que quiero contigo','taylor','Sueños que todavía podemos elegir, a nuestro ritmo y de la mano.',[
      [3,['Cuando pienso en lo que viene, me gusta imaginarte cerca.','Con tiempo para nosotros y espacio para los sueños de cada uno.']],
      [7,['Me ilusionan los planes sencillos que todavía podemos hacer.','Una salida, una canción compartida o una tarde para conversar.']],
      [video(2),['Quiero que sigamos encontrando razones para reír.','Y que sepamos disfrutar tanto los días especiales como los cotidianos.']],
      [paisaje('olas'),['Deseo acompañarte en las metas que tú elijas.','Escucharte, animarte y alegrarme por cada paso que des.']],
      [9,['No necesito escribir de una vez todo nuestro futuro.','Prefiero que lo vayamos creando con cariño y decisiones compartidas.']],
      [4,['Ojos bonitos, ojalá nos esperen muchas cosas bonitas.','Y que tengamos las ganas y la ternura para construirlas juntos.']]
    ]),
    {num:4,tipo:'serie',titulo:'Tú, yo y los días que vienen',imagen:portada(4),anio:2026,clasificacion:'TP',...musica('lany'),creditos,sinopsis:'Tres capítulos para acercarnos, agradecer y seguir soñando juntos.',episodios:[
      episodio('Un ratito contigo','Lo sencillo también puede sentirse enorme.','lany',foto(1),[
        [1,['Hay días en los que lo más bonito que puedo imaginar es algo sencillo.','Tener un ratito contigo y disfrutarlo de verdad.']],
        [video(2),['Quiero que encontremos espacio para compartir sin estar pendientes del reloj.','Para mirarnos, reírnos y escucharnos con calma.']],
        [1,['Ojalá nunca dejemos de tener curiosidad por lo que el otro piensa.','Por lo que nos emociona y por esas pequeñas cosas que nos hacen sonreír.']],
        [paisaje('atardecer'),['También quiero regalarte tranquilidad.','Que mis palabras y mis detalles te hagan sentir acompañada.']],
        [8,['Ojos bonitos, hoy este capítulo es nuestro ratito.','Quédate con la canción y con todo el cariño que lleva.']]
      ]),
      episodio('Querernos bonito','El cariño también se cuida en lo cotidiano.','onedirection',foto(5),[
        [5,['Quiero que querernos bonito sea una intención que podamos cuidar.','Con respeto, paciencia y ganas de entendernos.']],
        [2,['Que podamos decir lo que necesitamos sin miedo.','Y escuchar al otro con el mismo cariño con que deseamos ser escuchados.']],
        [video(1),['Deseo que haya detalles que no dependan de una fecha.','Palabras sinceras y tiempo compartido porque nos nace estar cerca.']],
        [ambiente('cielo'),['Si un día cuesta encontrar las palabras, ojalá sepamos hacer una pausa.','Y volver a hablar con calma, recordando lo que queremos cuidar.']],
        [2,['Ojos bonitos, quiero poner de mi parte para construir algo bonito contigo.','En los gestos pequeños también cabe muchísimo amor.']]
      ]),
      episodio('Un futuro a nuestro ritmo','Metas, ilusión y ganas de seguir eligiéndonos.','taylor',foto(3),[
        [9,['Me ilusiona pensar en todo lo que aún podemos descubrir.','Sin prisa por tener todas las respuestas.']],
        [4,['Quiero conocer los sueños que te emocionan.','Y encontrar formas de acompañarte sin dejar de respetar tu camino.']],
        [paisaje('olas'),['Ojalá sepamos celebrar los pasos pequeños.','Y disfrutar lo que tenemos mientras construimos lo que deseamos.']],
        [3,['Deseo que hagamos planes que nos hagan bien a los dos.','Que nos sigamos eligiendo con libertad, ternura y entusiasmo.']],
        [4,['Ojos bonitos, este capítulo termina aquí; las ganas de vivir cosas bonitas contigo siguen.','Te quiero, y este regalo se queda para recordártelo.']]
      ])]}
  ];
  return {
    pareja:{nombreA:'',nombreB:titulo,apodo:'Ojos bonitos',apodos:['Ojos bonitos'],fechaInicio:'',ciudad:'',viajes:[]},
    fotos:{hero:'assets/fotos/hero.webp',perfilB:'assets/fotos/perfil.webp',t0:foto(1),t1:foto(2),t2:foto(3),t3:foto(4),t4:foto(5),t5:foto(6)},
    media:{intro:'assets/audio/intro.mp3',temporadas:temporadas.map(t=>t.musica),canciones:Object.values(temas),videoFinal:'assets/video/para-ojos-bonitos.mp4',audioRemitente:''},
    acceso:{demo:false,cualquierClave:false,password:'0ca83fe188e2ba0fc12e4a6c4637b540febc10b8da65fa011b983569f1af14a7',pistaPassword:'La primera palabra de tu apodo, en minúsculas.',estreno:''},
    notificacion:{whatsapp:'528332819734',email:'',endpoint:''},
    sitio:{titulo,url:'https://streaming-us-2.rotfstudio.com/ojos-bonitos/',coincidencia:100,clasificacion:'TP',clasificacionTexto:'Amor, gratitud y un futuro juntos',heroTag:'PARA OJOS BONITOS',heroTop:'Nuestra historia merece su propio estreno',sinopsis:'Eres mi bonita coincidencia, ojos bonitos. Tus fotos, nuestros videos y cinco canciones para decirte lo que siento. Cuatro películas y una serie sobre lo bonito de quererte y todo lo que quiero construir contigo.',generos:['Romance','Recuerdos','Nuestros sueños'],filaRecomendada:temporadas[0].titulo},
    temporadas,
    extras:[{titulo:'Un detalle para ti',img:foto(1),texto:'Ojos bonitos, ojalá encuentres aquí una razón más para sonreír.'},{titulo:'Todo un horizonte',img:'assets/ambiente/horizonte.webp',texto:'Una escena ilustrativa para acompañar las ganas de seguir soñando juntos.'}],
    final:{titulo:'Una carta para ojos bonitos',imagen:portada(5),sinopsis:'Lo que siento, lo que agradezco y todo lo que me ilusiona contigo.',preguntas:['¿Qué foto o video te hizo sonreír más?','¿Qué canción te gustaría dedicarme?','¿Qué detalle te hace sentir más querida?','¿Qué sueño te ilusiona compartir conmigo?','¿Qué plan sencillo te gustaría que hiciéramos juntos?'],carta:()=>[
      'Ojos bonitos,',
      'Quería prepararte un regalo que pudieras abrir con calma y guardar. Algo que reuniera estas imágenes, las canciones que elegí para ti y esas palabras que a veces merecen más espacio del que les damos en un mensaje.',
      'Me hace muy feliz dedicarte este pequeño universo. Ojalá al recorrer cada película hayas sentido mi cariño, mis ganas de verte sonreír y la ternura con que pienso en ti. Quiero que sepas que eres muy especial para mí.',
      'Gracias por estar en mi vida y por inspirar algo tan bonito. Valoro poder dedicarte estas canciones, mirar nuestras imágenes y encontrar en ellas tantas ganas de seguir compartiendo contigo. Quiero aprender a demostrarte lo que siento en los detalles cotidianos, con atención y con tiempo de verdad.',
      'Me gustaría que lo nuestro tuviera siempre espacio para escucharnos, decir lo que necesitamos y cuidarnos con respeto. Que no nos falten la confianza, las conversaciones sinceras ni la disposición para comprendernos. Deseo que a mi lado puedas sentirte querida y libre de ser tú.',
      'Cuando pienso en lo que viene, me ilusionan tanto los planes grandes como los pequeños: una salida, una tarde tranquila, una canción que nos guste o una buena noticia para celebrar. Quiero conocer tus sueños y acompañarte en las metas que tú elijas, mientras encontramos también aquello que queremos construir juntos.',
      'Eres mi bonita coincidencia, ojos bonitos. La canción principal de este regalo acompaña algo que quiero decirte con mis propias palabras: me ilusiona quererte, conocerte cada día un poquito más y seguir encontrando formas de hacerte sonreír.',
      'No hace falta decidir hoy cada capítulo del futuro. Ojalá tengamos la paciencia para ir a nuestro ritmo, disfrutar lo que vivimos y seguir eligiéndonos con cariño. Yo quiero poner de mi parte para que haya muchas razones para sonreír.',
      'Este regalo se queda aquí para ti. Vuelve cada vez que quieras escuchar estas canciones o recibir otra vez este abrazo en palabras. Ojos bonitos, te quiero muchísimo.',
      'Con todo mi amor.'] .join('\n\n')},
    creditos:[...creditos,['Banda sonora',Object.values(temas).join(' · ')],['Fotografías y videos','Material proporcionado para este regalo'],['Escenas ilustrativas','Paisajes de Pexels · Brett Sayles, Pixabay y Peter Fowler. Fuentes documentadas en el pedido.']],
    postCreditos:{imagen:foto(1),etiqueta:'UN NUEVO CAPÍTULO CONTIGO',texto:'Ojos bonitos, mi coincidencia favorita eres tú.',anuncio:'¿Quieres ser mi novia?',subtitulo:'Quiero seguir conociéndote, cuidarte con cariño y descubrir todo lo bonito que podemos vivir juntos.',sorpresa:'Que este sea el comienzo de muchos momentos bonitos, de tu mano. ♥'}
  };
})();
