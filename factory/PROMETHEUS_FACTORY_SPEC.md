# PROMETHEUS STUDIO // ARQUITECTURA DE AI FACTORY NARRATIVA & AUDIOVISUAL

> **Propósito**: Definir la arquitectura modular por fases autónomas (basada en el paradigma *Software/Content Factory* y *Agent Harness*) para que **Prometheus Studio** opere como un motor industrial de creación de guiones, prompts visuales, animación y sonido sin pérdida de contexto ni deriva creativa.

---

## 1. PRINCIPIOS DE INGENIERÍA DE LA FÁBRICA

1. **Desacoplamiento por Fases Autónomas (Stateless Nodes + Persistent State)**:
   Cada fase del flujo es un **ente autónomo (Nodo)**. Ningún nodo depende de un historial de conversación largo: recibe un **Contrato de Entrada (JSON/MD)** desde el disco, aplica su lógica especializada y escribe un **Contrato de Salida (JSON/MD)** validado.
2. **Nomenclatura Jerárquica Unívoca (URN de 5 Niveles)**:
   Todo activo dentro de Prometheus Studio se direcciona mediante una clave primaria jerárquica separada por puntos:
   ```text
   [proyecto].[volumen].[acto].[escena].[beat]
   Ejemplo: avaratar.andasulian_vol1.act_I.sce_001.beat_001
   ```
3. **Inyección Selectiva del Brain (Zero-Search Token Economy)**:
   Cuando un nodo procesa un Beat, no lee toda la biblia de 50 páginas. Lee únicamente las fichas de las entidades referenciadas en el campo `entities[]` de ese Beat (por ejemplo: `char.uriel_nabo`, `loc.frontera_verja`, `style.avaratar_3d`).

---

## 2. JERARQUÍA DE COMPONENTES (LOS 5 NIVELES DE DATOS)

```mermaid
flowchart TD
    P["NIVEL 1: PROYECTO<br/>avaratar<br/>(Brain Global, Reglas Físicas, Fichas de Personajes y Estilos)"] --> V["NIVEL 2: HISTORIA / VOLUMEN<br/>avaratar.andasulian_vol1<br/>(Arco de Temporada, Mapa Geopolítico, Cuadro del Torneo)"]
    V --> A["NIVEL 3: ACTO<br/>avaratar.andasulian_vol1.act_I<br/>(Escaleta de 20 Clips / 10 Dípticos, Curva Dramática)"]
    A --> S["NIVEL 4: ESCENA / CLIP<br/>avaratar.andasulian_vol1.act_I.sce_001<br/>(Unidad Dramática de 75s, Conflicto, Localización, Reparto)"]
    S --> B1["NIVEL 5: BEAT 001 (00-12s)<br/>...sce_001.beat_001<br/>(Microacto 1: El Gancho / Cold Open)"]
    S --> B2["NIVEL 5: BEAT 002 (12-60s)<br/>...sce_001.beat_002<br/>(Microacto 2: La Escalada / Nudo)"]
    S --> B3["NIVEL 5: BEAT 003 (60-75s)<br/>...sce_001.beat_003<br/>(Microacto 3: El Remate / Cliffhanger)"]
```

| Nivel | Prefijo URN | Responsabilidad Autónoma | Entregable en Disco |
| :--- | :--- | :--- | :--- |
| **1. Proyecto** | `avaratar` | Define el canon inmutable, los tokens visuales de personajes/lugares y las prohibiciones globales. | `00_BRAIN/registry.json` |
| **2. Volumen** | `avaratar.andasulian_vol1` | Define la sinopsis de temporada, los 5 macroactos y la matriz global de progreso. | `STATE_MATRIX.json` |
| **3. Acto** | `...act_I` a `...act_V` | Divide el bloque de 20 clips en escenas numeradas con principio y fin de arco. | `01_ACTS/act_X.spec.json` |
| **4. Escena** | `...act_I.sce_001` | Equivale a **1 Clip Vertical completo (75s)**. Fija dónde ocurre, quiénes están y qué cambia del segundo 0 al 75. | `02_SCENES/act_X.sce_NNN.spec.json` |
| **5. Beat** | `...sce_001.beat_001` | Equivale a **1 Microacto / Plano de Producción**. Contiene el diálogo exacto, el prompt de Keyframe (imagen), el prompt de Motion (vídeo) y la pista de audio. | `03_BEATS/act_X.sce_NNN.beat_MMM.pack.json` |

---

## 3. ARQUITECTURA DE ENTES AUTÓNOMOS (PIPELINE DE PROMETHEUS STUDIO)

Para procesar cualquier unidad (especialmente a nivel de **Escena** y **Beat**), Prometheus Studio ejecuta una cadena de **6 Nodos Autónomos**:

```mermaid
sequenceDiagram
    autonumber
    participant M as Orquestador Prometheus
    participant N1 as Nodo 1: Context Resolver
    participant N2 as Nodo 2: Spec Writer
    participant N3 as Nodo 3: Builder (Guion + VFX)
    participant N4 as Nodo 4: 4 Revisores en Paralelo
    participant N5 as Nodo 5: Approver Gate
    participant H as Autor Humano (Uriel)

    M->>N1: Solicita URN (ej. act_I.sce_001.beat_001)
    N1->>N2: Entrega Context Bundle (solo fichas necesarias del Brain)
    N2->>N3: Genera Spec Atómica (objetivo, duración, entidades, restricción)
    N3->>N4: Entrega Draft Pack (Diálogo + Prompt Imagen + Prompt Vídeo + SFX)
    par Auditoría Cuádruple en Paralelo
        N4->>N4: Rev 1: Canon & Continuidad Visual
        N4->>N4: Rev 2: Dramaturgia & Subtexto (story-architect / subtext-dialogue)
        N4->>N4: Rev 3: Ritmo & Guasa (rhythm-and-cadence)
        N4->>N4: Rev 4: Anti-Slop & Prompt QA (anti-slop-humanizer)
    end
    N4->>N5: 4 Informes JSON de Auditoría
    alt Score >= 90 y 0 errores críticos
        N5->>M: Estado = READY_FOR_RENDER (Guarda en 03_BEATS/)
    else Requiere ajuste técnico menor
        N5->>N3: Bucle de Reescritura Quirúrgica (1 iteración automática)
    else Decisión creativa abierta
        N5->>H: Eleva a Human Gate (Opciones A/B)
    end
```

### Detalle de los 6 Entes Autónomos:

#### `NODE_01 // CONTEXT_RESOLVER` (El Bibliotecario del Brain)
* **Input**: El URN objetivo (ej. `avaratar.andasulian_vol1.act_II.sce_008.beat_003`).
* **Lógica**: Lee `00_BRAIN/registry.json` y el beat inmediatamente anterior (`beat_002`) para asegurar continuidad de raccord.
* **Output**: Un objeto ligero en memoria con los tokens visuales exactos de los personajes e iluminación presentes en la escena.

#### `NODE_02 // SPEC_WRITER` (El Ingeniero de Escaleta)
* **Input**: El URN + Context Bundle.
* **Lógica**: Define qué tiene que ocurrir exactamente en ese fragmento de tiempo (ej. `00s-12s`, `12s-60s` o `60s-75s`), cuál es el gag o giro dramático, y qué reglas no se pueden violar.
* **Output**: Archivo `.spec.json`.

#### `NODE_03 // BUILDER` (El Creador Multi-Modal)
* **Input**: El archivo `.spec.json` + los tokens visuales del Brain.
* **Lógica**: Redacta en una sola pasada coherente:
  1. **Acción y Diálogo** (con acento y retranca).
  2. **Prompt de Imagen (Keyframe Initial/Final)** concatenando el token fijo del personaje + la acción del beat.
  3. **Prompt de Vídeo (Motion / Camera)** para Kling / Runway / Veo.
  4. **Mapa de Audio** (voz, emoción para ElevenLabs, efectos de sonido y música).
* **Output**: Borrador 0 del archivo `.pack.json`.

#### `NODE_04 // PARALLEL_REVIEWERS` (Los 4 Auditores en Paralelo)
Cuatro subagentes independientes que evalúan el `.pack.json` sin hablar entre sí:
1. **`REV_01_CANON` (Inspector de Continuidad)**:
   * Verifica las reglas físicas del universo: ¿Llevan pantalones los Na'bo? *(Prohibido)*. ¿Coincide el color de piel con la comunidad? ¿La cola de Uri'el es bífida en punta y la de E'va es floral? ¿Está bien aplicado el estilo híbrido en la Tierra vs Avaratar?
2. **`REV_02_DRAMATURGY` (Skills: `story-architect` + `subtext-dialogue`)**:
   * Audita que no haya bloques expositivos aburridos (*Expository Lumps*), que los personajes hablen con subtexto o rencor de expareja y que el microacto cumpla su función (Gancho, Escalada o Cliffhanger).
3. **`REV_03_CADENCE` (Skill: `rhythm-and-cadence`)**:
   * Mide la duración real hablada en segundos (máximo ~25 palabras para un gancho de 10s, ~110 palabras para una escalada de 45s) y verifica la musicalidad del humor andaluz.
4. **`REV_04_ANTISLOP_VFX` (Skill: `anti-slop-humanizer` + Prompt QA)**:
   * Purga cualquier cliché de IA en los diálogos y comprueba que los prompts de imagen/vídeo sean sintácticamente limpios, en formato 9:16 y libres de contradicciones para el motor de render.

#### `NODE_05 // APPROVER_GATE` (El Juez de Calidad)
* **Input**: El `.pack.json` + los 4 veredictos de `NODE_04`.
* **Lógica**:
  * Si algún revisor detecta un fallo de canon o exceso de tiempo, devuelve el paquete a `NODE_03` con la instrucción quirúrgica exacta (*Freeze-Draft -> Reescritura*).
  * Si los 4 revisores dan `PASS`, sella el paquete como `APPROVED` y actualiza `STATE_MATRIX.json`.

#### `NODE_06 // RENDER_DISPATCHER` (Conector de Producción en Prometheus Studio)
* **Input**: Un `.pack.json` en estado `APPROVED`.
* **Lógica**: Envía `prompts.keyframe_prompt` al generador de imagen, `dialogue.line` al sintetizador de voz y `prompts.motion_prompt` al generador de vídeo, guardando las rutas de los archivos `.png`, `.mp3` y `.mp4` dentro del mismo `.pack.json`.

---

## 4. ESTRUCTURA DE CARPETAS EN EL REPOSITORIO

```text
factory/
├── PROMETHEUS_FACTORY_SPEC.md                # Este documento rector
└── avaratar/                                 # NIVEL 1: PROYECTO
    ├── 00_BRAIN/
    │   └── registry.json                     # Fichas modulares (Personajes, Tribus, Localizaciones, Estilos)
    └── andasulian_vol1/                      # NIVEL 2: HISTORIA / VOLUMEN 1
        ├── STATE_MATRIX.json                 # Estado en tiempo real de Actos, Escenas y Beats
        ├── 01_ACTS/                          # NIVEL 3: ESPECIFICACIONES DE ACTO
        │   ├── act_I.spec.json
        │   └── act_II.spec.json
        ├── 02_SCENES/                        # NIVEL 4: ESPECIFICACIONES DE ESCENA (CLIPS 75s)
        │   ├── act_I.sce_001.spec.json
        │   └── act_II.sce_008.spec.json
        └── 03_BEATS/                         # NIVEL 5: PAQUETES DE PRODUCCIÓN DE BEAT (MICROACTOS)
            ├── act_I.sce_001.beat_001.pack.json
            ├── act_I.sce_001.beat_002.pack.json
            ├── act_I.sce_001.beat_003.pack.json
            └── act_II.sce_008.beat_003.pack.json
```
