window.TDN = (() => {
  const titulo = 'Ojos bonitos';
  const foto = n => `assets/fotos/foto-${String(n).padStart(2,'0')}.webp`;
  const portada = n => `assets/fotos/portada-${n}.webp`;
  const ambiente = n => ({img:`assets/ambiente/${n}.webp`,ambientacion:true});
  const paisaje = n => ({img:`assets/ambiente/${n}.mp4`,poster:`assets/ambiente/${n}.webp`,ambientacion:true});
  const video = n => ({img:`assets/video/momento-${String(n).padStart(2,'0')}.mp4`,poster:`assets/video/momento-${String(n).padStart(2,'0')}.webp`});
  const temas = {coincidencia:'Eres Mi Bonita Coincidencia — Soul Blues',bruno:'Just the Way You Are — Bruno Mars',onedirection:'You & I — One Direction',lany:'you! — LANY',taylor:'Lover — Taylor Swift'};
  const musica = key => ({musica:`assets/audio/${key}.mp3`,cancion:temas[key]});
  const creditos = [['Protagonista','Ojos bonitos'],['Con la participación especial de','Su hija, la niña más hermosa'],['Dedicatoria','Con todo mi amor']];
  const episodio = (titulo,descripcion,key,imagen,escenas) => ({titulo,descripcion,imagen,duracion:escenas.length*14,...musica(key),escenas:escenas.map(([medio,texto])=>({...typeof medio==='number'?{img:foto(medio)}:medio,texto}))});
  const pelicula = (num,titulo,key,sinopsis,escenas) => ({num,tipo:'pelicula',titulo,sinopsis,imagen:portada(num),anio:2026,clasificacion:'TP',top10:num===0,...musica(key),creditos,episodios:[episodio(titulo,sinopsis,key,portada(num),escenas)]});
  const temporadas = [
    pelicula(0,'Mi bonita coincidencia','coincidencia','De todas las casualidades de la vida, conocerte fue la más bonita.',[
      [7,['Ojos bonitos, hay encuentros que parecen casualidad…','y terminan cambiándolo todo.']],
      [12,['Así fuiste tú: mi bonita coincidencia.','Llegaste sin avisar y, poquito a poco, te volviste parte de mis días.']],
      [3,['Y no llegaste sola.','Llegaste con la personita más importante de tu vida, y eso te hace todavía más especial.']],
      [ambiente('cielo'),['Desde que te conocí, mis días tienen otro color.','Uno más bonito, más tranquilo, más mío.']],
      [14,['Me encanta verte sonreír.','Y me encanta todavía más verte sonreír con ella.']],
      [5,['Gracias por la coincidencia más bonita de mi vida.','Gracias por dejarme conocerte, ojos bonitos.']]
    ]),
    pelicula(1,'Así, tal como eres','bruno','Una película para la mujer y la mamá que admiro.',[
      [1,['No hace falta una ocasión especial para decirte lo que admiro de ti.','Basta con verte ser tú.']],
      [6,['Te he visto cuidar, consentir y celebrar a tu hija con todo el corazón.','Y cada vez te admiro más.']],
      [9,['Hay una ternura en ti que se nota en cada abrazo que le das.','Esa ternura es una de las cosas que más quiero de ti.']],
      [paisaje('atardecer'),['Eres fuerte, eres dulce y eres valiente.','Y aun así siempre tienes una sonrisa para dar.']],
      [13,['Tu hija tiene mucha suerte de tener una mamá como tú.','Y yo tengo mucha suerte de haberte conocido.']],
      [16,['Así, tal como eres, eres perfecta para mí.','No cambies nunca, ojos bonitos.']]
    ]),
    pelicula(2,'Dos razones para sonreír','onedirection','Ella y tú: lo más bonito que llegó a mi vida.',[
      [4,['Cuando pienso en ti, no puedo pensar solo en ti.','Porque tu hija es parte de tu corazón… y ya también del mío.']],
      [10,['Sus risas, sus ocurrencias, sus juegos contigo.','Todo eso me hace querer estar cerca de las dos.']],
      [11,['Me encanta ver lo felices que son juntas.','Ese cariño entre ustedes es algo que admiro y quiero cuidar.']],
      [2,['Quiero ser alguien que sume a su vida.','Que les dé alegría, tranquilidad y muchos momentos bonitos.']],
      [ambiente('horizonte'),['No vengo a ocupar el lugar de nadie.','Solo quiero un lugarcito junto a ustedes dos.']],
      [8,['Las quiero, ojos bonitos.','A ti y a tu hija, con todo mi corazón.']]
    ]),
    pelicula(3,'Parte importante de mi vida','taylor','Sin darme cuenta, ustedes se volvieron lo más importante.',[
      [15,['No sé en qué momento pasó.','Pero un día me di cuenta de que ya eras parte importante de mi vida.']],
      [3,['Pienso en ti al despertar y antes de dormir.','Y en cada cosa bonita que me pasa, quiero contártela a ti.']],
      [5,['Tu felicidad y la de tu hija ya me importan muchísimo.','Quiero verlas sonreír siempre.']],
      [paisaje('olas'),['Me ilusiona pensar en todo lo que podemos vivir.','Paseos, risas, días tranquilos y muchos abrazos.']],
      [16,['No necesito tener escrito todo el futuro.','Solo sé que lo quiero contigo y con ella.']],
      [4,['Gracias por dejarme entrar en su mundo.','Prometo cuidarlo con cariño.']]
    ]),
    {num:4,tipo:'serie',titulo:'Solo tú y yo',imagen:portada(4),anio:2026,clasificacion:'TP',...musica('coincidencia'),creditos,sinopsis:'El último capítulo es solo nuestro… y termina con una pregunta muy importante.',episodios:[
      episodio('Cuando te encontré','La coincidencia que se volvió amor.','lany',foto(21),[
        [21,['Y ahora, ojos bonitos, este capítulo es solo de nosotros.','De ti y de mí.']],
        [23,['Me encanta estar a tu lado.','Contigo todo se siente más bonito, hasta lo más sencillo.']],
        [video(1),['Estos momentos juntos son mis favoritos.','Quisiera guardarlos todos para siempre.']],
        [paisaje('atardecer'),['Eres mi bonita coincidencia.','La casualidad que hoy ya no quiero soltar.']],
        [28,['Y tú, con esos ojos bonitos…','me ganaste el corazón sin pedir permiso.']]
      ]),
      episodio('Lo que siento por ti','Lo que ya no cabe en un mensaje.','bruno',foto(22),[
        [22,['Hay cosas que ya no me caben en un mensaje.','Por eso te preparé todo esto.']],
        [26,['Aquí estoy yo, pensando en ti.','Como casi todo el día, la verdad.']],
        [24,['Te quiero, ojos bonitos.','Te quiero de verdad y cada día un poquito más.']],
        [25,['Y también quiero a tu hija.','Compartir momentos con ella me hace muy feliz.']],
        [27,['Llevas en la piel a quien más amas.','Yo solo quiero ganarme un lugar en tu corazón, junto a ella.']]
      ]),
      episodio('¿Quieres ser mi novia?','La pregunta más importante de esta historia.','coincidencia',foto(24),[
        [21,['Ojos bonitos, llegamos al final de esta temporada…','pero yo quiero que sea el comienzo de nuestra historia.']],
        [video(1),['Quiero seguir haciéndote reír.','Quiero cuidarte, consentirte y estar contigo en los días buenos y en los difíciles.']],
        [23,['Quiero que tú y tu hija sepan que conmigo tienen a alguien.','Alguien que las quiere y que va a estar.']],
        [28,['Por eso hoy, con esta canción y con todo mi corazón…','te quiero preguntar algo.']],
        [22,['¿Quieres ser mi novia?','💗']],
        [24,['Mi bonita coincidencia,','quiero que seas mi novia y escribir contigo todos los capítulos que vienen.']]
      ])]}
  ];
  return {
    pareja:{nombreA:'',nombreB:titulo,apodo:'Ojos bonitos',apodos:['Ojos bonitos'],fechaInicio:'',ciudad:'',viajes:[]},
    fotos:{hero:'assets/fotos/hero.webp',perfilB:'assets/fotos/perfil.webp',t0:foto(21),t1:foto(5),t2:foto(22),t3:foto(4),t4:foto(23),t5:foto(14)},
    media:{intro:'assets/audio/intro.mp3',temporadas:temporadas.map(t=>t.musica),canciones:Object.values(temas),videoFinal:'assets/video/para-ojos-bonitos.mp4',audioRemitente:''},
    acceso:{demo:false,cualquierClave:false,password:'0ca83fe188e2ba0fc12e4a6c4637b540febc10b8da65fa011b983569f1af14a7',pistaPassword:'La primera palabra de tu apodo, en minúsculas.',estreno:''},
    notificacion:{whatsapp:'528332819734',email:'',endpoint:''},
    sitio:{titulo,url:'https://streaming-us-2.rotfstudio.com/ojos-bonitos/',coincidencia:100,clasificacion:'TP',clasificacionTexto:'Amor, familia y una pregunta muy especial',heroTag:'PARA OJOS BONITOS',heroTop:'Mi bonita coincidencia',sinopsis:'Conocerte fue mi bonita coincidencia. Cuatro películas sobre ti y tu hija, las dos personas que llegaron a llenar mi vida de alegría, y una serie final solo nuestra que termina con una pregunta muy importante.',generos:['Romance','Familia','Nuestra historia'],filaRecomendada:temporadas[0].titulo},
    temporadas,
    extras:[{titulo:'Mis dos razones',img:foto(4),texto:'Tú y tu hija: lo más bonito que me ha pasado.'},{titulo:'Solo nosotros',img:foto(21),texto:'Mi bonita coincidencia, mi lugar favorito es a tu lado.'}],
    final:{titulo:'Una carta para ojos bonitos',imagen:portada(5),sinopsis:'Todo lo que siento por ti, por tu hija y por lo que quiero que seamos.',preguntas:['¿Qué escena te hizo sonreír más?','¿Qué recuerdo conmigo es tu favorito?','¿Qué plan te gustaría que hiciéramos con tu hija?','¿Qué canción te gustaría dedicarme?','¿Cuál es tu respuesta a mi pregunta? 💗'],carta:()=>[
      'Ojos bonitos,',
      'Quería prepararte algo que pudieras abrir con calma y guardar para siempre. Un lugar donde estuviera todo lo que siento por ti y que a veces no sé cómo decirte en persona.',
      'Conocerte fue una bonita coincidencia. De esas que no se planean, que llegan cuando menos lo esperas y que, sin darte cuenta, te cambian la vida. Eso fuiste tú para mí.',
      'Poco a poco te volviste parte importante de mis días. Me encanta tu sonrisa, tu forma de ser, tu fuerza y la ternura con la que cuidas a tu hija. Verte con ella me hace admirarte todavía más.',
      'Quiero que sepas algo: no te quiero solo a ti. Las quiero a las dos. Tu hija es parte de tu corazón y ya también se ganó un lugar en el mío. Quiero sumar alegría a su vida, cuidarlas, hacerlas reír y estar presente para ustedes.',
      'No sé todo lo que nos espera, pero sí sé que lo quiero vivir contigo. Quiero paseos, risas, días tranquilos, abrazos y muchos momentos bonitos con ustedes dos.',
      'Por eso este regalo termina con una pregunta que me sale del corazón: ojos bonitos, ¿quieres ser mi novia?',
      'Gracias por ser mi bonita coincidencia. Te quiero muchísimo.',
      'Con todo mi amor.'] .join('\n\n')},
    creditos:[...creditos,['Banda sonora',Object.values(temas).join(' · ')],['Fotografías y video','Nuestros recuerdos'],['Escenas ilustrativas','Paisajes de Pexels · Brett Sayles, Pixabay y Peter Fowler. Fuentes documentadas en el pedido.']],
    postCreditos:{imagen:foto(21),etiqueta:'UN NUEVO CAPÍTULO CONTIGO',texto:'Ojos bonitos, mi coincidencia favorita eres tú.',anuncio:'¿Quieres ser mi novia?',subtitulo:'Fuiste mi bonita coincidencia y hoy eres parte importante de mi vida. Quiero cuidarte, quererte y compartir mis días contigo y con tu hija.',sorpresa:'Que este sea el comienzo de nuestra historia: tú, tu hija y yo. ♥'}
  };
})();
