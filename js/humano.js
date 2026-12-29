/* Contenidos de Estudio: mapa interactivo del ser humano y práctica de particular y universal. */
window.HUMANO = {
  /* id: nombre, color, a quién pertenece */
  grupos: [
    ['veg', 'Vegetativa', '#4fd06f', 'Mantiene la vida del cuerpo.'],
    ['ext', 'Sentidos externos', '#8fe0ff', 'Captan lo que está presente en el mundo.'],
    ['int', 'Sentidos internos', '#4a9bff', 'Trabajan con lo que captaron los externos.'],
    ['ape', 'Apetitos y movimiento', '#6f8bff', 'Responden a lo conocido: me atrae, me aleja, me muevo.'],
    ['esp', 'Intelectiva', '#ffd447', 'Entiende lo universal y quiere el bien. Es la propia de la persona.']
  ],
  niveles: { veg: 'Mantiene la vida del cuerpo. Lo tienen las plantas, los animales y las personas.', sen: 'Permite sentir, imaginar, recordar, tener afectos y moverse. Lo tienen los animales y las personas.', esp: 'Permite entender lo universal y querer el bien. Lo tiene la persona, junto con los otros dos.' },
  /* afectos: nombre, definición, ejemplo en un partido, bien | mal, contrario. Definiciones aprobadas por Álvaro el 29-12-2026 */
  afectos: {
    concupiscible: { mira: 'Mira el bien o el mal, sin más.', col: ['Ante un bien', 'Ante un mal'], fil: ['Lo conozco', 'Todavía no llega', 'Ya está aquí'], l: [
      ['Amor', 'agrado por un bien percibido.', 'me gusta el fútbol.', 'bien', 'Odio'], ['Odio', 'rechazo por un mal percibido.', 'no soporto las trampas.', 'mal', 'Amor'],
      ['Deseo', 'atracción por un bien que aún no tengo.', 'quiero que llegue el sábado.', 'bien', 'Aversión'], ['Aversión', 'alejamiento de un mal que aún no me alcanza.', 'no quiero ni pensar en lesionarme.', 'mal', 'Deseo'],
      ['Alegría', 'placer por el bien experimentado.', '¡ganamos!', 'bien', 'Tristeza'], ['Tristeza', 'dolor por el mal experimentado.', 'perdimos.', 'mal', 'Alegría']] },
    irascible: { mira: 'Mira el bien o el mal difícil.', col: ['Creo que puedo', 'Creo que no puedo'], fil: ['Bien difícil que aún no tengo', 'Mal difícil que se acerca'], sola: 'Mal difícil que ya sufro', l: [
      ['Esperanza', 'impulso hacia un bien difícil, percibido como posible.', 'son mejores, pero podemos ganarles.', 'bien', 'Desesperanza'], ['Desesperanza', 'abandono de un bien difícil, percibido como imposible.', 'vamos 5 a 0 y queda un minuto.', 'bien', 'Esperanza'],
      ['Audacia', 'impulso a enfrentar un mal difícil, percibido como vencible.', 'voy a marcar al más fuerte.', 'mal', 'Temor'], ['Temor', 'retroceso ante un mal difícil, percibido como invencible.', 'me va a pasar por encima.', 'mal', 'Audacia'],
      ['Ira', 'impulso a combatir un mal difícil que ya sufro.', 'me pegaron una patada a propósito.', 'mal', '']] }
  },
  /* id, nombre, grupo, qué es, operaciones, ejemplo, quién la tiene (3 planta-animal-persona, 2 animal-persona, 1 solo persona), nota */
  fac: [
    ['nutricion', 'Nutrición', 'veg', 'Convierte el alimento en mi propio cuerpo.', ['digerir', 'respirar', 'sanar una herida'], 'El almuerzo de hoy se vuelve energía y músculo sin que yo lo decida.', 3, 'No la mando con la voluntad: puedo decidir qué comer, pero no cómo digerir.'],
    ['crecimiento', 'Crecimiento', 'veg', 'Lleva el cuerpo hasta su tamaño y su forma de adulto.', ['crecer', 'desarrollarse', 'madurar'], 'Los pantalones del año pasado ya te quedan cortos.', 3, 'Crecer del cuerpo no basta para madurar como persona.'],
    ['reproduccion', 'Reproducción', 'veg', 'Permite que un ser vivo dé origen a otro de su misma especie.', ['transmitir la vida'], 'Del manzano nacen manzanos; de los padres, un hijo.', 3, 'En la persona está llamada a unirse al amor y a la libertad.'],
    ['vista', 'Vista', 'ext', 'Capta la luz y los colores.', ['ver'], 'Veo el rojo de esta manzana.', 2, 'Veo este color. Entender qué es una manzana ya no lo hace el ojo.'],
    ['oido', 'Oído', 'ext', 'Capta los sonidos.', ['oír'], 'Oigo el timbre del recreo.', 2, 'El perro oye tu voz mejor que muchos, pero no el significado de tus frases.'],
    ['olfato', 'Olfato', 'ext', 'Capta los olores.', ['oler'], 'Huelo tierra mojada.', 2, 'Aquí el perro nos gana lejos. Sentir más no es lo mismo que entender.'],
    ['gusto', 'Gusto', 'ext', 'Capta los sabores.', ['saborear'], 'Siento lo ácido de este limón.', 2, ''],
    ['tacto', 'Tacto', 'ext', 'Capta el calor, el frío, la textura y la presión. Está en toda la piel.', ['tocar', 'sentir calor o frío', 'sentir dolor'], 'Suelto la taza porque quema.', 2, 'Es el más básico de los sentidos: todo animal lo tiene.'],
    ['sensorio', 'Sensorio común', 'int', 'Une lo que traen los cinco sentidos en una sola percepción.', ['unir sensaciones', 'distinguirlas entre sí'], 'Lo amarillo, lo ácido y lo rugoso son de un mismo limón.', 2, 'No es el «sentido común» de las buenas decisiones.'],
    ['imaginacion', 'Imaginación', 'int', 'Conserva imágenes y las presenta aunque la cosa no esté.', ['conservar imágenes', 'combinarlas y crear otras nuevas'], 'Cierras los ojos y ves tu pieza, o inventas un dragón.', 2, 'El animal también conserva imágenes. Crear otras nuevas es propio del ser humano.'],
    ['cogitativa', 'Cogitativa', 'int', 'Reconoce, en un caso concreto, si algo me conviene o me daña.', ['reconocer lo conveniente', 'reconocer lo dañino'], 'Ese perro que gruñe me da mala espina.', 2, 'No basta con ver: los ojos ven un perro; la cogitativa reconoce que este, ahora, es peligroso.'],
    ['memoria', 'Memoria', 'int', 'Conserva y evoca lo pasado como pasado.', ['conservar', 'recordar'], 'Recuerdas tu primer día de clases.', 2, 'Con ella la persona reconoce además su propia historia.'],
    ['concupiscible', 'Apetito concupiscible', 'ape', 'Me inclina a lo que agrada y me aleja de lo que daña.', ['amor', 'deseo', 'alegría', 'odio', 'aversión', 'tristeza'], 'Huelo pan y quiero pan.', 2, 'Que algo me agrade no significa que me haga bien.'],
    ['irascible', 'Apetito irascible', 'ape', 'Responde al bien difícil de conseguir y al mal difícil de evitar.', ['esperanza', 'desesperanza', 'audacia', 'temor', 'ira'], 'Quiero ganar un partido difícil.', 2, 'No significa «enojón»: la ira es solo uno de sus cinco afectos.'],
    ['movimiento', 'Movimiento', 'ape', 'Me lleva de un lugar a otro, hacia lo que busco o lejos de lo que evito.', ['acercarse', 'huir', 'caminar', 'correr'], 'Corro a abrazar a mi mamá.', 2, 'El animal se mueve por instinto y costumbre. La persona puede moverse por una decisión.'],
    ['inteligencia', 'Inteligencia', 'esp', 'Capta lo que las cosas son y busca la verdad.', ['aprehender: captar un concepto', 'juzgar: afirmar o negar', 'razonar: unir juicios y concluir'], 'No solo veo a este perro: entiendo qué es un perro.', 1, 'No es un órgano. Necesita del cerebro y los sentidos para trabajar, pero lo que entiende, lo universal, no es algo material. Por eso aquí ilumina a toda la persona.'],
    ['voluntad', 'Voluntad', 'esp', 'Quiere el bien que la inteligencia le muestra.', ['sobre el fin: amor, intención y gozo', 'sobre los medios: consentimiento, elección y uso'], 'No tengo ganas de pedir perdón, pero quiero hacerlo.', 1, 'Tampoco es un órgano. «Tener ganas» es del apetito; «querer» es de la voluntad.']
  ],
  seres: [
    [3, 'Planta', 'La planta se nutre, crece y se reproduce. Nada más se ilumina: no siente.'],
    [2, 'Perro', 'El perro tiene lo de la planta y además siente, imagina, recuerda, se asusta, se alegra y se mueve. Mira qué queda apagado: la inteligencia y la voluntad.'],
    [1, 'Persona', 'La persona tiene todo lo anterior y además entiende y quiere libremente. Esa luz cambia todo lo demás: también come, siente y recuerda como persona.']
  ],
  /* escenas paso a paso; «perro» = hasta qué paso llegaría un perro */
  escenas: [
    { t: 'El olor a pan', perro: 5, p: [['olfato', 'Vas por la calle y te llega un olor.'], ['vista', 'Ves algo dorado que humea en una vitrina.'], ['sensorio', 'Lo dorado, lo tibio y ese olor son de una misma cosa.'], ['memoria', 'Vuelve la once en la casa de tu abuela.'], ['concupiscible', 'Se te hace agua la boca: lo deseas.'], ['inteligencia', 'Entiendes que es pan, que tiene dueño y que se paga. También que tu hermano no ha comido.'], ['voluntad', 'Decides comprar dos y llevarle uno.'], ['movimiento', 'Entras a la panadería.']],
      f: 'Un perro llega hasta el deseo y de ahí salta directo al pan. Entre tu deseo y tu acción hay algo más: entiendes y decides.' },
    { t: 'El perro del vecino', perro: 4, p: [['oido', 'Oyes un gruñido detrás de la reja.'], ['cogitativa', 'Notas al instante: esto me puede dañar.'], ['irascible', 'Sientes temor. Se te aprieta el estómago.'], ['imaginacion', 'Aparece la imagen de una mordida.'], ['inteligencia', 'Juzgas: «La reja está cerrada. No hay peligro real».'], ['voluntad', 'Eliges seguir caminando tranquilo.'], ['movimiento', 'Sigues tu camino.']],
      f: 'El temor no desapareció. La inteligencia le mostró la verdad y la voluntad eligió el paso.' },
    { t: 'El compañero nuevo', perro: 3, p: [['vista', 'Ves a alguien que está solo en el recreo.'], ['memoria', 'Recuerdas cuando tú fuiste el nuevo.'], ['concupiscible', 'Sientes pena por lo que ves.'], ['irascible', 'También temor: ¿y si se ríen de mí?'], ['inteligencia', 'Entiendes qué es estar solo, y que acompañar es un bien.'], ['voluntad', 'Quieres su bien y eliges acercarte.'], ['movimiento', 'Caminas y lo saludas.']],
      f: 'Un perro también puede acercarse a quien está triste. Pero no entiende qué es la soledad ni se propone acompañar porque es bueno.' }
  ],
  /* reto: situación, facultad */
  reto: [
    ['Te hiciste un corte y una semana después ya no se nota.', 'nutricion'], ['Este año pasaste a tu mamá en altura.', 'crecimiento'], ['Una pareja de zorros tuvo crías.', 'reproduccion'],
    ['Distingues el azul del verde.', 'vista'], ['Escuchas que llueve en el techo.', 'oido'], ['Notas que algo se quemó en la cocina, sin verlo.', 'olfato'], ['El café te parece amargo.', 'gusto'], ['El agua de la piscina está helada.', 'tacto'],
    ['Lo que suena y lo que brilla son una misma campana.', 'sensorio'], ['Inventas un caballo con alas.', 'imaginacion'], ['Ves un vidrio roto en el suelo y al instante lo captas como dañino para tu pie.', 'cogitativa'], ['Reconoces que ya estuviste antes en esta playa.', 'memoria'],
    ['Quieres ese helado que acaba de pasar.', 'concupiscible'], ['Te da asco un vaso con moscas.', 'concupiscible'], ['Sientes que puedes ganarle a un rival muy fuerte.', 'irascible'], ['Te da rabia que te acusen de algo que no hiciste.', 'irascible'],
    ['Corres para alcanzar la micro.', 'movimiento'], ['Comprendes qué es la justicia.', 'inteligencia'], ['Afirmas: «El agua es un líquido».', 'inteligencia'], ['Concluyes: «Si todo mamífero respira, la ballena respira».', 'inteligencia'],
    ['Eliges estudiar aunque no tengas ganas.', 'voluntad'], ['Perdonas a tu hermano, aunque todavía duele.', 'voluntad']
  ]
};

window.UNIVERSAL = {
  /* id, nombre, lo que hay para el perro, lo que ves (particular), lo que entiendes (universal) */
  jardin: [
    ['arbol', 'Árbol', 'Áspero. Olor de otro perro. Fresco debajo.', 'Este tronco, estas hojas, esta sombra.', 'Qué es un árbol: un ser vivo que se nutre por raíces. Vale para este, para los de Chiloé y para los que todavía son semilla.'],
    ['rosas', 'Rosas', 'Olor dulce. Algo que pincha. Se aleja.', 'Estas cinco flores rojas.', 'Qué es una rosa y también qué es regalarla. Puedes pensar «son bellas» y preguntarte qué es la belleza.'],
    ['banca', 'Banca', 'Duro. Tibio por el sol. Huele a comida.', 'Esta banca de madera, algo gastada.', 'Que sirve para sentarse. Captas para qué existe, y reconocerías una banca de piedra que nunca has visto.'],
    ['letrero', 'Letrero', 'Un palo. Olor a pintura.', 'Unas manchas negras sobre una tabla.', '«No pisar el pasto». Captas el significado y el deber de cuidar lo que es de todos. El perro ve las mismas manchas.'],
    ['regadera', 'Regadera', 'Brilla. Huele a agua.', 'Esta regadera azul.', 'Que es una herramienta y que alguien la usa. Aunque no lo veas, entiendes que hay un jardinero.'],
    ['pelota', 'Pelota', '¡Se mueve! ¡Correr! ¡Morder!', 'Esta pelota amarilla.', 'Qué es una esfera y qué es un juego: algo con reglas que podemos inventar y cambiar.'],
    ['camino', 'Camino', 'Piedras calientes. El rastro de alguien.', 'Estas piedras, una detrás de otra.', 'Que lleva a alguna parte. Puedes usar la idea para otra cosa: «el camino de la vida».']
  ],
  /* particular, universal, qué sentido o acto capta cada uno */
  parejas: [
    ['Cachupín, el perro de mi abuela', 'Perro'], ['El triángulo que la profesora dibujó hoy', 'Triángulo'], ['Esta silla coja', 'Silla'], ['La cordillera que veo por la ventana', 'Montaña'], ['El beso que me dio mi mamá esta mañana', 'Cariño'],
    ['La vez que Tomás me devolvió la plata', 'Honestidad'], ['El rojo de esta manzana', 'Color'], ['Mi amiga Elisa', 'Amistad'], ['El terremoto de 2010', 'Terremoto'], ['Este vaso de agua', 'Agua'],
    ['El partido del sábado', 'Juego'], ['Mi casa, con su puerta azul', 'Hogar'], ['El susto que pasé anoche', 'Miedo'], ['Gabriela Mistral', 'Poeta'], ['La canción que suena ahora', 'Música'], ['La moneda de cien pesos que tengo en la mano', 'Dinero']
  ],
  porque: 'Lo primero se puede ver, tocar o recordar: es uno solo, en un lugar y un momento. Lo segundo no se ve: se entiende, y vale para todos los casos.',
  /* quita lo que no hace falta: [concepto, definición, dónde vale, [[rasgo, ¿esencial?, por qué]]] */
  quita: [
    ['Triángulo', 'Figura de tres lados', 'el de la pizarra, el de una señal de tránsito y uno que nadie ha dibujado', [['Es rojo', 0, 'Uno azul también es triángulo.'], ['Tiene tres lados', 1, 'Con cuatro lados ya no es un triángulo.'], ['Está en la pizarra', 0, 'También hay en los techos y en los libros.'], ['Mide 10 cm', 0, 'Puede ser enorme o diminuto.'], ['Es una figura', 1, 'Si no es figura, no puede ser triángulo.'], ['Lo hizo la profesora', 0, 'No importa quién lo dibujó.']]],
    ['Silla', 'Asiento para una persona, con respaldo', 'la de tu sala, el trono de un rey y las que se inventarán en cien años', [['Es de madera', 0, 'Hay de plástico y de fierro.'], ['Sirve para sentarse', 1, 'Si no es para sentarse, no es silla.'], ['Tiene cuatro patas', 0, 'Algunas tienen tres, o una sola con ruedas.'], ['Es café', 0, 'El color puede cambiar.'], ['Tiene respaldo', 1, 'Sin respaldo es un piso o una banca.'], ['Está en mi sala', 0, 'En otro lugar sigue siendo silla.']]],
    ['Perro', 'Animal doméstico de la familia del lobo', 'Cachupín, un gran danés y los perros que aún no nacen', [['Es negro', 0, 'Los hay blancos, cafés y manchados.'], ['Es un animal', 1, 'Uno de peluche no es de verdad un perro.'], ['Se llama Cachupín', 0, 'El nombre propio es de uno solo.'], ['Es de la familia del lobo', 1, 'Eso lo distingue del gato y de la oveja.'], ['Le falta una oreja', 0, 'Le puede faltar algo y sigue siendo perro.'], ['Está durmiendo', 0, 'También es perro cuando corre.']]],
    ['Jardín', 'Terreno que alguien cultiva para que sea bello y agradable', 'el de tu casa, el de un palacio y uno que solo está en los planos', [['Tiene rosas', 0, 'Hay jardines sin ninguna rosa.'], ['Alguien lo cultiva', 1, 'Si nadie lo cuida, es un terreno silvestre.'], ['Es grande', 0, 'Uno pequeño también es jardín.'], ['Se cultiva por su belleza', 1, 'Si es solo para cosechar comida, es un huerto.'], ['Queda en Santiago', 0, 'Los hay en todo el mundo.'], ['Hoy hace sol en él', 0, 'De noche o con lluvia sigue siendo jardín.']]],
    ['Amistad', 'Querer el bien del otro, que también quiere el mío', 'la tuya, la de Frodo y Sam y las que todavía no empiezan', [['Se conocieron en el colegio', 0, 'Pueden conocerse en cualquier parte.'], ['Cada uno quiere el bien del otro', 1, 'Si solo busco lo que me sirve, no es verdadera amistad.'], ['Tienen la misma edad', 0, 'Puede haber amigos de edades distintas.'], ['Es de los dos lados', 1, 'Si solo uno quiere, todavía no hay amistad.'], ['Les gusta el fútbol', 0, 'Pueden compartir otras cosas.'], ['Se ven todos los días', 0, 'Un amigo puede vivir lejos.']]],
    ['Justicia', 'Voluntad firme de dar a cada uno lo que le corresponde', 'una repartición en tu casa, un tribunal y un país entero', [['Hay un juez', 0, 'También se vive entre hermanos.'], ['Da a cada uno lo que le corresponde', 1, 'Eso es precisamente ser justo.'], ['Hay plata de por medio', 0, 'También se debe respeto o la verdad.'], ['Ocurrió ayer', 0, 'Vale para cualquier época.'], ['Es firme, no por un rato', 1, 'Ser justo solo cuando conviene no basta.'], ['Alguien aplaude', 0, 'Es justo aunque nadie lo vea.']]]
  ],
  /* clasificar: frase, p | u, por qué. Tres niveles */
  clasifica: [
    [['Mi perro', 'p', 'Es uno solo: el mío.'], ['Perro', 'u', 'Vale para todos los perros.'], ['Esta mesa', 'p', '«Esta» señala una sola.'], ['Mesa', 'u', 'Es la idea de mesa, que vale para todas.'], ['El río Mapocho', 'p', 'Es un río determinado.'], ['Río', 'u', 'Sirve para el Mapocho, el Nilo y cualquier otro.'], ['Chile', 'p', 'Es un país determinado.'], ['País', 'u', 'Se dice de Chile, de Perú y de todos.'],
      ['La mochila que dejé en la sala', 'p', 'Es una sola, en un lugar.'], ['Mochila', 'u', 'Vale para la tuya y para todas.'], ['Arturo Prat', 'p', 'Es una persona única.'], ['Héroe', 'u', 'Se puede decir de Prat y de muchos más.'], ['El gol de ayer', 'p', 'Ocurrió una vez, en un momento.'], ['Gol', 'u', 'Vale para todos los goles.'], ['Ese lápiz verde', 'p', '«Ese» lo señala con el dedo.'], ['Verdad', 'u', 'No señala una cosa: es una idea que vale siempre.'],
      ['La luna que vi anoche', 'p', 'Es esta luna, vista en un momento.'], ['Animal', 'u', 'Vale para el perro, la hormiga y la ballena.'], ['Mi cumpleaños número doce', 'p', 'Fue un día único.'], ['Fiesta', 'u', 'Vale para todas las fiestas.']],
    [['El perro es un mamífero.', 'u', 'Habla de lo que es todo perro, no de uno.'], ['El perro se comió mi tarea.', 'p', 'Habla de un perro en un momento.'], ['Todo triángulo tiene tres lados.', 'u', 'Vale para todos los triángulos.'], ['Ese triángulo está chueco.', 'p', 'Es el que estoy mirando.'], ['El ser humano busca ser feliz.', 'u', 'Lo dice de toda persona.'], ['Hoy Martina está feliz.', 'p', 'Habla de una persona y de un día.'],
      ['El agua hierve con el calor.', 'u', 'Vale para toda el agua.'], ['El agua de la tetera ya hirvió.', 'p', 'Es esa agua, ahora.'], ['Mentir es malo.', 'u', 'Habla de toda mentira.'], ['Pedro me mintió el lunes.', 'p', 'Es una mentira, de una persona, un día.'], ['La rosa tiene espinas.', 'u', 'Habla de cómo es la rosa en general.'], ['La rosa que corté ya se secó.', 'p', 'Es una sola flor.'],
      ['Los amigos se dicen la verdad.', 'u', 'Habla de lo propio de la amistad.'], ['Mi amigo me dijo la verdad.', 'p', 'Es un amigo y un momento.'], ['El león es más fuerte que el gato.', 'u', 'Compara dos especies.'], ['El león del zoológico está enfermo.', 'p', 'Es un león determinado.'], ['Una madre ama a sus hijos.', 'u', 'Habla de lo propio de una madre.'], ['Mi mamá me abrazó.', 'p', 'Es una persona y un abrazo.'], ['La nieve es fría.', 'u', 'Vale para toda la nieve.'], ['La nieve de este invierno se derritió.', 'p', 'Es la de un solo invierno.']],
    [['Un perro me siguió hasta la casa.', 'p', 'No sé cuál era, pero fue uno solo. «Un» no siempre es universal.'], ['Un perro necesita cariño.', 'u', 'Aquí «un perro» quiere decir todo perro.'], ['El universo', 'p', 'Engaña por el nombre. Es enorme, pero es uno solo. Universal no quiere decir gigante.'], ['Hormiga', 'u', 'Es pequeña, pero la idea vale para todas.'], ['Todos los alumnos de mi curso', 'p', 'Son muchos, pero es un grupo determinado. Juntar muchos no es lo mismo que captar qué son.'], ['Alumno', 'u', 'Vale para los de tu curso y los de cualquier época.'],
      ['La selección chilena de hoy', 'p', 'Son varias personas, pero es un equipo determinado.'], ['Equipo', 'u', 'Vale para todos los equipos.'], ['El dragón que imagino ahora', 'p', 'No existe, pero mi imagen es una: con este color y este tamaño. Imaginar es siempre de algo particular.'], ['Dragón', 'u', 'Es la idea: vale para el de cualquier cuento.'], ['El dolor de muela que tengo', 'p', 'No se ve, pero es el mío y es ahora.'], ['Dolor', 'u', 'Vale para el de muela y para el de una despedida.'],
      ['La justicia', 'u', 'Nadie la ha visto pasar por la calle: se entiende.'], ['La sentencia que dictó el juez ayer', 'p', 'Es un acto, en un día.'], ['La letra A que acabo de escribir', 'p', 'Es esta marca de tinta.'], ['La letra A', 'u', 'Es la misma en todos los libros, aunque cada marca sea distinta.'], ['Mi idea favorita es la libertad: ¿qué es «libertad»?', 'u', 'Que sea mi favorita no la hace particular. La idea vale para todos.'], ['Lo que sentí cuando nació mi hermano', 'p', 'Fue una vez y fue mío.'],
      ['El ser humano llegó a la Luna en 1969.', 'p', 'Parece universal, pero cuenta un hecho: lo hicieron unas personas en una fecha.'], ['El ser humano puede preguntarse por qué existe.', 'u', 'Lo dice de toda persona.']]
  ],
  niveles: [['Cosas', 'Palabras sueltas, para partir.'], ['Frases', '¿Habla de uno o de todos?'], ['Trampas', 'Las que engañan a cualquiera.']],
  /* acto, d = también un perro | h = solo una persona, por qué */
  quien: [
    ['Reconocer la voz de su dueño', 'd', 'Es un sonido particular que ya conoce: oído y memoria.'], ['Entender qué es un dueño', 'h', 'Es un concepto: hay que captar qué es que algo sea de alguien.'],
    ['Ver que hay pasto, flores y sombra', 'd', 'Los sentidos captan lo que está presente.'], ['Pensar: «Esto es un jardín»', 'h', '«Jardín» es una idea universal. El perro está en el jardín, pero no sabe que es un jardín.'],
    ['Ponerse triste cuando su dueño no está', 'd', 'Es un afecto sensible, y es real.'], ['Preguntarse qué es la tristeza', 'h', 'Pregunta por lo que es, no por la que siente ahora.'],
    ['Aprender a sentarse cuando oye «¡Sit!»', 'd', 'Une un sonido con una acción y un premio.'], ['Decir «sentarse es distinto de acostarse»', 'h', 'Compara dos ideas y forma un juicio.'],
    ['Elegir el plato que tiene más comida', 'd', 'Percibe cuál montón es mayor.'], ['Saber que 2 + 2 es 4 en todas partes', 'h', 'Es una verdad universal, que no depende de lo que tiene delante.'],
    ['Asustarse con los fuegos artificiales', 'd', 'Capta un ruido como dañino.'], ['Celebrar el Año Nuevo', 'h', 'Hay que entender qué es un año, y qué es celebrar.'],
    ['Esconder un hueso y volver a buscarlo', 'd', 'Memoria e instinto.'], ['Ahorrar para la vejez', 'h', 'Piensa en un futuro que nunca ha visto.'],
    ['Defender a sus cachorros', 'd', 'Es instinto, y es admirable.'], ['Prometer que siempre los cuidará', 'h', 'Prometer es comprometer el futuro con una decisión.'],
    ['Lamer a alguien que llora', 'd', 'Percibe algo distinto y se acerca.'], ['Perdonar a quien lo traicionó', 'h', 'Hay que entender la falta y querer el bien del otro.'],
    ['Reconocer un camino por el olor', 'd', 'Y lo hace mucho mejor que nosotros.'], ['Dibujar un mapa del camino', 'h', 'Usa signos que representan lo que no está ahí.'],
    ['Jugar a perseguir una pelota', 'd', 'Muchos animales juegan.'], ['Inventar las reglas de un juego nuevo', 'h', 'Una regla vale para todos los casos: es universal.'],
    ['Aullar cuando oye una sirena', 'd', 'Responde a un sonido con otro.'], ['Contar un chiste', 'h', 'Juega con el significado de las palabras.']
  ],
  pensar: [
    ['El perro en el jardín', 'Un perro y una niña entran al mismo jardín. Los dos ven el pasto, sienten el sol y huelen las rosas.', '¿Están viendo lo mismo?', 'Con los sentidos, casi lo mismo: cosas particulares. Pero la niña entiende qué es un jardín, que alguien lo cuida y que es bello. El perro recorre el lugar sin saber que es «un jardín», porque no tiene conceptos.'],
    ['Sin palabras', 'Intenta pensar en tu desayuno sin usar ninguna palabra, solo con imágenes, olores y sabores.', '¿Qué se pierde?', 'Quedan imágenes sueltas, de esta taza y este pan. Se pierde poder decir qué eran, si hacían bien, con quién compartes y por qué. La vida del perro se queda en ese primer plano. A la tuya se suma siempre el segundo.'],
    ['Chaser, la perra de las mil palabras', 'Chaser, una border collie, aprendió a buscar más de mil juguetes por su nombre. También aprendió a traer «una pelota» entre muchas.', '¿Demuestra que tenía conceptos?', 'Es una buena objeción y conviene tomarla en serio. Chaser unía sonidos con objetos, y agrupaba objetos parecidos. Pero nunca preguntó qué es una pelota, ni la definió, ni habló de una que no estaba. Asociar no es lo mismo que entender qué es.'],
    ['El papagayo', 'Un papagayo dice «hola» cada vez que alguien entra.', '¿Habla?', 'Repite un sonido. Hablar es usar un signo sabiendo lo que significa. Por eso puedes decir «hola» en otro idioma, en broma o en un cuento.'],
    ['El recién nacido', 'Una guagua de dos días todavía no usa palabras ni conceptos.', '¿Es entonces como un animal?', 'No. Es una persona, de naturaleza racional. Tiene la facultad de entender, aunque todavía no la use. Lo mismo vale para quien duerme o ha perdido la memoria.'],
    ['¿Y entonces no importan?', 'Alguien dice: «Si los animales no entienden como nosotros, da lo mismo cómo los tratemos».', '¿Es correcto?', 'No. Los animales sienten, y su vida es un bien. Además, justamente porque nosotros entendemos qué es el bien, somos responsables de cuidarlos. Ellos no pueden hacerse esa pregunta.']
  ]
};
