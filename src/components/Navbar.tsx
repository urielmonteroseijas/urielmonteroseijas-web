import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Sparkles, Mail } from 'lucide-react';
import { useState } from 'react';
import ManifestoModal from './ManifestoModal';
import ReaderModal from './ReaderModal';
import PendingModal, { PendingModalConfig } from './PendingModal';

export const SHOWREADER_SAMPLE = {
  title: 'EXPEDIENTE #01: La fusión de las dos pirámides',
  chapters: [
    {
      id: 1,
      title: 'I. La pirámide invertida del talento',
      content: [
        'Escribo novela negra bajo el sol de la Costa del Sol y programo sistemas para dinamitar el formato del libro tradicional. No son dos oficios distintos; son el mismo empeño por entender los mecanismos del engaño.',
        'Durante décadas, la literatura y el software vivieron en parcelas aisladas. El escritor fingía no saber nada de matemáticas; el programador creía que la sintaxis de una narración no tenía rigor algorítmico. Ambos estaban equivocados.',
        'Cuando una inteligencia artificial procesa millones de páginas en segundos, lo que colapsa no es la capacidad técnica de escribir, sino la ilusión del esfuerzo como mérito. La pirámide se ha invertido.',
      ],
    },
    {
      id: 2,
      title: 'II. El impacto en creadores y sistemas',
      content: [
        'La pregunta no es si una máquina puede generar prosa competente; eso ya es un hecho contable. La verdadera fractura ocurre en el valor de la mirada: ¿quién se hace responsable de la sangre en el suelo?',
        'En Boke Noir, el crimen nunca es solo un cadáver. Es el síntoma de una arquitectura urbana corrupta. En el código, un fallo de seguridad no es un error de tipografía; es una puerta trasera que alguien dejó abierta por desidia o cobardía.',
        'ShowReader nació como un experimento para comprobar si una historia puede reaccionar a la respiración del lector en lugar de esperar pacientemente a que pase una hoja de celulosa.',
      ],
    },
    {
      id: 3,
      title: 'III. Hacia la ficción reactiva',
      content: [
        'El papel es un monumento magnífico, pero estático. El lector contemporáneo procesa información en pulsos lumínicos, con el cerebro entrenado por interfaces rápidas y la sospecha constante de que le están vendiendo humo.',
        'La ficción interactiva nativa no consiste en elegir caminos ramificados infantiles. Consiste en modular la tensión dramática mediante ritmo visual, contrastes tipográficos y micro-frecuencias narrativas.',
        'Bienvenido a la resistencia analógica programada desde el abismo digital. Lee despacio: aquí nadie regala finales felices.',
      ],
    },
  ],
};

export default function Navbar() {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [manifestoOpen, setManifestoOpen] = useState(false);
  const [readerOpen, setReaderOpen] = useState(false);
  const [pendingModal, setPendingModal] = useState<PendingModalConfig | null>(null);

  // Bandera para publicar u ocultar el acceso directo a ShowReader junto a Contacto
  // (Mantener en false hasta que el proyecto esté avanzado y listo para lanzamiento)
  const SHOW_SHOWREADER_NAV = false;

  const links = [
    { to: '/', label: 'EL PORTAL' },
    { to: '/mapa', label: 'BOKE NOIR' },
    { to: '/timeline', label: 'MIL VUELTAS' },
    { to: '/ensayos', label: 'ENSAYOS' },
  ];

  const handleOpenContact = () => {
    setPendingModal({
      title: 'Contacto Directo',
      eyebrow: 'Despacho Oficial',
      badge: 'Email',
      description:
        'No esperes que te conteste de inmediato. Para asuntos editoriales, adaptaciones o alianzas técnicas escribe a contacto@urielmonteroseijas.com.',
    });
  };

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/5 bg-[#0a0a0c]/90 backdrop-blur-md h-16 sm:h-[72px] flex items-center">
        <div className="w-full max-w-[1536px] mx-auto px-4 sm:px-8 lg:px-10 flex items-center justify-between gap-4 h-full">
          {/* Izquierda: Logotipo Boke Noir + Nombre del autor (apunta a /autor) */}
          <div className="flex items-center gap-3 sm:gap-4 shrink-0 pr-4 sm:pr-8 border-r border-white/10 lg:border-white/10">
            <button
              type="button"
              onClick={() => setManifestoOpen(true)}
              className="group rounded-full transition-transform duration-300 hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan"
              aria-label="Abrir manifiesto Uriel Montero Seijas"
              title="Manifiesto Imprudente"
            >
              <img
                src="/images/logo-boke-noir.png"
                alt="Logo Boke Noir"
                className="h-10 w-10 sm:h-11 sm:w-11 object-contain rounded-full drop-shadow-[0_0_10px_rgba(0,229,255,0.4)] transition-[filter] duration-300 group-hover:drop-shadow-[0_0_18px_rgba(0,229,255,0.8)]"
              />
            </button>
            <Link to="/autor" className="flex items-center gap-1 sm:gap-1.5 group" title="El Autor · Uriel Montero Seijas">
              <span className="font-display text-sm sm:text-lg md:text-xl text-gold tracking-widest group-hover:brightness-110 transition-all">URIEL</span>
              <span className="font-display text-sm sm:text-lg md:text-xl text-[#e6edf3] tracking-widest">MONTERO</span>
              <span className="font-display text-sm sm:text-lg md:text-xl text-gold tracking-widest group-hover:brightness-110 transition-all">SEIJAS</span>
            </Link>
          </div>

          {/* Centro/Menú principal: El Portal, Boke Noir, Mil Vueltas, Ensayos */}
          <div className="hidden lg:flex items-center gap-1 xl:gap-3 mr-auto pl-2 xl:pl-4">
            {links.map((l) => {
              const isActive =
                l.to === '/'
                  ? location.pathname === '/'
                  : location.pathname === l.to || location.pathname.startsWith(l.to);
              return (
                <Link
                  key={l.to}
                  to={l.to}
                  className={`link-nav flex h-8 px-3 items-center justify-center text-center whitespace-nowrap text-xs xl:text-sm font-medium transition-all ${
                    isActive ? 'active text-cyan' : 'text-[#8b949e] hover:text-[#e6edf3]'
                  }`}
                >
                  {l.label}
                </Link>
              );
            })}
          </div>

          {/* Extremo derecho: ShowReader (proyecto independiente ocultable) + Botón CONTACTO */}
          <div className="hidden sm:flex items-center gap-2.5 shrink-0">
            {SHOW_SHOWREADER_NAV && (
              <button
                type="button"
                onClick={() => setReaderOpen(true)}
                className="px-3 py-1.5 rounded border border-cyan/40 bg-cyan/10 text-cyan text-xs uppercase tracking-wider font-heading hover:border-cyan hover:bg-cyan/20 hover:shadow-[0_0_12px_rgba(0,229,255,0.35)] transition-all flex items-center gap-1.5 font-bold"
                title="Abrir visor interactivo ShowReader"
              >
                <Sparkles size={13} className="text-cyan animate-pulse" />
                <span>SHOWREADER</span>
                <span className="text-[9px] font-mono uppercase bg-cyan/25 text-cyan px-1 py-0.5 rounded border border-cyan/40">DEV</span>
              </button>
            )}

            <button
              type="button"
              onClick={handleOpenContact}
              className="px-3.5 py-1.5 rounded border border-gold/40 text-gold text-xs uppercase tracking-wider font-heading hover:border-gold hover:bg-gold/10 hover:shadow-[0_0_12px_rgba(212,175,55,0.3)] transition-all flex items-center gap-1.5"
            >
              <Mail size={13} className="text-gold" />
              <span>CONTACTO</span>
            </button>
          </div>

          {/* Botón hamburguesa móvil */}
          <button
            type="button"
            className="lg:hidden text-[#e6edf3] hover:text-cyan transition-colors p-1"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menú principal"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Menú móvil */}
        {mobileOpen && (
          <div className="lg:hidden glass border-t border-white/10 bg-[#0a0a0c]/95">
            <div className="px-5 py-4 flex flex-col gap-3">
              {links.map((l) => {
                const isActive =
                  l.to === '/'
                    ? location.pathname === '/'
                    : location.pathname === l.to || location.pathname.startsWith(l.to);
                return (
                  <Link
                    key={l.label}
                    to={l.to}
                    className={`link-nav py-2 text-left text-sm ${
                      isActive ? 'active text-cyan' : 'text-[#8b949e]'
                    }`}
                    onClick={() => setMobileOpen(false)}
                  >
                    {l.label}
                  </Link>
                );
              })}
              <div className="pt-3 border-t border-white/10 flex flex-col gap-2">
                {SHOW_SHOWREADER_NAV && (
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      setReaderOpen(true);
                    }}
                    className="w-full py-2 px-3 text-center rounded border border-cyan bg-cyan/15 text-cyan text-xs uppercase tracking-wider font-heading font-semibold flex items-center justify-center gap-1.5"
                  >
                    <Sparkles size={13} className="text-cyan animate-pulse" />
                    <span>SHOWREADER</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    handleOpenContact();
                  }}
                  className="w-full py-2 px-3 text-center rounded border border-gold/40 text-gold text-xs uppercase tracking-wider font-heading"
                >
                  CONTACTO
                </button>
              </div>
            </div>
          </div>
        )}
      </nav>

      <ManifestoModal open={manifestoOpen} onClose={() => setManifestoOpen(false)} />
      <ReaderModal
        isOpen={readerOpen}
        onClose={() => setReaderOpen(false)}
        bookTitle={SHOWREADER_SAMPLE.title}
        chapters={SHOWREADER_SAMPLE.chapters}
      />
      <PendingModal config={pendingModal} onClose={() => setPendingModal(null)} />
    </>
  );
}
