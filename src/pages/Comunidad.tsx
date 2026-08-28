import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { supabase, FanContent } from '../lib/supabase';
import { motion } from 'framer-motion';
import { Upload, Image, Send, CheckCircle, Clock } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';

export default function Comunidad() {
  const { user } = useAuth();
  const [fanContent, setFanContent] = useState<FanContent[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [titulo, setTitulo] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    async function fetchContent() {
      const { data } = await supabase
        .from('fan_content')
        .select('*')
        .eq('estado', 'aprobado')
        .order('created_at', { ascending: false });
      setFanContent(data || []);
    }
    fetchContent();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !file) return;
    
    setUploading(true);
    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${user.id}-${Date.now()}.${fileExt}`;
      
      const { error: uploadError } = await supabase.storage
        .from('fan-content')
        .upload(fileName, file);
      
      if (uploadError) throw uploadError;

      const { data: { publicUrl } } = supabase.storage
        .from('fan-content')
        .getPublicUrl(fileName);

      await supabase.from('fan_content').insert({
        user_id: user.id,
        titulo,
        descripcion,
        imagen_url: publicUrl,
        tipo: 'fanart',
        estado: 'pendiente'
      });

      setSuccess(true);
      setTitulo('');
      setDescripcion('');
      setFile(null);
      setTimeout(() => {
        setShowForm(false);
        setSuccess(false);
      }, 2000);
    } catch (err) {
      console.error(err);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-7xl mx-auto">
        <SectionHeader subtitle="El arte de los fans" title="Comunidad" />

        {/* Submit Button */}
        {user && (
          <div className="text-center mb-12">
            <button onClick={() => setShowForm(true)} className="btn-cyan inline-flex items-center gap-2">
              <Upload size={18} /> Enviar mi creacion
            </button>
          </div>
        )}

        {/* Gallery */}
        {fanContent.length === 0 ? (
          <div className="glass p-12 text-center max-w-2xl mx-auto">
            <Image className="mx-auto text-gold mb-4" size={48} />
            <h3 className="font-heading text-2xl text-gold mb-4">Se el primero</h3>
            <p className="text-text-muted">
              Aun no hay contenido aprobado. Envia tu fanart, ilustracion o creacion 
              y forma parte de la historia.
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {fanContent.map((item, idx) => (
              <motion.div
                key={item.id}
                className="glass overflow-hidden"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
              >
                {item.imagen_url && (
                  <img src={item.imagen_url} alt={item.titulo} className="w-full aspect-square object-cover" />
                )}
                <div className="p-4">
                  <h3 className="font-heading text-lg text-gold">{item.titulo}</h3>
                  <p className="text-text-muted text-sm mt-1">{item.descripcion}</p>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Submit Form Modal */}
        {showForm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-noir-overlay" onClick={() => setShowForm(false)}>
            <motion.div
              className="glass p-8 max-w-md w-full"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              onClick={e => e.stopPropagation()}
            >
              {success ? (
                <div className="text-center py-8">
                  <CheckCircle className="mx-auto text-success mb-4" size={48} />
                  <h3 className="font-heading text-2xl text-gold">Enviado</h3>
                  <p className="text-text-muted mt-2">Tu contenido está pendiente de moderación.</p>
                </div>
              ) : (
                <>
                  <h3 className="font-heading text-2xl text-gold mb-6">Enviar Creación</h3>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <input
                      type="text"
                      placeholder="Título"
                      value={titulo}
                      onChange={e => setTitulo(e.target.value)}
                      className="w-full bg-noir-deep border border-gold-border px-4 py-3 text-text-main focus:border-cyan focus:outline-none"
                      required
                    />
                    <textarea
                      placeholder="Descripción (opcional)"
                      value={descripcion}
                      onChange={e => setDescripcion(e.target.value)}
                      className="w-full bg-noir-deep border border-gold-border px-4 py-3 text-text-main focus:border-cyan focus:outline-none h-24 resize-none"
                    />
                    <div className="border border-dashed border-gold-border p-6 text-center">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={e => setFile(e.target.files?.[0] || null)}
                        className="hidden"
                        id="file-input"
                        required
                      />
                      <label htmlFor="file-input" className="cursor-pointer">
                        {file ? (
                          <span className="text-cyan">{file.name}</span>
                        ) : (
                          <span className="text-text-muted">Haz clic para seleccionar imagen</span>
                        )}
                      </label>
                    </div>
                    <div className="flex gap-4">
                      <button type="button" onClick={() => setShowForm(false)} className="flex-1 border border-gold-border py-3 text-text-muted hover:text-text-main">
                        Cancelar
                      </button>
                      <button type="submit" className="flex-1 btn-gold flex items-center justify-center gap-2" disabled={uploading}>
                        {uploading ? <Clock size={18} /> : <Send size={18} />}
                        {uploading ? 'Enviando...' : 'Enviar'}
                      </button>
                    </div>
                  </form>
                </>
              )}
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
}
