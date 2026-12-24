import { AnimatePresence, motion } from 'framer-motion';
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Archive,
  BookOpen,
  ChevronRight,
  Compass,
  Home,
  Library,
  Map,
  X,
} from 'lucide-react';
import { novelasBokeNoir, novelasOtras } from '../data/novelas';

interface SiteMapModalProps {
  open: boolean;
  onClose: () => void;
}

interface SiteNode {
  label: string;
  to: string;
  description?: string;
  icon?: React.ReactNode;
  children?: SiteNode[];
}

const buildTree = (): SiteNode[] => [
  {
    label: 'Inicio',
    to: '/',
    description: 'Portada editorial, accesos en 2 minutos y Club de Cómplices',
    icon: <Home size={16} />,
  },
  {
    label: 'Novelas',
    to: '/novelas',
    description: 'Catálogo de novelas y extractos gratuitos',
    icon: <Library size={16} />,
    children: [
      {
        label: 'Universo Boke Noir',
        to: '/novelas',
        description: 'Saga noir mediterránea',
        icon: <BookOpen size={14} />,
        children: novelasBokeNoir.map((novela) => ({
          label: novela.titulo,
          to: `/novelas/${novela.slug}`,
          description: novela.estado === 'desarrollo' ? `Prevista ${novela.año}` : String(novela.año),
        })),
      },
      {
        label: 'Independientes',
        to: '/novelas',
        description: 'Otras novelas',
        icon: <BookOpen size={14} />,
        children: novelasOtras.map((novela) => ({
          label: novela.titulo,
          to: `/novelas/${novela.slug}`,
          description: String(novela.año),
        })),
      },
    ],
  },
  {
    label: 'Universo e Inéditos',
    to: '/universo',
    description: 'Costa del Sol, tono narrativo y La Pequeña Fenicia',
    icon: <Map size={16} />,
  },
  {
    label: 'Delirios y Ensayos',
    to: '/delirios',
    description: 'Ensayos visuales, pensamiento crítico y Mil Vueltas',
    icon: <Archive size={16} />,
  },
  {
    label: 'El Autor',
    to: '/autor',
    description: 'Sobre Uriel Montero Seijas y su Biografía Apócrifa',
    icon: <Compass size={16} />,
  },
];

export default function SiteMapModal({ open, onClose }: SiteMapModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  const tree = buildTree();

  const renderNode = (node: SiteNode, depth = 0) => (
    <li key={`${node.label}-${node.to}-${depth}`} className="relative">
      <Link
        to={node.to}
        onClick={onClose}
        className="group flex items-start gap-3 rounded-lg px-3 py-2 transition-colors hover:bg-cyan/5"
      >
        {node.icon && (
          <span className="mt-0.5 text-cyan/80 group-hover:text-cyan">{node.icon}</span>
        )}
        <span className="flex-1">
          <span
            className={`block font-heading uppercase tracking-wide ${
              depth === 0 ? 'text-sm text-gold' : 'text-xs text-text-main'
            }`}
          >
            {node.label}
          </span>
          {node.description && (
            <span className="mt-0.5 block text-[11px] text-text-muted">{node.description}</span>
          )}
        </span>
        <ChevronRight
          size={14}
          className="mt-1 text-text-muted opacity-0 transition-all group-hover:translate-x-0.5 group-hover:text-cyan group-hover:opacity-100"
        />
      </Link>
      {node.children && node.children.length > 0 && (
        <ul className="ml-5 mt-1 space-y-0.5 border-l border-cyan/15 pl-3">
          {node.children.map((child) => renderNode(child, depth + 1))}
        </ul>
      )}
    </li>
  );

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[95] flex items-center justify-center bg-black/75 px-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Mapa del sitio"
            className="relative w-full max-w-3xl overflow-hidden rounded-lg border border-cyan/30 bg-noir-deep shadow-[0_0_40px_rgba(0,240,255,0.12)]"
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full border border-cyan/30 bg-noir-deep/80 text-cyan transition-colors hover:bg-cyan/10"
              aria-label="Cerrar mapa del sitio"
            >
              <X size={18} />
            </button>

            <div className="border-b border-cyan/20 px-6 py-5 md:px-8">
              <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-cyan">
                Mapa del sitio
              </p>
              <h2 className="mt-2 font-display text-2xl uppercase tracking-wide text-gold md:text-3xl">
                Árbol <span className="text-white">de navegación</span>
              </h2>
              <p className="mt-2 text-xs text-text-muted md:text-sm">
                Todas las secciones y obras publicadas, en una sola vista.
              </p>
            </div>

            <div className="max-h-[70vh] overflow-y-auto px-4 py-5 md:px-6">
              <ul className="grid gap-1 md:grid-cols-2">
                {tree.map((node) => renderNode(node))}
              </ul>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
