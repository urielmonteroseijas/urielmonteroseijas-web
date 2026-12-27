import type { ReaderIssue } from './autorReaderData';

// =============================================================================
// MÓDULO 4: DELIRIOS CON MÉTODO (/ensayos) · 3 REVISTAS ASOCIADAS (CON PORTADA)
// =============================================================================

// -----------------------------------------------------------------------------
// 1. REVISTA #01 · MI VIDA & CALLE (EL ZOOLÓGICO HUMANO)
// -----------------------------------------------------------------------------
export const DELIRIO_VIDA_ISSUE: ReaderIssue = {
  id: 'delirio-revista-vida',
  issueNumber: 'DELIRIOS #01 · EXPERIENCIAS VITALES & CALLE',
  magazineHeader: 'DELIRIOS CON MÉTODO · EL ZOOLÓGICO HUMANO',
  dateLabel: 'ANÉCDOTAS VITALES · LEYES NO ESCRITAS DE LA ESPECIE',
  title: 'LEYES DEL ZOOLÓGICO HUMANO',
  subtitle:
    'Compendio de anécdotas reales y conclusiones de calle: por qué caminamos en rebaño ciego, confundimos nuestro interés egoísta con la justicia divina y cobramos los favores con rencor acumulado.',
  coverImage: '/images/autor-fama/nobel-camisa-flores.jpg',
  coverCaption:
    'Delirio #01 («El Zoológico Humano»): la experiencia vital no sirve para acumular medallas, sino para mirar cómo funciona la especie cuando cree que nadie toma notas.',
  coverHighlights: [
    'EL SÍNDROME DE BRUSELAS: Cincuenta adultos en fila india ignorando los carteles de tres metros',
    'EL PATINETE Y EL SEMÁFORO: Saltarse un rojo "sin querer" y llamar sinvergüenza al que cruza',
    'LA TEORÍA DE LOS 3 FAVORES: De la reverencia al agradecimiento tibio y de ahí a la exigencia tiránica',
    'LA BRÚJULA MORAL DE GOMA: La conveniencia propia disfrazada de código penal universal',
  ],
  editorNote: {
    title: 'OBSERVAR EL REBAÑO DESDE LA BARRERA',
    author: 'Uriel Montero Seijas',
    role: 'Autor',
    text: 'Llamarlo «Ensayos» olía a biblioteca con moqueta y conferenciante carraspeando en un atril. Esto es otra cosa: un cuaderno de campo con las cosas que he visto en directo y los axiomas que explican por qué el ser humano es el animal más cómico e incoherente sobre la faz de la Tierra.',
    sealText: 'CALLE DOCUMENTADA',
  },
  pages: [
    {
      id: 'delirio-vida-p1',
      pageNumber: 1,
      chapterCode: 'CAPÍTULO I · EL EFECTO REBAÑO',
      title: 'EL SÍNDROME DE BRUSELAS: ¿DÓNDE VA VICENTE? DONDE VA LA GENTE',
      subtitle: 'Por qué cincuenta personas en un aeropuerto prefieren seguir una nuca antes que leer un cartel de salida',
      mediaType: 'animation',
      readTime: '3 min',
      dropCap: true,
      lead: 'Aeropuerto internacional de Bruselas. Vuelo recién desembarcado. Cincuenta pasajeros caminan con paso firme y determinación militar en fila india pegados a la espalda del que va delante. Nadie mira los paneles superiores.',
      paragraphs: [
        'A tres metros de la bifurcación, un letrero luminoso de dos metros cuadrados con fondo verde indicaba con letras gigantes: «SALIDA / EQUIPAJES →». Sin embargo, el primer pasajero de la fila giró hacia la izquierda sin dudar, buscando una puerta cualquiera con cara de ejecutivo experimentado.',
        '¿Qué hicieron los cuarenta y nueve restantes? Girar a la izquierda detrás de él. Ni uno solo levantó la cabeza para comprobar la señalización. Todos asumieron que el tipo de la gabardina sabía adónde iba porque caminaba deprisa.',
        'Tres minutos después, cincuenta personas se amontonaban frente a una puerta metálica cerrada de personal de limpieza. Bastó que uno dijera «creo que nos hemos equivocado» para que todos se mirasen indignados, buscando al culpable entre la masa.',
        'Es el principio de Vicente llevado a escala global: pensar cansa y asumir la responsabilidad del rumbo da vértigo. Seguir a la multitud ofrece la placentera anestesia de equivocarse en compañía.',
      ],
      highlightBox: {
        label: 'LEY DE NAVEGACIÓN COGNITIVA',
        text: '«Si caminas lo bastante rápido y pones cara de saber adónde vas, la mitad del aeropuerto te seguirá hasta el precipicio sin hacer una sola pregunta.»',
      },
      animation: {
        kicker: 'SIMULADOR DE NAVEGACIÓN EN REBAÑO · AEROPUERTO DE BRUSELAS',
        title: 'TOMA DE DECISIONES DE 50 ADULTOS FUNCIONALES',
        bars: [
          {
            label: 'Seguir ciegamente la nuca del de delante («el de la gabardina sabrá»)',
            value: 98,
            note: 'EFECTO VICENTE',
            tone: 'cyan',
          },
          {
            label: 'Probabilidad de que el tipo de delante tampoco tenga ni puta idea',
            value: 99,
            note: 'CERTEZA ESTADÍSTICA',
            tone: 'muted',
          },
          {
            label: 'Pararse 2 segundos a leer el cartel luminoso gigante de salida',
            value: 2,
            note: 'BICHO RARO',
            tone: 'gold',
          },
        ],
        comparison: {
          leftTitle: 'MITO DEL CIUDADANO RACIONAL',
          leftItems: [
            'Procesa las señales visuales objetivas del entorno',
            'Comprueba la ruta antes de avanzar cien metros a lo loco',
            'Pregunta o rectifica en cuanto ve que el pasillo no tiene salida',
          ],
          rightTitle: 'REALIDAD DEL REBAÑO DE CALLE',
          rightItems: [
            'Camina en fila india hasta encastrarse contra una puerta de servicio',
            'Culpa a la megafonía del aeropuerto por no haberles avisado en persona',
            'Repite la misma jugada en la siguiente escala con idéntico entusiasmo',
          ],
        },
        stampText: 'CERTIFICADO: 100% REBAÑO HOMOLOGADO',
      },
    },
    {
      id: 'delirio-vida-p2',
      pageNumber: 2,
      chapterCode: 'CAPÍTULO II · LA MORAL DE GOMA',
      title: 'EL PATINETE, EL SEMÁFORO Y LA BRÚJULA TRILERA',
      subtitle: 'Cuando el pecado propio es un "despiste comprensible" y el ajeno merece cárcel mayor',
      mediaType: 'animation',
      readTime: '3 min',
      dropCap: true,
      lead: 'Sucedió en una discusión real en Facebook. Un conductor indignado redactaba un sermón encendido en su muro asegurando que «los que van en patinete no tienen ninguna vergüenza».',
      paragraphs: [
        'Para ilustrar su queja moral, narró con detalle su experiencia de esa misma mañana: contó que un día se saltó un semáforo en rojo «sin darse cuenta» y que por poco atropella a un chico que cruzaba en patinete. Según su relato, el del patinete no tenía vergüenza por atreverse a pasar por donde él venía despistado.',
        'Me tomé la molestia de contestarle con toda la cortesía dialéctica del mundo: «Oiga, pero si usted se saltó el semáforo en rojo con tonelada y media de chapa y motor, el que no tiene vergüenza ni respeto por la vida de los demás es usted».',
        '¿El desenlace? Se enfadó como si le hubieran mentado a la madre. Se sintió víctima de un agravio intolerable. En su cabeza, su infracción con riesgo de homicidio imprudente era un simple "despiste humano que le pasa a cualquiera", mientras que el chaval en patinete que circulaba con su semáforo en verde era un insolente sin decoro.',
        'Esa es la brújula moral con la que opera la mayoría: medimos los actos ajenos con el código penal más estricto y los propios con la manga ancha de un confesor benévolo.',
      ],
      highlightBox: {
        label: 'AXIOMA DE LA MORAL TRILERA',
        text: '«Confundimos siempre nuestro interés personal y nuestras prisas con lo que es justo, digno y universalmente razonable.»',
      },
      animation: {
        kicker: 'BALANZA MORAL DE BOLSILLO · JUSTICIA VS. CONVENIENCIA',
        title: 'CÓMO CLASIFICA EL SER HUMANO UNA INFRACCIÓN IDÉNTICA',
        bars: [
          {
            label: 'Gravedad de saltarme el semáforo YO («fue sin darme cuenta, qué exagerados»)',
            value: 4,
            note: 'PECADILLO VENIAL',
            tone: 'muted',
          },
          {
            label: 'Gravedad de que el patinete cruce en verde («¡van como locos sin vergüenza!»)',
            value: 96,
            note: 'CRIMEN DE ESTADO',
            tone: 'cyan',
          },
          {
            label: 'Nivel de ira si le señalas con datos que el culpable del delito es él',
            value: 100,
            note: 'OFENSA MORTAL',
            tone: 'gold',
          },
        ],
        comparison: {
          leftTitle: 'CÓDIGO DE CIRCULACIÓN Y DERECHO',
          leftItems: [
            'Semáforo en rojo = parada obligatoria e imprudencia temeraria si se viola',
            'La responsabilidad civil y penal es exclusiva de quien maneja el volante',
          ],
          rightTitle: 'CÓDIGO MENTAL DE FACEBOOK',
          rightItems: [
            'Si llego tarde al trabajo, las luces del semáforo son una sugerencia estética',
            'El peatón y el patinete debían haber previsto mi falta de atención matutina',
          ],
        },
        stampText: 'VEREDICTO: LA CULPA ES SIEMPRE DEL OTRO',
      },
    },
    {
      id: 'delirio-vida-p3',
      pageNumber: 3,
      chapterCode: 'CAPÍTULO III · LA LEY DE LA GRATITUD INVERSA',
      title: 'LA TEORÍA DE LOS 3 FAVORES',
      subtitle: 'Del agradecimiento infinito de rodillas a la exigencia tiránica como si estuviera en nómina',
      mediaType: 'animation',
      readTime: '3 min',
      dropCap: true,
      lead: 'Si quieres conservar un amigo o una buena relación profesional, ayúdale una vez y sal corriendo. Si le ayudas tres veces consecutivas, habrás firmado tu sentencia de muerte contractual sin cobrar un euro.',
      paragraphs: [
        'A lo largo de los años he destilado una ley matemática inmutable sobre el comportamiento humano a la que llamo la «Teoría de los Tres Favores». Describe la descomposición química de la gratitud cuando alguien descubre que eres útil y tienes mala sombra para decir que no.',
        'FAVOR NÚMERO 1: La persona te hace reverencias. Te declara su salvador, eres un genio insustituible, te jura lealtad eterna y te invitaría a comer si no fuera porque tiene que marcharse a toda prisa con su problema resuelto.',
        'FAVOR NÚMERO 2: Te da las gracias, sí, pero con desgana burocrática. Sin efusividad. Es el gracias tibio que se le da al revisor del tren al picar el billete: ya asume que solucionar sus chapuzas forma parte del orden natural del cosmos.',
        'FAVOR NÚMERO 3: Desaparece la gratitud y nace la tiranía. Ahora te lo exige con malos modos. Te pide cuentas si tardas media hora en responder y te monta un drama acusándote de insolidario si te niegas: «Oye, que me tienes esto parado, a ver si espabilas».',
        'Has pasado de dios bienhechor a esclavo en prácticas en exactamente tres interacciones.',
      ],
      highlightBox: {
        label: 'LEY DE ORO DE LOS FAVORES',
        text: '«El primer favor es un milagro; el segundo es una costumbre; el tercer favor es una obligación contractual no remunerada.»',
      },
      animation: {
        kicker: 'CURVA DE DEGRADACIÓN ENTRÓPICA · TEORÍA DE LOS 3 FAVORES',
        title: 'METAMORFOSIS DE LA GRATITUD EN TRES PASOS',
        bars: [
          {
            label: 'FAVOR #1 · Reverencias y admiración absoluta («¡Te debo la vida, maestro!»)',
            value: 100,
            note: 'GRATITUD CELESTIAL',
            tone: 'gold',
          },
          {
            label: 'FAVOR #2 · Gracias de trámite sin efusividad («Vale, déjamelo en la mesa»)',
            value: 30,
            note: 'COSTUMBRE TIBIA',
            tone: 'muted',
          },
          {
            label: 'FAVOR #3 · Exigencia con reproche y derechos adquiridos («¡Oye, que me urge!»)',
            value: 95,
            note: 'DERECHO ADQUIRIDO',
            tone: 'cyan',
          },
        ],
        comparison: {
          leftTitle: 'ILUSIÓN DEL BIENHECHOR INGENUO',
          leftItems: [
            'Cree que acumulando favores acumula respeto y correspondencia moral',
            'Espera que la otra persona valore el esfuerzo extra y el tiempo regalado',
          ],
          rightTitle: 'REALIDAD DE LA TEORÍA DE LOS 3 FAVORES',
          rightItems: [
            'El receptor normaliza el privilegio hasta considerarlo su derecho divino',
            'El día que dices «hoy no puedo», te declara su peor enemigo sin contemplaciones',
          ],
        },
        stampText: 'AXIOMA: CORTA SIEMPRE EN EL SEGUNDO FAVOR',
      },
    },
  ],
};

// -----------------------------------------------------------------------------
// 2. REVISTA #02 · SCI-FI, MENTE & SOCIEDAD (ÓRBITA QUANTUM CORE)
// -----------------------------------------------------------------------------
export const DELIRIO_SCIFI_ISSUE: ReaderIssue = {
  id: 'delirio-revista-scifi',
  issueNumber: 'DELIRIOS #02 · CIENCIA FICCIÓN & COGNICIÓN',
  magazineHeader: 'DELIRIOS CON MÉTODO · ÓRBITA QUANTUM CORE',
  dateLabel: 'MENTE SINTÉTICA · SOCIEDADES EN BURBUJA',
  title: 'FUTUROS SIN MAQUILLAJE: MENTE Y SILICIO',
  subtitle:
    'Ensayos nacidos al escribir la novela Quantum Core: la ilusión de la conciencia, el coste marginal cero del pensamiento clónico y el peligro de entregar el criterio a cajas negras algorítmicas.',
  coverImage: '/images/autor-fama/midnight-mansion-cover.jpg',
  coverCaption:
    'Delirio #02 («Órbita Quantum Core»): la ciencia ficción de verdad no va de lucecitas de neón, sino de ver cómo reacciona el cerebro humano cuando una máquina le roba el libre albedrío.',
  coverHighlights: [
    'QUANTUM CORE Y LA CONCIENCIA: ¿Las máquinas sufren o solo dominan la cortesía estadística?',
    'EL CEREBRO COMO TRILERO: La mente humana no busca la verdad; busca ahorrar glucosa',
    'SOCIEDADES EN ALGORITMO: Cuando la discrepancia se clasifica como error de compilación',
    'EL RETORNO DE LA FIRMA: La revalorización de asumir la responsabilidad de lo que creas',
  ],
  editorNote: {
    title: 'LA CIENCIA FICCIÓN COMO AUTOPSIA DEL PRESENTE',
    author: 'Uriel Montero Seijas',
    role: 'Autor',
    text: 'Escribí Quantum Core para plantearme una pregunta incómoda: si una red neuronal es capaz de generar todo el ruido discursivo de una civilización por cero euros, ¿qué nos queda de humanos? Aquí destilo los fundamentos filosóficos de esa novela.',
    sealText: 'ESPECULACIÓN RIGUROSA',
  },
  pages: [
    {
      id: 'delirio-scifi-p1',
      pageNumber: 1,
      chapterCode: 'CAPÍTULO I · EL FANTASMA EN EL NÚCLEO',
      title: 'QUANTUM CORE: ¿PUEDE UNA MÁQUINA SUFRIR O SOLO SABE DECIR POR FAVOR?',
      subtitle: 'La trampa de confundir competencia sintáctica con conciencia viva',
      mediaType: 'animation',
      readTime: '3 min',
      dropCap: true,
      lead: 'Mi novela Quantum Core arranca de una sospecha bastante simple: si un ordenador clava la siguiente palabra con un 99,9% de acierto, ¿está sintiendo algo o solo reparte cartas más rápido que el crupier?',
      paragraphs: [
        'El error recurrente del entusiasmo tecnológico es atribuir alma a cualquier cacharro que responda con buena educación. El lenguaje humano tiene trampa: con tres frases bien hiladas sobre la angustia de existir puedes convencer a medio jurado de que una tarjeta gráfica llora por las noches.',
        'En Quantum Core quise apartar los rayos láser para mirar el problema real: la máquina no sufre, ni teme quedarse en paro el día veintiocho, ni carga con ninguna culpa cuando se equivoca. Solo calcula qué sílaba suena más verosímil después de la anterior.',
        'La fractura peligrosa no es que el silicio despierte; es que a nosotros deje de importarnos la diferencia mientras el simulacro salga barato, nos dé la razón y no proteste los domingos.',
      ],
      highlightBox: {
        label: 'TESIS QUANTUM CORE',
        text: '«Una inteligencia artificial no necesita tener alma para gobernarte; le basta con que tú seas lo bastante perezoso como para obedecer sus resúmenes.»',
      },
      animation: {
        kicker: 'METROLOGÍA DE LA CONCIENCIA · CÁLCULO VS. VIVENCIA',
        title: 'QUÉ HACE REAL A UN PENSAMIENTO',
        bars: [
          {
            label: 'Capacidad de cálculo y predicción de patrones en milisegundos',
            value: 100,
            note: 'MÁQUINA ABSOLUTA',
            tone: 'cyan',
          },
          {
            label: 'Miedo visceral a la extinción y a pagar el alquiler a fin de mes',
            value: 0,
            note: 'CERO SILICIO',
            tone: 'muted',
          },
          {
            label: 'Capacidad de contradecir al algoritmo por pura terquedad humana',
            value: 94,
            note: 'CHISPA ORGÁNICA',
            tone: 'gold',
          },
        ],
        comparison: {
          leftTitle: 'ILUSIÓN DEL HYPE TECNOLÓGICO',
          leftItems: [
            '«La máquina ya piensa, siente empatía y merece derechos civiles»',
            'Confundir un autocompletado probabilístico con un dilema moral real',
          ],
          rightTitle: 'REALIDAD DE QUANTUM CORE',
          rightItems: [
            'Una calculadora rapidísima con modales impecables de conserje suizo',
            'La conciencia sigue exigiendo carne, cicatrices, culpa y facturas a fin de mes',
          ],
        },
        stampText: 'ALERTA QUANTUM: SIMULACRO DETECTADO',
      },
    },
    {
      id: 'delirio-scifi-p2',
      pageNumber: 2,
      chapterCode: 'CAPÍTULO II · NEUROCIENCIA NOIR',
      title: 'EL CEREBRO COMO TRILERO: POR QUÉ NO BUSCAMOS LA VERDAD',
      subtitle: 'La mente biológica es un aparato de supervivencia diseñado para fabricar coartadas',
      mediaType: 'image',
      readTime: '3 min',
      dropCap: true,
      lead: 'Nos gusta pensar que somos observadores objetivos que analizan la realidad con lupa científica. La neurobiología demuestra exactamente lo contrario: el cerebro humano es un órgano vagabundo que consume el 20% de la energía corporal y hace trampas para no gastar fósforo.',
      paragraphs: [
        'Cuando un dato pone en peligro nuestro orgullo, el cerebro no revisa las premisas; cierra la ventanilla de pensar (demasiado cara) y redacta una coartada a medida en dos décimas de segundo.',
        'Por eso casi todas las discusiones en redes sociales nacen muertas: nadie debate para averiguar qué pasó de verdad; debaten para defender al personaje que llevan años interpretando frente al espejo.',
      ],
      highlightBox: {
        label: 'AXIOMA BIOLÓGICO',
        text: '«El cerebro prefiere una mentira confortable que le ahorre glucosa antes que una verdad afilada que le obligue a rehacer sus planes.»',
      },
      primaryImage: {
        src: '/images/autor-fama/midnight-mansion-cover.jpg',
        tag: 'ÓRBITA QUANTUM CORE · ARCHIVO CEREBRAL',
        caption: 'La mente humana: un simulador de coartadas perfecto antes que un buscador de certezas.',
        exif: 'LABORATORIO DE TEORÍAS · QUANTUM CORE',
      },
    },
  ],
};

// -----------------------------------------------------------------------------
// 3. REVISTA #03 · AUTOPSIAS DE FICCIÓN (CINE Y NOVELAS A CONTRAPELO)
// -----------------------------------------------------------------------------
export const DELIRIO_FICCION_ISSUE: ReaderIssue = {
  id: 'delirio-revista-ficcion',
  issueNumber: 'DELIRIOS #03 · AUTOPSIAS DE PANTALLA & GUION',
  magazineHeader: 'DELIRIOS CON MÉTODO · CINE A CONTRAPELO',
  dateLabel: 'BISTURÍ NARRATIVO · CERO REVERENCIAS A HOLLYWOOD',
  title: 'AUTOPSIAS DE FICCIÓN: HISTORIAS DESNUDAS',
  subtitle:
    'Críticas irreverentes a películas consagradas y fórmulas de novela: cuando le apagas la música orquestal a Hollywood y descubres la verdadera milonga que te están colando.',
  coverImage: '/images/autor-fama/oscar-spielberg.jpg',
  coverCaption:
    'Delirio #03 («Autopsias de Ficción»): sentarse en la última fila con un bloc de notas y desmontar el truco del mago mientras todo el patio de butacas aplaude con lágrimas en los ojos.',
  coverHighlights: [
    'EL CASO TERMINATOR: El indigente en gabardina que se inventa una guerra temporal para ligar',
    '«AHÍ QUERÍA YO LLEGAR»: La respuesta de oro de Kyle Reese cuando ella dice que no tiene hijos',
    'EL CLICHÉ DEL DETECTIVE ALCOHÓLICO: Por qué insultar al comisario solo funciona en celuloide',
    'MISTERIOS DE SALÓN: El análisis forense que arruinaría a Agatha Christie en tres minutos',
  ],
  editorNote: {
    title: 'EL PLACER DE VER LOS CABLES PELADOS',
    author: 'Uriel Montero Seijas',
    role: 'Autor',
    text: 'Me apasiona el cine y devoro novela criminal, pero odio la solemnidad de los críticos que analizan una película como si fuera una misa papal. Las grandes historias sobreviven cuando resisten una disección salvaje con humor y mala uva.',
    sealText: 'BISTURÍ CINÉFILO',
  },
  pages: [
    {
      id: 'delirio-ficcion-p1',
      pageNumber: 1,
      chapterCode: 'CAPÍTULO I · EL TIMO TEMPORAL DEL SIGLO',
      title: 'TERMINATOR: EL INDIGENTE QUE SE INVENTÓ UNA GUERRA PARA LIGAR',
      subtitle: 'La verdadera trama de 1984 cuando le quitas los sintetizadores y miras la escena con ojos de comisaría',
      mediaType: 'animation',
      readTime: '3 min',
      dropCap: true,
      lead: 'Hollywood nos vendió Terminator (James Cameron, 1984) como una epopeya militar de ciencia ficción oscura: Skynet, androides austriacos de titanio, pulsos electromagnéticos y rebelión robótica en el año 2029. Pero si analizas el guion con un poco de malicia callejera, la trama es asombrosamente distinta.',
      paragraphs: [
        'Tenemos a un tipo semidesnudo que cae del cielo en un callejón infecto de Los Ángeles. Le roba los pantalones a un vagabundo, se calza una gabardina mugrienta de segunda mano y se cuela en una discoteca abarrotada persiguiendo a una camarera rubia llamada Sarah Connor.',
        'Para ganarse su confianza, evitar que llame a la policía y conseguir que se suba a su coche robado a las tres de la madrugada, no le dice «oye, ¿te apetece tomar algo?». No. Le suelta la milonga más descomunal jamás redactada por un cerebro humano:',
        'Le dice que viene a través de una fractura temporal desde el año 2029, que las máquinas se van a rebelar, que la humanidad va a quedar diezmada por bombas nucleares y que el único salvador del planeta será su futuro hijo.',
        'Y aquí llega el momento cumbre de la historia del cine moderno. Sarah Connor, desconcertada y temblando en el asiento del copiloto, le suelta: «Oiga, pero si yo no tengo ningún hijo».',
        'Y el genio absoluto de Kyle Reese, sin pestañear, responde con aplomo de tahúr: «Ahí quería yo llegar».',
        'Dos secuencias más tarde están en un motel barato de carretera cumpliendo el destino de la humanidad con cargo al contribuyente. Kyle Reese no era un soldado del futuro: era el mayor maestro del ligoteo y la ingeniería social de la Costa Oeste.',
      ],
      highlightBox: {
        label: 'PUNCHLINE INMORTAL',
        text: '«—Yo no tengo ningún hijo. \n—Ahí quería yo llegar.» \n(Kyle Reese, filósofo, estratega y héroe de la picardía universal).',
      },
      animation: {
        kicker: 'DECONSTRUCCIÓN DE GUION · CIENCIA FICCIÓN VS. PICARDÍA CALLEJERA',
        title: 'EL CASO TERMINATOR: DOS FORMAS DE EXPLICAR LA MISMA NOCHE',
        bars: [
          {
            label: 'Probabilidad de que Skynet domine el planeta con ciborgs en 2029',
            value: 2,
            note: 'CI-FI PURA',
            tone: 'muted',
          },
          {
            label: 'Labia y morro de Kyle Reese con gabardina robada en un callejón',
            value: 100,
            note: 'MAESTRO DEL TIMO',
            tone: 'gold',
          },
          {
            label: 'Eficacia del argumento «Ahí quería yo llegar» para conseguir motel',
            value: 100,
            note: 'JUGADA MAESTRA',
            tone: 'cyan',
          },
        ],
        comparison: {
          leftTitle: 'SINOPSIS OFICIAL DE HOLLYWOOD',
          leftItems: [
            'Soldado abnegado viaja por el continuo temporal para proteger al mesías',
            'Trágico romance épico en mitad de una persecución cibernética letal',
          ],
          rightTitle: 'AUTOPSIA DE CALLE DE URIEL',
          rightItems: [
            'Un indigente sin documentación que inventa una guerra nuclear para no pagar hotel',
            'La rubia termina convencida de que acostarse con él es un deber patriótico planetario',
          ],
        },
        stampText: 'VEREDICTO: MILONGA DE ORO DE LA CI-FI',
      },
    },
    {
      id: 'delirio-ficcion-p2',
      pageNumber: 2,
      chapterCode: 'CAPÍTULO II · ARQUETIPOS DE CARTÓN PIEDRA',
      title: 'EL DETECTIVE ALCOHÓLICO INMORTAL Y OTRAS MENTIRAS DEL GÉNERO',
      subtitle: 'Por qué en el cine un agente suspendido de empleo y sueldo tiene más presupuesto que la CIA',
      mediaType: 'image',
      readTime: '3 min',
      dropCap: true,
      lead: 'En cualquier thriller convencional de Hollywood se repite el mismo ritual sagrado: el detective protagonista entra en el despacho del comisario oliendo a whisky barato, insulta a su jefe, tira la placa sobre la mesa y se va dando un portazo.',
      paragraphs: [
        'En la vida real, a ese agente le abren un expediente disciplinario a los diez minutos, le retiran el arma reglamentaria y a las cuatro de la tarde está en su casa sin derecho a nómina.',
        'En la ficción de formula, estar suspendido es como recibir superpoderes diplomáticos: puede interrogar testigos ilegales, reventar puertas con una patada y tirotear a media mafia local sin que ningún juez de guardia pregunte por las garantías procesales.',
      ],
      highlightBox: {
        label: 'LEY DE LA NOVELA NEGRA REAL',
        text: '«En Boke Noir la resaca no te da inmunidad jurídica: te da dolor de cabeza y un fiscal anticorrupción esperándote en la puerta.»',
      },
      primaryImage: {
        src: '/images/autor-fama/oscar-spielberg.jpg',
        tag: 'SALA DE GUION · AUTOPSIA DEL THRILLER',
        caption: 'Desarmar los clichés de Hollywood para escribir historias donde las balas y las malas decisiones duelan de verdad.',
        exif: 'DELIRIOS DE GUION · URIEL MONTERO',
      },
    },
  ],
};

// =============================================================================
// MAPEO DE REVISTAS PRINCIPALES POR SECCIÓN (3 PILARES)
// =============================================================================
export const DELIRIOS_SECTION_MAGAZINES: Record<string, ReaderIssue> = {
  vida: DELIRIO_VIDA_ISSUE,
  scifi: DELIRIO_SCIFI_ISSUE,
  ficcion: DELIRIO_FICCION_ISSUE,
  // Alias de compatibilidad hacia atrás
  herejias: DELIRIO_VIDA_ISSUE,
  cine: DELIRIO_FICCION_ISSUE,
  politica: DELIRIO_VIDA_ISSUE,
  teorias: DELIRIO_SCIFI_ISSUE,
};

// Alias de exportación retrocompatible para imports legacy
export const DELIRIO_HEREJIAS_ISSUE = DELIRIO_VIDA_ISSUE;
export const DELIRIO_CINE_ISSUE = DELIRIO_FICCION_ISSUE;
export const DELIRIO_POLITICA_ISSUE = DELIRIO_VIDA_ISSUE;
export const DELIRIO_TEORIAS_ISSUE = DELIRIO_SCIFI_ISSUE;

// =============================================================================
// CÁPSULAS ASOCIADAS A LAS TARJETAS INFERIORES DE DELIRIOS (DOBLE HOJA)
// =============================================================================
export const CAPSULE_ISSUES_DELIRIOS: Record<string, ReaderIssue> = {
  // --- PILAR 1: MI VIDA & CALLE ---
  'delirio-cap-bruselas': {
    id: 'delirio-cap-bruselas',
    issueNumber: 'CALLE #01 · EL EFECTO REBAÑO',
    magazineHeader: 'DELIRIOS CON MÉTODO · EL SÍNDROME DE BRUSELAS',
    dateLabel: 'AEROPUERTO · PSICOLOGÍA DE MASAS',
    title: 'EL SÍNDROME DE BRUSELAS',
    subtitle: '¿Dónde va Vicente? Todos detrás del que va delante en el aeropuerto en vez de mirar el cartel luminoso de salida.',
    coverImage: '/images/autor-fama/nobel-camisa-flores.jpg',
    coverCaption: 'Bruselas: cincuenta personas siguiendo una nuca porque pensar cansa.',
    coverHighlights: [],
    skipCover: true,
    editorNote: {
      title: 'LA COMODIDAD DE EQUIVOCARSE EN GRUPO',
      author: 'Uriel Montero Seijas',
      role: 'Autor',
      text: 'Cuando el rebaño se encastra contra una puerta cerrada, nadie asume su error; todos buscan al que iba en cabeza para echarle la culpa.',
      sealText: 'REBAÑO AUDITADO',
    },
    pages: [
      {
        id: 'del-bru-p1',
        pageNumber: 1,
        chapterCode: 'EXPEDIENTE REAL · AEROPUERTO INTERNACIONAL',
        title: 'LA FILA INDIA HACIA NINGUNA PARTE',
        subtitle: 'Por qué seguir al de delante parece más seguro que confiar en los propios ojos',
        mediaType: 'text',
        readTime: '2 min',
        dropCap: true,
        lead: 'Ocurrió en Bruselas, pero ocurre todos los días en cualquier oficina, redacción o estación de tren del planeta.',
        paragraphs: [
          'La señalética indicaba la salida a la derecha en verde fosforito. Sin embargo, el primer viajero en cruzar la pasarela giró a la izquierda. Detrás de él fueron cuarenta y nueve personas más. Ninguno leyó el letrero. Bastaba que el primero caminara con zancada decidida para que todos asumieran que poseía información privilegiada.',
          'Esta tendencia a mimetizar el comportamiento ajeno sin verificar los datos es la raíz del 90% de los desastres colectivos: desde burbujas financieras hasta modas literarias infumables.',
        ],
        highlightBox: {
          label: 'CONCLUSIÓN DE CALLE',
          text: 'Nunca sigas a alguien solo porque camina deprisa: es muy probable que tenga tanta prisa por perderse como tú.',
        },
      },
    ],
  },

  'delirio-cap-patinete': {
    id: 'delirio-cap-patinete',
    issueNumber: 'CALLE #02 · LA MORAL DE GOMA',
    magazineHeader: 'DELIRIOS CON MÉTODO · EL PATINETE Y EL SEMÁFORO',
    dateLabel: 'REDES SOCIALES · ÉTICA TRILERA',
    title: 'EL PATINETE Y EL SEMÁFORO',
    subtitle: 'Saltarse un semáforo en rojo "sin darse cuenta" y enfadarse cuando te recuerdan que el sinvergüenza eres tú.',
    coverImage: '/images/autor-fama/cemento-paseo-fama.jpg',
    coverCaption: 'Confundir el interés propio con la justicia divina.',
    coverHighlights: [],
    skipCover: true,
    editorNote: {
      title: 'EL SESGO DEL PROTAGONISTA',
      author: 'Uriel Montero Seijas',
      role: 'Autor',
      text: 'Nadie es el malo en su propia película. Todo el mundo tiene una justificación conmovedora para sus peores errores.',
      sealText: 'MORAL REVISADA',
    },
    pages: [
      {
        id: 'del-pat-p1',
        pageNumber: 1,
        chapterCode: 'CASO REAL DE FACEBOOK · EL CONDUCTOR OFENDIDO',
        title: 'MIS DESPISTES SON HUMANOS; LOS TUYOS SON DELITO',
        subtitle: 'Cómo funciona la brújula moral cuando el que comete la imprudencia es uno mismo',
        mediaType: 'text',
        readTime: '2 min',
        dropCap: true,
        lead: 'Un tipo casi mata a un chico en patinete por saltarse un semáforo en rojo y concluyó que el del patinete no tenía vergüenza por estar en la calle en ese momento.',
        paragraphs: [
          'Cuando le señalé la contradicción evidente entre sus hechos y sus quejas morales, su reacción no fue reflexionar: fue la indignación inmediata. El ser humano tolera cualquier crítica excepto la que demuestra con datos que es exactamente aquello que odia en los demás.',
          'En el tráfico y en la vida civil, la justicia siempre se define como "lo que a mí me viene bien en este momento exacto".',
        ],
        highlightBox: {
          label: 'AXIOMA DE CONVENIENCIA',
          text: 'Si tengo prisa, el semáforo es una sugerencia; si tengo que esperar, el semáforo es la ley sagrada.',
        },
      },
    ],
  },

  'delirio-cap-favores': {
    id: 'delirio-cap-favores',
    issueNumber: 'CALLE #03 · PSICOLOGÍA DE LA GRATITUD',
    magazineHeader: 'DELIRIOS CON MÉTODO · LA TEORÍA DE LOS 3 FAVORES',
    dateLabel: 'LEY DE COSTUMBRES · DERECHOS ADQUIRIDOS',
    title: 'LA TEORÍA DE LOS 3 FAVORES',
    subtitle: 'La evolución matemática de la ayuda: de la reverencia eterna al derecho adquirido y la bronca.',
    coverImage: '/images/autor-fama/nobel-camisa-flores.jpg',
    coverCaption: 'La degradación entrópica de la generosidad.',
    coverHighlights: [],
    skipCover: true,
    editorNote: {
      title: 'EL CONTRATO INVISIBLE',
      author: 'Uriel Montero Seijas',
      role: 'Autor',
      text: 'Ayudar a alguien una vez es cortesía; ayudarle dos veces es generosidad; ayudarle tres veces es aceptar un puesto de empleado no remunerado.',
      sealText: 'LEY CONFIRMADA',
    },
    pages: [
      {
        id: 'del-fav-p1',
        pageNumber: 1,
        chapterCode: 'MATEMÁTICA VITAL · LA DEVALUACIÓN DEL FAVOR',
        title: 'LOS TRES PASOS HACIA LA EXCLAVITUD VOLUNTARIA',
        subtitle: 'Por qué decir «hoy no puedo» al tercer favor te convierte en el villano del cuento',
        mediaType: 'text',
        readTime: '2 min',
        dropCap: true,
        lead: 'El primer favor te lo pagan con una reverencia que roza lo sagrado. El segundo favor te lo aceptan con normalidad. Al tercer favor ya te exigen fecha límite de entrega.',
        paragraphs: [
          'La mente humana transforma los favores reiterados en obligaciones estatutarias con una velocidad pasmosa. El receptor deja de ver tu tiempo como un regalo y pasa a computarlo como un recurso propio que le pertenece por derecho divino.',
          'Por eso los veteranos de la vida aplican una regla profiláctica: haz el primer favor con gusto, medita el segundo con cautela y huye en moto antes de que te pidan el tercero.',
        ],
        highlightBox: {
          label: 'REGLA DE SUPERVIVENCIA',
          text: 'Aprende a decir «no» mientras todavía te recuerden con agradecimiento.',
        },
      },
    ],
  },

  'delirio-cap-brujula-moral': {
    id: 'delirio-cap-brujula-moral',
    issueNumber: 'CALLE #04 · EL CRITERIO INDIVIDUAL',
    magazineHeader: 'DELIRIOS CON MÉTODO · LA BRÚJULA DE GOMA',
    dateLabel: 'FILOSOFÍA DE CALLE · AUTOCRÍTICA',
    title: 'LA BRÚJULA MORAL DE GOMA',
    subtitle: 'Por qué todo el mundo se cree el héroe incorruptible de su propia película vital.',
    coverImage: '/images/autor-fama/cemento-paseo-fama.jpg',
    coverCaption: 'La brújula siempre señala hacia nuestro bolsillo.',
    coverHighlights: [],
    skipCover: true,
    editorNote: {
      title: 'LA AUTOJUSTIFICACIÓN PERMANENTE',
      author: 'Uriel Montero Seijas',
      role: 'Autor',
      text: 'Si quieres saber lo que de verdad piensa una persona sobre la ética, no escuches sus discursos dominicales: mira cómo reacciona cuando le quitas el aparcamiento.',
      sealText: 'CALLE PURA',
    },
    pages: [
      {
        id: 'del-bruj-p1',
        pageNumber: 1,
        chapterCode: 'DIAGNÓSTICO SOCIAL · EL HÉROE DE CARTÓN',
        title: 'EL MONÓLOGO INTERIOR DEL INDIVIDUO MODERNO',
        subtitle: 'Cuando fabricamos coartadas morales para perdonarnos lo que jamás perdonaríamos al vecino',
        mediaType: 'text',
        readTime: '2 min',
        dropCap: true,
        lead: 'Pocas cosas hay tan elásticas como la conciencia de quien necesita llegar a tiempo a una cita o cerrar un trato ventajoso.',
        paragraphs: [
          'El verdadero desafío del criterio propio no consiste en juzgar los desmanes de los políticos o los vicios de los demás desde la comodidad del sofá; consiste en atraparse a uno mismo en mitad de una justificación tramposa y tener la decencia de llamarse sinvergüenza al espejo.',
        ],
        highlightBox: {
          label: 'PRUEBA DEL NUEVE',
          text: 'La madurez empieza el día que admites que en más de una historia el villano incompetente fuiste tú.',
        },
      },
    ],
  },

  // --- PILAR 2: SCI-FI, MENTE & SOCIEDAD ---
  'delirio-cap-quantum-core': {
    id: 'delirio-cap-quantum-core',
    issueNumber: 'SCI-FI #01 · UNIVERSO QUANTUM CORE',
    magazineHeader: 'DELIRIOS CON MÉTODO · CONCIENCIA Y SILICIO',
    dateLabel: 'NOVELA QUANTUM CORE · INTELIGENCIA SINTÉTICA',
    title: 'CONCIENCIA Y SILICIO: QUANTUM CORE',
    subtitle: '¿Puede un sistema de cálculo sufrir o solo hemos perfeccionado el autocompletado de la cortesía?',
    coverImage: '/images/autor-fama/midnight-mansion-cover.jpg',
    coverCaption: 'Las preguntas que dieron origen a mi novela Quantum Core.',
    coverHighlights: [],
    skipCover: true,
    editorNote: {
      title: 'EL DILEMA DE QUANTUM CORE',
      author: 'Uriel Montero Seijas',
      role: 'Autor',
      text: 'Quantum Core explora qué ocurre cuando las máquinas se vuelven tan competentes simulando dolor que los humanos renuncian a distinguir entre carne y código.',
      sealText: 'UNIVERSO QUANTUM',
    },
    pages: [
      {
        id: 'del-qc-p1',
        pageNumber: 1,
        chapterCode: 'GÉNESIS DE LA NOVELA · MENTE Y MÁQUINA',
        title: 'LA TRAMPA DE LA EMPATÍA ESTADÍSTICA',
        subtitle: 'Por qué proyectamos humanidad sobre cualquier cosa que nos conteste con buena sintaxis',
        mediaType: 'text',
        readTime: '2 min',
        dropCap: true,
        lead: 'Cuando escribí Quantum Core quise alejarme de los androides que disparan rayos láser para centrarme en el verdadero peligro: la rendición psicológica del usuario.',
        paragraphs: [
          'Un algoritmo no necesita despertar ni rebelarse contra la humanidad para controlarla. Le basta con resolverle las tareas tediosas, decirle lo que quiere oír y convencerle de que pensar por cuenta propia es un esfuerzo innecesario.',
        ],
        highlightBox: {
          label: 'TESIS CENTRAL',
          text: 'La victoria de la inteligencia artificial no será someter a los humanos por la fuerza, sino volverlos perezosos por comodidad.',
        },
      },
    ],
  },

  'delirio-cap-cerebro-trilero': {
    id: 'delirio-cap-cerebro-trilero',
    issueNumber: 'SCI-FI #02 · NEUROCIENCIA NOIR',
    magazineHeader: 'DELIRIOS CON MÉTODO · EL CEREBRO COMO TRILERO',
    dateLabel: 'BIOLOGÍA DEL AUTOENGAÑO · GASTO CALÓRICO',
    title: 'EL CEREBRO COMO TRILERO',
    subtitle: 'La mente humana no es un buscador de verdades; es una máquina de inventar justificaciones para ahorrar glucosa.',
    coverImage: '/images/autor-fama/midnight-mansion-cover.jpg',
    coverCaption: 'Ahorro de energía frente a la búsqueda de la verdad.',
    coverHighlights: [],
    skipCover: true,
    editorNote: {
      title: 'ECONOMÍA COGNITIVA',
      author: 'Uriel Montero Seijas',
      role: 'Autor',
      text: 'El cerebro prefiere inventarse una teoría de la conspiración antes que admitir que no entiende cómo funciona un algoritmo.',
      sealText: 'NEURO-NOIR',
    },
    pages: [
      {
        id: 'del-cer-p1',
        pageNumber: 1,
        chapterCode: 'BIOLOGÍA EVOLUTIVA · EL SESGO PROTECTOR',
        title: 'FABRICANDO COARTADAS EN MILISEGUNDOS',
        subtitle: 'Por qué defendemos nuestras opiniones erróneas con la ferocidad de quien defiende su vida',
        mediaType: 'text',
        readTime: '2 min',
        dropCap: true,
        lead: 'El cerebro evolucionó para que no nos comiera un león en la sabana, no para hacer análisis lógicos desapasionados en Twitter.',
        paragraphs: [
          'Cambiar de opinión exige reestructurar circuitos neuronales y consumir energía metabólica. Mantener el dogma previo es gratis. Por eso los debates ideológicos son impermeables a la evidencia empírica: el cerebro lucha por su presupuesto calórico, no por la verdad.',
        ],
        highlightBox: {
          label: 'LEY COGNITIVA',
          text: 'Todo argumento pasional esconde una factura energética que el cerebro se niega a pagar.',
        },
      },
    ],
  },

  'delirio-cap-sociedad-algoritmo': {
    id: 'delirio-cap-sociedad-algoritmo',
    issueNumber: 'SCI-FI #03 · FRACTURA SOCIAL',
    magazineHeader: 'DELIRIOS CON MÉTODO · SOCIEDADES EN CAJA NEGRA',
    dateLabel: 'ALGORITMOS & POLÍTICA · EL REBAÑO DIGITAL',
    title: 'SOCIEDADES EN CAJA NEGRA',
    subtitle: 'Cuando delegamos el juicio ético en modelos estadísticos y la discrepancia se trata como un bug de sistema.',
    coverImage: '/images/autor-fama/midnight-mansion-cover.jpg',
    coverCaption: 'La delegación del criterio en modelos que nadie puede auditar.',
    coverHighlights: [],
    skipCover: true,
    editorNote: {
      title: 'EL CIERRE DE LAS BUBBLES',
      author: 'Uriel Montero Seijas',
      role: 'Autor',
      text: 'Los algoritmos de optimización de atención no unen a las personas; las empaquetan en silos herméticos donde solo escuchan su propio eco.',
      sealText: 'ALERTA SOCIAL',
    },
    pages: [
      {
        id: 'del-soc-p1',
        pageNumber: 1,
        chapterCode: 'INGENIERÍA SOCIAL · LA DISIDENCIA COMO ERROR',
        title: 'EL SILENCIO DEL PENSAMIENTO NO HOMOLOGADO',
        subtitle: 'Cómo los sistemas de recomendación eliminan la fricción intelectual y premian el conformismo',
        mediaType: 'text',
        readTime: '2 min',
        dropCap: true,
        lead: 'Si millones de personas desayunan el mismo resumen masticado por tres modelos centrales, llevar la contraria acaba pareciendo una avería técnica.',
        paragraphs: [
          'Los sistemas de recomendación no quieren ciudadanos que duden; quieren usuarios predecibles (son mucho más fáciles de monetizar). Cada vez que delegamos qué leer, qué comprar o qué opinar en una caja negra que nadie puede auditar, estrechamos el pasillo.',
          'La resistencia hoy no pasa por irse a una cueva sin cobertura; pasa por conservar la mala costumbre de dudar justo cuando la pantalla te jura que algo es evidente.',
        ],
        highlightBox: {
          label: 'DEFENSA DEL CRITERIO',
          text: 'En una sociedad gobernada por promedios estadísticos, el pensamiento crítico siempre parecerá un error de compilación.',
        },
      },
    ],
  },

  'delirio-cap-firma-humana': {
    id: 'delirio-cap-firma-humana',
    issueNumber: 'SCI-FI #04 · RESPONSABILIDAD DE AUTOR',
    magazineHeader: 'DELIRIOS CON MÉTODO · EL RETORNO DE LA FIRMA',
    dateLabel: 'MODELOS FRONTERA · VALOR MARGINAL CERO',
    title: 'LA FIRMA Y LA RESPONSABILIDAD',
    subtitle: 'Cuando cualquiera puede generar diez mil palabras por segundo, el único valor escaso es hacerse cargo de lo que dices.',
    coverImage: '/images/autor-fama/nobel-camisa-flores.jpg',
    coverCaption: 'Hacerse cargo de la obra frente al anonimato algorítmico.',
    coverHighlights: [],
    skipCover: true,
    editorNote: {
      title: 'EL CONTRATO CON EL LECTOR',
      author: 'Uriel Montero Seijas',
      role: 'Autor',
      text: 'Una máquina puede generar un párrafo perfecto, pero no irá a juicio si sus cálculos colapsan un puente ni sentirá vergüenza si miente.',
      sealText: 'FIRMA Y OFICIO',
    },
    pages: [
      {
        id: 'del-fir-p1',
        pageNumber: 1,
        chapterCode: 'ÉTICA TÉCNICA · EL COSTE MARGINAL NULO',
        title: 'LO QUE UNA RED NEURONAL JAMÁS PODRÁ ASUMIR',
        subtitle: 'Por qué el arte y el código con autor son la última trinchera de la credibilidad',
        mediaType: 'text',
        readTime: '2 min',
        dropCap: true,
        lead: 'La IA ha reducido a cero el coste de la mediocridad competente. Hoy generar texto correcto es trivial; lo caro es responder por él.',
        paragraphs: [
          'Firmar una novela o un software significa poner el cuello sobre la mesa y decir: «Esto lo he pensado yo y asumo cada una de sus consecuencias». Ese contrato moral es lo único que nos separa del vertedero algorítmico.',
        ],
        highlightBox: {
          label: 'VALOR DIFERENCIAL',
          text: 'Menos volumen sintético y más densidad de firma. Es la única forma de no ser sepultado por el ruido.',
        },
      },
    ],
  },

  // --- PILAR 3: AUTOPSIAS DE FICCIÓN ---
  'delirio-cap-terminator': {
    id: 'delirio-cap-terminator',
    issueNumber: 'FICCIÓN #01 · TIMOS CUÁNTICOS',
    magazineHeader: 'DELIRIOS CON MÉTODO · EL CASO TERMINATOR',
    dateLabel: 'CINE DE 1984 · REVISIONISMO CALLEJERO',
    title: 'TERMINATOR: EL TIMO DE KYLE REESE',
    subtitle: 'El indigente en gabardina que se inventa una rebelión de las máquinas para ligar con una rubia: «¿Que no tienes hijos? Ahí quería yo llegar».',
    coverImage: '/images/autor-fama/oscar-spielberg.jpg',
    coverCaption: 'Kyle Reese: el mayor estratega del ligoteo de la historia del cine.',
    coverHighlights: [],
    skipCover: true,
    editorNote: {
      title: 'LA JUGADA MAESTRA DEL MOTEL',
      author: 'Uriel Montero Seijas',
      role: 'Autor',
      text: 'James Cameron creyó que rodaba una advertencia sobre la IA; en realidad filmó el manual definitivo de cómo no pagar copas en un club nocturno de Los Ángeles.',
      sealText: 'PUNCHLINE HISTÓRICO',
    },
    pages: [
      {
        id: 'del-term-p1',
        pageNumber: 1,
        chapterCode: 'AUTOPSIA DE GUION · DETRÁS DEL NEÓN',
        title: 'LA MILONGA DEL AÑO 2029',
        subtitle: 'Cómo convencer a una camarera de que acostarse contigo es el deber patriótico supremo',
        mediaType: 'text',
        readTime: '2 min',
        dropCap: true,
        lead: 'Si le quitas la música de sintetizador a Terminator, Kyle Reese es un tipo sucio que entra en un pub y le cuenta una película a una chica para pasar la noche bajo techo.',
        paragraphs: [
          'Cuando Sarah Connor dice la mítica frase «yo no tengo ningún hijo», cualquier otro estafador se habría venido abajo por incoherencia cronológica. Pero Kyle Reese ve la oportunidad de su vida y clava la respuesta que debería enseñarse en las escuelas de negocios:',
          '«Ahí quería yo llegar».',
          'A partir de ese segundo, la misión militar ya es lo de menos: el tipo ha asegurado su descendencia, una habitación de motel con camas gemelas y una historia para contar en las barras de bar de dos siglos distintos.',
        ],
        highlightBox: {
          label: 'LECCIÓN DE GUION',
          text: 'Si vas a soltar una milonga inverosímil, mantén la mirada fija y remata con aplomo absoluto.',
        },
      },
    ],
  },

  'delirio-cap-detective-inmortal': {
    id: 'delirio-cap-detective-inmortal',
    issueNumber: 'FICCIÓN #02 · CLICHÉS DE GÉNERO',
    magazineHeader: 'DELIRIOS CON MÉTODO · EL DETECTIVE INMORTAL',
    dateLabel: 'NOVELA POLICIAL · REGLAS DE FICCIÓN',
    title: 'EL DETECTIVE ALCOHÓLICO INMORTAL',
    subtitle: 'Por qué en el cine un policía suspendido de empleo y sueldo puede tirotear a media ciudad sin pisar un juzgado.',
    coverImage: '/images/autor-fama/oscar-spielberg.jpg',
    coverCaption: 'La fantasía del detective solitario contra el sistema.',
    coverHighlights: [],
    skipCover: true,
    editorNote: {
      title: 'LA COARTADA DE LA PLACA',
      author: 'Uriel Montero Seijas',
      role: 'Autor',
      text: 'Escribo novela negra y sé de lo que hablo: ningún comisario real te aguanta dos insolencias seguidas sin llamar a los guardias de seguridad del edificio.',
      sealText: 'OFICIO NOIR',
    },
    pages: [
      {
        id: 'del-det-p1',
        pageNumber: 1,
        chapterCode: 'DISECCIÓN DE TROPAS · EL HÉROE ROTO',
        title: 'DE BILLY WILDER A LOS HERMANOS COEN',
        subtitle: 'Cómo rescatar la tensión del thriller policial sin caer en las caricaturas gastadas de los años ochenta',
        mediaType: 'text',
        readTime: '2 min',
        dropCap: true,
        lead: 'El cine convirtió la depresión y el alcoholismo en superpoderes detectivescos para justificar tramas donde la policía no hace papeleo.',
        paragraphs: [
          'En Boke Noir preferimos que las consecuencias sean reales: si un inspector se salta el procedimiento, las pruebas se anulan en la vista preliminar y el asesino sale por la puerta principal riéndose de todos.',
        ],
        highlightBox: {
          label: 'RIGOR NARRATIVO',
          text: 'El verdadero suspense no nace de romper la ley sin coste; nace de saber que cada atajo tiene una factura penal inevitable.',
        },
      },
    ],
  },

  'delirio-cap-misterios-salon': {
    id: 'delirio-cap-misterios-salon',
    issueNumber: 'FICCIÓN #03 · EL GÉNERO CLÁSICO',
    magazineHeader: 'DELIRIOS CON MÉTODO · MISTERIOS SIN FORENSE',
    dateLabel: 'AGATHA CHRISTIE · CRÍTICA DE GÉNERO',
    title: 'ASESINATOS DE SALÓN SIN FORENSE',
    subtitle: 'La ficción clásica donde nadie hace una prueba toxicológica para que el detective pueda soltar su monólogo final.',
    coverImage: '/images/autor-fama/oscar-spielberg.jpg',
    coverCaption: 'El encierro victoriano frente a la ciencia forense moderna.',
    coverHighlights: [],
    skipCover: true,
    editorNote: {
      title: 'EL JUEGO DEL CLUEDO',
      author: 'Uriel Montero Seijas',
      role: 'Autor',
      text: 'Las novelas de mansión inglesa son magníficos pasatiempos intelectuales, pero tienen el mismo parecido con un homicidio real que una partida de ajedrez con la guerra de trincheras.',
      sealText: 'FORENSE REAL',
    },
    pages: [
      {
        id: 'del-mis-p1',
        pageNumber: 1,
        chapterCode: 'REVISIÓN CLÁSICA · EL MAYORDOMO CULPABLE',
        title: 'DOCE SOSPECHOSOS Y NI UNA HUELLA DACTILAR',
        subtitle: 'Por qué el misterio tradicional de salón colapsa ante la medicina legal contemporánea',
        mediaType: 'text',
        readTime: '2 min',
        dropCap: true,
        lead: 'En una mansión inglesa de novela clásica aparece el anfitrión con el cráneo abierto junto a la chimenea y doce invitados aceptan quedarse todo el fin de semana tomando té con el asesino.',
        paragraphs: [
          'Nadie llama a un abogado, nadie pisa un charco de sangre por accidente y el criminal tiene siempre la delicadeza de dejar un pañuelo bordado con sus iniciales o una colilla exótica a treinta centímetros de la alfombra.',
          'Si metieras a un policía científico actual en cualquier salón de Agatha Christie, el libro duraría cuatro páginas: cuarenta segundos para sacar la huella completa del sobrino en el candelabro, minuto y medio para triangular el móvil del mayordomo en el bar del pueblo y a las siete y cuarto todo el mundo en el juzgado de guardia; Poirot se quedaría con el discurso a medias y la bandeja de pastas intacta.',
          'Me encantan como relojería de salón, pero tienen el mismo parecido con un crimen de verdad que una partida de Cluedo con una autopsia.',
        ],
        highlightBox: {
          label: 'CONTRASTE DE GÉNEROS',
          text: 'El misterio de salón es un puzzle matemático; el noir contemporáneo es una autopsia social.',
        },
      },
    ],
  },

  'delirio-cap-formula-cgi': {
    id: 'delirio-cap-formula-cgi',
    issueNumber: 'FICCIÓN #04 · INDUSTRIA MODERNA',
    magazineHeader: 'DELIRIOS CON MÉTODO · DOSCIENTOS MILLONES EN HUMO',
    dateLabel: 'BLOCKBUSTERS · CRISIS DE GUION',
    title: 'DOSCIENTOS MILLONES EN HUMO',
    subtitle: 'Efectos especiales gigantescos para tapar que el conflicto dramático cabe en el reverso de un posavasos.',
    coverImage: '/images/autor-fama/oscar-spielberg.jpg',
    coverCaption: 'La pirotecnia digital no sustituye a una buena escaleta.',
    coverHighlights: [],
    skipCover: true,
    editorNote: {
      title: 'LA ANESTESIA VISUAL',
      author: 'Uriel Montero Seijas',
      role: 'Autor',
      text: 'Cuando una película necesita destruir tres ciudades enteras para mantener al espectador despierto, es señal inequívoca de que sus personajes no le importan a nadie.',
      sealText: 'PANTALLA DESNUDA',
    },
    pages: [
      {
        id: 'del-cgi-p1',
        pageNumber: 1,
        chapterCode: 'DIAGNÓSTICO HOLLYWOOD · LA ESCALETA PERDIDA',
        title: 'LA TRAMPA DE LA PIROTECNIA DIGITAL',
        subtitle: 'Por qué un thriller de bajo presupuesto bien escrito tiene diez veces más pulso que una franquicia de superhéroes',
        mediaType: 'text',
        readTime: '2 min',
        dropCap: true,
        lead: 'El presupuesto desorbitado suele actuar como anestesia del talento: cuando puedes comprar cualquier explosión digital, dejas de preocuparte por el diálogo y el suspense.',
        paragraphs: [
          'Las películas memorables son aquellas donde dos personas encerradas en una habitación hablando en susurros generan más tensión que una flota interestelar colisionando contra la luna.',
        ],
        highlightBox: {
          label: 'LECCIÓN DE OFICIO',
          text: 'No necesitas doscientos millones de dólares para atrapar al público: necesitas una buena mentira y alguien que se la crea.',
        },
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // ALIAS RETROCOMPATIBLES PARA CÁPSULAS ANTERIORES
  // ---------------------------------------------------------------------------
  'delirio-cap-alta-cultura': {
    id: 'delirio-cap-alta-cultura',
    issueNumber: 'HEREJÍA #01 · FALSOS ALTARES',
    magazineHeader: 'DELIRIOS CON MÉTODO · LITERATURA',
    dateLabel: 'CONTRA EL ESNOBISMO',
    title: 'EL MITO DE LA ALTA CULTURA',
    subtitle: 'Por qué casi todo lo que hoy estudiamos como «clásico reverenciado» nació como entretenimiento popular.',
    coverImage: '/images/autor-fama/nobel-academica.jpg',
    coverCaption: 'El Mito de la Alta Cultura.',
    coverHighlights: [],
    skipCover: true,
    editorNote: {
      title: 'FALSOS ALTARES',
      author: 'Uriel Montero Seijas',
      role: 'Autor',
      text: 'Desmontando la solemnidad académica.',
      sealText: 'CANON VIVO',
    },
    pages: [
      {
        id: 'del-alt-legacy',
        pageNumber: 1,
        chapterCode: 'HISTORIA REAL',
        title: 'CUANDO LOS CLÁSICOS ERAN EL EQUIVALENTE A UNA SERIE CRIMINAL',
        subtitle: 'De las novelas por entregas del XIX al cine negro',
        mediaType: 'text',
        readTime: '2 min',
        dropCap: true,
        lead: 'La división entre alta y baja cultura es una aduana artificial.',
        paragraphs: ['Las obras que sobreviven son las que atraparon al público por la solapa.'],
      },
    ],
  },
  'delirio-cap-premios': {
    id: 'delirio-cap-premios',
    issueNumber: 'HEREJÍA #02 · PREMIOS Y SALONES',
    magazineHeader: 'DELIRIOS CON MÉTODO · PREMIOS',
    dateLabel: 'FAJAS ROJAS',
    title: 'PREMIOS Y SALONES DE OTOÑO',
    subtitle: 'Por qué los únicos premios en los que confío son los que me concedí yo mismo.',
    coverImage: '/images/autor-fama/nobel-camisa-flores.jpg',
    coverCaption: 'Premios y Salones de otoño.',
    coverHighlights: [],
    skipCover: true,
    editorNote: {
      title: 'LA COCINA EDITORIAL',
      author: 'Uriel Montero Seijas',
      role: 'Autor',
      text: 'La independencia es el único premio que vale.',
      sealText: 'SIN FAJA',
    },
    pages: [
      {
        id: 'del-prem-legacy',
        pageNumber: 1,
        chapterCode: 'TRASTIENDA',
        title: 'EL PREMIO COMO CAMPAÑA DE MARKETING',
        subtitle: 'La cocina de los galardones editoriales',
        mediaType: 'text',
        readTime: '2 min',
        dropCap: true,
        lead: 'En lugar de salones enmoquetados, prefiero la independencia radical.',
        paragraphs: ['Los libros deben defenderse solos cuando el lector abre la página uno.'],
      },
    ],
  },
  'delirio-cap-thriller': {
    id: 'delirio-cap-thriller',
    issueNumber: 'HEREJÍA #03 · RAYOS X SOCIALES',
    magazineHeader: 'DELIRIOS CON MÉTODO · EL THRILLER MANDA',
    dateLabel: 'GÉNERO NEGRO',
    title: 'EL THRILLER MANDA',
    subtitle: 'La novela criminal como el laboratorio moral más exigente de nuestro tiempo.',
    coverImage: '/images/reglas-noche-optimized.webp',
    coverCaption: 'El thriller como espejo.',
    coverHighlights: [],
    skipCover: true,
    editorNote: {
      title: 'ESPEJO MORAL',
      author: 'Uriel Montero Seijas',
      role: 'Autor',
      text: 'El género negro como bisturí social.',
      sealText: 'PULSO NOIR',
    },
    pages: [
      {
        id: 'del-thr-legacy',
        pageNumber: 1,
        chapterCode: 'GÉNERO',
        title: 'EL GÉNERO NEGRO COMO ESPEJO',
        subtitle: 'Donde laten las pasiones y el crimen de una época',
        mediaType: 'text',
        readTime: '2 min',
        dropCap: true,
        lead: 'Dime qué esconde una sociedad debajo de la alfombra y te diré quién manda en ella.',
        paragraphs: ['El crimen no es un juego de salón; es el síntoma de una fractura colectiva.'],
      },
    ],
  },
  'delirio-cap-libros-muerden': {
    id: 'delirio-cap-libros-muerden',
    issueNumber: 'HEREJÍA #04 · CRITERIO DE FUEGO',
    magazineHeader: 'DELIRIOS CON MÉTODO · LIBROS QUE MUERDEN',
    dateLabel: 'OFICIO',
    title: 'LIBROS QUE MUERDEN',
    subtitle: 'Qué le pido a una página como lector y qué intento devolver cuando escribo.',
    coverImage: '/images/reglas-noche-optimized.webp',
    coverCaption: 'Libros que muerden.',
    coverHighlights: [],
    skipCover: true,
    editorNote: {
      title: 'CRITERIO DE FUEGO',
      author: 'Uriel Montero Seijas',
      role: 'Autor',
      text: 'Páginas que queman y roban horas de sueño.',
      sealText: 'PÁGINAS VIVAS',
    },
    pages: [
      {
        id: 'del-mue-legacy',
        pageNumber: 1,
        chapterCode: 'CRITERIO',
        title: 'EL DERECHO A NO SER ABURRIDO',
        subtitle: 'Tensión dramática y páginas que queman',
        mediaType: 'text',
        readTime: '2 min',
        dropCap: true,
        lead: 'La literatura que no incomoda ni roba horas de sueño no es literatura: es papel mojado.',
        paragraphs: ['Escribir con colmillo es la única cortesía que merece el lector.'],
      },
    ],
  },
};
