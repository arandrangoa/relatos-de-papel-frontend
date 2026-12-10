// Catálogo ficticio para la Actividad 1 de Desarrollo Web: Full Stack.
// Los títulos, autores, editoriales y datos comerciales son simulados.
// 10 categorías × 50 títulos = 500 libros. Sin peticiones externas ni azar.

const categories = [
  {
    name: 'Novela', publisher: 'Editorial Horizonte', color: '#73434d',
    titles: `La casa de los días lentos|El mapa de las despedidas|Un verano entre olivos|Los balcones de septiembre|La estación de las cartas perdidas|El silencio de las buganvillas|El oficio de recordar|La distancia entre dos inviernos|La mujer del tren de las seis|Los cuadernos de mi abuela|
    Donde nace la marea|La última tarde en Toledo|Una habitación junto al río|El jardín de los nombres olvidados|El tiempo de las pequeñas cosas|Los caminos de la infancia|Las ventanas de la plaza|La promesa del pan recién hecho|El regreso a Valleclaro|Una vida entre páginas|
    La biblioteca de los domingos|Los días que guardamos|El abrigo de los recuerdos|El horizonte de las despedidas|La luz de una casa vacía|Bajo el cielo de noviembre|El reloj de la cocina|Las huellas del regreso|El secreto de la vieja higuera|La música de las estaciones|
    Los vecinos del número siete|Un puente hacia la memoria|Las cartas de la avenida norte|El color de los días tranquilos|Los nombres del agua|La ciudad de los encuentros breves|Una mañana sin prisa|Los veranos de Clara|El eco de las sobremesas|La puerta que quedó abierta|
    El último paseo de Mateo|Las historias del patio azul|La paciencia de los árboles|Un lugar para volver|Las sombras del mediodía|El rumor de las aceras|La tienda de los recuerdos|El camino de las amapolas|El café de las cinco estaciones|La vida al otro lado del puente`,
    summaries: [
      'Una historia de vínculos familiares y decisiones que transforman el significado de volver a casa.',
      'Un relato sobre la memoria, las segundas oportunidades y los pequeños gestos que cambian una vida.',
      'Los encuentros inesperados revelan el peso del pasado y la posibilidad de empezar de nuevo.',
      'Entre rutinas cotidianas y recuerdos pendientes, los protagonistas aprenden a reconciliarse con sus raíces.',
      'Una mirada íntima a la amistad, la pérdida y la esperanza en medio de los cambios de la vida.'
    ]
  },
  {
    name: 'Misterio y suspense', publisher: 'Ediciones Umbral', color: '#344451',
    titles: `El expediente del faro apagado|La llave del cuarto sellado|El testigo de la niebla|El caso del reloj detenido|Las cenizas del archivo|La llamada de medianoche|El enigma de la estación vacía|La desaparición de Nora Vidal|Los secretos de la calle estrecha|La sombra del juez|
    Un mensaje sin remitente|El código del manuscrito negro|La habitación sin ventanas|El visitante de la madrugada|Las marcas del sótano|El rastro de la tinta roja|El silencio del tercer testigo|La maleta del andén nueve|El caso de los retratos rotos|La última señal del puerto|
    Los archivos de Puerto Gris|La puerta detrás del espejo|El visitante sin nombre|La huella bajo la lluvia|El testamento de la casa blanca|El misterio del despacho vacío|Las llaves del inspector|La noche del falso testimonio|El informe desaparecido|El secreto del teatro cerrado|
    El sobre de los lunes|La pista del invernadero|El crimen de la brújula|La noche de los tres mensajes|El pasaje de los susurros|La fotografía del desconocido|El último tren a Brumamar|La coartada del relojero|El diario de la testigo|La habitación número trece|
    La firma del impostor|El rastro de las velas|El archivo de las voces|La casa de las persianas cerradas|El caso de la carta azul|La llamada del ascensor|El mapa de la desaparición|El secreto del muelle este|Las pruebas de la madrugada|El enigma de los siete sobres`,
    summaries: [
      'Una investigación obliga a cuestionar los testimonios y las pistas que parecían más fiables.',
      'Un hallazgo inesperado abre una cadena de interrogantes en una comunidad llena de secretos.',
      'Las contradicciones del caso revelan una verdad que nadie estaba dispuesto a afrontar.',
      'Un misterio del pasado regresa y pone a prueba la capacidad de observar más allá de las apariencias.',
      'Cada nueva pista acerca a los protagonistas a una explicación tan inquietante como inesperada.'
    ]
  },
  {
    name: 'Ciencia ficción', publisher: 'Órbita Editorial', color: '#365d78',
    titles: `La órbita de cristal|El protocolo de Andrómeda|Estación Helios|El último jardín de Marte|Memorias de un sol artificial|La frontera de los fotones|El archivo de las conciencias|La ciudad bajo el domo|La señal del planeta azul|El viajero de las once dimensiones|
    Los habitantes del satélite|La memoria de las máquinas|El núcleo de Aurora|La colonia del horizonte|La biblioteca cuántica|El puente de los mundos|Las naves del amanecer|El reloj de antimateria|La red de los planetas silenciosos|El código de la última estrella|
    La frecuencia del vacío|El invierno de los robots|Los guardianes de Europa|La isla de gravedad cero|El proyecto Génesis Azul|La estación de los ecos|La frontera del tiempo|Los cartógrafos del universo|La máquina de los recuerdos|El mensaje de Próxima|
    La ciudad de los algoritmos|El bosque de silicio|Los pasajeros del futuro|La nave de los mil ciclos|El planeta de los dos cielos|El despertar de la sonda|Las semillas de Saturno|La ruta de las estrellas frías|El laboratorio del mañana|La colonia de las luces verdes|
    El dilema de la réplica|Los mundos de carbono|El retorno de la cápsula|La paradoja de Orión|El último operador humano|La esfera de los sueños|La luna de las ciudades gemelas|El eco de la materia|El horizonte de las inteligencias|El observatorio del fin del tiempo`,
    summaries: [
      'La exploración de nuevas fronteras tecnológicas plantea preguntas sobre la identidad y el futuro humano.',
      'Una innovación inesperada transforma las reglas de convivencia en una sociedad del mañana.',
      'Una misión científica enfrenta a sus protagonistas con los límites de su conocimiento del universo.',
      'El progreso tecnológico obliga a elegir entre la seguridad colectiva y la libertad individual.',
      'Un descubrimiento extraordinario pone en duda las certezas de una civilización avanzada.'
    ]
  },
  {
    name: 'Fantasía', publisher: 'Ediciones Bosque de Tinta', color: '#48634e',
    titles: `La corona de los siete valles|El guardián del bosque lunar|Las torres de Brumalia|El libro de los hechizos dormidos|La espada de las mareas|El reino de las puertas doradas|La aprendiz del viento|El pacto de los dragones grises|La brújula de los elementales|El valle de las voces antiguas|
    La isla de las runas|Los viajeros del bosque encantado|El trono de las cenizas azules|La maga de los caminos|La leyenda de las tres montañas|Los hijos del árbol eterno|El despertar de la piedra lunar|La ciudad de las sombras mágicas|El herrero de las estrellas|La llave del reino sumergido|
    Los guardianes de Cristaluna|La torre de los cinco vientos|El jardín de las criaturas nocturnas|El secreto del fénix blanco|La pluma del cuervo dorado|La senda de los gigantes|El aprendiz de cartógrafo mágico|El amuleto de los mares|La reina del invierno verde|Las crónicas de Valdebruma|
    El portal de la medianoche|El hilo de las profecías|La biblioteca de los encantamientos|La fortaleza del sol dormido|El espejo de los cuatro reinos|Los caballeros del lago de plata|La música de los elfos del norte|El bosque de las campanas|La alquimista de las nubes|El rescate de la estrella cautiva|
    Los herederos de la llama|La montaña de los cristales vivos|El viaje del dragón pequeño|La orden de las hojas azules|El misterio de la fuente eterna|Los puentes de la niebla dorada|El castillo de los recuerdos mágicos|La guardiana del último hechizo|El sendero de las lunas gemelas|La balada del reino invisible`,
    summaries: [
      'Una aventura en tierras legendarias donde el coraje y la amistad resultan tan importantes como la magia.',
      'Un antiguo poder despierta y obliga a los protagonistas a cuestionar las tradiciones de su reino.',
      'Criaturas extraordinarias y caminos desconocidos acompañan una búsqueda que cambiará el destino de muchos.',
      'Una misión imposible revela el valor de las decisiones propias frente a las profecías heredadas.',
      'Entre alianzas frágiles y secretos ancestrales, comienza una travesía llena de maravillas y desafíos.'
    ]
  },
  {
    name: 'Romance', publisher: 'Letras de Abril', color: '#a45b70',
    titles: `Dos cafés y una promesa|Cartas para un amor de otoño|El verano de las segundas oportunidades|Un encuentro en la librería|A la vuelta de tus pasos|La canción que nos quedaba|Un mapa para encontrarte|La suerte de coincidir|Bajo el mismo paraguas|Los días junto a ti|
    Una cita en la plaza de los naranjos|El amor después del invierno|La distancia de un abrazo|Nuestro pequeño refugio|La última carta de abril|El destino entre las flores|Un viaje sin despedidas|Las casualidades de París|El sabor de los besos de canela|Un domingo para nosotros|
    La librería de los corazones inquietos|Cuando florecen las jacarandas|El pacto de las dos tazas|La promesa de las seis y media|Los caminos que nos unen|Un baile al atardecer|La fotografía de aquel verano|La voz de tus mensajes|El tren hacia nuestro futuro|La lluvia que nos acercó|
    En la esquina de tus sueños|Un jardín para dos|La casa que imaginamos|Un otoño para reconciliarnos|El deseo de volver a verte|Las estrellas de nuestro balcón|A través de tus cartas|La brisa de un amor pendiente|Los minutos que compartimos|El secreto de la floristería|
    Un abrazo en la estación|La cita del próximo invierno|Las tardes de aquel café|El vuelo de dos corazones|Un destino escrito a mano|La promesa de los girasoles|Los encuentros de la avenida sur|Una noche para recordarnos|La alegría de encontrarte|El comienzo de nuestra historia`,
    summaries: [
      'Dos personas con caminos diferentes descubren que confiar de nuevo también es una forma de valentía.',
      'Una serie de coincidencias abre paso a una relación marcada por la ternura y los desafíos cotidianos.',
      'Los recuerdos de una relación pasada se entrelazan con la posibilidad de construir algo nuevo.',
      'Entre conversaciones pendientes y decisiones difíciles, nace una historia de afecto y crecimiento personal.',
      'Un encuentro inesperado invita a dejar atrás los prejuicios y descubrir nuevas formas de amar.'
    ]
  },
  {
    name: 'Historia', publisher: 'Crónica Editorial', color: '#80613f',
    titles: `Los caminos de la antigua Roma|La vida cotidiana en Mesopotamia|Mercaderes de la ruta de la seda|Los puertos del Mediterráneo medieval|La escritura en el antiguo Egipto|Las ciudades de la Grecia clásica|Los artesanos del Renacimiento|Viajeros de la península ibérica|La imprenta y sus lectores|La agricultura en las primeras civilizaciones|
    Los monasterios de la Edad Media|La navegación en la época de los descubrimientos|El comercio de las especias|La arquitectura de los imperios|Las sociedades del antiguo mundo andino|La vida en las ciudades coloniales|Los oficios de la Europa moderna|La revolución de los transportes|El nacimiento de las universidades|Las voces de la Ilustración|
    Los primeros ferrocarriles|La historia de los mapas|La medicina en otros siglos|Los mercados de la antigua Asia|La evolución de las monedas|Los jardines de la antigüedad|El papel de la correspondencia|La educación en el siglo XIX|La transformación de las ciudades industriales|Los viajes de los naturalistas|
    La historia del calendario|Las lenguas de los antiguos comerciantes|La música de las cortes europeas|Los caminos del conocimiento|La evolución de los hospitales|La historia de los textiles|Los astilleros del mundo atlántico|La cocina a través de los siglos|La memoria de las plazas públicas|Los inventos de la vida doméstica|
    Las bibliotecas de la humanidad|El comercio en el Pacífico antiguo|La historia de los instrumentos científicos|Las ciudades junto a los grandes ríos|Las mujeres en la historia de la ciencia|La transformación de los medios impresos|El nacimiento del turismo moderno|La evolución de los oficios urbanos|Los archivos y la memoria colectiva|La historia de la fotografía familiar`,
    summaries: [
      'Una introducción divulgativa a los cambios sociales, culturales y económicos que marcaron distintas épocas.',
      'Un recorrido por el pasado que destaca los intercambios de conocimientos y las experiencias cotidianas.',
      'Una aproximación histórica a las instituciones, costumbres y transformaciones de las sociedades.',
      'Una lectura accesible sobre la relación entre las comunidades humanas y su contexto histórico.',
      'Una perspectiva de divulgación sobre la evolución de prácticas, ideas y formas de organización.'
    ]
  },
  {
    name: 'Desarrollo personal', publisher: 'Editorial Paso a Paso', color: '#547b71',
    titles: `Hábitos para días más tranquilos|El arte de organizar tu tiempo|Pequeños pasos hacia tus metas|Aprender a escuchar mejor|Decisiones con propósito|Cultivar la paciencia cotidiana|Construir rutinas sostenibles|El valor de hacer una pausa|Conversaciones que nos acercan|Una agenda para lo esencial|
    Aprender a poner límites|El equilibrio de las prioridades|Confianza en tiempos de cambio|Prácticas para una comunicación clara|La disciplina de empezar|Organizar sin complicaciones|El poder de las metas pequeñas|Reflexiones para nuevos comienzos|Volver a lo que importa|Gestionar las distracciones diarias|
    Un diario para conocerte|Liderazgo desde la empatía|Aprender de los errores|El tiempo de las buenas decisiones|Una semana con intención|El camino de la perseverancia|La creatividad en lo cotidiano|Trabajar con objetivos claros|La fuerza de pedir ayuda|El valor de la curiosidad|
    Ideas para simplificar tu vida|Construir conversaciones difíciles|Un plan para tus proyectos|Escuchar antes de responder|La práctica de la gratitud|El compromiso con tus valores|Habilidades para colaborar|El aprendizaje de cada día|Encontrar tu propio ritmo|Proyectos que llegan a término|
    El arte de dar retroalimentación|Cómo cuidar tus prioridades|Una guía para los cambios de rutina|Las preguntas que nos ayudan a crecer|El hábito de planificar|Pequeñas victorias cotidianas|Ideas para trabajar en equipo|La calma de tener un plan|Aprender a empezar de nuevo|El bienestar en las decisiones diarias`,
    summaries: [
      'Una guía práctica con reflexiones y ejercicios para adoptar hábitos de manera gradual y consciente.',
      'Propone herramientas sencillas para revisar prioridades y avanzar con objetivos realistas.',
      'Ofrece actividades de autoobservación y planificación aplicables a situaciones de la vida diaria.',
      'Presenta estrategias para mejorar la comunicación y afrontar cambios sin perder de vista los propios valores.',
      'Invita a desarrollar habilidades personales mediante ejemplos, pequeñas prácticas y preguntas de reflexión.'
    ]
  },
  {
    name: 'Tecnología', publisher: 'Código Abierto Editorial', color: '#455e91',
    titles: `Introducción práctica a JavaScript|Interfaces web con React|Fundamentos de arquitectura de software|Diseño de APIs REST|Git para equipos de desarrollo|Bases de datos relacionales en práctica|Pruebas de software desde cero|Accesibilidad en aplicaciones web|CSS para interfaces modernas|Patrones de diseño de software|
    Fundamentos de TypeScript|Desarrollo de aplicaciones con Node.js|Introducción a Spring Boot|Microservicios y sus fundamentos|Diseño de interfaces responsivas|Programación asíncrona en JavaScript|Modelado de datos para aplicaciones|Introducción a PostgreSQL|Contenedores para desarrolladores|Principios de seguridad web|
    Automatización de pruebas frontend|Fundamentos de redes informáticas|Diseño de componentes reutilizables|Integración continua para equipos|Observabilidad de aplicaciones|Introducción a la computación en nube|Documentación técnica efectiva|Gestión de dependencias con npm|Algoritmos y estructuras de datos|Introducción a la programación funcional|
    Ingeniería de requisitos en práctica|Refactorización de aplicaciones|Introducción al desarrollo móvil|Fundamentos de diseño de interacción|Despliegue de aplicaciones web|Arquitecturas orientadas a eventos|Introducción a WebSocket|Diseño de consultas SQL|Principios de desarrollo seguro|Control de versiones avanzado|
    Métodos de revisión de código|Introducción a sistemas distribuidos|Optimización del rendimiento web|Fundamentos de inteligencia artificial|Calidad de software en proyectos ágiles|Patrones para gestionar estado|Fundamentos de UX para desarrolladores|Gestión de errores en aplicaciones|Diseño de servicios mantenibles|Introducción a la ingeniería de software`,
    summaries: [
      'Introduce conceptos técnicos mediante ejemplos prácticos y ejercicios orientados a proyectos de software.',
      'Explica fundamentos, decisiones de diseño y buenas prácticas para construir aplicaciones mantenibles.',
      'Un recorrido didáctico desde los conceptos básicos hasta casos de aplicación en entornos de desarrollo.',
      'Presenta técnicas y herramientas con ejemplos que permiten experimentar y comprobar los resultados.',
      'Una guía de estudio que conecta la teoría con problemas frecuentes del desarrollo de software.'
    ]
  },
  {
    name: 'Literatura infantil', publisher: 'Pequeñas Páginas', color: '#bc7b40',
    titles: `La nube que quería bailar|El conejo y la brújula|Una estrella en mi bolsillo|La tortuga de los zapatos verdes|El gato que cuidaba la luna|La aventura de Pipo y Lila|El paraguas de colores|La ballena de los abrazos|El bosque de las risas|La semilla que aprendió a esperar|
    La ardilla que coleccionaba cuentos|El tren de los animales|El pequeño dragón de papel|La jirafa y su sombrero|El oso que aprendió a compartir|El caracol de las buenas ideas|La mochila de los sueños|El pez que quería pintar|La ciudad de los botones|El secreto de la luciérnaga|
    La abeja y la flor azul|El ratón que hacía música|Los amigos de la lluvia|El viaje de una hoja|La rana del charco dorado|El barco de los cuentos|La casa de las estrellas pequeñas|El zorro y la bicicleta|La oveja de la bufanda roja|El jardín de los buenos días|
    El pingüino que soñaba con volar|La mariposa de los siete colores|El pulpo que aprendió a contar|La fiesta de los pájaros|El perrito y su nueva amiga|La montaña de los secretos felices|La biblioteca del búho|El erizo de las mil preguntas|La aventura de la piedra brillante|El caballo que temía la lluvia|
    La luna y el pequeño farol|El mono de los sombreros|Las cartas del señor castor|La hormiga que inventó un juego|El día que habló mi cometa|La oruga de los grandes planes|El nido de las canciones|El elefante de las palabras amables|La maleta de las pequeñas aventuras|El árbol que regalaba historias`,
    summaries: [
      'Un cuento para los primeros lectores sobre la amistad, la curiosidad y el descubrimiento del mundo.',
      'Una aventura sencilla y divertida que invita a compartir, imaginar y disfrutar de la lectura en familia.',
      'Personajes entrañables descubren el valor de aceptar las diferencias y ayudar a quienes los rodean.',
      'Una pequeña historia llena de imaginación que anima a expresar las emociones y hacer preguntas.',
      'Una lectura breve para disfrutar de aventuras cotidianas, sorpresas y aprendizajes compartidos.'
    ]
  },
  {
    name: 'Educación', publisher: 'Aula Abierta Editorial', color: '#676b48',
    titles: `Aprender mediante proyectos|Estrategias para el aula participativa|Evaluación formativa en práctica|La lectura en los primeros años|Diseño de actividades inclusivas|Tecnología al servicio del aprendizaje|Fundamentos de educación inicial|El juego como recurso didáctico|Planificación de experiencias educativas|Comunicación entre familia y escuela|
    Aprendizaje cooperativo en el aula|Materiales educativos accesibles|La curiosidad como motor del aprendizaje|Ideas para enseñar ciencias|Introducción a la didáctica de las matemáticas|El arte en las primeras etapas escolares|La música como experiencia de aprendizaje|Educación ambiental para el aula|Estrategias de comprensión lectora|Diseño de rúbricas de evaluación|
    Aprender a través de preguntas|El diálogo en la convivencia escolar|Fundamentos de investigación educativa|Observación en contextos escolares|La escritura como proceso creativo|Recursos para enseñar historia|El juego y la exploración del entorno|Planificación de clases significativas|Habilidades digitales en educación|Diseño universal para el aprendizaje|
    Evaluación mediante portafolios|La biblioteca como espacio educativo|La formación docente continua|Enseñanza de lenguas en el aula|Proyectos de lectura compartida|Didáctica de la resolución de problemas|El aprendizaje fuera del aula|Educación y diversidad cultural|Estrategias para la autonomía escolar|Recursos manipulativos para aprender|
    Organización de ambientes educativos|El trabajo colaborativo entre docentes|Prácticas de retroalimentación educativa|Introducción al aprendizaje basado en retos|La creatividad en las actividades escolares|Diseño de secuencias didácticas|Educación para la ciudadanía|La narración oral como recurso educativo|Estrategias para la atención en el aula|Documentación de experiencias de aprendizaje`,
    summaries: [
      'Presenta orientaciones didácticas y ejemplos de actividades para planificar experiencias de aprendizaje.',
      'Explora estrategias educativas que favorecen la participación, la reflexión y la colaboración.',
      'Propone recursos prácticos para adaptar la enseñanza a diferentes necesidades y contextos escolares.',
      'Relaciona conceptos pedagógicos con situaciones habituales del aula y criterios de observación.',
      'Una guía introductoria para docentes interesados en revisar y enriquecer sus prácticas educativas.'
    ]
  }
];

const firstNames = ['Lucía', 'Mateo', 'Elena', 'Daniel', 'Inés', 'Pablo', 'Clara', 'Diego', 'Nora', 'Javier', 'Alba', 'Hugo', 'Marina', 'Adrián', 'Sara', 'Álvaro', 'Vera', 'Leo', 'Irene', 'Bruno'];
const lastNames = ['Robledal', 'Valdecanto', 'Monteluz', 'Ríos Alba', 'Soldevilla', 'Prado del Mar', 'Linariego', 'Vega Clara', 'Monteverde', 'Castañal', 'Sierra Azul', 'Villabruma', 'Piedraluz', 'Campos del Río', 'Fuentelara', 'Valdearena', 'Lago Sereno', 'Montalba', 'Del Olivar', 'Salcedal', 'Villaclara', 'Cerro Blanco', 'Bosquemar', 'Luz del Valle', 'Ribera Norte'];

const escapeXml = (value) => value.replace(/[&<>"']/g, (character) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;'
})[character]);

// Portadas tipográficas provisionales: no requieren archivos de imagen ni conexión.
function createCover(title, author, category) {
  const lines = [];
  for (const word of title.split(' ')) {
    const last = lines.length - 1;
    if (last >= 0 && `${lines[last]} ${word}`.length <= 17) {
      lines[last] += ` ${word}`;
    } else {
      lines.push(word);
    }
  }
  const fontSize = Math.min(23, Math.floor(260 / Math.max(...lines.map((line) => line.length))));
  const lineHeight = fontSize + 9;
  const firstY = 208 - ((lines.length - 1) * lineHeight) / 2;
  const titleLines = lines.map((line, index) =>
    `<text x="150" y="${firstY + index * lineHeight}" font-size="${fontSize}">${escapeXml(line)}</text>`
  ).join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 450" width="300" height="450">
    <rect width="300" height="450" fill="${category.color}"/>
    <rect x="13" y="13" width="274" height="424" rx="3" fill="none" stroke="#f5e8ce" stroke-opacity=".65"/>
    <path d="M32 95H268M32 320H268" stroke="#f5e8ce" stroke-opacity=".55"/>
    <g text-anchor="middle" fill="#fff8e7" font-family="Georgia,serif">
      <text x="150" y="65" font-size="15">${escapeXml(category.name)}</text>
      ${titleLines}
      <text x="150" y="357" font-size="15">${escapeXml(author)}</text>
      <text x="150" y="412" font-size="12">RELATOS DE PAPEL</text>
    </g>
  </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

export const books = categories.flatMap((category, categoryIndex) =>
  category.titles.split('|').map((rawTitle, index) => {
    const id = categoryIndex * 50 + index + 1;
    const title = rawTitle.trim();
    const author = `${firstNames[(id - 1) % firstNames.length]} ${lastNames[Math.floor((id - 1) / firstNames.length)]}`;
    const priceInCents = 895 + ((id * 7) % 22) * 100;
    const isChildrenBook = category.name === 'Literatura infantil';

    return {
      id,
      title,
      author,
      isbn: null,
      category: category.name,
      publisher: category.publisher,
      publicationYear: category.name === 'Tecnología'
        ? 2020 + ((id * 11) % 7)
        : 1990 + ((id * 11) % 37),
      language: 'Español',
      pages: isChildrenBook ? 24 + (id % 12) * 4 : 96 + ((id * 13) % 105) * 4,
      description: `${title}. ${category.summaries[index % category.summaries.length]}`,
      price: priceInCents / 100,
      stock: id % 17 === 0 ? 0 : 1 + ((id * 13) % 50),
      coverImage: createCover(title, author, category),
      rating: (30 + ((id * 7) % 21)) / 10,
      featured: index === 0
    };
  })
);
