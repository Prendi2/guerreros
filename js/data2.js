/* Desafíos nuevos para el Juego (U1 ser, U2 avanzada, U3) y mapa de unidades.
   Reutiliza los katas de los talleres definidos en data.js. Sin datos de alumnos. */
(function () {
  function O(q, opts, ok, pista, why) { return { t: 'opt', q: q, opts: opts, ok: ok, pista: pista, why: why }; }
  var VF = ['Verdadero', 'Falso'];
  var K = {};
  NIVELES.forEach(function (n) { n.katas.forEach(function (k) { K[k.id] = k; }); });

  function add(id, titulo, intro, items) { K[id] = { id: id, titulo: titulo, intro: intro, items: items }; }

  /* ---------------- U1 ---------------- */
  add('ser', 'Existir, vivir, naturaleza y fin',
    '<p><strong>Existir</strong> es ser algo real. <strong>Vivir</strong> es moverse a sí mismo. La <strong>naturaleza</strong> es lo que algo es y le da su modo de obrar. El <strong>fin</strong> es hacia dónde tiende por naturaleza (Aristóteles). Lo que algo puede llegar a ser está en <strong>potencia</strong>; lo que ya es, está en <strong>acto</strong>.</p>',
    [
      O('Un martillo existe pero no vive. ¿Por qué?', ['No se mueve a sí mismo', 'Está hecho de metal', 'No tiene un fin', 'No se puede reproducir'], 0, 'Vivir es moverse a sí mismo.', 'Los seres vivos se mueven a sí mismos; el martillo solo se mueve si alguien lo mueve.'),
      O('¿Cuál es la naturaleza de un perro?', ['Lo que es: un animal, con su modo de obrar', 'Lo que su dueño le enseñó a hacer', 'El lugar donde vive y se alimenta', 'La raza y el color con que nació'], 0, 'Naturaleza = lo que algo es.', 'La naturaleza es lo que algo es y que explica cómo obra.'),
      O('El fin de un ojo sano es…', ['ver', 'moverse', 'protegerse de la luz', 'no tiene fin'], 0, 'Para qué sirve por naturaleza.', 'El fin es aquello a lo que tiende por su naturaleza: ver.'),
      O('Decir que todo ser vivo está orientado a un fin significa que…', ['tiende por naturaleza a su pleno desarrollo', 'siempre logra lo que busca', 'elige cómo quiere vivir', 'se termina cuando muere'], 0, 'Piensa en la semilla y el manzano.', 'Cada ser vivo tiende a desarrollar plenamente lo que es.'),
      O('Todo lo que vive existe, pero no todo lo que existe vive.', VF, 0, 'Piensa en un árbol y en una piedra.', 'Verdadero: vivir es una manera de existir, pero hay cosas que existen sin vivir, como la piedra.')
    ]);

  /* ---------------- U2 (avanzado) ---------------- */
  add('irascible', 'El apetito irascible',
    '<p>El apetito <strong>irascible</strong> reacciona ante el <strong>bien arduo</strong> (difícil de conseguir) y el mal difícil de evitar. Sus emociones: <strong>esperanza–desesperanza</strong>, <strong>audacia–temor</strong> e <strong>ira</strong>.</p>',
    [
      O('Ante un examen difícil piensas: «si estudio, puedo lograrlo».', ['Esperanza', 'Desesperanza', 'Audacia', 'Ira'], 0, 'Bien difícil pero posible.', 'La esperanza mira un bien difícil y alcanzable.'),
      O('Crees que lograr algo es imposible y te rindes.', ['Esperanza', 'Desesperanza', 'Temor', 'Ira'], 1, 'Bien difícil e inalcanzable.', 'La desesperanza juzga el bien como imposible.'),
      O('Ves un peligro que juzgas vencible y te lanzas a enfrentarlo.', ['Audacia', 'Temor', 'Desesperanza', 'Alegría'], 0, 'Mal futuro que se puede vencer.', 'La audacia ataca el mal que se juzga vencible.'),
      O('Ves un peligro que juzgas insuperable y quieres huir.', ['Audacia', 'Temor', 'Esperanza', 'Amor'], 1, 'Mal futuro que no se puede vencer.', 'El temor aparece ante un mal que parece insuperable.'),
      O('Alguien te quita algo tuyo y quieres remover ese mal o vengarte.', ['Ira', 'Temor', 'Esperanza', 'Tristeza'], 0, 'Mal presente que se quiere remover.', 'La ira reacciona ante un mal presente y busca removerlo.'),
      O('El objeto propio del irascible es…', ['el bien difícil de conseguir (bien arduo)', 'el bien placentero y fácil', 'lo universal', 'lo pasado'], 0, 'Se llama «arduo».', 'El irascible mira lo difícil: el bien arduo y el mal difícil de evitar.'),
      O('¿Se puede tener miedo y ser valiente al mismo tiempo?', ['Sí: el miedo es un afecto; la valentía es ordenarlo bien y actuar', 'No: el valiente no siente nada', 'Solo si no hay peligro', 'El miedo es un vicio'], 0, 'Afecto ≠ virtud.', 'El miedo es una emoción; la valentía es la virtud de obrar bien a pesar de él.')
    ]);

  add('inteligencia', 'La inteligencia y la verdad',
    '<p>La <strong>inteligencia</strong> capta lo universal, el ser y la esencia de las cosas. Tiene dos operaciones: <strong>aprehensión</strong> (capta un concepto) y <strong>juicio</strong> (afirma o niega). Un juicio es <strong>verdadero</strong> cuando coincide con la realidad.</p>',
    [
      O('Formarte la idea de «justicia», sin afirmar nada todavía.', ['Aprehensión', 'Juicio', 'Sensación'], 0, 'Solo captar el concepto.', 'Captar un concepto es aprehensión.'),
      O('Afirmar: «El agua es un líquido».', ['Aprehensión', 'Juicio', 'Sensación'], 1, 'Se afirma algo de algo.', 'Afirmar o negar es juzgar.'),
      O('Un juicio es verdadero cuando…', ['lo que digo coincide con lo que es', 'la mayoría está de acuerdo', 'lo digo con total sinceridad', 'nadie puede demostrar lo contrario'], 0, 'Verdad = coincidir con la realidad.', 'La verdad es la adecuación entre lo que se dice y lo que es.'),
      O('En la escena del agua, Helen Keller entiende que…', ['las palabras significan cosas', 'el agua está fría', 'su profesora quiere jugar', 'las manos sirven para tocar'], 0, 'Pasa de signos sueltos a significados.', 'Descubre que el signo remite a la cosa: ahí nace el concepto.'),
      O('Ver que está lloviendo.', ['Sentir', 'Opinar', 'Saber'], 0, 'Lo capta un sentido externo.', 'Es una sensación (sentir).'),
      O('Pensar que «quizá mañana llueva».', ['Sentir', 'Opinar', 'Saber'], 1, 'Sin certeza.', 'Es una opinión: probable pero no segura.'),
      O('Comprender que los ángulos de un triángulo suman 180°.', ['Sentir', 'Opinar', 'Saber'], 2, 'Se sabe por razones necesarias.', 'Es saber: la inteligencia capta algo necesario.'),
      O('Algo puede ser verdadero aunque nadie lo crea.', VF, 0, 'La verdad, ¿depende de cuántos la crean?', 'Verdadero: la verdad depende de lo que las cosas son, no de cuántos lo crean.')
    ]);

  add('voluntad', 'La voluntad: el bien, los fines y los medios',
    '<p>La <strong>voluntad</strong> es el apetito espiritual: se inclina al bien que la inteligencia presenta. Quiere necesariamente la <strong>felicidad</strong> (fin último). Respecto del fin: <em>amor, intención y gozo</em>. Respecto de los medios: <em>elección, consentimiento y uso</em>.</p>',
    [
      O('La voluntad es…', ['la inclinación al bien que la inteligencia conoce', 'la inclinación a lo que agrada a los sentidos', 'la fuerza para aguantar el dolor', 'la capacidad de entender lo bueno'], 0, 'Es un apetito.', 'La voluntad es el apetito del bien conocido por la inteligencia.'),
      O('Quieres ser médico. Estudiar biología es un…', ['medio', 'fin último', 'bien aparente', 'gozo'], 0, 'Sirve para llegar a otra cosa.', 'Es un medio hacia el fin de ser médico.'),
      O('La felicidad es…', ['el fin último que todos quieren', 'un medio para tener éxito', 'un sentimiento que va y viene', 'un bien que solo algunos quieren'], 0, 'No es un sentimiento.', 'La felicidad no es un sentimiento: es alcanzar el fin del ser humano, el bien, la verdad y la belleza.'),
      O('Decides estudiar hoy en vez de salir.', ['Amor del fin', 'Elección de medios', 'Gozo'], 1, 'Se escoge un camino.', 'Elegir entre medios es elección.'),
      O('Descansas con alegría al lograr el bien que amabas.', ['Amor del fin', 'Elección de medios', 'Gozo'], 2, 'Posees el bien.', 'Descansar en el bien logrado es gozo.'),
      O('Ayudar a un amigo solo porque es bueno hacerlo es un bien…', ['honesto', 'útil', 'deleitable', 'aparente'], 0, 'Bueno por sí mismo.', 'Los bienes honestos son buenos por sí mismos y causan el mayor gozo espiritual.'),
      O('La voluntad es fría y obedece sin amar.', VF, 1, 'Es un apetito: ama.', 'Falso: la voluntad es apetito; ama el bien y goza en él.')
    ]);

  add('libertad', 'La libertad: clásica y moderna',
    '<p>El <strong>libre albedrío</strong> es el poder de elegir entre medios. La libertad <strong>clásica</strong> es ser dueño de sí para elegir el bien, y crece con la virtud. La libertad <strong>moderna</strong> es autonomía: decidir uno mismo, sin trabas. Hay cosas que solo nos ocurren, como crecer o tener hambre. En las que hacemos sabiendo y queriendo hay libertad, y de ellas respondemos.</p>',
    [
      O('Libre albedrío es…', ['el poder de elegir', 'hacer siempre lo que siento', 'no tener ninguna norma', 'hacer el bien con facilidad'], 0, 'Elegir entre medios.', 'Es la capacidad de elegir.'),
      O('«Soy más libre cuando domino mis impulsos y hago el bien con facilidad».', ['Libertad clásica', 'Libertad moderna'], 0, 'Libertad = perfección.', 'La concepción clásica une libertad y virtud.'),
      O('«Soy libre cuando nadie me impide hacer lo que quiero».', ['Libertad clásica', 'Libertad moderna'], 1, 'Libertad = ausencia de trabas.', 'La concepción moderna ve la libertad como autonomía.'),
      O('«Lo que importa es que yo decida, sea lo que sea».', ['Libertad clásica', 'Libertad moderna'], 1, 'Importa la decisión, no el bien.', 'Es la libertad como autonomía.'),
      O('Un pianista que practicó años puede tocar lo que quiera. ¿Qué muestra?', ['que practicar y ponerse límites nos hace más libres', 'que solo es libre quien nace con talento', 'que ser libre es tocar cualquier tecla', 'que las reglas de la música quitan libertad'], 0, '¿Suena bien si toca cualquier tecla?', 'El pianista se limita: no toca cualquier tecla. Así puede elegir con libertad lo que suena bien. Del mismo modo, la virtud nos hace libres para el bien.'),
      O('¿Hay libertad en que te crezca el pelo?', ['No: me ocurre, no lo elijo', 'Sí: es mi pelo'], 0, '¿Lo decides tú?', 'Sucede sin elección: ahí la libertad no está involucrada.'),
      O('Decidir decir la verdad aunque cueste es un acto…', ['que solo me ocurre', 'libre'], 1, 'Se elige con conocimiento.', 'Es libre: nace de la inteligencia y la voluntad.')
    ]);

  add('orden', 'Orden y jerarquía de las facultades',
    '<p>Por naturaleza, las facultades superiores <strong>rigen</strong> a las inferiores: la razón dirige los afectos. La <strong>madurez</strong> es el desarrollo armónico y jerarquizado de las facultades. En el tiempo, primero se desarrollan las inferiores.</p>',
    [
      O('Según el orden de la naturaleza, las facultades más perfectas…', ['dirigen a las inferiores', 'obedecen a las inferiores', 'reemplazan a las inferiores', 'trabajan sin las inferiores'], 0, 'La razón guía a los afectos.', 'Las superiores rigen a las inferiores; es propio del desarrollo sano.'),
      O('La madurez humana consiste en…', ['un desarrollo ordenado de las facultades', 'no dejarse llevar nunca por emociones', 'cumplir una cierta cantidad de años', 'hacer siempre lo que otros esperan'], 0, 'Armonía, no ausencia.', 'La persona madura tiene sus facultades bien ordenadas.'),
      O('Sebastián, enojado, rompe el celular de un compañero sin pensar. ¿Qué pasó?', ['El afecto mandó sobre la razón', 'La razón mandó sobre el afecto', 'La razón y el afecto se ordenaron', 'No intervino ningún afecto'], 0, 'Quién mandó, ¿la razón o la ira?', 'El afecto (ira) se impuso sobre la inteligencia y la voluntad.'),
      O('Alguien siente miedo, pero decide hablar en público igual. Esto muestra…', ['la razón y la voluntad guían al afecto', 'el miedo desapareció antes de hablar', 'el afecto guía a la razón', 'le faltó madurez para retirarse'], 0, 'Siente, pero decide.', 'Muestra el orden: el afecto está, pero lo rige la razón.'),
      O('Según el orden del tiempo, primero se desarrollan las facultades…', ['inferiores, y luego las superiores', 'superiores, y luego las inferiores', 'intelectivas y sensitivas a la vez', 'que cada uno decide ejercitar'], 0, 'Piensa en lo primero que hace una guagua.', 'Se pasa de lo imperfecto a lo perfecto.'),
      O('Dormir mal afecta tu capacidad de estudiar. Esto muestra…', ['la unidad de cuerpo y alma', 'que pensar es una función del cuerpo', 'que el cuerpo es más importante', 'que el alma también duerme'], 0, 'Todo está en unidad.', 'Cuerpo y alma forman una unidad sustancial.'),
      O('Mariana siente rabia, respira, entiende que no vale la pena y decide no responder.', ['Verde (ordenada)', 'Amarillo (en riesgo)', 'Rojo (desordenada)'], 0, 'La razón rige.', 'Siente el afecto, pero la razón y la voluntad lo ordenan: verde.'),
      O('Tomás sabe que no debe, pero no puede dejar de mirar el celular toda la noche.', ['Verde (ordenada)', 'Amarillo (en riesgo)', 'Rojo (desordenada)'], 1, 'Sabe, pero le cuesta.', 'Su razón conoce el bien, pero el apetito lo arrastra: amarillo.'),
      O('Diego miente y engaña a diario «porque todos lo hacen» y ya no lo ve mal.', ['Verde (ordenada)', 'Amarillo (en riesgo)', 'Rojo (desordenada)'], 2, 'Ya perdió el criterio.', 'El vicio desordenó incluso su juicio: rojo.')
    ]);

  /* ---------------- U3 ---------------- */
  add('felicidad', 'Felicidad y vida buena',
    '<p>Sentirse feliz no es lo mismo que <strong>vivir bien</strong>. La felicidad no es un sentimiento: es alcanzar el fin del ser humano, el bien, la verdad y la belleza. La vida buena es la que desarrolla la naturaleza humana. En <em>The Truman Show</em>, Truman vive cómodo y engañado, y aun así su inteligencia lo hace buscar la verdad.</p>',
    [
      O('«Si alguien dice que es feliz, entonces es feliz.»', VF, 1, 'Piensa en Truman.', 'Falso: puede sentirse feliz y vivir engañado; no basta declararlo.'),
      O('Truman tiene casa, trabajo y amigos, pero todo es un montaje. ¿Qué le falta?', ['verdad, y libertad para elegir su vida', 'un lugar más entretenido para vivir', 'amigos que lo hagan reír', 'un trabajo que le guste más'], 0, 'Lo que su naturaleza busca.', 'Le falta lo que su naturaleza exige: conocer la verdad y elegir.'),
      O('¿Qué facultad lo lleva a salir al final?', ['La inteligencia y la voluntad', 'La imaginación y la memoria', 'El temor y la ira', 'Los sentidos externos'], 0, 'Duda, busca y decide.', 'La inteligencia sospecha y la voluntad elige salir.'),
      O('Una vida buena es la que…', ['desarrolla plenamente lo que somos', 'nos evita todo sufrimiento', 'los demás admiran', 'nos da más momentos agradables'], 0, 'Naturaleza y fin.', 'Es la vida que lleva a la persona a su plenitud.'),
      O('Sentirse bien y vivir bien son…', ['cosas distintas', 'siempre lo mismo', 'lo mismo, si dura mucho tiempo', 'cosas que nunca van juntas'], 0, 'Un sentimiento no prueba nada.', 'Se puede sentir bienestar y vivir mal, o sufrir y vivir bien.'),
      O('Truman se queda en su mundo perfecto para siempre. ¿Qué habría perdido?', ['su libertad y la verdad sobre sí mismo', 'la fama que tenía afuera', 'la oportunidad de ganar más dinero', 'el cariño de sus vecinos'], 0, 'Lo que lo hace humano.', 'Habría renunciado a lo propio de su naturaleza.')
    ]);

  add('virtud', 'Virtud y vicio',
    '<p>La <strong>virtud</strong> es un hábito operativo bueno; el <strong>vicio</strong>, un hábito malo. Los hábitos se forman repitiendo actos (Aristóteles, Ética II, 1). Cadena de Edmundo: <em>deseo → acto → actos repetidos → hábito malo (vicio)</em>.</p>',
    [
      O('La virtud es…', ['un hábito bueno', 'un talento con el que se nace', 'un sentimiento agradable', 'una acción buena que se hace una vez'], 0, 'Hábito + bueno.', 'Es un hábito que perfecciona la facultad para obrar bien.'),
      O('Según Aristóteles nos hacemos justos…', ['practicando actos justos', 'estudiando qué es la justicia', 'naciendo con buen carácter', 'sintiendo deseos de ser justos'], 0, 'Se aprende haciendo.', 'Los hábitos se adquieren repitiendo actos.'),
      O('Edmundo come dulces de la Bruja Blanca y su deseo crece. ¿Qué facultad se desordenó primero?', ['El apetito: su deseo', 'La vegetativa: su digestión', 'El oído: escuchó a la Bruja', 'La memoria: olvidó a sus hermanos'], 0, 'Empieza por lo que quiere.', 'El deseo sensible se impuso a la razón.'),
      O('Ordena la cadena: ¿qué viene después del acto repetido?', ['El hábito', 'El deseo', 'El primer acto', 'El fin último'], 0, 'Repetir forma…', 'Los actos repetidos forman un hábito. Si es malo, se llama vicio.'),
      O('Un vicio empieza cuando…', ['repetimos actos malos hasta que se vuelven hábito', 'sentimos por primera vez un deseo malo', 'nos equivocamos una vez sin querer', 'alguien nos descubre haciendo algo malo'], 0, 'Una vez no es hábito.', 'El vicio es un hábito malo por repetición.'),
      O('Sentir un deseo malo una vez, ¿es ya un vicio?', ['No: el vicio es un hábito', 'Sí: el deseo ya es un vicio', 'Sí, si el deseo es muy fuerte', 'No, si nadie se entera'], 0, 'Hábito = repetición.', 'El vicio exige hábito; un deseo aislado no lo es.'),
      O('¿Qué hace la virtud con nuestros afectos?', ['los ordena según la razón', 'los elimina de a poco', 'los deja actuar sin guía', 'los esconde ante los demás'], 0, 'No los borra.', 'Los ordena; no suprime las emociones.')
    ]);

  add('responsabilidad', 'Responsabilidad y elección',
    '<p><strong>Explicar</strong> un acto (por qué ocurrió) no es lo mismo que <strong>justificarlo</strong> (decir que estuvo bien). Aunque una historia dura influya, la persona sigue siendo responsable en lo que elige.</p>',
    [
      O('Se puede explicar por qué alguien hizo un mal, sin decir que estuvo bien.', VF, 0, 'Explicar no es justificar.', 'Verdadero: explicar es entender las causas; justificar es decir que estuvo bien.'),
      O('Un joven con una infancia durísima comete un delito. ¿Qué es lo más justo decir?', ['Su historia ayuda a explicarlo, pero no lo vuelve bueno', 'Su historia lo justifica: no es responsable de nada', 'Su historia no importa: solo cuenta el delito', 'Su historia prueba que iba a delinquir siempre'], 0, 'Dos cosas a la vez.', 'La historia influye y puede atenuar, pero sigue habiendo elección.'),
      O('Responsabilidad es…', ['responder por lo que uno elige', 'aceptar castigos sin reclamar', 'no equivocarse nunca', 'cumplir solo lo que me mandan'], 0, 'Responder por lo elegido.', 'Es responder por los actos libres.'),
      O('¿De qué actos somos responsables?', ['De todos, porque también educamos nuestra naturaleza', 'Solo de los que otros ven', 'Solo de los que salen mal', 'Solo de los que hacemos sin apuro y sin rabia'], 0, '¿Se pueden educar las reacciones y las costumbres?', 'Respondemos ante todo por lo que hacemos sabiendo y queriendo. Y como educamos nuestra naturaleza, también por nuestras reacciones y costumbres.'),
      O('«Un acto es moralmente malo cuando…»', ['va contra el bien de la persona', 'a alguien le molesta', 'la ley lo prohíbe', 'me trae malas consecuencias'], 0, 'Naturaleza y fin.', 'El bien o mal moral se mide con la naturaleza humana y su fin.'),
      O('Para actuar según nuestra naturaleza, ante un caso difícil conviene preguntarse…', ['¿qué otra cosa podría hacer, y por qué sería mejor?', '¿qué haría la mayoría en mi lugar?', '¿cómo hago para que nadie se entere?', '¿qué es lo más cómodo para todos?'], 0, 'Es la pregunta de la ficha de casos.', 'Pensar alternativas es parte del juicio moral.')
    ]);

  add('espejismos', 'Espejismos de felicidad',
    '<p>San Agustín robó peras sin necesitarlas. Se elige el mal bajo la apariencia de un <strong>bien aparente</strong>. Los espejismos clásicos de felicidad: <strong>riqueza, placer, honor, fama y poder</strong>.</p>',
    [
      O('Un bien aparente es…', ['algo que parece bueno, pero no nos hace mejores', 'un bien verdadero, pero pequeño', 'un mal que todos reconocen como mal', 'un bien que cuesta conseguir'], 0, 'Parece, pero no es.', 'Se desea porque parece bueno. Los espejismos de felicidad son algo distinto: bienes parciales, como la riqueza o la fama, a los que se les pide la felicidad completa.'),
      O('¿Cuál NO está entre los espejismos clásicos de felicidad?', ['La amistad verdadera', 'La riqueza', 'La fama', 'El poder'], 0, 'Busca el bien real.', 'La amistad verdadera es un bien real.'),
      O('Agustín roba peras sin necesidad. ¿Qué le atraía?', ['hacer algo prohibido junto a sus amigos', 'comer, porque tenía hambre', 'vender las peras y ganar dinero', 'vengarse del dueño del peral'], 0, 'No era hambre.', 'Buscaba algo aparente, no un bien verdadero.'),
      O('Podemos creer que algo es bueno para nosotros y estar equivocados.', VF, 0, 'Piensa en los espejismos.', 'Verdadero: a veces confundimos un bien aparente con uno verdadero.'),
      O('Se elige el mal…', ['bajo la apariencia de algún bien', 'porque se lo quiere como mal', 'solo cuando alguien nos obliga', 'solo por no saber nada'], 0, 'La voluntad quiere el bien.', 'Nadie elige el mal como mal: lo elige bajo apariencia de bien.'),
      O('Alguien persigue fama a cualquier precio y se siente vacío. Esto muestra…', ['que la fama no puede dar la felicidad completa', 'que la fama es siempre mala', 'que le faltó un poco más de fama', 'que nadie puede ser feliz'], 0, 'Lo consiguió y no basta.', 'El espejismo promete felicidad y no la da.')
    ]);

  add('justicia', 'Justicia y misericordia',
    '<p>Jean Valjean cambia tras el gesto del obispo. La <strong>justicia</strong> da a cada uno lo que le corresponde; la <strong>misericordia</strong> se compadece y perdona más allá de lo debido. Nadie queda definido por sus peores actos.</p>',
    [
      O('La justicia es…', ['dar a cada uno lo que le corresponde', 'dar a todos exactamente lo mismo', 'perdonar cualquier falta', 'dar más de lo debido'], 0, 'Lo debido.', 'Es la virtud de dar a cada uno lo suyo.'),
      O('La misericordia es…', ['compadecerse y dar más de lo debido', 'hacer como si nada hubiera pasado', 'dar solo lo que corresponde', 'perdonar sin reconocer el mal'], 0, 'Va más allá.', 'Es un amor que se compadece y da más de lo debido.'),
      O('El obispo no denuncia a Valjean y le regala los candelabros. Esto es…', ['misericordia', 'justicia', 'indiferencia', 'bien aparente'], 0, 'Da más de lo que correspondía.', 'Es un acto de misericordia que lo transforma.'),
      O('¿Qué recibió Valjean del obispo?', ['Los candelabros, además de la platería', 'Un trabajo en la casa del obispo', 'Una carta para el jefe de la policía', 'Dinero para empezar un negocio'], 0, 'El obispo dio más de lo que él había tomado.', 'El obispo le dio más de lo debido: eso es misericordia. ¿Qué cambió en él desde entonces? Discútelo en clases.'),
      O('Valjean antes del obispo y después: ¿qué muestra?', ['que una persona puede cambiar', 'que el castigo basta para cambiar', 'que el pasado define a la persona', 'que solo cambian los que tienen suerte'], 0, 'Hábitos nuevos.', 'Con actos nuevos se forman hábitos nuevos.'),
      O('«Quien hizo algo malo queda definido para siempre por eso.»', VF, 1, 'Pensemos en Valjean.', 'Falso: con actos nuevos se forman hábitos nuevos.')
    ]);

  add('amistad', 'Amistad y amor ordenado',
    '<p>Para Aristóteles hay tres amistades: por <strong>utilidad</strong>, por <strong>placer</strong> y por <strong>virtud</strong> (querer el bien del otro por sí mismo). El <strong>amor ordenado</strong> ama más lo que vale más, y a las personas nunca como simples medios. Ejemplo: Frodo y Sam.</p>',
    [
      O('Querer al otro por lo que me sirve es una amistad…', ['de utilidad', 'de placer', 'de virtud', 'de amor ordenado'], 0, 'Lo usa como medio.', 'Es la amistad por utilidad.'),
      O('Juntarse solo porque lo pasan bien es una amistad…', ['de placer', 'de utilidad', 'de virtud', 'de amor ordenado'], 0, 'Se basa en lo agradable.', 'Es la amistad por placer.'),
      O('La amistad más perfecta es la…', ['de virtud', 'de utilidad', 'de placer', 'que lleva más años'], 0, 'Desinteresada.', 'Quiere el bien del otro por el otro.'),
      O('Sam carga a Frodo en la subida. Esto muestra…', ['amor ordenado: busca el bien de su amigo', 'amistad de utilidad: espera algo a cambio', 'amistad de placer: lo pasa bien', 'obediencia: Frodo se lo ordenó'], 0, 'Se da por el otro.', 'Quiere el bien del otro por sí mismo.'),
      O('Un amor ordenado quiere al otro…', ['por sí mismo, y no como un medio', 'mientras me haga sentir bien', 'solo si me quiere igual', 'más que a todo lo que existe'], 0, 'Fin vs medio.', 'El amor ordenado ama más lo que vale más, y a las personas nunca como simples medios.'),
      O('¿Pueden ser amigos de verdad dos personas viciosas?', ['Difícilmente: tienden a buscar lo útil o lo placentero', 'Sí: basta con que se entretengan', 'Sí: basta con que se necesiten', 'Nunca: quien tiene un vicio no puede cambiar'], 0, 'Falta el bien del otro.', 'Sin virtud, la amistad se reduce a utilidad o placer.')
    ]);

  /* Taller 3: solo el apetito concupiscible, que es lo visto hasta esa clase. En el Juego, los dos apetitos van mezclados. */
  K.concupiscible_t = { id: 'concupiscible_t', titulo: K.concupiscible.titulo, intro: K.concupiscible.intro, items: K.concupiscible.items.map(function (it) { var c = {}; Object.keys(it).forEach(function (z) { c[z] = it[z]; }); return c; }) };
  K.concupiscible_t.items.push(O('Te molesta tanto la mentira que la rechazas, aunque hoy nadie te haya mentido.', ['Amor', 'Odio', 'Deseo', 'Alegría', 'Tristeza'], 1, 'El mal no se acerca ni está presente: es un rechazo de base.', 'El odio es el rechazo por un mal percibido, aunque no esté cerca.'));
  (function () {
    var intro = '<p>Los afectos sensibles nacen de dos apetitos. El <strong>concupiscible</strong> busca lo que agrada y huye de lo que daña. El <strong>irascible</strong> aparece cuando el bien es difícil de conseguir o el mal es difícil de evitar.</p><p>Aquí van mezclados. Antes de responder, pregúntate: <em>¿hay algo difícil de por medio?</em></p>', C = 'Concupiscible', I = 'Irascible', AP = [C, I];
    K.concupiscible.titulo = 'Los dos apetitos: reconoce el afecto'; K.concupiscible.intro = intro;
    K.concupiscible.items = [
      O('Pasas frente a una panadería y quieres comprar pan.', ['Deseo', 'Esperanza', 'Alegría', 'Audacia'], 0, 'Es un bien que aún no tienes, y es fácil de alcanzar.', 'Es deseo: un bien que aún no tienes. No hay nada difícil, así que no es esperanza.'),
      O('Ves comida echada a perder y te apartas.', ['Temor', 'Aversión', 'Tristeza', 'Ira'], 1, 'Es fácil evitar ese mal.', 'Es aversión: te alejas de un mal que aún no te alcanza. Sería temor si el mal pareciera invencible.'),
      O('Entrenas todo el año, porque crees que puedes entrar a la selección.', ['Deseo', 'Alegría', 'Esperanza', 'Amor'], 2, 'El bien cuesta, pero lo ves posible.', 'Es esperanza: un bien difícil, percibido como posible.'),
      O('Estás con tu familia en un cumpleaños y lo disfrutas.', ['Esperanza', 'Deseo', 'Audacia', 'Alegría'], 3, '¿Ya tienes ese bien?', 'Es alegría: placer por el bien experimentado.'),
      O('Tu mascota está enferma y te duele verla así.', ['Tristeza', 'Temor', 'Aversión', 'Desesperanza'], 0, 'Ese mal ya está presente.', 'Es tristeza: dolor por el mal experimentado.'),
      O('Piensas en tu mejor amigo y te agrada que exista, esté contigo o no.', ['Deseo', 'Amor', 'Esperanza', 'Alegría'], 1, 'No importa si está presente o ausente.', 'Es amor: agrado por un bien percibido.'),
      O('Te molesta tanto la mentira que la rechazas, aunque hoy nadie te haya mentido.', ['Ira', 'Tristeza', 'Odio', 'Temor'], 2, 'El mal no se acerca ni está presente.', 'Es odio: rechazo por un mal percibido. Sería ira si combatieras una mentira que ya sufres.'),
      O('¿Qué apetito actúa? Hueles un pastel recién horneado y se te antoja.', AP, 0, '¿Hay algo difícil?', 'Concupiscible: es un bien que agrada, sin una dificultad que vencer.'),
      O('¿Qué apetito actúa? Sigues subiendo el cerro, aunque estás agotado, para llegar a la cumbre.', AP, 1, '¿Hay algo difícil?', 'Irascible: el bien cuesta esfuerzo.'),
      O('¿Puede gustarte algo que te hace mal?', ['No: si te gusta, es porque te hace bien', 'Sí: el afecto muestra lo que agrada, no lo que conviene', 'No: el cuerpo rechaza siempre lo que daña', 'Sí, pero solo si no sabes que te hace mal'], 1, 'Sentir algo, ¿garantiza que sea bueno?', 'Los afectos se inclinan a lo que agrada. Por eso la razón debe orientarlos.')
    ];
    K.irascible.titulo = 'Los dos apetitos: cuando el bien cuesta'; K.irascible.intro = intro;
    K.irascible.items = [
      O('Tienes una prueba difícil y piensas: «si estudio, puedo lograrlo».', ['Alegría', 'Esperanza', 'Deseo', 'Audacia'], 1, 'Es un bien difícil, pero posible.', 'La esperanza mira un bien difícil, percibido como posible.'),
      O('Perdiste cinco partidos seguidos. Sientes que ya no hay caso y dejas de intentarlo.', ['Desesperanza', 'Tristeza', 'Aversión', 'Ira'], 0, '¿Cómo ves ese bien: posible o imposible?', 'Es desesperanza: abandonas un bien difícil porque te parece imposible.'),
      O('Ves que molestan a un compañero, crees que puedes detenerlo y te acercas a hacerlo.', ['Ira', 'Alegría', 'Audacia', 'Esperanza'], 2, 'Es un mal que juzgas vencible.', 'Es audacia: el impulso a enfrentar un mal difícil, percibido como vencible.'),
      O('Un perro enorme corre hacia ti, y sientes que no podrás con él.', ['Aversión', 'Tristeza', 'Desesperanza', 'Temor'], 3, 'El mal parece más fuerte que tú.', 'Es temor: retrocedes ante un mal difícil, percibido como invencible.'),
      O('Alguien rompe tu trabajo y quieres quitarte ese mal de encima.', ['Ira', 'Odio', 'Tristeza', 'Temor'], 0, 'Ya sufres ese mal y quieres combatirlo.', 'Es ira: el impulso a combatir un mal difícil que ya sufres.'),
      O('Te regalan un helado y lo disfrutas.', ['Esperanza', 'Audacia', 'Alegría', 'Deseo'], 2, '¿Hay algo difícil? ¿Ya lo tienes?', 'Es alegría: el bien ya está contigo y no costó conseguirlo.'),
      O('¿Qué apetito actúa? Un compañero te empuja y quieres responderle.', AP, 1, 'Hay un mal que ya sufres y quieres quitar.', 'Irascible: es ira, ante un mal difícil que ya sufres.'),
      O('¿Qué apetito actúa? Extrañas a una amiga que se cambió de ciudad.', AP, 0, 'Es un mal presente que te duele.', 'Concupiscible: es tristeza, dolor por el mal experimentado.'),
      O('¿Qué distingue al apetito irascible del concupiscible?', ['El irascible siente rabia y el concupiscible no siente', 'El irascible es malo y el concupiscible es bueno', 'El irascible responde a lo difícil', 'El irascible es propio de los animales'], 2, 'Piensa en el «bien arduo».', 'El irascible mira el bien difícil de conseguir y el mal difícil de evitar.'),
      O('¿Se puede tener miedo y ser valiente al mismo tiempo?', ['No: el valiente no siente miedo', 'Sí: siente miedo, pero lo enfrenta y elige el bien', 'No: el miedo ya es cobardía', 'Sí, siempre que nadie lo note'], 1, 'Sentir y decidir no son lo mismo.', 'El valiente siente miedo, pero lo enfrenta y elige el bien de todas formas.')
    ];
  })();

  window.KATAS = K;
  window.UNIDADES = [
    { id: 'u1', titulo: 'Unidad 1 · Escala de los seres vivientes', corto: 'U1', color: '#d9a400',
      lema: 'Aprende a preguntar y a distinguir los grados de vida.',
      katas: ['preguntas', 'ser', 'grados', 'boecio', 'casos'] },
    { id: 'u2', titulo: 'Unidad 2 · El mapa del ser humano', corto: 'U2', color: '#2e9e5b',
      lema: 'Recorre las facultades del ser humano.',
      katas: ['cuerpoalma', 'mapa', 'sentidos', 'concupiscible', 'irascible', 'inteligencia', 'voluntad', 'libertad', 'orden'] },
    { id: 'u3', titulo: 'Unidad 3 · ¿Cómo debiera vivir el ser humano? ... para ser feliz', corto: 'U3', color: '#c43b3b',
      lema: 'Casos, virtud y vida buena.',
      katas: ['felicidad', 'virtud', 'responsabilidad', 'espejismos', 'justicia', 'amistad'] }
  ];
  /* Talleres con nota (usan los katas de data.js).
     entrada (opcional, sin puntaje): videos y una pregunta antes del primer desafío.
     Los videos van en Drive (YouTube puede poner publicidad): { drive: 'ID del archivo' }; vertical: true si es más alto que ancho.
     Los archivos deben estar compartidos como «Cualquier persona con el enlace: Lector». */
  window.TALLERES = {
    n0: { id: 'n0', titulo: 'Taller 1 · Preguntas y grados de vida', unidad: 'u1', katas: ['preguntas', 'grados'] },
    n1: { id: 'n1', titulo: 'Taller 2 · Boecio y la persona', unidad: 'u1', katas: ['boecio', 'casos'],
      entrada: {
        titulo: 'Para empezar · Koko, la gorila',
        videos: [{ drive: '1QnYBu3EAC2GMkHNQAV5hIWDWdheuGENz', titulo: 'Koko, la gorila', vertical: true }],
        pregunta: '¿En qué se diferencia este gorila del ser humano? Da un ejemplo.'
      } },
    n2: { id: 'n2', titulo: 'Taller 3 · Cuerpo, mapa, sentidos y afectos', unidad: 'u2', katas: ['cuerpoalma', 'mapa', 'sentidos', 'concupiscible_t'] }
  };
  /* Escudos por niveles superados (el negro exige la prueba final del maestro). */
  window.RANGOS = [
    { n: 0,  nombre: 'Aprendiz',          cinta: 'Blanco',   color: '#f2f2f2' },
    { n: 5,  nombre: 'Buscador',          cinta: 'Amarillo', color: '#f5c518' },
    { n: 10, nombre: 'Explorador',        cinta: 'Naranja',  color: '#f08a24' },
    { n: 14, nombre: 'Cartógrafo',        cinta: 'Verde',    color: '#2e9e5b' },
    { n: 17, nombre: 'Pensador',          cinta: 'Azul',     color: '#2f6fd0' },
    { n: 20, nombre: 'Discípulo del Maestro', cinta: 'Marrón', color: '#7a4a21' }
  ];
  window.RANGO_FINAL = { nombre: 'Guerrero del Pensamiento', cinta: 'Negro', color: '#111111' };
})();
