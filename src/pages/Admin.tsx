import { useState, useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { supabase, FanContent } from '../lib/supabase';
import { motion } from 'framer-motion';
import { Shield, Check, X, Clock, Image } from 'lucide-react';

export default function Admin() {
  const { user, isAdmin, loading } = useAuth();
  const [pendingContent, setPendingContent] = useState<FanContent[]>([]);
  const [tab, setTab] = useState<'pendiente' | 'aprobado' | 'rechazado'>('pendiente');

  useEffect(() => {
    if (isAdmin) fetchContent();
  }, [isAdmin, tab]);

  async function fetchContent() {
    const { data } = await supabase
      .from('fan_content')
      .select('*')
      .eq('estado', tab)
      .order('created_at', { ascending: false });
    setPendingContent(data || []);
  }

  async function updateStatus(id: string, estado: 'aprobado' | 'rechazado') {
    await supabase
      .from('fan_content')
      .update({ estado, moderador_id: user?.id, fecha_moderacion: new Date().toISOString() })
      .eq('id', id);
    fetchContent();
  }

  if (loading) return <div className="min-h-screen flex items-center justify-center"><span className="text-cyan">Cargando...</span></div>;
  if (!user || !isAdmin) return <Navigate to="/" replace />;

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div 
          className="flex items-center gap-4 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Shield className="text-gold" size={40} />
          <div>
            <h1 className="font-display text-4xl text-gold">PANEL DE ADMINISTRACION</h1>
            <p className="text-text-muted">Moderación de contenido de la comunidad</p>
          </div>
        </motion.div>

        {/* Tabs */}
        <div className="flex gap-4 mb-8">
          {(['pendiente', 'aprobado', 'rechazado'] as const).map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-4 py-2 border transition-all uppercase tracking-wider text-sm ${
                tab === t ? 'border-cyan text-cyan' : 'border-gold-border text-text-muted hover:text-gold'
              }`}
            >
              {t === 'pendiente' && <Clock className="inline mr-2" size={16} />}
              {t === 'aprobado' && <Check className="inline mr-2" size={16} />}
              {t === 'rechazado' && <X className="inline mr-2" size={16} />}
              {t}
            </button>
          ))}
        </div>

        {/* Content Grid */}
        {pendingContent.length === 0 ? (
          <div className="glass p-12 text-center">
            <Image className="mx-auto text-gold mb-4" size={48} />
            <p className="text-text-muted">No hay contenido {tab}.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pendingContent.map(item => (
              <motion.div
                key={item.id}
                className="glass overflow-hidden"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                {item.imagen_url && (
                  <img src={item.imagen_url} alt={item.titulo} className="w-full aspect-square object-cover" />
                )}
                <div className="p-4">
                  <h3 className="font-heading text-lg text-gold">{item.titulo}</h3>
                  <p className="text-text-muted text-sm mt-1 line-clamp-2">{item.descripcion}</p>
                  <p className="text-xs text-text-muted mt-2">
                    {new Date(item.created_at).toLocaleDateString('es-ES')}
                  </p>
                  
                  {tab === 'pendiente' && (
                    <div className="flex gap-2 mt-4">
                      <button
                        onClick={() => updateStatus(item.id, 'aprobado')}
                        className="flex-1 flex items-center justify-center gap-1 bg-success/20 text-success py-2 hover:bg-success/30 transition-colors"
                      >
                        <Check size={16} /> Aprobar
                      </button>
                      <button
                        onClick={() => updateStatus(item.id, 'rechazado')}
                        className="flex-1 flex items-center justify-center gap-1 bg-error/20 text-error py-2 hover:bg-error/30 transition-colors"
                      >
                        <X size={16} /> Rechazar
                      </button>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
