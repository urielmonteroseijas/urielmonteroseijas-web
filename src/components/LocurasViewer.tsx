import { useEffect, useState } from 'react';
import { X, Play, Pause, ChevronLeft, ChevronRight, Volume2 } from 'lucide-react';
import essay from '../../docs/MIS_LOCURAS_EL_DEDO_ACUSADOR.md?raw';

const scenes = [
  { title: 'El trabajo', text: 'Uno hace casi todo el trabajo. El otro tiene mucho que contar.', detail: 'Lo que alguien deja pendiente termina en manos de sus compañeros.' },
  { title: 'La vigilancia', text: 'Dejamos de mirar lo que ha hecho. Miramos a quién señala.', detail: 'Una pausa visible empieza a ocupar más atención que el trabajo realizado.' },
  { title: 'El encuadre', text: 'Mi acierto me representa. Tu fallo te define.', detail: 'La contribución del primero pierde presencia. La pequeña aportación del segundo se agranda en el relato.' },
  { title: 'El grupo', text: 'El dedo necesita que alguien acepte su forma de juzgar.', detail: 'Cuando el grupo adopta el criterio desigual, los demás empiezan a preparar su defensa.' },
  { title: 'La paradoja', text: 'El que incumple puede conseguir que los demás tengan que ser perfectos para exigirle cuentas.', detail: '¿Qué ocurre cuando protegerse resulta más rentable que contribuir?' },
];

export default function LocurasViewer({ onClose }: { onClose: () => void }) {
  const [scene, setScene] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [voice, setVoice] = useState(false);
  const [reading, setReading] = useState(false);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  useEffect(() => {
    if (!('speechSynthesis' in window)) return;
    const update = () => setVoices(window.speechSynthesis.getVoices());
    update(); window.speechSynthesis.addEventListener('voiceschanged', update);
    return () => { window.speechSynthesis.cancel(); window.speechSynthesis.removeEventListener('voiceschanged', update); };
  }, []);
  useEffect(() => {
    if (!playing) return;
    let active = true;
    const next = () => { if (!active) return; if (scene === scenes.length - 1) setPlaying(false); else setScene(scene + 1); };
    if (voice && 'speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(`${scenes[scene].text} ${scenes[scene].detail}`);
      utterance.lang = 'es-ES'; utterance.voice = voices.find(v => v.lang.toLowerCase().startsWith('es')) || null;
      utterance.onend = next; utterance.onerror = () => { if (active) setPlaying(false); };
      window.speechSynthesis.cancel(); window.speechSynthesis.speak(utterance);
      return () => { active = false; window.speechSynthesis.cancel(); };
    }
    const timer = window.setTimeout(next, 8000);
    return () => { active = false; window.clearTimeout(timer); };
  }, [playing, scene, voice, voices]);
  useEffect(() => {
    const key = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose(); };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [onClose]);
  const select = (index: number) => { setPlaying(false); setScene(Math.max(0, Math.min(scenes.length - 1, index))); };
  const current = scenes[scene];
  return (
    <div className="fixed inset-0 z-[100] bg-black/95 overflow-y-auto p-4 sm:p-8" role="dialog" aria-modal="true" aria-label="El dedo acusador">
      <div className="max-w-4xl mx-auto text-[#edf0ed] pb-12">
        <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4"><span className="font-display text-xl text-gold">Mis locuras <span className="text-xs font-body text-zinc-400 ml-2">Cuaderno de ideas</span></span><button onClick={onClose} aria-label="Cerrar visor" className="p-3 text-zinc-300 hover:text-white"><X size={22}/></button></div>
        <header className="mt-8"><p className="text-cyan text-xs uppercase tracking-widest">Mind → Soc · Hipótesis 01</p><h2 className="font-display text-3xl sm:text-5xl mt-3">El dedo acusador</h2><p className="text-zinc-400 mt-3">Cómo quien incumple puede acabar poniendo las condiciones para pedirle cuentas.</p></header>
        <div className="flex justify-between mt-8 mb-3 text-sm"><span className="text-gold">{current.title}</span><span className="text-zinc-400">{scene + 1} / {scenes.length}</span></div>
        <div className="relative min-h-[240px] rounded-lg bg-[#10151c] p-6 sm:p-10 overflow-hidden flex items-center" aria-label={`Escena: ${current.title}`}>
          {scene < 3 ? <div className="grid grid-cols-[1fr_100px] gap-6 w-full items-center"><div className={`transition-opacity duration-700 ${scene === 1 ? 'opacity-30' : scene === 2 ? 'opacity-10' : ''}`}><span className="text-sm text-zinc-400">Fulanito</span><div className="grid grid-cols-11 gap-1 max-w-[310px] mt-4">{Array.from({length: 99}, (_, i) => <span key={i} className="h-2 rounded-sm bg-cyan/70" />)}</div><span className="text-xs text-zinc-400 block mt-4">99 partes de trabajo</span></div><div className="text-center"><span className="text-sm text-zinc-400">El vigilante</span><div className={`w-6 h-6 mx-auto my-8 bg-gold rounded-sm transition-transform duration-700 ${scene === 2 ? 'scale-[2]' : ''}`}/><span className="text-xs text-zinc-400">1 parte de trabajo</span></div>{scene > 0 && <div className="absolute top-3 left-4 right-4 bg-[#0a0a0c] border-l-2 border-gold px-4 py-2 text-gold text-sm">{scene === 1 ? '«Fulanito ha vuelto a salir a fumar.»' : '«Esta parte la he hecho yo.»'}</div>}</div> : scene === 3 ? <div className="flex justify-around gap-4 w-full text-center text-zinc-300"><span>Compañeros</span><span>Quien dirige</span><span>Quien escucha</span></div> : <p className="font-display text-2xl sm:text-4xl text-gold text-center w-full">¿Y si el grupo trabaja peor?</p>}
        </div>
        <div aria-live="polite" className="mt-6 min-h-[100px]"><p className="font-display text-xl sm:text-2xl">{current.text}</p><p className="text-zinc-400 mt-3">{current.detail}</p></div>
        <div className="border-t border-white/10 pt-5 mt-5 flex flex-wrap gap-2"><button onClick={() => { if (scene === scenes.length - 1 && !playing) setScene(0); setPlaying(!playing); }} className="bg-gold text-black rounded px-4 py-3 flex items-center gap-2">{playing ? <Pause size={16}/> : <Play size={16}/>} {playing ? 'Pausar' : 'Reproducir'}</button><button onClick={() => select(scene - 1)} disabled={scene === 0} aria-label="Escena anterior" className="px-3 border border-white/20 rounded disabled:opacity-30"><ChevronLeft/></button><button onClick={() => select(scene + 1)} disabled={scene === scenes.length - 1} aria-label="Escena siguiente" className="px-3 border border-white/20 rounded disabled:opacity-30"><ChevronRight/></button>{'speechSynthesis' in window && <button onClick={() => setVoice(!voice)} aria-pressed={voice} className="px-4 py-3 border border-white/20 rounded flex items-center gap-2 text-sm"><Volume2 size={16}/> Voz del navegador: {voice ? 'activada' : 'desactivada'}</button>}</div>
        <nav aria-label="Escenas" className="flex flex-wrap gap-2 mt-5">{scenes.map((item, i) => <button key={item.title} onClick={() => select(i)} aria-pressed={scene === i} className={`rounded border px-3 py-2 text-sm ${scene === i ? 'bg-cyan text-black border-cyan' : 'border-white/20 text-zinc-300'}`}>{item.title}</button>)}</nav>
        <p className="text-xs text-zinc-500 mt-4">Proporciones ilustrativas · La voz del navegador es una narración provisional.</p>
        <button onClick={() => { setPlaying(false); setReading(!reading); }} aria-expanded={reading} className="mt-6 border border-gold/50 text-gold rounded px-4 py-3">{reading ? 'Cerrar ensayo' : 'Leer el ensayo completo'}</button>
        {reading && <article className="mt-8 max-w-3xl text-zinc-300 leading-relaxed space-y-4">{essay.split('\n').filter(Boolean).map((line, i) => line.startsWith('# ') ? <h2 key={i} className="font-display text-3xl text-white">{line.slice(2)}</h2> : line.startsWith('## ') ? <h3 key={i} className="font-display text-xl text-gold pt-5">{line.slice(3)}</h3> : <p key={i}>{line.replace(/^> |^- /, '').replace(/\*/g, '')}</p>)}</article>}
      </div>
    </div>
  );
}
