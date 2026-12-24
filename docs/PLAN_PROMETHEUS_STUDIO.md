# Prometheus Studio · Plan de construcción

18 de noviembre de 2026. Propuesta para un autor que trabaja en Windows, conserva sus originales en local y publica desde el estudio en su portal.

## Decisión de arquitectura

Evolucionar el estudio de `C:/07_PROMETHEUS_STUDIO`. Conservar el servidor Node.js, la biblioteca, la edición del canon, la cronología, los identificadores y la compatibilidad con proyectos v1 y v2. Construir una mesa de escena nueva detrás de una ruta independiente. El autor podrá probarla en la misma biblioteca y volver a las pantallas actuales. El primer hito de producto es publicar una cápsula y recuperar la edición anterior.

| Pieza | Decisión inicial | Cuándo reconsiderarla |
|---|---|---|
| Backend | Node.js para ficheros, API, permisos, proveedores y publicación. Fijar una versión de Node probada con SQLite en el equipo. | Añadir un proceso Python si un modelo local elegido lo requiere. Medir memoria, tiempo por toma y calidad en español antes de distribuir pesos o instalar un entorno de GPU. |
| Interfaz | Conservar las pantallas existentes en JavaScript. Usar React, TypeScript y Vite para la mesa de escena y reutilizar el visor del portal en la previsualización. | Migrar una pantalla antigua cuando haya que cambiar su flujo. Retirarla después de verificar que su sustituta permite completar el mismo trabajo. |
| Documentos | JSON local como original narrativo. Ficheros de medios fuera de la carpeta pública. SQLite como índice de búsqueda y, en tablas separadas, registro persistente de trabajos e intentos. | Medir tamaño y conflictos de escritura en un volumen completo. Un eventual cambio de almacenamiento deberá incluir exportación y restauración. |
| Imagen, vídeo y sonido | Un conector por capacidad. Empezar por un proveedor de imagen que acepte referencias, un motor de voz en español y FFmpeg para montaje. Incorporar después imagen a vídeo. | Comparar proveedores con el mismo fragmento, por coste de toma aceptada, fidelidad y posibilidad de reanudar. |
| Distribución | Aplicación en navegador local. Supabase para ediciones publicables y archivos derivados. El portal vive por separado y funciona con el estudio apagado. | Evaluar instalador y Tauri/Rust si distribuir o actualizar en otro equipo pasa a ser un requisito. |

## Qué existe y qué hay que conectar

El estudio gestiona manuscritos, canon, historia, acto, escena y beat. Su factoría ensambla instrucciones y aplica reglas. Los resultados de esas reglas sirven como señales de revisión. La valoración de la voz literaria y del parecido visual corresponde al autor. El prototipo de producción persiste en el navegador. Para convertirlo en una herramienta de trabajo, sus decisiones deberán guardarse en el proyecto.

La exportación ShowReader actual incluye proyecto, canon e historias. El visor del portal consume un ejemplar con portada y páginas de texto, galería, vídeo o audio. Hace falta un adaptador editorial que seleccione qué sale del estudio. La exportación del proyecto completo sirve para intercambio privado. El paquete público se construirá solo con los campos y medios elegidos para el lector.

Hay dos representaciones de Avaratar. En el registro del portal aparece `char.eva_human`; en el JSON del estudio inspeccionado están las otras cinco fichas, incluida `char.eva_nabo`. Comparar campos y referencias antes de escoger la versión de cada ficha. La diferencia de recuento, por sí sola, no determina cuál está más actualizada.

## Hoja de ruta y pruebas de salida

| Fase y dependencia | Entrega utilizable | Prueba para darla por terminada |
|---|---|---|
| 0. Proteger el punto de partida | Copia fechada de proyectos, índice y medios, inventario por identificador, diferencias entre los dos Avaratar y versión de ejecución registrada. | Restaurar en una carpeta temporal, abrir el manuscrito v1 y el universo v2, comparar escenas y canon y ejecutar las pruebas existentes. |
| 1. Mesa de escena, tras 0 | Seleccionar una escena real, editar el texto, ver sus personajes y localización, adjuntar una imagen o toma existente, guardar revisiones y comparar cambios. Integrar el borrador de escaleta del prototipo con guardado en disco. | Cambiar una réplica, cerrar el navegador, reabrir sin red, localizar ambas versiones y recuperar la anterior sin perder imágenes. |
| 2. Vista previa del portal, tras 1 | Seleccionar una escena y exportar un ejemplar de una o varias páginas con identificador estable. Traducir títulos, fragmentos, créditos, archivos y pies al formato del visor. Usar el componente real en una vista previa. | Abrir en escritorio y móvil una cápsula con texto, imagen y audio importados. Un archivo ausente debe identificarse por su nombre y su página antes de publicar. |
| 3. Publicación de un solo autor, tras 2 | Un botón «Publicar» desde el estudio. El CMS coloca el identificador de la pieza en una sección y el portal consulta la revisión activa. Primera integración en un destino de prueba. | Interrumpir una subida y comprobar que la edición anterior sigue íntegra. Reintentar, abrir la nueva edición con el estudio apagado, restaurar la anterior y comprobar que un visitante solo puede leer. |
| 4. Escritura e investigación, tras 1 | Editor con selección de pasaje, contexto de escena y búsqueda en el manuscrito. Asistente para planificación de novela, revisión de continuidad, adaptación a guion y copia web. Cuaderno con preguntas, documentos, búsquedas externas, citas, páginas y discrepancias. | Adaptar una escena a guion y a sinopsis web conservando el original. Aceptar una sola corrección de diálogo. Rastrear una afirmación hasta el pasaje que la respalda y dejar visible una conclusión sin evidencia. |
| 5. Continuidad visual, tras 1 | Fichas de referencia aprobadas por personaje, época, vestuario y lugar. Generación de variantes, comparación entre planos y registro de modelo, referencias, parámetros y coste. | El autor reconoce al mismo personaje en primer plano, perfil y plano general pese al cambio de luz. Puede rechazar una toma y reutilizar la aprobada en otra escena. |
| 6. Vídeo, voz y montaje, tras 5 | Convertir un fotograma aprobado en plano con movimiento. Editar diálogo, pronunciación, voz, ambiente y efectos en pistas separadas. Exportar mezcla, vídeo, cartel y subtítulos. | Producir los primeros doce segundos de Avaratar. Medir la duración de la locución real, escucharla junto al golpe de la taza y verificar sincronía. Cambiar una palabra y rehacer voz, mezcla y subtítulos conservando el plano. |
| 7. Uso cotidiano, tras 3, 4 y 6 | Búsqueda entre proyectos, copias programables, historial de generaciones, recuperación tras cierre y medición de tiempos y costes. | Completar una segunda escena de una obra distinta, restaurarla en una carpeta limpia y publicar solo sus derivados aprobados. |

Las fases 0–3 constituyen una primera versión útil incluso con medios creados fuera de Prometheus. Las fases 4 y 5 pueden avanzar de manera independiente una vez que el guardado de escenas sea fiable. Para un único desarrollador dedicaría inicialmente una iteración a cada una de las fases 0–3 y recalibraría al cerrar la primera cápsula. La GPU disponible, el coste por toma aceptada y la calidad de la voz castellana condicionan el calendario audiovisual.

## Contrato de publicación y recuperación

1. La escena y los materiales tienen identificadores estables. Cada revisión enumera las versiones exactas de texto, referencias y archivos usados. Los trabajos de generación apuntan a esa revisión y registran su resultado aunque después el autor cambie la escena.
2. «Guardar» escribe localmente. «Publicar» prepara una edición inmutable con versión de formato, pieza, revisión, páginas y lista de archivos con su tipo y huella. Solo los derivados elegidos pueden entrar en esta lista. Las rutas del disco, claves, fuentes privadas y borradores quedan fuera de la exportación.
3. El proceso sube los archivos necesarios a Supabase Storage con nombres versionados. Tras verificar el paquete, una transacción de Postgres registra la edición y cambia la referencia a la versión activa. La base comprueba que la revisión previa coincide con la esperada. Una pestaña antigua no puede sustituir una edición más reciente por accidente.
4. El visitante consulta únicamente ediciones publicadas con la clave pública y las políticas de lectura correspondientes. El autor se autentica para escribir. Los medios previos a la publicación permanecen privados y se entregan mediante una vía que comprueba la edición publicada. Las claves privilegiadas nunca forman parte del cliente web.
5. El portal resuelve la pieza al abrirla. Si falla la consulta, ofrece la última versión válida disponible o indica que la pieza no está disponible. Volver atrás cambia la referencia activa. La retirada de archivos ya públicos exige considerar las cachés y las copias que los lectores hayan descargado.
6. Las generaciones largas pasan por una cola local con estado, intento, identificador remoto y coste. Ante un corte, consultar primero el trabajo ya enviado. Las tareas que consumen crédito necesitan un límite por escena. Una respuesta tardía se guarda como variante de sus entradas originales.

## Primera sesión de construcción

Trabajar sobre una copia de Avaratar. Abrir el fragmento del comandante y la taza, elegir un fotograma existente y una lectura de prueba, y convertirlos en una página visible en el lector actual. Registrar qué campos se reutilizaron, cuáles faltaron y cómo se resuelven los archivos. Esa pequeña integración fija el contrato compartido entre estudio y portal antes de elegir modelos o comprometer gasto.

## Referencias del proyecto

- [Arquitectura existente de Prometheus](<C:/07_PROMETHEUS_STUDIO/docs/ARCHITECTURE_AND_MIGRATION_PLAN.md>)
- [Planificación de producción y control de costes](<C:/07_PROMETHEUS_STUDIO/docs/PRODUCTION_PLANNING_SPEC.md>)
- [Exportador del estudio](<C:/07_PROMETHEUS_STUDIO/src/store.mjs>) y [ejemplar editorial del portal](../src/data/autorReaderData.ts)
- [SQLite en Node.js](https://nodejs.org/api/sqlite.html), [políticas de acceso de Supabase](https://supabase.com/docs/guides/database/postgres/row-level-security) y [generación guiada por referencia visual](https://huggingface.co/docs/diffusers/using-diffusers/ip_adapter)
