import { useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, ChevronLeft, ChevronRight, ShoppingCart, BookOpen } from 'lucide-react';
import { novelasBokeNoir } from '../data/novelas';
import ReaderModal from '../components/ReaderModal';

export default function NovelaBokeDetail() {
  const { slug } = useParams();
  const [readerOpen, setReaderOpen] = useState(false);
  
  const currentIndex = novelasBokeNoir.findIndex(n => n.slug === slug);
  const novela = novelasBokeNoir[currentIndex];
  
  if (!novela) {
    return <Navigate to="/obras" replace />;
  }

  const prevNovela = currentIndex > 0 ? novelasBokeNoir[currentIndex - 1] : null;
  const nextNovela = currentIndex < novelasBokeNoir.length - 1 ? novelasBokeNoir[currentIndex + 1] : null;

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-8">
          <Link to="/obras" className="hover:text-cyan transition-colors">Obras</Link>
          <ChevronRight size={14} />
          <Link to="/obras" className="hover:text-cyan transition-colors">Boke Noir</Link>
          <ChevronRight size={14} />
          <span className="text-gold">{novela.titulo}</span>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          {/* Cover */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="relative"
          >
            <div className="relative rounded-lg overflow-hidden shadow-[0_0_40px_rgba(0,0,0,0.5)]">
              <img 
                src={novela.portada_url} 
                alt={novela.titulo}
                className="w-full h-auto max-h-[600px] object-cover"
              />
              <div className="absolute top-4 right-4">
                <span className={`text-sm font-bold uppercase tracking-wider px-3 py-1 rounded ${
                  novela.estado === 'publicada' 
                    ? 'text-cyan bg-noir-deep/80 border border-cyan/30' 
                    : 'text-gold bg-noir-deep/80 border border-gold/30'
                }`}>
                  {novela.estado === 'publicada' ? 'Publicada' : 'Próximamente'}
                </span>
              </div>
            </div>
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            <span className="text-cyan text-sm font-bold uppercase tracking-wider">
              Novela {currentIndex + 1} de la saga
            </span>
            
            <h1 className="font-heading text-4xl md:text-5xl text-gold mt-2 mb-4">
              {novela.titulo}
            </h1>
            
            <div className="flex items-center gap-2 text-gray-400 mb-6">
              <Calendar size={16} />
              <span>{novela.año}</span>
            </div>

            <blockquote className="text-xl text-cyan italic border-l-2 border-cyan/50 pl-4 mb-6">
              "{novela.frase_gancho}"
            </blockquote>

            <p className="text-gray-300 text-lg leading-relaxed mb-8">
              {novela.sinopsis || "Próximamente más información sobre esta entrega de la saga Boke Noir."}
            </p>

            {/* Actions */}
            <div className="flex flex-wrap gap-4">
              {novela.enlaces_compra && Object.keys(novela.enlaces_compra).length > 0 && (
                <button className="btn-cyan flex items-center gap-2">
                  <ShoppingCart size={18} />
                  Comprar
                </button>
              )}
              
              {novela.extracto && novela.extracto.length > 0 && (
                <button 
                  onClick={() => setReaderOpen(true)}
                  className="flex items-center gap-2 px-6 py-3 border border-gold/50 text-gold rounded-lg hover:bg-gold/10 transition-colors"
                >
                  <BookOpen size={18} />
                  Leer extracto
                </button>
              )}
            </div>

            {/* Purchase links */}
            {novela.enlaces_compra && Object.keys(novela.enlaces_compra).length > 0 && (
              <div className="mt-6 pt-6 border-t border-gray-800">
                <p className="text-sm text-gray-500 mb-3">Disponible en:</p>
                <div className="flex flex-wrap gap-3">
                  {Object.entries(novela.enlaces_compra).map(([store]) => (
                    <a
                      key={store}
                      href="#"
                      className="text-sm text-cyan hover:text-white transition-colors"
                    >
                      {store}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </div>

        {/* Navigation between novels */}
        <div className="flex justify-between items-center mt-16 pt-8 border-t border-gray-800">
          {prevNovela ? (
            <Link 
              to={`/obras/boke-noir/${prevNovela.slug}`}
              className="group flex items-center gap-3 text-left"
            >
              <ChevronLeft size={24} className="text-cyan group-hover:-translate-x-1 transition-transform" />
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wider">Anterior</p>
                <p className="text-gold font-heading group-hover:text-cyan transition-colors">
                  {prevNovela.titulo}
                </p>
              </div>
            </Link>
          ) : (
            <div />
          )}

          <Link 
            to="/obras"
            className="px-4 py-2 text-sm text-gray-400 hover:text-cyan transition-colors"
          >
            Ver todas
          </Link>

          {nextNovela ? (
            <Link 
              to={`/obras/boke-noir/${nextNovela.slug}`}
              className="group flex items-center gap-3 text-right"
            >
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wider">Siguiente</p>
                <p className="text-gold font-heading group-hover:text-cyan transition-colors">
                  {nextNovela.titulo}
                </p>
              </div>
              <ChevronRight size={24} className="text-cyan group-hover:translate-x-1 transition-transform" />
            </Link>
          ) : (
            <div />
          )}
        </div>
      </div>

      {/* Reader Modal */}
      {novela.extracto && (
        <ReaderModal
          isOpen={readerOpen}
          onClose={() => setReaderOpen(false)}
          bookTitle={novela.titulo}
          chapters={novela.extracto}
        />
      )}
    </div>
  );
}
