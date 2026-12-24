import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  Save,
  HardDriveDownload,
  RotateCcw,
  Plus,
  Trash2,
  ArrowUp,
  ArrowDown,
  Eye,
  Upload,
  Image as ImageIcon,
  BookOpen,
  Layers,
  Layout,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  FolderOpen,
  FileText,
  Film,
  Volume2,
  BarChart3,
  X,
  Rocket,
} from 'lucide-react';
import EditorialReaderModal from '../components/EditorialReaderModal';
import Phase3ControlPanel from '../components/studio/Phase3ControlPanel';
import type {
  ReaderIssue,
  ReaderSpreadPage,
  ReaderMediaType,
} from '../data/autorReaderData';
import {
  getCmsState,
  saveCmsStateToDisk,
  resetModuleToDefaults,
  fetchAvailableImages,
  uploadImageToDisk,
  backupToGoogleDrive,
  type CmsModuleId,
  type CmsState,
  type CmsSlideDef,
  type CmsCardItem,
} from '../data/cmsStore';

type StudioTab = 'screen' | 'magazine' | 'capsules' | 'media' | 'piloto';

const MODULE_LIST: Array<{ id: CmsModuleId; shortTitle: string; badge: string; route: string }> = [
  { id: 'autor', shortTitle: 'URIEL MONTERO SEIJAS', badge: 'MÓDULO 01', route: '/' },
  { id: 'boke', shortTitle: 'BOKE NOIR', badge: 'MÓDULO 02', route: '/mapa' },
  { id: 'milvueltas', shortTitle: 'MIL VUELTAS', badge: 'MÓDULO 03', route: '/timeline' },
  { id: 'delirios', shortTitle: 'DELIRIOS CON MÉTODO', badge: 'MÓDULO 04', route: '/ensayos' },
];

const PAGE_TYPE_OPTIONS: Array<{ value: ReaderMediaType; label: string; icon: React.ReactNode }> = [
  { value: 'text', label: 'Texto Editorial', icon: <FileText size={13} /> },
  { value: 'image', label: 'Imagen / Galería', icon: <ImageIcon size={13} /> },
  { value: 'video', label: 'Vídeo / Storyboard', icon: <Film size={13} /> },
  { value: 'audio', label: 'Audio / Pista Sonora', icon: <Volume2 size={13} /> },
  { value: 'animation', label: 'Gráfico Animado', icon: <BarChart3 size={13} /> },
];

function createEmptySpreadPage(pageNumber: number): ReaderSpreadPage {
  return {
    id: `page-${Date.now()}-${pageNumber}`,
    pageNumber,
    chapterCode: `CAPÍTULO 0${pageNumber}`,
    title: 'NUEVA PÁGINA EDITORIAL',
    subtitle: 'Subtítulo de la página en el Reader',
    mediaType: 'text',
    readTime: '2 min',
    lead: 'Entradilla o frase inicial destacada de este pliego.',
    dropCap: true,
    paragraphs: [
      'Escribe aquí el primer párrafo de contenido. Puedes añadir tantos párrafos como necesites o cambiar el soporte multimedia de esta doble página a Imagen/Galería, Vídeo, Audio o Gráfico Animado.',
    ],
    highlightBox: {
      label: 'NOTA DE EXPEDIENTE',
      text: 'Cita o recuadro destacado al pie de la página.',
    },
  };
}

function createDefaultReaderIssue(
  id: string,
  title: string,
  subtitle: string,
  badge: string,
  coverImage: string,
  desc: string,
  skipCover: boolean
): ReaderIssue {
  return {
    id,
    issueNumber: badge,
    magazineHeader: 'URIEL MONTERO SEIJAS · EDICIÓN INTERACTIVA',
    dateLabel: 'ARCHIVO OFICIAL · COSTA DEL SOL',
    title,
    subtitle,
    coverImage,
    coverCaption: desc,
    coverHighlights: [title, subtitle],
    skipCover,
    editorNote: {
      title: 'NOTA DEL AUTOR',
      author: 'Uriel Montero Seijas',
      role: 'Escritor y Guionista',
      text: desc,
      sealText: 'EDICIÓN VERIFICADA',
    },
    pages: [createEmptySpreadPage(1), createEmptySpreadPage(2)],
  };
}

export default function Admin() {
  const [cmsState, setCmsState] = useState<CmsState>(() => getCmsState());
  const [activeModuleId, setActiveModuleId] = useState<CmsModuleId>('autor');
  const [activeSlideIdx, setActiveSlideIdx] = useState<number>(0);
  const [activeTab, setActiveTab] = useState<StudioTab>(() =>
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('tab') === 'piloto'
      ? 'piloto'
      : 'screen',
  );

  // Sub-selecciones para Revista y Cápsulas
  const [activeMagPageIdx, setActiveMagPageIdx] = useState<number>(0);
  const [activeCardIdx, setActiveCardIdx] = useState<number>(0);
  const [activeCapPageIdx, setActiveCapPageIdx] = useState<number>(0);

  // Estado de guardado y notificaciones
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isBackingUp, setIsBackingUp] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: 'success' | 'info' | 'error';
    text: string;
  } | null>(null);

  // Biblioteca de imágenes y selector modal
  const [images, setImages] = useState<string[]>([]);
  const [imageSearch, setImageSearch] = useState('');
  const [uploadSubfolder, setUploadSubfolder] = useState('autor-fama');
  const [isUploading, setIsUploading] = useState(false);
  const [imagePickerCallback, setImagePickerCallback] = useState<((url: string) => void) | null>(
    null
  );
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Previsualizador en vivo del Reader
  const [previewIssue, setPreviewIssue] = useState<ReaderIssue | null>(null);
  const [previewInitialSpread, setPreviewInitialSpread] = useState(0);

  useEffect(() => {
    fetchAvailableImages().then(setImages);
  }, []);

  const showToast = (text: string, type: 'success' | 'info' | 'error' = 'success') => {
    setStatusMessage({ text, type });
    setTimeout(() => {
      setStatusMessage((prev) => (prev?.text === text ? null : prev));
    }, 4500);
  };

  const currentModule = cmsState.modules[activeModuleId];
  const slides = currentModule.slides;
  const safeSlideIdx = activeSlideIdx >= slides.length ? 0 : activeSlideIdx;
  const currentSlide = slides[safeSlideIdx];

  // Revista asociada a la sección actual
  const currentMagazine: ReaderIssue = currentSlide
    ? currentModule.magazines[currentSlide.id] ||
      createDefaultReaderIssue(
        `mag-${currentSlide.id}`,
        currentSlide.rightRail.title || currentSlide.menuTitle,
        currentSlide.rightRail.subtitle || 'Revista Asociada',
        currentSlide.rightRail.eyebrow || 'EJEMPLAR',
        currentSlide.rightRail.image || currentSlide.bgImage,
        currentSlide.rightRail.desc || currentSlide.desc,
        false
      )
    : ({} as ReaderIssue);

  // Tarjeta CTA inferior seleccionada y su cápsula asociada
  const cards = currentSlide?.cards || [];
  const safeCardIdx = activeCardIdx >= cards.length ? 0 : activeCardIdx;
  const currentCard: CmsCardItem | undefined = cards[safeCardIdx];

  const currentCapsule: ReaderIssue = currentCard
    ? currentModule.capsules[currentCard.capsuleId] ||
      createDefaultReaderIssue(
        currentCard.capsuleId,
        currentCard.title,
        currentCard.desc,
        currentCard.tag,
        currentSlide?.bgImage || '/images/boke-noir-hero.webp',
        currentCard.desc,
        true
      )
    : ({} as ReaderIssue);

  // Helpers de actualización inmutable del estado CMS
  const updateModule = (updater: (mod: typeof currentModule) => typeof currentModule) => {
    setCmsState((prev) => {
      const updatedMod = updater(prev.modules[activeModuleId]);
      return {
        ...prev,
        modules: {
          ...prev.modules,
          [activeModuleId]: updatedMod,
        },
      };
    });
    setHasUnsavedChanges(true);
  };

  const updateCurrentSlide = (updater: (slide: CmsSlideDef) => CmsSlideDef) => {
    updateModule((mod) => {
      const nextSlides = mod.slides.map((s, idx) => (idx === safeSlideIdx ? updater(s) : s));
      return { ...mod, slides: nextSlides };
    });
  };

  const updateCurrentMagazine = (updater: (issue: ReaderIssue) => ReaderIssue) => {
    if (!currentSlide) return;
    updateModule((mod) => {
      const baseIssue = mod.magazines[currentSlide.id] || currentMagazine;
      const nextIssue = updater(baseIssue);
      return {
        ...mod,
        magazines: {
          ...mod.magazines,
          [currentSlide.id]: nextIssue,
        },
      };
    });
  };

  const updateCurrentCapsule = (updater: (issue: ReaderIssue) => ReaderIssue) => {
    if (!currentCard) return;
    updateModule((mod) => {
      const baseCap = mod.capsules[currentCard.capsuleId] || currentCapsule;
      const nextCap = updater(baseCap);
      return {
        ...mod,
        capsules: {
          ...mod.capsules,
          [currentCard.capsuleId]: nextCap,
        },
      };
    });
  };

  // Acciones de Secciones (Menú Desplegable)
  const handleAddSection = () => {
    const newIndexNum = slides.length + 1;
    const newId = `seccion-${Date.now().toString().slice(-4)}`;
    const capBaseId = `cap-${newId}`;

    const newSlide: CmsSlideDef = {
      id: newId,
      index: `0${newIndexNum} / 0${newIndexNum}`,
      menuTitle: `NUEVA SECCIÓN 0${newIndexNum}`,
      navSubtitle: 'Subtítulo del menú',
      separatorLabel: `${currentModule.label} · NUEVA SECCIÓN`,
      title: 'NUEVO TITULAR CENTRAL',
      subtitle: 'Escribe aquí el subtítulo dorado de esta pantalla.',
      desc: 'Escribe aquí el texto principal de la pantalla. Puedes modificar este contenido, cambiar la imagen de fondo, editar la revista derecha y configurar las cuatro cajas inferiores.',
      bgImage: '/images/boke-noir-hero.webp',
      rightRail: {
        eyebrow: `EJEMPLAR #0${newIndexNum}`,
        image: '/images/boke-noir-hero.webp',
        imageAlt: 'Portada de revista asociada',
        title: 'NUEVA REVISTA',
        subtitle: `Ejemplar #0${newIndexNum} · Dossier`,
        desc: 'Descripción breve de la revista asociada en la columna derecha.',
        ctaLabel: 'Abrir Revista Asociada',
      },
      cards: [
        {
          tag: '01. EXPEDIENTE I',
          title: 'CAJA DE ACCIÓN 1',
          desc: 'Descripción breve de la primera llamada a la acción.',
          capsuleId: `${capBaseId}-1`,
        },
        {
          tag: '02. EXPEDIENTE II',
          title: 'CAJA DE ACCIÓN 2',
          desc: 'Descripción breve de la segunda llamada a la acción.',
          capsuleId: `${capBaseId}-2`,
        },
        {
          tag: '03. EXPEDIENTE III',
          title: 'CAJA DE ACCIÓN 3',
          desc: 'Descripción breve de la tercera llamada a la acción.',
          capsuleId: `${capBaseId}-3`,
        },
        {
          tag: '04. EXPEDIENTE IV',
          title: 'CAJA DE ACCIÓN 4',
          desc: 'Descripción breve de la cuarta llamada a la acción.',
          capsuleId: `${capBaseId}-4`,
        },
      ],
    };

    const newMag = createDefaultReaderIssue(
      `mag-${newId}`,
      'NUEVA REVISTA ASOCIADA',
      'Dossier Interactivo · Edición Especial',
      `EJEMPLAR #0${newIndexNum}`,
      '/images/boke-noir-hero.webp',
      'Nota editorial de apertura.',
      false
    );

    updateModule((mod) => {
      const nextSlides = [...mod.slides, newSlide].map((s, idx, arr) => ({
        ...s,
        index: `${String(idx + 1).padStart(2, '0')} / ${String(arr.length).padStart(2, '0')}`,
      }));
      const nextCapsules = { ...mod.capsules };
      newSlide.cards.forEach((c) => {
        nextCapsules[c.capsuleId] = createDefaultReaderIssue(
          c.capsuleId,
          c.title,
          c.desc,
          c.tag,
          newSlide.bgImage,
          c.desc,
          true
        );
      });
      return {
        ...mod,
        slides: nextSlides,
        magazines: { ...mod.magazines, [newId]: newMag },
        capsules: nextCapsules,
      };
    });

    setActiveSlideIdx(slides.length);
    showToast('Nueva sección añadida al menú desplegable.', 'info');
  };

  const handleMoveSection = (idx: number, direction: -1 | 1) => {
    const targetIdx = idx + direction;
    if (targetIdx < 0 || targetIdx >= slides.length) return;
    updateModule((mod) => {
      const cloned = [...mod.slides];
      const [moved] = cloned.splice(idx, 1);
      cloned.splice(targetIdx, 0, moved);
      const reindexed = cloned.map((s, i, arr) => ({
        ...s,
        index: `${String(i + 1).padStart(2, '0')} / ${String(arr.length).padStart(2, '0')}`,
      }));
      return { ...mod, slides: reindexed };
    });
    setActiveSlideIdx(targetIdx);
  };

  const handleDeleteSection = (idx: number) => {
    if (slides.length <= 1) {
      showToast('Cada módulo debe tener al menos una sección activa.', 'error');
      return;
    }
    const target = slides[idx];
    if (!window.confirm(`¿Seguro que quieres eliminar la sección "${target.menuTitle}"?`)) {
      return;
    }
    updateModule((mod) => {
      const filtered = mod.slides
        .filter((_, i) => i !== idx)
        .map((s, i, arr) => ({
          ...s,
          index: `${String(i + 1).padStart(2, '0')} / ${String(arr.length).padStart(2, '0')}`,
        }));
      return { ...mod, slides: filtered };
    });
    setActiveSlideIdx(Math.max(0, idx - 1));
    showToast(`Sección "${target.menuTitle}" eliminada.`, 'info');
  };

  // Guardar en disco local
  const handleSaveToDisk = async () => {
    setIsSaving(true);
    try {
      const res = await saveCmsStateToDisk(cmsState);
      setHasUnsavedChanges(!res.savedToDisk);
      showToast(res.message, res.savedToDisk ? 'success' : 'error');
    } catch {
      showToast('Error al guardar los cambios.', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  // Sincronizar con Google Drive
  const handleBackupDrive = async () => {
    setIsBackingUp(true);
    try {
      if (hasUnsavedChanges) {
        const saved = await saveCmsStateToDisk(cmsState);
        if (!saved.savedToDisk) {
          showToast(saved.message, 'error');
          return;
        }
        setHasUnsavedChanges(false);
      }
      const res = await backupToGoogleDrive();
      showToast(res.message, res.ok ? 'success' : 'error');
    } finally {
      setIsBackingUp(false);
    }
  };

  // Restaurar módulo por defecto
  const handleResetModule = async () => {
    if (
      !window.confirm(
        `¿Restaurar todo el módulo "${currentModule.label}" a sus textos e imágenes originales?`
      )
    ) {
      return;
    }
    const nextState = await resetModuleToDefaults(activeModuleId);
    setCmsState(nextState);
    setHasUnsavedChanges(false);
    showToast(`Módulo "${currentModule.label}" restaurado al original.`, 'info');
  };

  // Subida de archivos de imagen
  const handleFileUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    onUploaded?: (url: string) => void
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsUploading(true);
    try {
      const res = await uploadImageToDisk(file, uploadSubfolder);
      if (res.ok) {
        const updatedList = await fetchAvailableImages();
        setImages(updatedList.includes(res.url) ? updatedList : [res.url, ...updatedList]);
        showToast(res.message, 'success');
        if (onUploaded) onUploaded(res.url);
      }
    } catch {
      showToast('No se pudo subir la imagen.', 'error');
    } finally {
      setIsUploading(false);
      if (e.target) e.target.value = '';
    }
  };

  const filteredImages = images.filter((img) =>
    img.toLowerCase().includes(imageSearch.toLowerCase())
  );

  // Renderizador reutilizable para editar una ReaderSpreadPage (tanto de Revista como de Cápsula)
  const renderPageEditor = (
    page: ReaderSpreadPage,
    onChangePage: (nextPage: ReaderSpreadPage) => void,
    isCapsule: boolean
  ) => {
    const paragraphsText = (page.paragraphs || []).join('\n\n');
    const primaryImgSrc =
      page.primaryImage?.src || page.gallery?.[0]?.src || '/images/boke-noir-hero.webp';
    const primaryImgCaption = page.primaryImage?.caption || page.gallery?.[0]?.caption || '';

    return (
      <div className="space-y-4 bg-[#0a0a0c]/90 border border-white/10 rounded-xl p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-white/10">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded bg-gold/15 border border-gold/40 font-mono text-xs text-gold font-bold">
              {isCapsule
                ? `PLIEGO / CAPÍTULO ${page.pageNumber}`
                : `PÁGINA ${page.pageNumber}`}
            </span>
            <span className="font-mono text-[11px] text-white/50">
              Soporte multimedia en el Reader
            </span>
          </div>

          {/* Selector de tipo multimedia de la página */}
          <div className="flex flex-wrap items-center gap-1.5">
            {PAGE_TYPE_OPTIONS.map((opt) => {
              const active = page.mediaType === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => onChangePage({ ...page, mediaType: opt.value })}
                  className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg font-mono text-[11px] transition-all cursor-pointer ${
                    active
                      ? 'bg-cyan text-black font-bold shadow-[0_0_12px_rgba(0,229,255,0.4)]'
                      : 'bg-white/5 text-white/70 hover:bg-white/10 hover:text-white border border-white/10'
                  }`}
                >
                  {opt.icon}
                  <span>{opt.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Campos comunes del pliego */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block font-mono text-[10px] uppercase tracking-wider text-gold mb-1">
              Código de Capítulo (Chapter Code)
            </label>
            <input
              type="text"
              value={page.chapterCode || ''}
              onChange={(e) => onChangePage({ ...page, chapterCode: e.target.value })}
              className="w-full bg-black/70 border border-white/15 rounded-lg px-3 py-2 text-xs font-mono text-white focus:border-cyan focus:outline-none"
            />
          </div>
          <div>
            <label className="block font-mono text-[10px] uppercase tracking-wider text-gold mb-1">
              Título del Pliego / Página
            </label>
            <input
              type="text"
              value={page.title || ''}
              onChange={(e) => onChangePage({ ...page, title: e.target.value })}
              className="w-full bg-black/70 border border-white/15 rounded-lg px-3 py-2 text-sm font-heading font-bold text-white focus:border-cyan focus:outline-none"
            />
          </div>
          <div>
            <label className="block font-mono text-[10px] uppercase tracking-wider text-gold mb-1">
              Subtítulo de Página
            </label>
            <input
              type="text"
              value={page.subtitle || ''}
              onChange={(e) => onChangePage({ ...page, subtitle: e.target.value })}
              className="w-full bg-black/70 border border-white/15 rounded-lg px-3 py-2 text-xs text-white/90 focus:border-cyan focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block font-mono text-[10px] uppercase tracking-wider text-gold mb-1">
            Entradilla Destacada (Lead)
          </label>
          <input
            type="text"
            value={page.lead || ''}
            onChange={(e) => onChangePage({ ...page, lead: e.target.value })}
            className="w-full bg-black/70 border border-white/15 rounded-lg px-3 py-2 text-xs text-gold/90 focus:border-cyan focus:outline-none"
          />
        </div>

        <div>
          <div className="flex items-center justify-between mb-1">
            <label className="font-mono text-[10px] uppercase tracking-wider text-gold">
              Párrafos de Texto (separa cada párrafo con una línea en blanco)
            </label>
            <span className="font-mono text-[10px] text-white/40">
              {(page.paragraphs || []).length} párrafo(s)
            </span>
          </div>
          <textarea
            rows={6}
            value={paragraphsText}
            onChange={(e) => {
              const parts = e.target.value
                .split(/\n\s*\n/)
                .map((p) => p.trim())
                .filter(Boolean);
              onChangePage({ ...page, paragraphs: parts });
            }}
            placeholder="Escribe los párrafos separados por una línea en blanco..."
            className="w-full bg-black/70 border border-white/15 rounded-lg p-3 text-xs sm:text-sm text-[#e6edf3] font-body leading-relaxed focus:border-cyan focus:outline-none"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block font-mono text-[10px] uppercase tracking-wider text-gold mb-1">
              Etiqueta del Recuadro Destacado (Highlight Box)
            </label>
            <input
              type="text"
              value={page.highlightBox?.label || ''}
              onChange={(e) =>
                onChangePage({
                  ...page,
                  highlightBox: {
                    label: e.target.value,
                    text: page.highlightBox?.text || '',
                  },
                })
              }
              placeholder="CLAVE EDITORIAL"
              className="w-full bg-black/70 border border-white/15 rounded-lg px-3 py-2 text-xs font-mono text-gold focus:border-cyan focus:outline-none"
            />
          </div>
          <div>
            <label className="block font-mono text-[10px] uppercase tracking-wider text-gold mb-1">
              Texto del Recuadro / Cita Destacada
            </label>
            <input
              type="text"
              value={page.highlightBox?.text || ''}
              onChange={(e) =>
                onChangePage({
                  ...page,
                  highlightBox: {
                    label: page.highlightBox?.label || 'NOTA DE AUTOR',
                    text: e.target.value,
                  },
                })
              }
              placeholder="«Una frase con colmillo...»"
              className="w-full bg-black/70 border border-white/15 rounded-lg px-3 py-2 text-xs text-white/90 italic focus:border-cyan focus:outline-none"
            />
          </div>
        </div>

        {/* CONTROLES ESPECÍFICOS SEGÚN TIPO DE PÁGINA */}
        {page.mediaType === 'image' && (
          <div className="pt-3 border-t border-white/10 space-y-4">
            <div className="flex items-center justify-between">
              <h5 className="font-mono text-xs uppercase tracking-wider text-cyan font-bold flex items-center gap-2">
                <ImageIcon size={14} /> Imagen Principal y Galería Ampliable
              </h5>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-[160px_1fr] gap-4 items-start bg-black/40 p-3 rounded-lg border border-white/10">
              <div className="aspect-[4/3] rounded-lg overflow-hidden border border-white/15 bg-black">
                <img src={primaryImgSrc} alt="" className="w-full h-full object-cover" />
              </div>
              <div className="space-y-2.5">
                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-wider text-white/70 mb-1">
                    Ruta de la Imagen Principal
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={primaryImgSrc}
                      onChange={(e) =>
                        onChangePage({
                          ...page,
                          primaryImage: {
                            src: e.target.value,
                            tag: page.primaryImage?.tag || 'EVIDENCIA VISUAL',
                            caption: primaryImgCaption,
                          },
                        })
                      }
                      className="flex-1 bg-black/70 border border-white/15 rounded-lg px-3 py-1.5 text-xs font-mono text-cyan"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setImagePickerCallback(() => (url: string) =>
                          onChangePage({
                            ...page,
                            primaryImage: {
                              src: url,
                              tag: page.primaryImage?.tag || 'EVIDENCIA VISUAL',
                              caption: primaryImgCaption,
                            },
                          })
                        )
                      }
                      className="px-3 py-1.5 rounded-lg bg-cyan/15 border border-cyan/40 text-cyan font-mono text-xs hover:bg-cyan hover:text-black transition-all cursor-pointer"
                    >
                      Elegir Foto
                    </button>
                  </div>
                </div>
                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-wider text-white/70 mb-1">
                    Pie de Foto Principal (Caption)
                  </label>
                  <input
                    type="text"
                    value={primaryImgCaption}
                    onChange={(e) =>
                      onChangePage({
                        ...page,
                        primaryImage: {
                          src: primaryImgSrc,
                          tag: page.primaryImage?.tag || 'EVIDENCIA VISUAL',
                          caption: e.target.value,
                        },
                      })
                    }
                    className="w-full bg-black/70 border border-white/15 rounded-lg px-3 py-1.5 text-xs text-white"
                  />
                </div>
              </div>
            </div>

            {/* Galería de imágenes */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-wider text-gold font-bold">
                  Fotos de la Galería ({(page.gallery || []).length})
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setImagePickerCallback(() => (url: string) => {
                      const nextGallery = [
                        ...(page.gallery || []),
                        {
                          src: url,
                          tag: 'ARCHIVO VISUAL',
                          caption: 'Descripción de la imagen en la galería.',
                        },
                      ];
                      onChangePage({
                        ...page,
                        primaryImage: page.primaryImage || {
                          src: url,
                          tag: 'ARCHIVO VISUAL',
                          caption: 'Descripción de la imagen.',
                        },
                        gallery: nextGallery,
                      });
                    })
                  }
                  className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-gold/15 border border-gold/40 text-gold font-mono text-[11px] hover:bg-gold hover:text-black transition-all cursor-pointer"
                >
                  <Plus size={13} /> Añadir Foto a la Galería
                </button>
              </div>

              {(page.gallery || []).length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {(page.gallery || []).map((item, gIdx) => (
                    <div
                      key={gIdx}
                      className="flex gap-2.5 bg-black/60 border border-white/10 rounded-lg p-2.5 items-start"
                    >
                      <img
                        src={item.src}
                        alt=""
                        onClick={() =>
                          setImagePickerCallback(() => (url: string) => {
                            const nextGallery = (page.gallery || []).map((g, i) =>
                              i === gIdx ? { ...g, src: url } : g
                            );
                            onChangePage({ ...page, gallery: nextGallery });
                          })
                        }
                        title="Haz clic para cambiar imagen"
                        className="w-16 h-16 rounded object-cover border border-white/15 shrink-0 cursor-pointer hover:border-cyan"
                      />
                      <div className="flex-1 min-w-0 space-y-1.5">
                        <input
                          type="text"
                          value={item.tag}
                          onChange={(e) => {
                            const nextGallery = (page.gallery || []).map((g, i) =>
                              i === gIdx ? { ...g, tag: e.target.value } : g
                            );
                            onChangePage({ ...page, gallery: nextGallery });
                          }}
                          placeholder="Etiqueta"
                          className="w-full bg-black/80 border border-white/10 rounded px-2 py-1 text-[10px] font-mono text-gold"
                        />
                        <input
                          type="text"
                          value={item.caption}
                          onChange={(e) => {
                            const nextGallery = (page.gallery || []).map((g, i) =>
                              i === gIdx ? { ...g, caption: e.target.value } : g
                            );
                            onChangePage({ ...page, gallery: nextGallery });
                          }}
                          placeholder="Pie de foto"
                          className="w-full bg-black/80 border border-white/10 rounded px-2 py-1 text-[11px] text-white"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          const nextGallery = (page.gallery || []).filter((_, i) => i !== gIdx);
                          onChangePage({ ...page, gallery: nextGallery });
                        }}
                        className="text-white/40 hover:text-red-400 p-1 cursor-pointer"
                        title="Quitar de la galería"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {page.mediaType === 'video' && (
          <div className="pt-3 border-t border-white/10 space-y-3">
            <h5 className="font-mono text-xs uppercase tracking-wider text-cyan font-bold flex items-center gap-2">
              <Film size={14} /> Configuración de Vídeo / Storyboard Animado
            </h5>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div>
                <label className="block font-mono text-[10px] uppercase text-white/70 mb-1">
                  Título del Clip
                </label>
                <input
                  type="text"
                  value={page.video?.title || ''}
                  onChange={(e) =>
                    onChangePage({
                      ...page,
                      video: {
                        title: e.target.value,
                        subtitle: page.video?.subtitle || 'Secuencia de dirección',
                        durationLabel: page.video?.durationLabel || '01:15',
                        videoUrl: page.video?.videoUrl,
                        frames: page.video?.frames || [],
                      },
                    })
                  }
                  className="w-full bg-black/70 border border-white/15 rounded-lg px-3 py-1.5 text-xs text-white"
                />
              </div>
              <div>
                <label className="block font-mono text-[10px] uppercase text-white/70 mb-1">
                  Duración (ej. 01:15)
                </label>
                <input
                  type="text"
                  value={page.video?.durationLabel || ''}
                  onChange={(e) =>
                    onChangePage({
                      ...page,
                      video: {
                        title: page.video?.title || 'Clip de Vídeo',
                        subtitle: page.video?.subtitle || 'Secuencia',
                        durationLabel: e.target.value,
                        videoUrl: page.video?.videoUrl,
                        frames: page.video?.frames || [],
                      },
                    })
                  }
                  className="w-full bg-black/70 border border-white/15 rounded-lg px-3 py-1.5 text-xs font-mono text-cyan"
                />
              </div>
              <div>
                <label className="block font-mono text-[10px] uppercase text-white/70 mb-1">
                  Archivo MP4/WebM (Opcional)
                </label>
                <input
                  type="text"
                  value={page.video?.videoUrl || ''}
                  onChange={(e) =>
                    onChangePage({
                      ...page,
                      video: {
                        title: page.video?.title || 'Clip de Vídeo',
                        subtitle: page.video?.subtitle || 'Secuencia',
                        durationLabel: page.video?.durationLabel || '01:15',
                        videoUrl: e.target.value || undefined,
                        frames: page.video?.frames || [],
                      },
                    })
                  }
                  placeholder="/videos/clip.mp4 (o vacío para Storyboard)"
                  className="w-full bg-black/70 border border-white/15 rounded-lg px-3 py-1.5 text-xs font-mono text-white"
                />
              </div>
            </div>
          </div>
        )}

        {page.mediaType === 'audio' && (
          <div className="pt-3 border-t border-white/10 space-y-3">
            <h5 className="font-mono text-xs uppercase tracking-wider text-cyan font-bold flex items-center gap-2">
              <Volume2 size={14} /> Configuración de Pista Sonora / Audio
            </h5>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div>
                <label className="block font-mono text-[10px] uppercase text-white/70 mb-1">
                  Título de la Pista de Audio
                </label>
                <input
                  type="text"
                  value={page.audio?.title || ''}
                  onChange={(e) =>
                    onChangePage({
                      ...page,
                      audio: {
                        title: e.target.value,
                        subtitle: page.audio?.subtitle || 'Archivo Sonoro',
                        durationLabel: page.audio?.durationLabel || '00:52',
                        durationSeconds: page.audio?.durationSeconds || 52,
                        src: page.audio?.src,
                        transcript: page.audio?.transcript || [],
                      },
                    })
                  }
                  className="w-full bg-black/70 border border-white/15 rounded-lg px-3 py-1.5 text-xs text-white"
                />
              </div>
              <div>
                <label className="block font-mono text-[10px] uppercase text-white/70 mb-1">
                  Subtítulo Sonoro
                </label>
                <input
                  type="text"
                  value={page.audio?.subtitle || ''}
                  onChange={(e) =>
                    onChangePage({
                      ...page,
                      audio: {
                        title: page.audio?.title || 'Pista Sonora',
                        subtitle: e.target.value,
                        durationLabel: page.audio?.durationLabel || '00:52',
                        durationSeconds: page.audio?.durationSeconds || 52,
                        src: page.audio?.src,
                        transcript: page.audio?.transcript || [],
                      },
                    })
                  }
                  className="w-full bg-black/70 border border-white/15 rounded-lg px-3 py-1.5 text-xs text-white/80"
                />
              </div>
              <div>
                <label className="block font-mono text-[10px] uppercase text-white/70 mb-1">
                  Duración (ej. 00:52)
                </label>
                <input
                  type="text"
                  value={page.audio?.durationLabel || ''}
                  onChange={(e) =>
                    onChangePage({
                      ...page,
                      audio: {
                        title: page.audio?.title || 'Pista Sonora',
                        subtitle: page.audio?.subtitle || 'Archivo Sonoro',
                        durationLabel: e.target.value,
                        durationSeconds: page.audio?.durationSeconds || 52,
                        src: page.audio?.src,
                        transcript: page.audio?.transcript || [],
                      },
                    })
                  }
                  className="w-full bg-black/70 border border-white/15 rounded-lg px-3 py-1.5 text-xs font-mono text-cyan"
                />
              </div>
            </div>
          </div>
        )}

        {page.mediaType === 'animation' && (
          <div className="pt-3 border-t border-white/10 space-y-3">
            <div className="flex items-center justify-between">
              <h5 className="font-mono text-xs uppercase tracking-wider text-cyan font-bold flex items-center gap-2">
                <BarChart3 size={14} /> Barras del Gráfico Comparativo
              </h5>
              <button
                type="button"
                onClick={() => {
                  const baseAnim = page.animation || {
                    kicker: ' TELEMETRÍA NARRATIVA',
                    title: 'GRÁFICO COMPARATIVO',
                    bars: [],
                    comparison: {
                      leftTitle: 'ANTES',
                      leftItems: ['Punto 1'],
                      rightTitle: 'AHORA',
                      rightItems: ['Punto 1'],
                    },
                    stampText: 'VERIFICADO',
                  };
                  onChangePage({
                    ...page,
                    animation: {
                      ...baseAnim,
                      bars: [
                        ...baseAnim.bars,
                        { label: 'NUEVO INDICADOR', value: 85, note: 'Nota explicativa', tone: 'cyan' },
                      ],
                    },
                  });
                }}
                className="px-2.5 py-1 rounded bg-cyan/15 border border-cyan/40 text-cyan font-mono text-[10px] cursor-pointer"
              >
                + Añadir Barra
              </button>
            </div>
            <div className="space-y-2">
              {(page.animation?.bars || []).map((bar, bIdx) => (
                <div
                  key={bIdx}
                  className="grid grid-cols-1 sm:grid-cols-[1fr_80px_1fr_auto] gap-2 items-center bg-black/50 p-2 rounded border border-white/10"
                >
                  <input
                    type="text"
                    value={bar.label}
                    onChange={(e) => {
                      if (!page.animation) return;
                      const nextBars = page.animation.bars.map((item, i) =>
                        i === bIdx ? { ...item, label: e.target.value } : item
                      );
                      onChangePage({ ...page, animation: { ...page.animation, bars: nextBars } });
                    }}
                    placeholder="Etiqueta"
                    className="bg-black/80 border border-white/10 rounded px-2 py-1 text-xs text-white"
                  />
                  <input
                    type="number"
                    min={0}
                    max={100}
                    value={bar.value}
                    onChange={(e) => {
                      if (!page.animation) return;
                      const nextBars = page.animation.bars.map((item, i) =>
                        i === bIdx ? { ...item, value: Number(e.target.value) } : item
                      );
                      onChangePage({ ...page, animation: { ...page.animation, bars: nextBars } });
                    }}
                    title="Porcentaje (%)"
                    className="bg-black/80 border border-white/10 rounded px-2 py-1 text-xs font-mono text-cyan"
                  />
                  <input
                    type="text"
                    value={bar.note}
                    onChange={(e) => {
                      if (!page.animation) return;
                      const nextBars = page.animation.bars.map((item, i) =>
                        i === bIdx ? { ...item, note: e.target.value } : item
                      );
                      onChangePage({ ...page, animation: { ...page.animation, bars: nextBars } });
                    }}
                    placeholder="Nota"
                    className="bg-black/80 border border-white/10 rounded px-2 py-1 text-xs text-gold"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (!page.animation) return;
                      const nextBars = page.animation.bars.filter((_, i) => i !== bIdx);
                      onChangePage({ ...page, animation: { ...page.animation, bars: nextBars } });
                    }}
                    className="text-white/40 hover:text-red-400 p-1 cursor-pointer"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#070709] text-[#e6edf3] pt-16 sm:pt-[72px] pb-16">
      {/* BARRA DE HERRAMIENTAS DEL ESTUDIO CMS */}
      <div className="sticky top-16 sm:top-[72px] z-40 bg-[#0d0e12]/95 backdrop-blur-xl border-b border-cyan/25 shadow-[0_8px_30px_rgba(0,0,0,0.7)]">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          {/* Izquierda: Identidad del Estudio + Selector de los 4 Módulos */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-2 pr-3 mr-1 border-r border-white/10">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan shadow-[0_0_10px_#00e5ff] animate-pulse" />
              <div>
                <span className="font-heading text-xs sm:text-sm font-bold tracking-wider uppercase text-white block leading-none">
                  ESTUDIO EDITORIAL LOCAL
                </span>
                <span className="font-mono text-[9px] uppercase tracking-widest text-cyan">
                  CMS · Disco Local Activo
                </span>
              </div>
            </div>

            {MODULE_LIST.map((mod) => {
              const active = mod.id === activeModuleId;
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => {
                    setActiveModuleId(mod.id);
                    setActiveSlideIdx(0);
                    setActiveCardIdx(0);
                    setActiveMagPageIdx(0);
                    setActiveCapPageIdx(0);
                  }}
                  className={`px-3 py-1.5 rounded-lg font-heading text-xs uppercase tracking-wider transition-all cursor-pointer ${
                    active
                      ? 'bg-gold text-black font-bold shadow-[0_0_15px_rgba(212,175,55,0.4)]'
                      : 'bg-white/5 text-white/75 hover:bg-white/10 hover:text-white border border-white/10'
                  }`}
                >
                  {mod.shortTitle}
                </button>
              );
            })}
          </div>

          {/* Derecha: Acciones de Guardado, Copia en Drive y Vista Pública */}
          <div className="flex flex-wrap items-center gap-2">
            <Link
              to={currentModule.route}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/15 font-mono text-xs text-white/90 transition-all"
            >
              <ExternalLink size={13} className="text-cyan" />
              <span>Ver Pantalla</span>
            </Link>

            <button
              type="button"
              onClick={handleResetModule}
              title="Restaurar este módulo a los valores de fábrica"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-red-500/20 border border-white/10 hover:border-red-500/40 font-mono text-xs text-white/70 hover:text-red-300 transition-all cursor-pointer"
            >
              <RotateCcw size={13} />
              <span className="hidden xl:inline">Restaurar</span>
            </button>

            <button
              type="button"
              onClick={handleBackupDrive}
              disabled={isBackingUp}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gold/15 hover:bg-gold/25 border border-gold/40 font-mono text-xs text-gold transition-all cursor-pointer disabled:opacity-50"
            >
              <HardDriveDownload size={14} />
              <span>{isBackingUp ? 'Sincronizando Drive...' : 'Copia a Google Drive'}</span>
            </button>

            <button
              type="button"
              onClick={handleSaveToDisk}
              disabled={isSaving}
              className={`flex items-center gap-2 px-4 py-1.5 rounded-lg font-heading text-xs uppercase tracking-wider font-bold transition-all cursor-pointer ${
                hasUnsavedChanges
                  ? 'bg-cyan text-black shadow-[0_0_20px_rgba(0,229,255,0.5)] hover:bg-white'
                  : 'bg-cyan/20 text-cyan border border-cyan/40 hover:bg-cyan hover:text-black'
              }`}
            >
              <Save size={14} />
              <span>
                {isSaving
                  ? 'Guardando...'
                  : hasUnsavedChanges
                    ? 'Guardar Cambios en Disco *'
                    : 'Guardado en Disco'}
              </span>
            </button>
          </div>
        </div>

        {/* Toast de notificación */}
        {statusMessage && (
          <div className="bg-black/90 border-t border-cyan/30 px-6 py-2 flex items-center justify-between text-xs font-mono">
            <div className="flex items-center gap-2">
              {statusMessage.type === 'error' ? (
                <AlertCircle size={14} className="text-red-400" />
              ) : (
                <CheckCircle2 size={14} className="text-cyan" />
              )}
              <span className={statusMessage.type === 'error' ? 'text-red-300' : 'text-cyan'}>
                {statusMessage.text}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setStatusMessage(null)}
              className="text-white/50 hover:text-white cursor-pointer"
            >
              <X size={13} />
            </button>
          </div>
        )}
      </div>

      {/* CUERPO PRINCIPAL DEL ESTUDIO: SIDEBAR DE SECCIONES + ÁREA DE EDICIÓN */}
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 pt-6 grid grid-cols-1 lg:grid-cols-[290px_1fr] gap-6 items-start">
        {/* ===================================================================
            COLUMNA IZQUIERDA: GESTOR DEL MENÚ DESPLEGABLE (SECCIONES)
            =================================================================== */}
        <aside className="bg-[#0d0e12] border border-white/10 rounded-2xl p-4 space-y-4 sticky top-36">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-widest text-gold block">
                MENÚ DESPLEGABLE IZQUIERDO
              </span>
              <h3 className="font-heading text-sm uppercase tracking-wider text-white font-bold">
                Secciones ({slides.length})
              </h3>
            </div>
            <button
              type="button"
              onClick={handleAddSection}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-cyan/15 hover:bg-cyan hover:text-black border border-cyan/40 text-cyan font-mono text-[11px] font-bold transition-all cursor-pointer"
            >
              <Plus size={13} /> Añadir
            </button>
          </div>

          <div className="space-y-2">
            {slides.map((slide, idx) => {
              const isSelected = idx === safeSlideIdx;
              return (
                <div
                  key={slide.id}
                  onClick={() => {
                    setActiveSlideIdx(idx);
                    setActiveCardIdx(0);
                    setActiveMagPageIdx(0);
                    setActiveCapPageIdx(0);
                  }}
                  className={`group rounded-xl p-3 border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-cyan/10 border-cyan shadow-[0_0_15px_rgba(0,229,255,0.15)]'
                      : 'bg-black/50 border-white/10 hover:border-white/25'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-gold font-bold">
                      {slide.index}
                    </span>
                    <div
                      className="flex items-center gap-1 opacity-70 group-hover:opacity-100"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <button
                        type="button"
                        onClick={() => handleMoveSection(idx, -1)}
                        disabled={idx === 0}
                        title="Subir sección"
                        className="p-1 rounded hover:bg-white/10 disabled:opacity-25 cursor-pointer"
                      >
                        <ArrowUp size={12} />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleMoveSection(idx, 1)}
                        disabled={idx === slides.length - 1}
                        title="Bajar sección"
                        className="p-1 rounded hover:bg-white/10 disabled:opacity-25 cursor-pointer"
                      >
                        <ArrowDown size={12} />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteSection(idx)}
                        title="Eliminar sección"
                        className="p-1 rounded hover:bg-red-500/20 text-white/50 hover:text-red-400 cursor-pointer"
                      >
                        <Trash2 size={12} />
                      </button>
                    </div>
                  </div>
                  <div className="font-heading text-xs sm:text-sm font-bold uppercase tracking-wide text-white mt-1 truncate">
                    {slide.menuTitle}
                  </div>
                  <div className="font-body text-[11px] text-white/55 truncate">
                    {slide.navSubtitle}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="pt-2 border-t border-white/10 text-[11px] text-white/50 font-body leading-relaxed">
            Selecciona cualquier sección para editar su pantalla central, su revista derecha o sus
            4 cajas inferiores.
          </div>
        </aside>

        {/* ===================================================================
            ZONA CENTRAL: 4 PESTAÑAS DE EDICIÓN VISUAL
            =================================================================== */}
        <section className="space-y-5 min-w-0">
          {/* Selector de las 4 pestañas de trabajo */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 bg-[#0d0e12] p-2 rounded-2xl border border-white/10">
            <button
              type="button"
              onClick={() => setActiveTab('screen')}
              className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl font-heading text-xs uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === 'screen'
                  ? 'bg-cyan text-black font-bold shadow-[0_0_15px_rgba(0,229,255,0.35)]'
                  : 'text-white/75 hover:bg-white/5 hover:text-white'
              }`}
            >
              <Layout size={15} />
              <span>1. Pantalla Principal</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('magazine')}
              className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl font-heading text-xs uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === 'magazine'
                  ? 'bg-cyan text-black font-bold shadow-[0_0_15px_rgba(0,229,255,0.35)]'
                  : 'text-white/75 hover:bg-white/5 hover:text-white'
              }`}
            >
              <BookOpen size={15} />
              <span>2. Revista Derecha</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('capsules')}
              className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl font-heading text-xs uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === 'capsules'
                  ? 'bg-cyan text-black font-bold shadow-[0_0_15px_rgba(0,229,255,0.35)]'
                  : 'text-white/75 hover:bg-white/5 hover:text-white'
              }`}
            >
              <Layers size={15} />
              <span>3. Las 4 Cajas (CTAs)</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('media')}
              className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl font-heading text-xs uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === 'media'
                  ? 'bg-cyan text-black font-bold shadow-[0_0_15px_rgba(0,229,255,0.35)]'
                  : 'text-white/75 hover:bg-white/5 hover:text-white'
              }`}
            >
              <ImageIcon size={15} />
              <span>4. Biblioteca Fotos</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('piloto')}
              className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl font-heading text-xs uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === 'piloto'
                  ? 'bg-cyan text-black font-bold shadow-[0_0_15px_rgba(0,229,255,0.35)]'
                  : 'text-white/75 hover:bg-white/5 hover:text-white'
              }`}
            >
              <Rocket size={15} />
              <span>5. Piloto & Prometheus</span>
            </button>
          </div>

          {/* -----------------------------------------------------------------
              PESTAÑA 1: PANTALLA PRINCIPAL Y OPCIÓN DE MENÚ
              ----------------------------------------------------------------- */}
          {activeTab === 'screen' && currentSlide && (
            <div className="bg-[#0d0e12] border border-white/10 rounded-2xl p-5 sm:p-6 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-cyan">
                    EDITANDO SECCIÓN {currentSlide.index} DE {currentModule.label}
                  </span>
                  <h2 className="font-heading text-lg sm:text-xl uppercase tracking-wide text-white font-bold">
                    Textos Principales, Menú y Fondo de Pantalla
                  </h2>
                </div>
                <Link
                  to={currentModule.route}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan/15 border border-cyan/40 text-cyan font-mono text-xs hover:bg-cyan hover:text-black transition-all"
                >
                  <Eye size={14} /> Ver en Vivo ({currentModule.route})
                </Link>
              </div>

              {/* Previsualización rápida en miniatura */}
              <div className="relative rounded-xl overflow-hidden border border-gold/30 bg-[#0a0a0c] p-5 text-center">
                <img
                  src={currentSlide.bgImage}
                  alt=""
                  className="absolute inset-0 w-full h-full object-cover opacity-25 pointer-events-none"
                />
                <div className="relative z-10 max-w-2xl mx-auto space-y-2">
                  <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-gold border-b border-gold/20 pb-1.5">
                    {currentSlide.separatorLabel}
                  </div>
                  <div className="font-heading text-2xl sm:text-3xl font-bold uppercase tracking-wider text-white pt-1">
                    {currentSlide.title}
                  </div>
                  <div className="font-body text-sm text-gold font-medium">
                    {currentSlide.subtitle}
                  </div>
                  <p className="font-body text-xs text-white/80 leading-relaxed">
                    {currentSlide.desc}
                  </p>
                </div>
              </div>

              {/* Formulario de Menú y Barra Superior */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-wider text-gold mb-1">
                    Título en el Menú Izquierdo
                  </label>
                  <input
                    type="text"
                    value={currentSlide.menuTitle}
                    onChange={(e) =>
                      updateCurrentSlide((s) => ({ ...s, menuTitle: e.target.value }))
                    }
                    className="w-full bg-black/70 border border-white/15 rounded-lg px-3 py-2 text-sm font-heading font-bold text-white focus:border-cyan focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-wider text-gold mb-1">
                    Subtítulo en el Menú Izquierdo
                  </label>
                  <input
                    type="text"
                    value={currentSlide.navSubtitle}
                    onChange={(e) =>
                      updateCurrentSlide((s) => ({ ...s, navSubtitle: e.target.value }))
                    }
                    className="w-full bg-black/70 border border-white/15 rounded-lg px-3 py-2 text-xs text-white/90 focus:border-cyan focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-wider text-gold mb-1">
                    Barra Separadora Dorada Superior
                  </label>
                  <input
                    type="text"
                    value={currentSlide.separatorLabel}
                    onChange={(e) =>
                      updateCurrentSlide((s) => ({ ...s, separatorLabel: e.target.value }))
                    }
                    className="w-full bg-black/70 border border-white/15 rounded-lg px-3 py-2 text-xs font-mono text-gold focus:border-cyan focus:outline-none"
                  />
                </div>
              </div>

              {/* Titular Central, Subtítulo y Descripción */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-wider text-gold mb-1">
                    Titular Monumental Central
                  </label>
                  <input
                    type="text"
                    value={currentSlide.title}
                    onChange={(e) => updateCurrentSlide((s) => ({ ...s, title: e.target.value }))}
                    className="w-full bg-black/70 border border-white/15 rounded-lg px-3 py-2 text-base font-heading font-bold text-white focus:border-cyan focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-wider text-gold mb-1">
                    Subtítulo Dorado
                  </label>
                  <input
                    type="text"
                    value={currentSlide.subtitle || ''}
                    onChange={(e) =>
                      updateCurrentSlide((s) => ({ ...s, subtitle: e.target.value }))
                    }
                    className="w-full bg-black/70 border border-white/15 rounded-lg px-3 py-2 text-sm text-gold focus:border-cyan focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-mono text-[10px] uppercase tracking-wider text-gold mb-1">
                  Párrafo Principal de la Pantalla
                </label>
                <textarea
                  rows={4}
                  value={currentSlide.desc}
                  onChange={(e) => updateCurrentSlide((s) => ({ ...s, desc: e.target.value }))}
                  className="w-full bg-black/70 border border-white/15 rounded-lg p-3 text-sm text-white/90 font-body leading-relaxed focus:border-cyan focus:outline-none"
                />
              </div>

              {/* Imagen de fondo */}
              <div className="pt-2 border-t border-white/10">
                <label className="block font-mono text-[10px] uppercase tracking-wider text-cyan mb-2">
                  Imagen de Fondo Cinematográfico
                </label>
                <div className="flex flex-wrap items-center gap-4 bg-black/50 p-3 rounded-xl border border-white/10">
                  <img
                    src={currentSlide.bgImage}
                    alt=""
                    className="w-28 h-16 rounded-lg object-cover border border-white/15"
                  />
                  <div className="flex-1 min-w-[220px]">
                    <input
                      type="text"
                      value={currentSlide.bgImage}
                      onChange={(e) =>
                        updateCurrentSlide((s) => ({ ...s, bgImage: e.target.value }))
                      }
                      className="w-full bg-black/80 border border-white/15 rounded-lg px-3 py-2 text-xs font-mono text-cyan"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setImagePickerCallback(() => (url: string) =>
                        updateCurrentSlide((s) => ({ ...s, bgImage: url }))
                      )
                    }
                    className="px-3.5 py-2 rounded-lg bg-cyan/15 border border-cyan/40 text-cyan font-mono text-xs hover:bg-cyan hover:text-black transition-all cursor-pointer"
                  >
                    Elegir de la Biblioteca / Subir
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* -----------------------------------------------------------------
              PESTAÑA 2: CAJA DERECHA Y REVISTA ASOCIADA (CON PORTADA)
              ----------------------------------------------------------------- */}
          {activeTab === 'magazine' && currentSlide && (
            <div className="space-y-6">
              {/* Bloque A: Tarjeta Resumen Derecha */}
              <div className="bg-[#0d0e12] border border-white/10 rounded-2xl p-5 sm:p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-widest text-gold">
                      COLUMNA DERECHA DE LA PANTALLA
                    </span>
                    <h2 className="font-heading text-lg uppercase tracking-wide text-white font-bold">
                      A. Tarjeta de Acceso a la Revista Asociada
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setPreviewInitialSpread(0);
                      setPreviewIssue(currentMagazine);
                    }}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gold text-black font-heading text-xs uppercase tracking-wider font-bold shadow-[0_0_20px_rgba(212,175,55,0.4)] hover:bg-white transition-all cursor-pointer"
                  >
                    <Eye size={15} /> Previsualizar Revista en el Reader
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-[180px_1fr] gap-5 items-start">
                  <div className="space-y-2">
                    <div className="aspect-[4/3] rounded-xl overflow-hidden border border-cyan/30 bg-black">
                      <img
                        src={currentSlide.rightRail.image}
                        alt=""
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setImagePickerCallback(() => (url: string) =>
                          updateCurrentSlide((s) => ({
                            ...s,
                            rightRail: { ...s.rightRail, image: url },
                          }))
                        )
                      }
                      className="w-full py-1.5 rounded-lg bg-cyan/15 border border-cyan/40 text-cyan font-mono text-[11px] hover:bg-cyan hover:text-black transition-all cursor-pointer"
                    >
                      Cambiar Miniatura
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block font-mono text-[10px] uppercase text-gold mb-1">
                        Antetítulo (Eyebrow)
                      </label>
                      <input
                        type="text"
                        value={currentSlide.rightRail.eyebrow}
                        onChange={(e) =>
                          updateCurrentSlide((s) => ({
                            ...s,
                            rightRail: { ...s.rightRail, eyebrow: e.target.value },
                          }))
                        }
                        className="w-full bg-black/70 border border-white/15 rounded-lg px-3 py-1.5 text-xs font-mono text-gold"
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-[10px] uppercase text-gold mb-1">
                        Título de la Caja Derecha
                      </label>
                      <input
                        type="text"
                        value={currentSlide.rightRail.title}
                        onChange={(e) =>
                          updateCurrentSlide((s) => ({
                            ...s,
                            rightRail: { ...s.rightRail, title: e.target.value },
                          }))
                        }
                        className="w-full bg-black/70 border border-white/15 rounded-lg px-3 py-1.5 text-sm font-heading font-bold text-white"
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-[10px] uppercase text-gold mb-1">
                        Subtítulo / Número de Ejemplar
                      </label>
                      <input
                        type="text"
                        value={currentSlide.rightRail.subtitle}
                        onChange={(e) =>
                          updateCurrentSlide((s) => ({
                            ...s,
                            rightRail: { ...s.rightRail, subtitle: e.target.value },
                          }))
                        }
                        className="w-full bg-black/70 border border-white/15 rounded-lg px-3 py-1.5 text-xs font-mono text-cyan"
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-[10px] uppercase text-gold mb-1">
                        Texto del Botón (CTA)
                      </label>
                      <input
                        type="text"
                        value={currentSlide.rightRail.ctaLabel}
                        onChange={(e) =>
                          updateCurrentSlide((s) => ({
                            ...s,
                            rightRail: { ...s.rightRail, ctaLabel: e.target.value },
                          }))
                        }
                        className="w-full bg-black/70 border border-white/15 rounded-lg px-3 py-1.5 text-xs text-white"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block font-mono text-[10px] uppercase text-gold mb-1">
                        Descripción Corta de la Caja Derecha
                      </label>
                      <textarea
                        rows={2}
                        value={currentSlide.rightRail.desc}
                        onChange={(e) =>
                          updateCurrentSlide((s) => ({
                            ...s,
                            rightRail: { ...s.rightRail, desc: e.target.value },
                          }))
                        }
                        className="w-full bg-black/70 border border-white/15 rounded-lg p-2.5 text-xs text-white/90"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Bloque B: Contenido de la Revista Asociada (Portada + Páginas Interiores) */}
              <div className="bg-[#0d0e12] border border-white/10 rounded-2xl p-5 sm:p-6 space-y-5">
                <div className="border-b border-white/10 pb-3">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-cyan">
                    READER EDITORIAL EMERGENTE · CON PORTADA
                  </span>
                  <h2 className="font-heading text-lg uppercase tracking-wide text-white font-bold">
                    B. Portada y Páginas Interiores de «{currentMagazine.title}»
                  </h2>
                </div>

                {/* Datos de Portada de la Revista */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-black/40 p-4 rounded-xl border border-white/10">
                  <div>
                    <label className="block font-mono text-[10px] uppercase text-gold mb-1">
                      Título en Portada del Reader
                    </label>
                    <input
                      type="text"
                      value={currentMagazine.title}
                      onChange={(e) =>
                        updateCurrentMagazine((m) => ({ ...m, title: e.target.value }))
                      }
                      className="w-full bg-black/70 border border-white/15 rounded-lg px-3 py-1.5 text-xs font-heading font-bold text-white"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-[10px] uppercase text-gold mb-1">
                      Subtítulo del Ejemplar
                    </label>
                    <input
                      type="text"
                      value={currentMagazine.subtitle}
                      onChange={(e) =>
                        updateCurrentMagazine((m) => ({ ...m, subtitle: e.target.value }))
                      }
                      className="w-full bg-black/70 border border-white/15 rounded-lg px-3 py-1.5 text-xs text-white/90"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-[10px] uppercase text-gold mb-1">
                      Imagen de Portada
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={currentMagazine.coverImage}
                        onChange={(e) =>
                          updateCurrentMagazine((m) => ({ ...m, coverImage: e.target.value }))
                        }
                        className="flex-1 bg-black/70 border border-white/15 rounded-lg px-2.5 py-1.5 text-xs font-mono text-cyan"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setImagePickerCallback(() => (url: string) =>
                            updateCurrentMagazine((m) => ({ ...m, coverImage: url }))
                          )
                        }
                        className="px-2.5 py-1.5 rounded-lg bg-cyan/15 border border-cyan/40 text-cyan font-mono text-[11px] cursor-pointer"
                      >
                        Foto
                      </button>
                    </div>
                  </div>
                  <div className="md:col-span-3">
                    <label className="block font-mono text-[10px] uppercase text-gold mb-1">
                      Nota Editorial de Portada (Editor Note)
                    </label>
                    <textarea
                      rows={2}
                      value={currentMagazine.editorNote?.text || ''}
                      onChange={(e) =>
                        updateCurrentMagazine((m) => ({
                          ...m,
                          editorNote: {
                            title: m.editorNote?.title || 'NOTA DEL AUTOR',
                            author: m.editorNote?.author || 'Uriel Montero Seijas',
                            role: m.editorNote?.role || 'Escritor y Guionista',
                            sealText: m.editorNote?.sealText || 'EDICIÓN VERIFICADA',
                            text: e.target.value,
                          },
                        }))
                      }
                      className="w-full bg-black/70 border border-white/15 rounded-lg p-2.5 text-xs text-white/90"
                    />
                  </div>
                </div>

                {/* Barra de Páginas de la Revista */}
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {(currentMagazine.pages || []).map((p, pIdx) => {
                        const active = pIdx === activeMagPageIdx;
                        return (
                          <button
                            key={pIdx}
                            type="button"
                            onClick={() => setActiveMagPageIdx(pIdx)}
                            className={`px-3 py-1.5 rounded-lg font-mono text-xs transition-all cursor-pointer ${
                              active
                                ? 'bg-gold text-black font-bold shadow-[0_0_12px_rgba(212,175,55,0.4)]'
                                : 'bg-white/5 text-white/75 hover:bg-white/10 border border-white/10'
                            }`}
                          >
                            Pág. {pIdx + 1} · {p.mediaType.toUpperCase()}
                          </button>
                        );
                      })}
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          updateCurrentMagazine((m) => {
                            const nextPages = [
                              ...m.pages,
                              createEmptySpreadPage(m.pages.length + 1),
                            ];
                            return { ...m, pages: nextPages };
                          });
                          setActiveMagPageIdx(currentMagazine.pages.length);
                        }}
                        className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-cyan/15 border border-cyan/40 text-cyan font-mono text-xs hover:bg-cyan hover:text-black transition-all cursor-pointer"
                      >
                        <Plus size={13} /> Añadir Página
                      </button>

                      {currentMagazine.pages.length > 1 && (
                        <button
                          type="button"
                          onClick={() => {
                            const targetIdx =
                              activeMagPageIdx >= currentMagazine.pages.length
                                ? 0
                                : activeMagPageIdx;
                            updateCurrentMagazine((m) => {
                              const filtered = m.pages
                                .filter((_, i) => i !== targetIdx)
                                .map((pg, i) => ({ ...pg, pageNumber: i + 1 }));
                              return { ...m, pages: filtered };
                            });
                            setActiveMagPageIdx(Math.max(0, activeMagPageIdx - 1));
                          }}
                          className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-red-500/15 border border-red-500/30 text-red-300 font-mono text-xs hover:bg-red-500/30 transition-all cursor-pointer"
                        >
                          <Trash2 size={13} /> Borrar Pág.
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Editor de la página seleccionada de la Revista */}
                  {currentMagazine.pages[activeMagPageIdx] &&
                    renderPageEditor(
                      currentMagazine.pages[activeMagPageIdx],
                      (updatedPage) => {
                        updateCurrentMagazine((m) => ({
                          ...m,
                          pages: m.pages.map((pg, i) =>
                            i === activeMagPageIdx ? updatedPage : pg
                          ),
                        }));
                      },
                      false
                    )}
                </div>
              </div>
            </div>
          )}

          {/* -----------------------------------------------------------------
              PESTAÑA 3: LAS 4 CAJAS INFERIORES (LLAMADAS A LA ACCIÓN)
              ----------------------------------------------------------------- */}
          {activeTab === 'capsules' && currentSlide && (
            <div className="bg-[#0d0e12] border border-white/10 rounded-2xl p-5 sm:p-6 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-gold">
                    ZONA INFERIOR DE LA PANTALLA · LLAMADAS A LA ACCIÓN
                  </span>
                  <h2 className="font-heading text-lg uppercase tracking-wide text-white font-bold">
                    Las 4 Cajas Interactivas y sus Cápsulas de Doble Hoja
                  </h2>
                </div>
                {currentCard && (
                  <button
                    type="button"
                    onClick={() => {
                      setPreviewInitialSpread(1);
                      setPreviewIssue(currentCapsule);
                    }}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gold text-black font-heading text-xs uppercase tracking-wider font-bold shadow-[0_0_20px_rgba(212,175,55,0.4)] hover:bg-white transition-all cursor-pointer"
                  >
                    <Eye size={15} /> Previsualizar esta Cápsula en el Reader
                  </button>
                )}
              </div>

              {/* Selector de las 4 Cajas */}
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
                {cards.map((card, cIdx) => {
                  const selected = cIdx === safeCardIdx;
                  return (
                    <button
                      key={cIdx}
                      type="button"
                      onClick={() => {
                        setActiveCardIdx(cIdx);
                        setActiveCapPageIdx(0);
                      }}
                      className={`text-left p-3.5 rounded-xl border transition-all cursor-pointer ${
                        selected
                          ? 'bg-cyan/15 border-cyan shadow-[0_0_20px_rgba(0,229,255,0.25)]'
                          : 'bg-black/60 border-white/10 hover:border-white/30'
                      }`}
                    >
                      <div className="font-mono text-[9px] uppercase tracking-widest text-gold font-bold">
                        {card.tag}
                      </div>
                      <div className="font-heading text-xs sm:text-sm font-bold uppercase text-white mt-1 truncate">
                        {card.title}
                      </div>
                      <div className="font-body text-[11px] text-white/60 mt-1 line-clamp-2">
                        {card.desc}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Editor de la Caja seleccionada + su Cápsula */}
              {currentCard && (
                <div className="space-y-5 pt-2 border-t border-white/10">
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 bg-black/40 p-4 rounded-xl border border-white/10">
                    <div>
                      <label className="block font-mono text-[10px] uppercase text-gold mb-1">
                        Etiqueta de la Caja (Tag)
                      </label>
                      <input
                        type="text"
                        value={currentCard.tag}
                        onChange={(e) => {
                          const val = e.target.value;
                          updateCurrentSlide((s) => ({
                            ...s,
                            cards: s.cards.map((c, i) =>
                              i === safeCardIdx ? { ...c, tag: val } : c
                            ),
                          }));
                          updateCurrentCapsule((cap) => ({ ...cap, issueNumber: val }));
                        }}
                        className="w-full bg-black/70 border border-white/15 rounded-lg px-3 py-1.5 text-xs font-mono text-gold"
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-[10px] uppercase text-gold mb-1">
                        Título de la Caja Inferior
                      </label>
                      <input
                        type="text"
                        value={currentCard.title}
                        onChange={(e) => {
                          const val = e.target.value;
                          updateCurrentSlide((s) => ({
                            ...s,
                            cards: s.cards.map((c, i) =>
                              i === safeCardIdx ? { ...c, title: val } : c
                            ),
                          }));
                          updateCurrentCapsule((cap) => ({ ...cap, title: val }));
                        }}
                        className="w-full bg-black/70 border border-white/15 rounded-lg px-3 py-1.5 text-sm font-heading font-bold text-white"
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-[10px] uppercase text-gold mb-1">
                        Descripción en la Caja
                      </label>
                      <input
                        type="text"
                        value={currentCard.desc}
                        onChange={(e) => {
                          const val = e.target.value;
                          updateCurrentSlide((s) => ({
                            ...s,
                            cards: s.cards.map((c, i) =>
                              i === safeCardIdx ? { ...c, desc: val } : c
                            ),
                          }));
                          updateCurrentCapsule((cap) => ({ ...cap, subtitle: val }));
                        }}
                        className="w-full bg-black/70 border border-white/15 rounded-lg px-3 py-1.5 text-xs text-white/90"
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-[10px] uppercase text-cyan mb-1">
                        Enlace CTA Final (Ruta)
                      </label>
                      <input
                        type="text"
                        value={currentCapsule.ctaLink?.to || ''}
                        onChange={(e) =>
                          updateCurrentCapsule((cap) => ({
                            ...cap,
                            ctaLink: e.target.value
                              ? {
                                  label: cap.ctaLink?.label || `Explorar ${currentCard.title}`,
                                  to: e.target.value,
                                }
                              : undefined,
                          }))
                        }
                        placeholder="/mapa o /obras"
                        className="w-full bg-black/70 border border-white/15 rounded-lg px-3 py-1.5 text-xs font-mono text-cyan"
                      />
                    </div>
                  </div>

                  {/* Selector de Pliegos de la Cápsula */}
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        {(currentCapsule.pages || []).map((p, pIdx) => {
                          const active = pIdx === activeCapPageIdx;
                          return (
                            <button
                              key={pIdx}
                              type="button"
                              onClick={() => setActiveCapPageIdx(pIdx)}
                              className={`px-3.5 py-1.5 rounded-lg font-mono text-xs transition-all cursor-pointer ${
                                active
                                  ? 'bg-gold text-black font-bold shadow-[0_0_12px_rgba(212,175,55,0.4)]'
                                  : 'bg-white/5 text-white/75 hover:bg-white/10 border border-white/10'
                              }`}
                            >
                              Pliego {pIdx + 1} · {p.mediaType.toUpperCase()}
                            </button>
                          );
                        })}
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            updateCurrentCapsule((cap) => ({
                              ...cap,
                              pages: [
                                ...cap.pages,
                                createEmptySpreadPage(cap.pages.length + 1),
                              ],
                            }));
                            setActiveCapPageIdx(currentCapsule.pages.length);
                          }}
                          className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-cyan/15 border border-cyan/40 text-cyan font-mono text-xs hover:bg-cyan hover:text-black transition-all cursor-pointer"
                        >
                          <Plus size={13} /> Añadir Pliego
                        </button>
                      </div>
                    </div>

                    {currentCapsule.pages[activeCapPageIdx] &&
                      renderPageEditor(
                        currentCapsule.pages[activeCapPageIdx],
                        (updatedPage) => {
                          updateCurrentCapsule((cap) => ({
                            ...cap,
                            pages: cap.pages.map((pg, i) =>
                              i === activeCapPageIdx ? updatedPage : pg
                            ),
                          }));
                        },
                        true
                      )}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* -----------------------------------------------------------------
              PESTAÑA 4: BIBLIOTECA DE IMÁGENES EN DISCO (/public/images)
              ----------------------------------------------------------------- */}
          {activeTab === 'media' && (
            <div className="bg-[#0d0e12] border border-white/10 rounded-2xl p-5 sm:p-6 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-cyan">
                    GESTOR DE ARCHIVOS EN DISCO · /public/images
                  </span>
                  <h2 className="font-heading text-lg uppercase tracking-wide text-white font-bold">
                    Biblioteca Visual de Imágenes ({images.length} archivos)
                  </h2>
                </div>

                {/* Subida de nueva imagen a disco */}
                <div className="flex flex-wrap items-center gap-2">
                  <div className="flex items-center gap-1.5 bg-black/70 border border-white/15 rounded-lg px-2.5 py-1.5">
                    <FolderOpen size={13} className="text-gold" />
                    <span className="font-mono text-[10px] text-white/60">Carpeta:</span>
                    <select
                      value={uploadSubfolder}
                      onChange={(e) => setUploadSubfolder(e.target.value)}
                      className="bg-transparent font-mono text-xs text-gold focus:outline-none"
                    >
                      <option value="autor-fama" className="bg-black">
                        /images/autor-fama
                      </option>
                      <option value="" className="bg-black">
                        /images (raíz)
                      </option>
                    </select>
                  </div>

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleFileUpload(e)}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={isUploading}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan text-black font-heading text-xs uppercase tracking-wider font-bold hover:bg-white transition-all cursor-pointer"
                  >
                    <Upload size={14} />
                    <span>{isUploading ? 'Subiendo...' : 'Subir Nueva Imagen al Disco'}</span>
                  </button>
                </div>
              </div>

              {/* Buscador */}
              <div>
                <input
                  type="text"
                  value={imageSearch}
                  onChange={(e) => setImageSearch(e.target.value)}
                  placeholder="Filtrar imágenes por nombre (ej. spielberg, avaratar, sota, nobel...)"
                  className="w-full bg-black/70 border border-white/15 rounded-xl px-4 py-2.5 text-xs font-mono text-white focus:border-cyan focus:outline-none"
                />
              </div>

              {/* Grid de imágenes */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-3.5">
                {filteredImages.map((imgUrl) => (
                  <div
                    key={imgUrl}
                    className="group bg-black/60 border border-white/10 hover:border-cyan rounded-xl overflow-hidden flex flex-col justify-between transition-all"
                  >
                    <div className="aspect-[4/3] bg-black overflow-hidden relative">
                      <img
                        src={imgUrl}
                        alt={imgUrl}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-2.5 space-y-2">
                      <div className="font-mono text-[10px] text-white/80 truncate" title={imgUrl}>
                        {imgUrl}
                      </div>
                      <div className="flex gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            navigator.clipboard?.writeText(imgUrl);
                            showToast(`Ruta copiada: ${imgUrl}`, 'info');
                          }}
                          className="flex-1 py-1 rounded bg-white/5 hover:bg-white/15 font-mono text-[10px] text-cyan border border-white/10 cursor-pointer"
                        >
                          Copiar Ruta
                        </button>
                        {currentSlide && (
                          <button
                            type="button"
                            onClick={() => {
                              updateCurrentSlide((s) => ({ ...s, bgImage: imgUrl }));
                              showToast(
                                `Asignada como fondo de "${currentSlide.menuTitle}"`,
                                'success'
                              );
                            }}
                            className="px-2 py-1 rounded bg-gold/15 hover:bg-gold hover:text-black font-mono text-[10px] text-gold border border-gold/30 cursor-pointer"
                            title="Usar como fondo de la sección actual"
                          >
                            Fondo
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'piloto' && <Phase3ControlPanel />}
        </section>
      </div>

      {/* =====================================================================
          MODAL SELECTOR DE IMÁGENES (CUANDO SE PULSA "ELEGIR FOTO")
          ===================================================================== */}
      {imagePickerCallback && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setImagePickerCallback(null)}
        >
          <div
            className="bg-[#0d0e12] border border-cyan/40 rounded-2xl max-w-4xl w-full max-h-[85vh] flex flex-col overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.9)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-4 border-b border-white/10 flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-cyan">
                  BIBLIOTECA LOCAL DE IMÁGENES
                </span>
                <h3 className="font-heading text-base uppercase text-white font-bold">
                  Selecciona una imagen o sube una nueva desde tu PC
                </h3>
              </div>
              <div className="flex items-center gap-2">
                <label className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan text-black font-mono text-xs font-bold cursor-pointer hover:bg-white transition-all">
                  <Upload size={13} />
                  <span>Subir desde mi PC</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) =>
                      handleFileUpload(e, (newUrl) => {
                        imagePickerCallback(newUrl);
                        setImagePickerCallback(null);
                      })
                    }
                  />
                </label>
                <button
                  type="button"
                  onClick={() => setImagePickerCallback(null)}
                  className="p-1.5 rounded-lg bg-white/5 hover:bg-white/15 text-white/70 cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            <div className="p-4 overflow-y-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {images.map((imgUrl) => (
                <button
                  key={imgUrl}
                  type="button"
                  onClick={() => {
                    imagePickerCallback(imgUrl);
                    setImagePickerCallback(null);
                  }}
                  className="group text-left bg-black/60 border border-white/10 hover:border-cyan rounded-xl overflow-hidden transition-all cursor-pointer"
                >
                  <div className="aspect-[4/3] bg-black overflow-hidden">
                    <img
                      src={imgUrl}
                      alt=""
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                  </div>
                  <div className="p-2 font-mono text-[10px] text-white/80 truncate">{imgUrl}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          PREVISUALIZADOR EN VIVO DEL READER EDITORIAL
          ===================================================================== */}
      <EditorialReaderModal
        isOpen={Boolean(previewIssue)}
        issue={previewIssue}
        onClose={() => setPreviewIssue(null)}
        initialSpread={previewInitialSpread}
      />
    </div>
  );
}
