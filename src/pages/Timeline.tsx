import { useState, useEffect } from 'react';
import { supabase, EventoTimeline } from '../lib/supabase';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';

const DECADES = [
  { start: 1960, end: 1969, label: '60s' },
  { start: 1970, end: 1979, label: '70s' },
  { start: 1980, end: 1989, label: '80s' },
  { start: 1990, end: 1999, label: '90s' },
  { start: 2000, end: 2009, label: '00s' },
  { start: 2010, end: 2019, label: '10s' },
  { start: 2020, end: 2030, label: '20s' },
];

export default function Timeline() {
  const [events, setEvents] = useState<EventoTimeline[]>([]);
  const [selectedDecade, setSelectedDecade] = useState(DECADES[0]);
  const [selectedEvent, setSelectedEvent] = useState<EventoTimeline | null>(null);

  useEffect(() => {
    async function fetchEvents() {
      const { data } = await supabase
        .from('eventos_timeline')
        .select('*')
        .gte('year', selectedDecade.start)
        .lte('year', selectedDecade.end)
        .order('year');
      setEvents(data || []);
    }
    fetchEvents();
  }, [selectedDecade]);

  const years = Array.from(
    { length: selectedDecade.end - selectedDecade.start + 1 },
    (_, i) => selectedDecade.start + i
  );

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-7xl mx-auto">
        <SectionHeader subtitle="1962 - 2030" title="Cronograma" />

        {/* Decade Selector */}
        <div className="flex justify-center gap-2 mb-12 flex-wrap">
          {DECADES.map(decade => (
            <button
              key={decade.label}
              onClick={() => setSelectedDecade(decade)}
              className={`px-4 py-2 border transition-all ${
                selectedDecade.label === decade.label
                  ? 'border-cyan text-cyan shadow-glow-cyan'
                  : 'border-gold-border text-text-muted hover:border-gold hover:text-gold'
              }`}
            >
              {decade.label}
            </button>
          ))}
        </div>

        {/* Timeline Line */}
        <div className="relative">
          <div className="absolute left-0 right-0 top-1/2 h-px bg-cyan/30" />
          
          <div className="flex justify-between items-center overflow-x-auto pb-8 scrollbar-hide">
            {years.map(year => {
              const yearEvents = events.filter(e => e.year === year);
              const hasEvents = yearEvents.length > 0;
              
              return (
                <div key={year} className="flex flex-col items-center min-w-[80px] relative">
                  <button
                    onClick={() => hasEvents && setSelectedEvent(yearEvents[0])}
                    className={`w-4 h-4 rounded-full border-2 transition-all ${
                      hasEvents
                        ? 'border-gold bg-gold cursor-pointer hover:shadow-glow-gold'
                        : 'border-text-muted bg-noir-deep cursor-default'
                    } ${selectedEvent?.year === year ? 'shadow-glow-cyan scale-150' : ''}`}
                  />
                  <span className={`mt-2 text-sm ${hasEvents ? 'text-gold' : 'text-text-muted'}`}>
                    {year}
                  </span>
                  {hasEvents && (
                    <span className="text-xs text-cyan mt-1">{yearEvents.length} evento(s)</span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Event Detail */}
        {selectedEvent ? (
          <motion.div
            key={selectedEvent.id}
            className="glass p-8 mt-12 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="flex items-center justify-between mb-4">
              <span className="font-mono text-cyan text-sm">{selectedEvent.year}</span>
              <span className="text-xs uppercase tracking-wider text-text-muted border border-gold-border px-2 py-1">
                {selectedEvent.tipo}
              </span>
            </div>
            <h3 className="font-heading text-2xl text-gold mb-4">{selectedEvent.titulo}</h3>
            <p className="text-text-main">{selectedEvent.descripcion || 'Sin descripcion disponible.'}</p>
          </motion.div>
        ) : (
          <div className="glass p-8 mt-12 max-w-2xl mx-auto text-center">
            <p className="text-text-muted">
              Selecciona un año con eventos para ver los detalles.
              <br />
              <span className="text-cyan text-sm">Los puntos dorados indican eventos registrados.</span>
            </p>
          </div>
        )}

        {/* Navigation Hint */}
        <div className="flex justify-center gap-8 mt-12">
          <button
            onClick={() => {
              const idx = DECADES.indexOf(selectedDecade);
              if (idx > 0) setSelectedDecade(DECADES[idx - 1]);
            }}
            disabled={selectedDecade === DECADES[0]}
            className="flex items-center gap-2 text-text-muted hover:text-cyan disabled:opacity-30"
          >
            <ChevronLeft size={20} /> Década anterior
          </button>
          <button
            onClick={() => {
              const idx = DECADES.indexOf(selectedDecade);
              if (idx < DECADES.length - 1) setSelectedDecade(DECADES[idx + 1]);
            }}
            disabled={selectedDecade === DECADES[DECADES.length - 1]}
            className="flex items-center gap-2 text-text-muted hover:text-cyan disabled:opacity-30"
          >
            Década siguiente <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}
