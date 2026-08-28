import { useState, useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';
import { motion } from 'framer-motion';
import { Lock, Unlock, Crown, BookOpen } from 'lucide-react';

interface ContenidoExclusivo {
  id: string;
  titulo: string;
  tipo: string;
  contenido: string | null;
  extracto: string | null;
}

export default function Miembros() {
  const { user, profile, isSubscriber, loading } = useAuth();
  const [contenido, setContenido] = useState<ContenidoExclusivo[]>([]);
  const [selected, setSelected] = useState<ContenidoExclusivo | null>(null);

  useEffect(() => {
    if (isSubscriber) {
      async function fetchContent() {
        const { data } = await supabase
          .from('contenido_exclusivo')
          .select('*')
          .eq('publicado', true)
          .order('created_at', { ascending: false });
        setContenido(data || []);
      }
      fetchContent();
    }
  }, [isSubscriber]);

  if (loading) return <div className="min-h-screen flex items-center justify-center"><span className="text-cyan">Cargando...</span></div>;
  if (!user) return <Navigate to="/login" replace />;

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-5xl mx-auto">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="font-display text-5xl md:text-6xl text-gold mb-4">AREA EXCLUSIVA</h1>
          <p className="text-text-muted">Bienvenido, {profile?.name || 'miembro'}.</p>
        </motion.div>

        {/* Profile Card */}
        <motion.div 
          className="glass p-6 mb-12 flex items-center gap-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <div className="w-16 h-16 rounded-full bg-gold/20 flex items-center justify-center">
            <span className="text-gold text-2xl font-display">{profile?.name?.[0] || 'U'}</span>
          </div>
          <div className="flex-1">
            <p className="text-text-main font-medium">{profile?.name}</p>
            <p className="text-text-muted text-sm">{profile?.email}</p>
          </div>
          <div className="flex items-center gap-2">
            {isSubscriber ? (
              <>
                <Crown className="text-gold" size={20} />
                <span className="text-gold text-sm uppercase tracking-wider">Suscriptor</span>
              </>
            ) : (
              <>
                <Lock className="text-text-muted" size={20} />
                <span className="text-text-muted text-sm uppercase tracking-wider">Basico</span>
              </>
            )}
          </div>
        </motion.div>

        {/* Content */}
        {isSubscriber ? (
          <>
            <h2 className="font-heading text-2xl text-gold mb-6 flex items-center gap-3">
              <Unlock className="text-cyan" size={24} />
              Contenido Desbloqueado
            </h2>
            {contenido.length === 0 ? (
              <div className="glass p-8 text-center">
                <BookOpen className="mx-auto text-gold mb-4" size={40} />
                <p className="text-text-muted">Pronto habrá contenido exclusivo para ti. Mantente atento.</p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 gap-6">
                {contenido.map(item => (
                  <motion.div
                    key={item.id}
                    className="glass p-6 cursor-pointer hover:border-cyan transition-colors"
                    whileHover={{ y: -3 }}
                    onClick={() => setSelected(item)}
                  >
                    <span className="text-xs text-cyan uppercase tracking-wider">{item.tipo}</span>
                    <h3 className="font-heading text-xl text-gold mt-2">{item.titulo}</h3>
                    <p className="text-text-muted text-sm mt-2 line-clamp-2">{item.extracto}</p>
                  </motion.div>
                ))}
              </div>
            )}
          </>
        ) : (
          <div className="glass p-12 text-center">
            <Lock className="mx-auto text-gold mb-6" size={48} />
            <h3 className="font-heading text-2xl text-gold mb-4">Contenido Bloqueado</h3>
            <p className="text-text-muted mb-6">
              Para acceder al contenido exclusivo necesitas ser suscriptor. 
              Contacta con el administrador para actualizar tu cuenta.
            </p>
          </div>
        )}

        {/* Content Modal */}
        {selected && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-noir-overlay" onClick={() => setSelected(null)}>
            <motion.div
              className="glass p-8 max-w-3xl w-full max-h-[80vh] overflow-y-auto"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              onClick={e => e.stopPropagation()}
            >
              <div className="flex justify-between items-start mb-6">
                <div>
                  <span className="text-xs text-cyan uppercase tracking-wider">{selected.tipo}</span>
                  <h2 className="font-heading text-3xl text-gold mt-1">{selected.titulo}</h2>
                </div>
                <button onClick={() => setSelected(null)} className="text-text-muted hover:text-cyan">Cerrar</button>
              </div>
              <div className="prose prose-invert max-w-none">
                <p className="text-text-main whitespace-pre-wrap">{selected.contenido || selected.extracto}</p>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
}
