import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Menu, Settings, Minus, Plus } from 'lucide-react';

interface Chapter {
  id: number;
  title: string;
  content: string[];
}

interface ReaderModalProps {
  isOpen: boolean;
  onClose: () => void;
  bookTitle: string;
  chapters: Chapter[];
}

export default function ReaderModal({ isOpen, onClose, bookTitle, chapters }: ReaderModalProps) {
  const [currentChapter, setCurrentChapter] = useState(0);
  const [currentPage, setCurrentPage] = useState(0);
  const [fontSize, setFontSize] = useState(18);
  const [showSidebar, setShowSidebar] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  const chapter = chapters[currentChapter];
  const totalPages = chapter?.content.length || 0;

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  useEffect(() => {
    setCurrentPage(0);
  }, [currentChapter]);

  const nextPage = () => {
    if (currentPage < totalPages - 1) {
      setCurrentPage(currentPage + 1);
    } else if (currentChapter < chapters.length - 1) {
      setCurrentChapter(currentChapter + 1);
      setCurrentPage(0);
    }
  };

  const prevPage = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
    } else if (currentChapter > 0) {
      setCurrentChapter(currentChapter - 1);
      setCurrentPage(chapters[currentChapter - 1].content.length - 1);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex"
      >
        {/* Backdrop */}
        <div className="absolute inset-0 bg-black/90" onClick={onClose} />

        {/* Sidebar - Índice */}
        <AnimatePresence>
          {showSidebar && (
            <motion.div
              initial={{ x: -300 }}
              animate={{ x: 0 }}
              exit={{ x: -300 }}
              transition={{ type: 'spring', damping: 25 }}
              className="relative z-10 w-72 bg-gray-100 border-r border-gray-300 overflow-y-auto"
            >
              <div className="p-4 border-b border-gray-300 bg-white">
                <h3 className="font-heading text-lg text-gray-800 font-bold">Índice</h3>
                <p className="text-sm text-gray-500">{bookTitle}</p>
              </div>
              <nav className="p-2">
                {chapters.map((ch, idx) => (
                  <button
                    key={ch.id}
                    onClick={() => {
                      setCurrentChapter(idx);
                      setShowSidebar(false);
                    }}
                    className={`w-full text-left px-4 py-3 rounded-lg transition-colors ${
                      currentChapter === idx
                        ? 'bg-amber-100 text-amber-800 font-medium'
                        : 'text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    <span className="text-sm">{ch.title}</span>
                  </button>
                ))}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Reader */}
        <motion.div
          initial={{ scale: 0.95 }}
          animate={{ scale: 1 }}
          exit={{ scale: 0.95 }}
          className="relative z-10 flex-1 flex flex-col bg-white max-w-4xl mx-auto my-4 rounded-lg shadow-2xl overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 bg-gray-50 border-b border-gray-200">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowSidebar(!showSidebar)}
                className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
                title="Índice"
              >
                <Menu size={20} className="text-gray-600" />
              </button>
              <div className="hidden sm:block">
                <p className="text-sm font-medium text-gray-800">{bookTitle}</p>
                <p className="text-xs text-gray-500">{chapter?.title}</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {/* Settings */}
              <div className="relative">
                <button
                  onClick={() => setShowSettings(!showSettings)}
                  className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
                  title="Configuración"
                >
                  <Settings size={20} className="text-gray-600" />
                </button>
                
                {showSettings && (
                  <div className="absolute right-0 top-full mt-2 bg-white border border-gray-200 rounded-lg shadow-lg p-4 w-48 z-20">
                    <p className="text-sm font-medium text-gray-700 mb-2">Tamaño de fuente</p>
                    <div className="flex items-center justify-between">
                      <button
                        onClick={() => setFontSize(Math.max(14, fontSize - 2))}
                        className="p-1 hover:bg-gray-100 rounded"
                      >
                        <Minus size={16} className="text-gray-600" />
                      </button>
                      <span className="text-sm text-gray-600">{fontSize}px</span>
                      <button
                        onClick={() => setFontSize(Math.min(28, fontSize + 2))}
                        className="p-1 hover:bg-gray-100 rounded"
                      >
                        <Plus size={16} className="text-gray-600" />
                      </button>
                    </div>
                  </div>
                )}
              </div>

              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
                title="Cerrar"
              >
                <X size={20} className="text-gray-600" />
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto px-8 sm:px-16 py-8 bg-white">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${currentChapter}-${currentPage}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.2 }}
              >
                {currentPage === 0 && (
                  <h2 className="font-heading text-2xl text-gray-800 mb-6 pb-4 border-b border-gray-200">
                    {chapter?.title}
                  </h2>
                )}
                <div 
                  className="prose prose-gray max-w-none"
                  style={{ fontSize: `${fontSize}px`, lineHeight: 1.8 }}
                >
                  <p className="text-gray-800 whitespace-pre-line text-justify">
                    {chapter?.content[currentPage]}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Footer - Pagination */}
          <div className="flex items-center justify-between px-4 py-3 bg-gray-50 border-t border-gray-200">
            <button
              onClick={prevPage}
              disabled={currentChapter === 0 && currentPage === 0}
              className="flex items-center gap-1 px-4 py-2 text-sm text-gray-600 hover:text-gray-800 hover:bg-gray-200 rounded-lg transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ChevronLeft size={18} />
              <span className="hidden sm:inline">Anterior</span>
            </button>

            <div className="text-sm text-gray-500">
              <span className="hidden sm:inline">Página </span>
              {currentPage + 1} / {totalPages}
              <span className="text-gray-400 mx-2">•</span>
              <span className="hidden sm:inline">Capítulo </span>
              {currentChapter + 1} / {chapters.length}
            </div>

            <button
              onClick={nextPage}
              disabled={currentChapter === chapters.length - 1 && currentPage === totalPages - 1}
              className="flex items-center gap-1 px-4 py-2 text-sm text-gray-600 hover:text-gray-800 hover:bg-gray-200 rounded-lg transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <span className="hidden sm:inline">Siguiente</span>
              <ChevronRight size={18} />
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
