# Propuesta de mejora integral del portal · urielmonteroseijas.com

19 de noviembre de 2026. Documento de referencia arquitectónica, editorial y promocional para convertir el sitio web en un portal de descubrimiento, entretenimiento breve y conversión para el visitante nuevo y el lector recurrente.

---

## 0. Marco consensuado (la brújula del portal)

| Eje | Decisión acordada |
|---|---|
| **Objetivo principal** | Portal de entretenimiento y descubrimiento del autor: enganchar con experiencias breves (extractos, visuales, píldoras inéditas) para convertir al visitante en lector recurrente/suscriptor y dirigirlo a comprar las novelas publicadas. |
| **Layout** | **Híbrido**: portada (`/`) con scroll vertical fluido orientada a explicar y convertir; secciones interiores con escenarios fijos en escritorio (pero con diseños diferenciados por sección) y apilado natural sin recortes en móvil. |
| **Arquitectura** | 4 grandes puertas comprensibles (`Novelas`, `Universo e Inéditos`, `Delirios y Ensayos`, `El Autor`) + `Contacto` real; `ESTUDIO CMS` fuera de la barra pública. |
| **Tono de portada** | Claridad con colmillo en los primeros 5 segundos + acción inmediata («Lee 2 minutos gratis» / «Ver tráiler»), dejando la *Biografía Apócrifa* justo debajo como gancho de personalidad. |
| **Reader** | **Un único modal limpio con escenarios adaptativos** (Lectura, Recorrido Visual, Vídeo 16:9 y 9:16, Audio real opcional), sin modales anidados. |
| **Interactividad** | Cero muro de registro: votaciones/encuestas y expedientes desbloqueables en un clic (persistidos en Supabase) + suscripción por correo (*Club de Cómplices*). |
| **Foco inédito** | ***La Pequeña Fenicia*** como protagonista interactivo real; proyectos secundarios (*Avaratar*, *ShowReader*, *Quantum Core*) aparcados con honestidad hasta tener material jugable/visible. |
| **Audio** | Solo piezas narrativas reales y breves que aporten valor; cero zumbidos sintéticos, cero voces robóticas y fuera el botón falso de `ATMÓSFERA`. |
| **Redes (YT / IG / TikTok)** | Formato **híbrido sin postureo** (visual/IA + voz + apariciones breves a cámara ocasionales) en **ritmo sostenible de autor en solitario** (1 pieza madre cada 1–2 semanas reciclada en cascada). |

---

## 1. Diagnóstico forense: por qué hoy el sitio se percibe «decorativo»

El repositorio tiene mucha personalidad escrita y buen material gráfico, pero hoy funciona como un **dossier de presentación interactivo** en vez de un portal donde el usuario *consume y participa*:

1. **El síndrome de la «diapositiva clonada»**: las cuatro rutas principales —[Autor.tsx](../src/pages/Autor.tsx), [Universo.tsx](../src/pages/Universo.tsx), [Timeline.tsx](../src/pages/Timeline.tsx) y [Ensayos.tsx](../src/pages/Ensayos.tsx)— repiten exactamente el mismo molde de 3 columnas `100vh` (menú desplegable a la izquierda, 4 cajitas cian abajo, revista a la derecha y barra fija de transporte). Al cambiar de sección en la navbar, el visitante tiene la sensación visual de seguir en la misma pantalla.
2. **Controles falsos y callejones sin salida que erosionan la credibilidad**:
   - El botón `ATMÓSFERA: ON/OFF` aparece en todas las secciones y en [SiteFooterBar.tsx](../src/components/SiteFooterBar.tsx), pero solo conmuta un booleano (`isAtmosphereOn`) **sin reproducir ningún sonido**.
   - Los iconos sociales del pie enlazan a las portadas genéricas (`instagram.com/`, `x.com/`, `youtube.com/`).
   - `ESTUDIO CMS` está expuesto en la barra pública de [Navbar.tsx](../src/components/Navbar.tsx), pero su backend (`/api/cms/*` en [vite.config.ts](../vite.config.ts)) solo existe en local y falla en producción (Vercel).
   - `CONTACTO` abre [PendingModal.tsx](../src/components/PendingModal.tsx) con un aviso estático sin formulario ni botón de copia rápida.
3. **Fractura entre rutas, nombres y realidad**: en [App.tsx](../src/App.tsx) `BOKE NOIR` vive en `/mapa` (pero no hay mapa), `MIL VUELTAS` vive en `/timeline` (no hay cronología), `DELIRIOS CON MÉTODO` vive en `/ensayos`, y coexisten rutas huérfanas o duplicadas (`/portal` con [Home.tsx](../src/pages/Home.tsx), `/archivo` con [Archivo.tsx](../src/pages/Archivo.tsx), `/manifiesto` con [Manifiesto.tsx](../src/pages/Manifiesto.tsx), más páginas sin montar como [Comunidad.tsx](../src/pages/Comunidad.tsx) y [Miembros.tsx](../src/pages/Miembros.tsx)).
4. **Inconsistencia grave en los extractos de novelas (hallazgo crítico)**:
   - En [novelas.ts](../src/data/novelas.ts#L31-L57), el extracto de *Las Reglas de la Noche* arranca con *"La noche caía sobre la ciudad como un manto de terciopelo negro... Había llovido durante toda la tarde..."* —un borrador genérico que **contradice frontalmente** el manifiesto de *Boke Noir* («olvida la lluvia perpetua, aquí el crimen ocurre a 30 grados en la Costa del Sol»).
   - *Siete noches en el castillo* y *La Bestia* **no tienen ningún extracto** ni botón de lectura en [NovelaOtraDetail.tsx](../src/pages/NovelaOtraDetail.tsx).
   - Al terminar de leer un extracto en [ReaderModal.tsx](../src/components/ReaderModal.tsx#L70), el único botón es `Terminar [X]`: se desaprovecha el pico máximo de intención de compra/suscripción.
5. **Cuatro visores desconectados y modal dentro de modal**:
   - [EditorialReaderModal.tsx](../src/components/EditorialReaderModal.tsx) encierra galerías, vídeos y audios dentro de un **segundo modal anidado** (`ToolDialog`) oculto en el pie de foto; [ReaderMaterial.tsx](../src/components/ReaderMaterial.tsx) reproduce un oscilador de 65 Hz cuando falta MP3 y simula vídeo con un pase de fotos cada 6,5 s.
   - [ObrasBoke.tsx](../src/pages/ObrasBoke.tsx#L302-L305) abre `ReaderModal` encima de otro `Dialog` de Radix.
   - [LocurasViewer.tsx](../src/components/LocurasViewer.tsx) va completamente por libre (flotando en un botón suelto en `Ensayos.tsx`) y usa `speechSynthesis`.
6. **Ceguera móvil y social**: `h-screen overflow-hidden` en `Universo.tsx`, `Timeline.tsx` y `Ensayos.tsx` recorta contenido en móviles y portátiles pequeños. Además, [index.html](../index.html) carece de metadatos SEO y OpenGraph (`og:title`, `og:description`, `og:image`), por lo que cualquier enlace compartido en redes o WhatsApp se ve vacío.
7. **Exceso de «meta-discurso» frente a disfrute directo**: hoy hay más texto *explicando cómo escribes y por qué odias los blogs* que escenas, sátiras o experiencias reales que el usuario pueda disfrutar en 2 minutos. **El cambio de paradigma es pasar de explicar quién eres a demostrarlo en el primer clic.**

---

## 2. Nueva arquitectura de navegación, aterrizaje y pantallas intuitivas

### 2.1. Mapa de navegación y URLs limpias

```mermaid
flowchart TD
    Social["YouTube / Instagram / TikTok"] --> Enlaces["/enlaces (Hub propio para bio)"]
    Social --> DeepLink["Enlace directo a pieza (?ver= / ?leer=)"]
    Search["Google / Tráfico directo"] --> Home["/ (Portada fluida de aterrizaje)"]

    Home --> Novelas["/novelas (Escaparate + Boke Noir e Independientes)"]
    Home --> Universo["/universo (La Pequeña Fenicia viva + Mapa Costa del Sol)"]
    Home --> Delirios["/delirios (Delirios con Método + Mil Vueltas)"]
    Home --> Autor["/autor (Bio Real <-> Biografía Apócrifa + Contacto)"]

    Novelas --> Ficha["/novelas/:slug (Página SEO de cada novela)"]
    Home --> Reader["Reader Unificado (Modal con URL compartible)"]
    Novelas --> Reader
    Ficha --> Reader
    Universo --> Reader
    Delirios --> Reader
    Autor --> Reader
    Enlaces --> Reader

    Reader --> Conversion["Conversión: Compra Amazon / Votación / Club de Cómplices"]
```

**Tabla de migración de rutas (con redirecciones `Navigate replace` para no romper enlaces existentes):**

| Barra pública nueva | Ruta limpia | Sustituye a | Qué resuelve |
|---|---|---|---|
| Logo + `URIEL MONTERO SEIJAS` | `/` | `/` (antes `Autor`) | Portada dedicada a orientar y enganchar al recién llegado. |
| `NOVELAS` | `/novelas` y `/novelas/:slug` | `/obras`, `/obras/boke-noir/:slug`, `/obras/otras/:slug` | Unifica catálogo, orden de lectura, extractos y compra. |
| `UNIVERSO E INÉDITOS` | `/universo` | `/mapa` | Hogar vivo de *Boke Noir* (mapa real + red de personajes) y laboratorio interactivo de ***La Pequeña Fenicia***. |
| `DELIRIOS Y ENSAYOS` | `/delirios` | `/timeline` + `/ensayos` | Agrupa bajo un techo claro *Delirios con Método* (*Zoológico Humano*, *Autopsias*, *El dedo acusador*) y *Mil Vueltas*. |
| `EL AUTOR` | `/autor` | `/autor` + `/manifiesto` | Separa la bio del autor de la portada e integra *Real vs. Apócrifa* + *Manifiesto*. |
| `CONTACTO` (botón CTA) | Modal/sección real o `/autor#contacto` | `PendingModal` | Formulario funcional + correo copiable en 1 clic + dossier derechos/prensa. |
| *(Oculto en barra pública)* | `/enlaces` | *(Nuevo)* | Página «Link in bio» propia para Instagram/TikTok/YouTube con la pieza destacada del último vídeo arriba. |
| *(Oculto en barra pública)* | `/estudio` | Botón público `ESTUDIO CMS` | Accesible por URL directa (solo en local o tras login admin cuando se conecte Prometheus/Supabase). |

> **Nota sobre dominios**: en [Archivo.tsx](../src/pages/Archivo.tsx) se menciona dividir a `bokenoir.com`. **Recomendación crítica**: no dividas tráfico ni autoridad SEO entre dos dominios todavía. Todo debe consolidarse en `urielmonteroseijas.com` (`/novelas` y `/universo`) hasta que el volumen orgánico o un proyecto transmedia justifique un dominio satélite.

---

### 2.2. Anatomía de la nueva Página de Aterrizaje (`/`, scroll vertical fluido)

Diseñada para que un visitante nuevo entienda en **5 segundos** qué ofrece el portal y haga su primer clic de valor en **menos de 15 segundos**:

1. **Bloque 1 — Hero («Claridad con colmillo», above the fold)**
   - **Antetítulo**: `NOVELA NEGRA MEDITERRÁNEA · SÁTIRA · FICCIÓN INTERACTIVA`
   - **Titular**: corto y directo (ej. *«Crimen a treinta grados, humor con mala sombra e historias que no se quedan quietas en el papel.»* o *«URIEL MONTERO SEIJAS — Novela negra a pleno sol y delirios con método.»*).
   - **Dos acciones inmediatas** (jerarquía cristalina):
     - **CTA primario (dorado)**: `Leer 2 minutos gratis →` (abre el Reader directamente en la escena más adictiva de *Las Reglas de la Noche* o *La Sota de Corazones*).
     - **CTA secundario (cian/outline)**: `Ver tráiler (45 s)` (cuando exista vídeo) o `Entrar en La Pequeña Fenicia (inédito)`.
   - **Elemento visual**: composición editorial con las portadas reales y atmósfera noir mediterránea (sin oscurecer el texto ni saturar con bordes neón).

2. **Bloque 2 — «Prueba algo en 2 minutos» (3 puertas de gratificación inmediata)**
   Tres tarjetas editoriales con **etiqueta de formato y tiempo real** que abren directamente el Reader (cero rodeos):
   - **Ficción (`Lectura · 3 min`)**: Escena de arranque de *La Sota de Corazones* o *Las Reglas de la Noche* → termina con botón a Amazon.
   - **Inédito interactivo (`Expediente + Votación · 2 min`)**: Primer avance y encuesta abierta de ***La Pequeña Fenicia***.
   - **Sátira visual (`Recorrido · 90 s`)**: *El dedo acusador* o *Terminator al desnudo* (gancho ideal para tráfico frío de redes).

3. **Bloque 3 — Escaparate de Novelas Publicadas («¿Por dónde empezar?»)**
   - Fila limpia con las 4 novelas publicadas (*Las Reglas de la Noche*, *La Sota de Corazones*, *Siete noches en el castillo*, *La Bestia*) + tarjeta destacada de *La Pequeña Fenicia (En escritura)*.
   - **Mini-selector de entrada** («¿Qué te apetece hoy?»): *Noir costero con sarcasmo* → *Las Reglas de la Noche*; *Misterio cerrado clásico* → *Siete noches en el castillo*; *Thriller oscuro* → *La Bestia*.
   - Cada libro permite dos acciones limpias: `Leer extracto` (Reader) o `Ficha y compra`.

4. **Bloque 4 — Recompensa de personalidad: «El Autor (y la versión que Spielberg niega)»**
   - Aquí entra el gancho humorístico de la ***Biografía Apócrifa*** en el momento exacto: el visitante ya sabe que escribes libros de verdad y ahora descubre tu ironía con un mosaico provocador (foto del Oscar con Spielberg + portada de Playboy + Nobel en camisa hawaiana).
   - Dos botones: `Recorrer la Biografía Apócrifa (6 láminas)` (abre el Reader en modo Recorrido Visual) y `Conocer al autor real →` (`/autor`).

5. **Bloque 5 — «Club de Cómplices» (captación de email + interactividad)**
   - Propuesta clara (nada de «Suscríbete a mi newsletter»):
     *«Sin spam semanal ni sermones de gurú. Solo te escribo cuando abro un capítulo inédito de La Pequeña Fenicia, lanzo una votación o sale libro nuevo. Al entrar desbloqueas [Prólogo inédito / Escena extra de Boke Noir].»*
   - Campo de email único + casilla RGPD + botón `Entrar al Club`.

6. **Pie de página real**
   - Enlaces reales a tus perfiles (IG, TikTok, YouTube, X), contacto directo, aviso legal/privacidad (imprescindible al recoger emails) y mapa del sitio limpio. **Adiós al botón falso de `ATMÓSFERA` y al `ESTUDIO CMS` público.**

---

### 2.3. Cómo romper la monotonía en las 4 secciones interiores (Modelo Híbrido)

En escritorio (`>= 1024px`) conservamos el **escenario enmarcado de una pantalla (`100dvh`)** que te gusta, pero eliminamos la plantilla clonada: **cada sección tiene una mecánica espacial distinta acorde a su contenido**. En móvil (`< 1024px`), el bloqueo `overflow-hidden` se desactiva siempre para que el usuario navegue con scroll fluido sin recortes.

| Sección | Layout de escritorio (`100dvh`) | Qué cambia frente a hoy |
|---|---|---|
| **`/novelas`** | **Librería Escenográfica**: columna izquierda de lomos/portadas seleccionables (agrupadas en *Boke Noir* e *Independientes*); escenario central con portada en gran formato, sinopsis afilada, sello «Por dónde empezar», extracto directo en Reader, tráiler (si hay) y botones claros de compra + enlace a `/novelas/:slug` (página SEO con scroll). | Elimina el carrusel desconectado de [ObrasBoke.tsx](../src/pages/ObrasBoke.tsx) y el modal-sobre-modal. Todas las 4 publicadas tienen extracto y CTA claro. |
| **`/universo`** | **Mesa de Investigación (2 pestañas de escenario)**: <br>1) ***La Pequeña Fenicia (En vivo)***: barra de avance de la novela, módulo interactivo de votación en 1 clic (resultados en tiempo real vía Supabase), expedientes/escenas inéditas clicables que abren el Reader y gancho al *Club de Cómplices*.<br>2) ***Mapa & Red Boke Noir***: **mapa estilizado SVG interactivo de la Costa del Sol** (Málaga, Torremolinos, Marbella, Puerto Banús, Sotogrande) con chinchetas clicables + red visual de personajes recurrentes entre novelas.<br>*(Rincón discreto «Cuaderno de pruebas» para piezas experimentales como Avaratar solo cuando tengan material real).* | Por fin `/universo` cumple la promesa que `/mapa` no cumplía, y convierte lo inédito en un tablero vivo y participativo en lugar de 4 cajas de texto genéricas. |
| **`/delirios`** | **Sala de Proyección / Hemeroteca**: selector superior limpio por colección (*Zoológico Humano*, *Autopsias de Cine*, *Mil Vueltas / IA sin humo*), lista lateral de piezas con etiqueta de formato y duración (`Visual · 90 s`, `Vídeo · 1 min`, `Lectura · 3 min`), y vista previa grande en el centro con botón principal `Abrir pieza` + mini-encuesta de opinión. | Integra *El dedo acusador* (hoy flotando en una píldora suelta), rescata la gramática animada ya programada en [SceneRenderer.tsx](../src/components/milvueltas/SceneRenderer.tsx) y unifica *Mil Vueltas* + *Delirios* sin duplicar pantallas. |
| **`/autor`** | **Escenario Bifásico con interruptor físico arriba**: `[ VERSIÓN REAL ] ⇄ [ VERSIÓN APÓCRIFA ]`.<br>- *Real*: foto honesta, bio breve y directa, *Manifiesto Imprudente* (hoy escondido tras el logo), oficio, kit prensa/derechos y contacto real.<br>- *Apócrifa*: mural interactivo de pruebas falsificadas (Spielberg, Nobel, Playboy, cemento, yate) con acceso directo al recorrido visual en el Reader. | Transforma la dualidad humor/seriedad en una mecánica memorable e intuitiva en vez de un bloque confuso de 4 diapositivas. |

---

## 3. Rediseño integral del Componente Reader (`ContentReaderModal`)

El objetivo es sustituir los cuatro visores actuales (`EditorialReaderModal`, `ReaderModal`, `LocurasViewer` y los modales de fichas) por **un único componente emergente ligero, sin sub-modales anidados, y con cuatro modos adaptativos**.

### 3.1. Principio anti-sobrecarga: «Presupuesto estricto de 3 controles»

Para que nunca se sienta recargado:
- **Barra superior minimalista (máx. 52 px)**:
  - Izquierda: icono discreto de tipo + título de la pieza (y capítulo/paso actual).
  - Derecha (solo los controles pertinentes al modo activo):
    1. `Índice` *(solo si la pieza tiene más de 1 capítulo/escena)* → abre un **popover ligero o cajón lateral**, nunca un segundo modal.
    2. `Aa / Tema` *(solo en modo Lectura)* → popover diminuto con tamaño (`A- / A+`) y conmutador `Papel cálido / Noche noir`.
    3. `X` Cerrar (siempre accesible por `Esc` y clic fuera).
- **Escenario central limpio (85% del área visual)**: cambia completamente de disposición según el `mode` de la pieza.
- **Barra inferior delgada (máx. 48 px)**: línea fina de progreso + `Anterior` / `3 de 6` / `Siguiente` (o CTA final en el último paso). En móvil, soporte de **gesto swipe horizontal** para recorridos visuales.

### 3.2. Los 4 modos adaptativos del Reader

```mermaid
flowchart LR
    Trigger["Cualquier tarjeta / enlace / ?ver=id"] --> Shell["ContentReaderModal (Marco único limpio)"]
    Shell --> M1["Modo 1: Lectura (Extractos publicados e inéditos)"]
    Shell --> M2["Modo 2: Recorrido Visual (Imágenes, humor, expedientes, SceneRenderer)"]
    Shell --> M3["Modo 3: Vídeo (16:9 Booktrailers/YT y 9:16 Reels)"]
    Shell --> M4["Modo 4: Audio Real (Pista independiente o capa opcional opt-in)"]
    M1 --> End["Tarjeta Final de Conversión (Compra / Votación / Club)"]
    M2 --> End
    M3 --> End
    M4 --> End
```

1. **Modo 1 — Lectura (`text`) · *Extractos de novelas publicadas e inéditas***
   - **Tipografía editorial real**: columna centrada de `60–64ch`, interlineado `1.75`, fuente serif legible (`Georgia` / `Newsreader` o `Lora`), cero ruido visual alrededor.
   - **Tema dual**: `Papel (#f3eee3)` para lectura cómoda diurna y `Noche (#111317)` para coherencia noir nocturna (recordado en `localStorage`, igual que la última página leída).
   - **Cierre inteligente (lo que hoy falta)**: tras el último párrafo del extracto aparece de forma integrada (sin pop-up agresivo) una **tarjeta de cierre contextual**:
     - *Novela publicada*: pregunta gancho sobre el cliffhanger + botón principal `Seguir leyendo en Amazon` + enlace secundario `Leer extracto de otra novela`.
     - *Novela inédita (La Pequeña Fenicia)*: micro-votación en 1 clic («¿Te fías de este personaje?» / «¿Qué te pareció el ritmo?») + formulario compacto de 1 línea para recibir el siguiente avance en el *Club de Cómplices*.

2. **Modo 2 — Recorrido Visual (`visual-tour`) · *Imágenes existentes y nuevas con ritmo narrativo***
   - **Lienzo oscuro cinematográfico (`#0b0d10`)** para que las fotografías e ilustraciones brillen con contraste real (en lugar de encajonarlas en papel beige).
   - **Dos tipos de lámina combinables en un mismo recorrido**:
     - *Lámina fotográfica / ilustrada*: imagen grande (65–70% del espacio, clicable para zoom limpio a pantalla completa) + tarjeta narrativa concisa (titular + 2–4 líneas con garra + etiqueta/sello opcional). Ideal para transformar la ***Biografía Apócrifa*** en un tour cómico irresistible, o crear **recorridos de ambientación de *Boke Noir*** (paseo visual por escenarios reales de Málaga/Marbella contrastados con citas de las novelas) y **fichas de sospechosos de *La Pequeña Fenicia***.
     - *Lámina gráfica animada*: reutiliza los bloques visuales de [SceneRenderer.tsx](../src/components/milvueltas/SceneRenderer.tsx) (`statement`, `pyramids`, `bars`, `compare`, `steps`, `quote`) y las escenas de [LocurasViewer.tsx](../src/components/LocurasViewer.tsx) (*El dedo acusador*) dentro del mismo Reader unificado, con ritmo paso a paso controlado por el lector.
   - **Cierre interactivo**: al terminar el recorrido, encuesta rápida o botón directo a la novela/sección relacionada (ej. al acabar la *Biografía Apócrifa*: *«Vale, todo esto era mentira. Ahora lee 2 minutos de verdad →»* que cambia sin salir del Reader al extracto de *Las Reglas de la Noche*).

3. **Modo 3 — Vídeo (`video`) · *Booktrailers 16:9, Reels 9:16, YouTube***
   - **Auto-adaptación de relación de aspecto**:
     - `aspect: '16:9'` (booktrailers, piezas de YouTube): reproductor panorámico protagonista + banda inferior minimalista con sinopsis breve y acción directa (`Leer capítulo 1` / `Comprar`).
     - `aspect: '9:16'` (Reels / TikTok / microescenas): reproductor vertical elegante a la izquierda en escritorio (pantalla completa en móvil) + panel lateral limpio con contexto, subtítulos/nota y CTA.
   - **Soporte dual**: archivo nativo `<video>` (MP4/WebM optimizado con `poster` y subtítulos `.vtt`) **o** incrustación de YouTube en modo privacidad (`youtube-nocookie.com`) con fachada de carga al clic (cero peso inicial).
   - **Regla de honestidad**: si una pieza no tiene vídeo real todavía, se publica como `visual-tour`, nunca como un pase de fotos disfrazado de vídeo.

4. **Modo 4 — Audio (`audio`) y Capa Sonora Opcional · *Solo cuando aporta valor real***
   - **Regla estricta**: solo se activa cuando existe un archivo real (`src: '/audio/...'` o URL de Supabase Storage). Se eliminan para siempre el oscilador de 65 Hz y `window.speechSynthesis`.
   - **Dos usos concretos con sentido narrativo**:
     - *Cápsula sonora independiente* (ej. «Cinta de interrogatorio #01 — Archivo Boke Noir» o «Nota de voz de Uriel: cómo nació esta escena», 60–120 s): reproductor limpio (play/pause, barra de progreso, velocidad `1x/1.25x`) + **transcripción sincronizada opcional** para quien navegue sin auriculares.
     - *Capa de audio opt-in sobre Lectura o Recorrido Visual*: una pequeña píldora discreta dentro del encabezado del contenido (`🎧 Escuchar narración · 1:40`). Nunca autoplay.

### 3.3. Enlaces profundos (Deep-Linking) y contrato de datos listo para Prometheus Studio

- **URL compartible por pieza**: abrir cualquier contenido en el Reader actualiza la URL sin recargar (ej. `/novelas/la-sota-de-corazones?leer=1`, `/delirios?pieza=el-dedo-acusador`, `/autor?ver=biografia-apocrifa`). Si alguien pega ese enlace en WhatsApp o llega desde TikTok, el Reader se abre automáticamente sobre la página correcta.
- **Contrato único `ReaderPiece`** (compatible con la exportación prevista en [PLAN_PROMETHEUS_STUDIO.md](./PLAN_PROMETHEUS_STUDIO.md)):
  - Metadatos estables (`id`, `slug`, `kind: 'text' | 'visual-tour' | 'video' | 'audio'`, `title`, `subtitle`, `badge`, `readTime`, `coverImage`).
  - Bloques polimórficos por paso (`slides` / `chapters` / `video` / `audio`), con audio opcional adjunto solo si hay `src` real.
  - Objeto `endCard` declarativo (`type: 'buy-book' | 'poll' | 'club-signup' | 'next-piece'`) para que **ninguna experiencia termine en un muro muerto**.

---

## 4. Estrategia integral de contenidos (los 4 pilares)

Aplicamos la **Regla 70/30 («Demostrar antes que explicar»)**: el 70% del sitio debe ser contenido disfrutable (escenas, recorridos visuales, sátiras, expedientes vivos) y como máximo el 30% contexto o presentación.

### Pilar A — Contenido del sitio web (Propuesta promocional)
- **Misión**: explicar en segundos por qué merece la pena quedarse y guiar al siguiente paso.
- **Piezas clave**:
  - Propuesta de valor frontal en `/` + selector *«¿Por dónde empezar?»* según estado de ánimo.
  - **Lead magnet del *Club de Cómplices***: una recompensa concreta, no genérica —por ejemplo, *«Expediente Cero: el prólogo inédito de La Pequeña Fenicia + 1 escena eliminada de Boke Noir»* (entregada en enlace privado o desbloqueo inmediato en el Reader tras dejar el email).
  - Página propia `/enlaces` (sustituto de Linktree bajo tu dominio) orientada 100% al tráfico que baja desde YouTube, Instagram y TikTok.

### Pilar B — Contenido de usuario / para conocer al autor (`/autor`)
- **Misión**: generar conexión humana, confianza literaria y diferenciación memorable sin caer en el ego ni en el chiste incomprensible.
- **Dos capas claras**:
  1. **El Autor Real**: retrato natural, biografía honesta en 3 párrafos (quién eres, tu vínculo con Málaga/Costa del Sol, tus 4 novelas publicadas y tu cruce entre escritura y tecnología), el *Manifiesto Imprudente* rescatado de [ManifestoModal.tsx](../src/components/ManifestoModal.tsx) (es uno de los mejores textos de toda la web y hoy está oculto tras el logo), y despacho profesional (prensa/derechos/contacto real).
  2. **La Biografía Apócrifa (Recorrido Visual divertido)**: convertir las imágenes que ya tienes (`oscar-spielberg.jpg`, `nobel-camisa-flores.jpg`, `nobel-academica.jpg`, `midnight-mansion-cover.jpg`, `cemento-paseo-fama.jpg`, `gintonic-yate.jpg`) en un **recorrido visual de 6–7 láminas ágiles** con formato «Prueba pericial desclasificada» y un remate final interactivo: *«¿Cuál de estas burradas crees que tiene un 1% de verdad?»* + salto inmediato a leer ficción real.

### Pilar C — Marketing de novelas publicadas (`/novelas` y `/novelas/:slug`)
- **Misión**: convertir interés en lectura de extracto y lectura de extracto en clic a compra (Amazon / librerías).
- **Acciones editoriales prioritarias**:
  1. **Auditar y sustituir los extractos de [novelas.ts](../src/data/novelas.ts)**: reemplazar cualquier texto provisional por los **capítulos 1 y 2 reales y revisados** de *Las Reglas de la Noche* y *La Sota de Corazones*, y **añadir extractos reales** para *Siete noches en el castillo* y *La Bestia* (hoy vacías).
  2. **Cortar cada extracto en un cliffhanger real**: que la última línea del extracto deje una pregunta abierta justo encima del botón de compra en el Reader.
  3. **Ficha de venta completa en `/novelas/:slug`**: gancho de 1 línea, *«Te gustará si disfrutas de...»* (referentes y tono), duración aproximada de lectura, orden dentro del canon *Boke Noir* («Se puede leer independiente, pero conecta con...»), reseñas reales de lectores de Amazon, **booktrailer de 45–60 s** integrado en el Reader, y botones claros de compra con `target="_blank" rel="noopener noreferrer"`.
  4. **Recorrido visual «Escenarios de Boke Noir»**: 5–6 fotos/ilustraciones comentadas de la Costa del Sol criminal (luz cegadora vs. trastienda) que sirven tanto de contenido atractivo en el portal como de reclamo hacia las novelas.

### Pilar D — Material inédito con interactividad (`/universo` + `/delirios`)
- **Protagonista absoluto: ***La Pequeña Fenicia*** (Boke Noir Vol. 3)**
  En lugar de una tarjeta estática que dice «Próximamente 2026», se convierte en una **investigación abierta al lector** con cuatro mecánicas sin registro obligatorio (guardadas en Supabase con tabla ligera `polls` / `poll_votes` + deduplicación por ID anónimo en `localStorage`):
  1. **Avances por entregas**: publicar el *Prólogo* abierto en el Reader y desbloquear micro-escenas o fichas de personajes periódicamente.
  2. **Votaciones con retorno inmediato** (ves el % de votos al instante):
     - *Decisiones de guiño*: «¿Qué secundario de *Las Reglas* o *La Sota* quieres que reaparezca en *La Pequeña Fenicia*?»
     - *Termómetro de sospecha*: tras leer un expediente o escena borrador, «¿Quién crees que miente en esta declaración?»
     - *Test creativo real*: comparar 2 posibles titulares de capítulo, 2 conceptos de portada o 2 enfoques de escena.
  3. **Mapa interactivo del caso (Costa del Sol)**: 5–7 enclaves reales/ficcionalizados clicables donde cada pin desbloquea una ficha corta o pista visual en el Reader.
  4. **Mini-interactividad en `/delirios`**: cada sátira (*El dedo acusador*, *Síndrome de Bruselas*, *Terminator al desnudo*, *Las Dos Pirámides*) cierra con una votación-provocación de 1 clic que invita a comentar o compartir.
- **Tratamiento honesto de proyectos secundarios**: *Avaratar*, *ShowReader* o *Quantum Core* **no se venden como promesas centrales en el menú**; viven en un pequeño cajón «Cuaderno de laboratorio» (en `/universo` o `/autor`) como curiosidades en prueba hasta que tengan una pieza real consumible.

---

## 5. Estrategia de YouTube, Instagram y TikTok (Modo sostenible de autor en solitario)

### 5.1. El principio de supervivencia: 1 fábrica, 3 escaparates (no 3 trabajos distintos)

Para un autor en solitario, crear contenido distinto para tres plataformas es la vía más rápida al abandono. La estrategia correcta es **una pieza madre cada 1–2 semanas** que se despliega en cascada y **vive también dentro del Reader del portal**:

| Plataforma | Rol estratégico en el embudo | Qué se publica |
|---|---|---|
| **Instagram** *(Motor principal)* | Comunidad lectora (Bookstagram), humor visual y conversión directa vía link en bio / Stories. | Reels (9:16), **Carruseles visuales** (el formato más fácil de producir y guardar para *Biografía Apócrifa*, citas noir y *Delirios*) y Stories con encuestas que enlazan a las votaciones del portal. |
| **TikTok** *(Descubrimiento en frío)* | Alcance orgánico hacia gente que aún no te conoce (BookTok + humor sarcástico). | **Exactamente el mismo vídeo 9:16** que en Instagram Reels (sin marca de agua), con ganchos visuales más rápidos en los primeros 2 segundos. |
| **YouTube** *(Archivo eterno + Motor del Reader)* | Posicionamiento a largo plazo y **alojamiento gratuito y fiable de tus vídeos** para incrustarlos en el Reader del portal. | 1) Los mismos clips 9:16 como **YouTube Shorts** (esfuerzo extra casi cero).<br>2) Piezas **16:9 atemporales (evergreen)**: booktrailers oficiales de tus novelas y, ocasionalmente (1 al mes o cada 2 meses), un ensayo visual narrado de 3–5 min (*Las Dos Pirámides*, *Autopsia de Terminator*). |

### 5.2. Cuatro series editoriales (formato híbrido «sin postureo»)

Todas aprovechan tu estilo (imagen/ilustración/animación con IA bien dirigida + voz con retranca + breves apariciones tuyas a cámara solo cuando sumen cercanía):

1. **Serie 1 — *«Crimen a 30 grados»* (Marketing directo de novelas · 40–60 s)**
   - *Formato*: visuales noir soleados de la Costa del Sol + voz en off leyendo un fragmento real de 8 líneas con tensión ascendente, cortando justo en el giro.
   - *Gancho de salida*: «El resto de la escena se lee en 2 minutos gratis en mi portal (enlace en bio)».
   - *Reutilización web*: entra directamente como **booktrailer/teaser** en `/novelas/:slug` y en el Reader.

2. **Serie 2 — *«El Impostor Documentado»* (Viralidad de autor · 25–45 s o Carrusel de 6 slides)**
   - *Formato*: falso documental irónico con tus imágenes ya existentes (Spielberg forcejeando por el Oscar, el Nobel en camisa de flores, Hugh Hefner cabreado en la Mansión, el cemento de Málaga). Narrado con seriedad impostada de documental de prestigio.
   - *Gancho de salida*: «Biografía 100% falsa. Las cuatro novelas de novela negra son 100% reales. Mira el expediente completo en el portal».
   - *Reutilización web*: nutre el recorrido visual de la *Biografía Apócrifa*.

3. **Serie 3 — *«Delirios en 60 segundos»* (Descubrimiento masivo · 45–60 s)**
   - *Formato*: píldoras de observación humana o cine (*El dedo acusador*, *El síndrome de Bruselas*, *Terminator era un timo para ligar*, *La teoría de los 3 favores*) usando gráficos minimalistas animados (la misma estética que `SceneRenderer` y `LocurasViewer`) + voz irónica, con opción de 5–10 s tuyos a cámara lanzando la pregunta final.
   - *Gancho de salida*: pregunta polarizante para comentarios + «Vota en la encuesta en `urielmonteroseijas.com/delirios`».

4. **Serie 4 — *«Diario de La Pequeña Fenicia»* (Interactividad y comunidad · 30–50 s)**
   - *Formato*: tú a cámara breve (o plano de libreta/mapa de Málaga/pantalla) contando un dilema real mientras escribes la nueva novela: *«Estoy escribiendo el capítulo 4 y no sé si recuperar a [personaje] o meter un giro nuevo. He abierto la votación en la web, decididlo vosotros esta semana»*.
   - *Gancho de salida*: dirige tráfico directo a `/universo` (votación en 1 clic + *Club de Cómplices*).

### 5.3. Cadencia realista de 1 persona (3–4 horas cada 10–14 días)

```mermaid
flowchart LR
    A["1. Pieza Madre (cada 1-2 sem): Guion breve + visuales + locución real"] --> B["2. Publicación en el Portal (Reader + deep-link + encuesta/CTA)"]
    A --> C["3. Vídeo Vertical 9:16 (Reels + TikTok + YT Shorts)"]
    A --> D["4. Carrusel 5-6 láminas (Instagram + X)"]
    C --> E["Embudo hacia /enlaces o deep-link exacto"]
    D --> E
    E --> B
    B --> F["Conversión: Voto / Club de Cómplices / Amazon"]
```

### 5.4. Piloto de validación de 30 días (antes de escalar nada)

Antes de comprometerte con un calendario anual, produce **4 piezas clave** (1 por serie, reutilizando mucho material que ya tienes):
- **Semana 1**: *El Impostor Documentado* (Carrusel + Reel con las fotos de Spielberg/Nobel/Playboy que ya existen en `public/images/autor-fama/`).
- **Semana 2**: *Crimen a 30 grados* — Booktrailer/microescena real de *Las Reglas de la Noche* (enlazando directo al extracto en el Reader).
- **Semana 3**: *Delirios en 60 s* — *El dedo acusador* o *Terminator al desnudo* (enlazando a `/delirios`).
- **Semana 4**: *Diario de La Pequeña Fenicia* — Lanzamiento de la primera votación interactiva en `/universo` + invitación al *Club de Cómplices*.

Con esas 4 piezas mides **qué tipo de gancho genera más clics reales al portal y más aperturas del Reader** y duplicas esfuerzo solo en los dos ganadores.

---

## 6. Autocrítica implacable (red-team a la propuesta)

Estos son los **6 puntos más frágiles de esta propia propuesta** y cómo blindarlos antes de escribir código:

1. **Crítica 1 — El modelo híbrido puede duplicar el esfuerzo de diseño y mantenimiento**
   - *El riesgo*: diseñar 4 escenarios `100dvh` completamente distintos en escritorio *y* sus versiones fluidas en móvil exige más cuidado que una plantilla única; si se hace mal, el mantenimiento en solitario se vuelve pesado.
   - *Mitigación*: compartir **un mismo sistema de tokens y 4–5 bloques compositivos reutilizables** (cabecera de sección, tarjeta de pieza, disparador del Reader, widget de votación), variando la *composición del escenario* en vez de inventar CSS desde cero en cada página. Y diseñar primero **mobile-first** (donde llegará el 80% del tráfico de TikTok/IG).

2. **Crítica 2 — Las votaciones de *La Pequeña Fenicia* pueden quedar desiertas al principio («efecto restaurante vacío»)**
   - *El riesgo*: si un visitante llega en la semana 1 y ve «2 votos totales», la interactividad produce el efecto contrario al deseado (sensación de abandono).
   - *Mitigación*: mostrar **porcentajes en lugar de conteos absolutos** hasta superar un umbral mínimo (ej. 50 votos), y empezar con preguntas que funcionen también como **revelación editorial** (ej. al votar *«¿En qué sospechoso confías menos?»*, la interfaz desbloquea una breve nota del autor sobre ese personaje, dando recompensa inmediata aunque seas el votante #3).

3. **Crítica 3 — Un portal Vite SPA en Vercel tiene una trampa oculta para redes sociales (OpenGraph)**
   - *El riesgo*: proponemos deep-links por pieza (`/novelas/la-sota-de-corazones?leer=1`) para compartir en redes y WhatsApp, pero al ser una SPA pura de React, los bots de redes **no ejecutan JavaScript** y leerán siempre el mismo `<title>` y `og:image` estático de [index.html](../index.html).
   - *Mitigación*: en Fase 0, añadir buenos metadatos globales en `index.html`; en Fase 1–2, añadir una **Vercel Edge Function o middleware ligero** (o prerenderizado estático de rutas clave en build) que inyecte `og:title`, `og:description` y `og:image` específicos para `/novelas/:slug`, `/universo`, `/delirios` y `/enlaces`.

4. **Crítica 4 — El uso de IA visual en redes puede chocar con tu discurso «anti-hype / anti-slop»**
   - *El riesgo*: el público lector detecta al vuelo el «vídeo genérico hecho con IA» (caras de plástico, subtítulos de colores gritones, voz sintética plana) y lo penaliza con desconfianza literaria.
   - *Mitigación*: usar la IA **con dirección de arte deliberada y reconocible** (sátira hiperbólica consciente en la *Biografía Apócrifa*, estética de ilustración/novela gráfica estilizada en *Boke Noir*, gráficos limpios en *Delirios*) y **priorizar tu propia voz grabada con un micrófono decente** (incluso sin salir a cámara): la voz humana real con acento y retranca malagueña es imposible de clonar y ancla toda la autenticidad.

5. **Crítica 5 — Recoger emails (*Club de Cómplices*) y guardar votos en Supabase exige rigor legal y de seguridad**
   - *El riesgo*: hoy [supabase.ts](../src/lib/supabase.ts) expone la clave pública `anon`, y recoger emails en España/UE implica RGPD (consentimiento explícito, política de privacidad y baja en 1 clic) + riesgo de spam si las tablas no tienen políticas RLS estrictas.
   - *Mitigación*: políticas RLS en Supabase que permitan `INSERT` público validado (o vía Edge Function con rate-limit/honeypot), **cero `SELECT` público sobre la tabla de suscriptores**, y conectar el alta a un proveedor gratuito/ligero de newsletter (Brevo, MailerLite o Buttondown) para gestionar envíos y bajas legales sin construir un servidor de correo a mano. Además, actualizar la CSP en [vercel.json](../vercel.json) para permitir `frame-src https://www.youtube-nocookie.com` si se incrusta YouTube.

6. **Crítica 6 — Riesgo de pasarse 3 meses rehaciendo la web sin publicar ni una pieza en redes**
   - *El riesgo*: la parálisis perfeccionista. El código se pule infinitamente mientras el portal sigue sin tráfico ni lectores nuevos.
   - *Mitigación*: dividir la ejecución en fases cortas donde **ya en la Fase 0 + Fase 1** tienes la portada nueva, extractos reales de las 4 novelas, el Reader limpio, `/enlaces` y las 4 piezas del piloto listas para salir a Instagram/TikTok/YouTube, dejando el mapa SVG complejo y la conexión completa con Prometheus Studio para las fases siguientes.

---

## 7. Hoja de ruta ejecutable por fases

| Fase | Objetivo | Entregables concretos | Criterio de éxito |
|---|---|---|---|
| **Fase 0 · Limpieza de credibilidad** *(rápida, alto impacto)* | Eliminar todo lo que hoy parece roto, falso o contradictorio. | Quitar `ESTUDIO CMS` de [Navbar.tsx](../src/components/Navbar.tsx); eliminar el botón falso `ATMÓSFERA` y los osciladores/TTS falsos; arreglar enlaces sociales y formulario de contacto; añadir metadatos SEO/OG en [index.html](../index.html); **cargar extractos reales y auténticos de las 4 novelas publicadas** en [novelas.ts](../src/data/novelas.ts); optimizar imágenes pesadas a WebP. | Cero botones muertos, cero extractos placeholder, vista previa correcta al compartir enlaces. |
| **Fase 1 · Corazón del portal** *(Aterrizaje + Reader + `/enlaces`)* | Hacer que un visitante nuevo entienda el sitio y disfrute contenido al primer clic. | Nueva portada fluida `/` con los 5 bloques; barra superior con las 4 puertas limpias y redirecciones; **nuevo `ContentReaderModal` unificado** (modos Lectura claro/oscuro + Recorrido Visual + Vídeo 16:9/9:16 + Audio real opcional + tarjeta final de conversión + deep-links); página `/enlaces` para bio de redes. | Un usuario móvil entra por `/enlaces` o `/` y en 1 clic lee una escena real o recorre la *Biografía Apócrifa* hasta llegar a un CTA de compra o suscripción. |
| **Fase 2 · Secciones diferenciadas e interactividad real** | Convertir el portal en un lugar vivo al que apetece volver. | Rediseño diferenciado de `/novelas` (+ `/novelas/:slug` con SEO/OG), `/universo` (módulo interactivo de ***La Pequeña Fenicia*** + mapa SVG clicable de la Costa del Sol), `/delirios` (integrando `SceneRenderer` y *El dedo acusador*) y `/autor` (conmutador `Real ⇄ Apócrifa` + *Manifiesto*); tablas Supabase con RLS para **votaciones en 1 clic** y ***Club de Cómplices***. | Cada sección tiene identidad propia, funciona sin recortes en móvil y registra votos/altas reales sin muro de login. |
| **Fase 3 · Piloto en redes + Puente editorial** | Traer tráfico real y sistematizar la publicación. | Lanzar el **piloto de 30 días (4 piezas)** en IG, TikTok y YouTube (Shorts + 1–2 booktrailers 16:9 incrustados en el Reader); medir con analítica ligera respetuosa con privacidad (ej. Plausible / Umami / Vercel Analytics); conectar el contrato `ReaderPiece` con la publicación desde **Prometheus Studio** ([PLAN_PROMETHEUS_STUDIO.md](./PLAN_PROMETHEUS_STUDIO.md)). | Medir tasa de apertura del Reader, % de lectura hasta el final del extracto, clics a Amazon, votos en *La Pequeña Fenicia* y altas en el *Club de Cómplices*. |
