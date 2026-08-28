export interface Chapter {
  id: number;
  title: string;
  content: string[];
}

export interface Novela {
  id: number;
  slug: string;
  titulo: string;
  año: number;
  frase_gancho: string;
  sinopsis: string;
  portada_url: string;
  estado: 'publicada' | 'desarrollo';
  enlaces_compra?: Record<string, string>;
  extracto?: Chapter[];
}

export const novelasBokeNoir: Novela[] = [
  {
    id: 1,
    slug: "las-reglas-de-la-noche",
    titulo: "Las Reglas de la Noche",
    año: 2021,
    frase_gancho: "Si quieres permanecer con vida, tendrás que romper todas tus reglas",
    sinopsis: "Un detective se enfrenta al caso más importante de su vida: descubrir quién ha puesto precio a su cabeza. En las calles oscuras de una ciudad sin ley, las reglas son simples: sobrevivir o morir. Cuando el pasado regresa con fuerza, nuestro protagonista deberá enfrentarse a viejos enemigos y aliados que no son lo que parecen. Una trama de traiciones, secretos y redención que te mantendrá al borde del asiento hasta la última página.",
    portada_url: "/images/reglas-noche.jpg",
    estado: 'publicada',
    enlaces_compra: { Amazon: "#", "Casa del Libro": "#" },
    extracto: [
      {
        id: 1,
        title: "Capítulo 1: El comienzo del fin",
        content: [
          "La noche caía sobre la ciudad como un manto de terciopelo negro. Las farolas parpadeaban con luz mortecina, proyectando sombras alargadas sobre el asfalto mojado. Había llovido durante toda la tarde, y el aire olía a tierra húmeda y a algo más... algo metálico que me resultaba demasiado familiar.\n\nMe detuve frente al edificio de ladrillo rojo, un vestigio de tiempos mejores cuando esta zona era el corazón comercial de la ciudad. Ahora solo quedaban fantasmas de negocios cerrados y apartamentos donde la gente vivía porque no tenía otro lugar adonde ir.",
          "Subí las escaleras con cuidado, evitando los escalones que crujían. Tercera planta, puerta 3B. El timbre no funcionaba, así que golpeé tres veces con los nudillos. El eco resonó en el pasillo vacío.\n\n—¿Quién es? —La voz llegó amortiguada desde el otro lado.\n\n—Soy yo. Tenemos que hablar.\n\nEl cerrojo se descorrió con un chasquido metálico. La puerta se abrió apenas unos centímetros, lo suficiente para que un ojo me escrutara con desconfianza.",
          "—No esperaba verte tan pronto —dijo ella, abriendo finalmente la puerta—. Pensé que te habías retirado.\n\n—Y yo pensé que tú estabas muerta —respondí, entrando al pequeño apartamento—. Parece que los dos nos equivocamos.\n\nEl lugar era espartano: un sofá desvencijado, una mesa con dos sillas, y cortinas gruesas que bloqueaban cualquier luz del exterior. Perfecto para alguien que no quería ser encontrado.\n\n—¿Café? —ofreció, señalando una cafetera que había conocido mejores tiempos.\n\n—Negro, sin azúcar. Como siempre."
        ]
      },
      {
        id: 2,
        title: "Capítulo 2: Sombras del pasado",
        content: [
          "El café estaba amargo, pero caliente. Lo bebí en silencio mientras ella se sentaba frente a mí, estudiándome con esos ojos que parecían ver más allá de las apariencias.\n\n—Han pasado cinco años —dijo finalmente—. Cinco años desde aquella noche.\n\n—Lo sé. Los he contado todos y cada uno de ellos.\n\nElla suspiró, dejando su taza sobre la mesa con un golpe seco.",
          "—Entonces sabrás por qué te he llamado. Están volviendo. Todos ellos.\n\nSentí un escalofrío recorrer mi espalda. 'Todos ellos' significaba problemas. El tipo de problemas que terminaban con gente en bolsas negras.\n\n—¿Cuántos?\n\n—Los suficientes como para que debas preocuparte. —Se levantó y caminó hacia la ventana, apartando ligeramente la cortina—. Te buscan a ti específicamente. Han puesto precio a tu cabeza."
        ]
      },
      {
        id: 3,
        title: "Capítulo 3: Las reglas",
        content: [
          "Hay ciertas reglas que uno aprende cuando vive en las sombras. La primera: nunca confíes en nadie completamente. La segunda: siempre ten una salida de emergencia. La tercera, y quizás la más importante: cuando alguien pone precio a tu cabeza, tienes dos opciones. Huir o cazar.\n\nYo nunca he sido bueno huyendo.\n\n—¿Cuánto? —pregunté, sin apartar la vista de mi café.\n\n—Cincuenta mil. Suficiente para que todos los cazarrecompensas de la costa se interesen.",
          "Cincuenta mil. No era una fortuna, pero era suficiente para atraer a los profesionales. Los aficionados vendrían primero, serían fáciles de manejar. Pero después llegarían los buenos, y esos no cometerían errores.\n\n—Necesito saber quién está detrás de esto.\n\n—Eso es lo que he estado intentando averiguar. —Ella volvió a sentarse, y pude ver por primera vez el cansancio en sus ojos—. Lo único que sé es que tiene que ver con lo que pasó hace cinco años. Con lo que enterramos aquella noche.\n\nAlgunas cosas, por mucho que las entierres, siempre encuentran la manera de volver a la superficie."
        ]
      }
    ]
  },
  {
    id: 2,
    slug: "la-sota-de-corazones",
    titulo: "La Sota de Corazones",
    año: 2022,
    frase_gancho: "¿Por qué me pasan siempre estas cosas?",
    sinopsis: "El detective de Las reglas de la noche vuelve con dos casos tan extraños como intrigantes. La presencia en la Costa del Sol de un asesino misterioso conocido como La Sota de Corazones pondrá en riesgo su vida. Una partida mortal donde cada carta puede ser la última, y donde las apariencias engañan más que nunca.",
    portada_url: "/images/sota-corazones.jpg",
    estado: 'publicada',
    enlaces_compra: { Amazon: "#", "Casa del Libro": "#" },
    extracto: [
      {
        id: 1,
        title: "Prólogo: El naipe",
        content: [
          "Encontraron el cuerpo al amanecer, cuando el sol apenas comenzaba a teñir el horizonte de tonos anaranjados. El hombre yacía boca arriba en el paseo marítimo, los ojos abiertos mirando al cielo como si buscara respuestas en las nubes.\n\nSobre su pecho, colocada con precisión quirúrgica, había una carta: la Sota de Corazones.\n\nEl inspector Ruiz fue el primero en llegar. Veterano de treinta años en el cuerpo, había visto de todo. O eso creía hasta ese momento.",
          "—Es el tercero este mes —murmuró su compañera, una detective joven con más ambición que experiencia—. Mismo modus operandi.\n\n—La Sota de Corazones —Ruiz pronunció el nombre como si fuera una maldición—. Creía que era una leyenda urbana.\n\n—Las leyendas no dejan cadáveres, inspector.\n\nTenía razón. Y si La Sota de Corazones era real, significaba que necesitaban ayuda. El tipo de ayuda que solo un hombre podía proporcionar. Aunque ese hombre había jurado no volver a pisar esta ciudad."
        ]
      },
      {
        id: 2,
        title: "Capítulo 1: El regreso",
        content: [
          "Dicen que uno no puede escapar de su pasado. Después de dos años intentándolo, empezaba a creer que tenían razón.\n\nEstaba sentado en un bar de mala muerte en Málaga cuando sonó el teléfono. Un número que no reconocía, pero un prefijo que conocía demasiado bien. La Costa del Sol. Mi antiguo territorio.\n\n—Pensé que habías cambiado de número —dije a modo de saludo.\n\n—Y yo pensé que habías dejado el negocio —respondió Ruiz. Su voz sonaba cansada—. Pero parece que ambos seguimos mintiendo.",
          "—¿Qué quieres?\n\n—Tenemos un problema. Un problema grande. ¿Has oído hablar de La Sota de Corazones?\n\nClaro que había oído hablar de él. Era la razón por la que me había marchado. La razón por la que había dejado todo atrás.\n\n—Es un cuento para asustar a novatos —mentí.\n\n—Pues este cuento ha dejado cuatro cadáveres en las últimas seis semanas. Y tengo la sensación de que no ha terminado."
        ]
      }
    ]
  },
  {
    id: 3,
    slug: "la-pequena-fenicia",
    titulo: "La Pequeña Fenicia",
    año: 2026,
    frase_gancho: "Una nueva forma de entender el crimen",
    sinopsis: "La tercera entrega de la saga Boke Noir nos lleva a los orígenes del crimen organizado en la Costa del Sol. Una historia que conecta pasado y presente, revelando secretos que algunos preferirían mantener enterrados para siempre.",
    portada_url: "/images/pequena-fenicia.jpg",
    estado: 'desarrollo'
  }
];

export const novelasOtras: Novela[] = [
  {
    id: 4,
    slug: "siete-noches-en-el-castillo",
    titulo: "Siete noches en el castillo",
    año: 2019,
    frase_gancho: "El terror tiene nombre y vive entre estas paredes",
    sinopsis: "Una historia de misterio y suspense ambientada en un antiguo castillo donde siete noches cambiarán para siempre la vida de sus habitantes. Cuando un grupo de desconocidos es invitado a pasar una semana en una fortaleza medieval, ninguno imagina que están a punto de enfrentarse a sus peores pesadillas. El castillo guarda secretos centenarios, y sus paredes han sido testigos de crímenes que claman venganza desde el más allá.",
    portada_url: "/images/siete-noches.jpg",
    estado: 'publicada',
    enlaces_compra: { Amazon: "#" }
  },
  {
    id: 5,
    slug: "la-bestia",
    titulo: "La Bestia",
    año: 2020,
    frase_gancho: "Todos llevamos un monstruo dentro",
    sinopsis: "Una novela oscura que explora los límites de la naturaleza humana cuando se enfrenta a sus propios demonios. ¿Qué sucede cuando la línea entre el bien y el mal se difumina? ¿Cuánto estamos dispuestos a sacrificar para proteger lo que amamos? La Bestia es un viaje al corazón de la oscuridad que todos llevamos dentro.",
    portada_url: "/images/la-bestia.jpg",
    estado: 'publicada',
    enlaces_compra: { Amazon: "#" }
  }
];
