import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Mail, Link2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import ContactModal from './ContactModal';

export default function Navbar() {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);

  const links = [
    {
      to: '/novelas',
      label: 'NOVELAS',
      match: ['/novelas', '/obras'],
      badge: '01 · LIBRERÍA',
      thumb: '/images/reglas-noche-optimized.webp',
      thumbClass: 'object-cover',
      subtitle: 'Cinco títulos y extractos gratis',
      desc: 'Saga Boke Noir y thrillers independientes listos para leer al instante.',
    },
    {
      to: '/universo',
      label: 'UNIVERSOS',
      match: ['/universo', '/mapa'],
      badge: '02 · TRES TERRITORIOS',
      thumb: '/images/pequena-fenicia.webp',
      thumbClass: 'object-cover',
      subtitle: 'Boke Noir, Lobo y Justicieros',
      desc: 'Tres universos narrativos, avances en vivo y mapa criminal costeño.',
    },
    {
      to: '/delirios',
      label: 'MIL VUELTAS',
      match: ['/delirios', '/ensayos', '/timeline'],
      badge: '03 · MENTE INQUIETA',
      thumb: '/images/autor-fama/nobel-camisa-flores.jpg',
      thumbClass: 'object-cover object-[50%_20%]',
      subtitle: 'Zoológico, Cine e IA sin humo',
      desc: 'No es un blog: sátiras cotidianas, autopsias de guion y ensayos anti-hype.',
    },
    {
      to: '/autor',
      label: 'EL AUTOR',
      match: ['/autor', '/manifiesto'],
      badge: '04 · DOS CARAS',
      thumb: '/images/autor.webp',
      thumbClass: 'bg-white object-cover object-top',
      subtitle: 'Real ⇄ Biografía Apócrifa',
      desc: 'Manifiesto Imprudente, redes reales y las 6 láminas apócrifas.',
    },
  ];

  const isHomeActive = location.pathname === '/' || location.pathname === '/portal';

  // Sobre la escena de la portada la barra es transparente y no repite el nombre;
  // en cuanto la siguiente sección se acerca a los 72px de la barra, pasa a negro sólido.
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const readScrollY = () =>
      window.scrollY || document.documentElement.scrollTop || document.body.scrollTop || 0;

    const onScroll = () => {
      const heroEl = document.querySelector<HTMLElement>('[data-portada-hero], .escena');
      if (heroEl) {
        const rect = heroEl.getBoundingClientRect();
        setScrolled(rect.bottom <= 96);
      } else {
        setScrolled(readScrollY() > window.innerHeight * 0.5);
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('scroll', onScroll, { capture: true, passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('scroll', onScroll, true);
      window.removeEventListener('resize', onScroll);
    };
  }, [location.pathname]);
  const overScene = isHomeActive && !scrolled && !mobileOpen;

  const isLinkActive = (prefixes: string[]) =>
    prefixes.some((prefix) => location.pathname === prefix || location.pathname.startsWith(`${prefix}/`));

  return (
    <>
      <nav
        style={overScene ? undefined : { backgroundColor: '#0a0a0c' }}
        className={`fixed top-0 left-0 right-0 z-50 h-16 sm:h-[72px] flex items-center transition-colors duration-300 ${
          overScene
            ? 'bg-gradient-to-b from-black/70 to-transparent'
            : 'border-b border-white/10 bg-noir-deep shadow-[0_6px_24px_rgba(0,0,0,0.5)]'
        }`}
      >
        <div className="w-full max-w-[1536px] mx-auto px-4 sm:px-8 lg:px-10 flex items-center justify-between gap-4 h-full">
          {/* Izquierda: Logotipo Boke Noir + Nombre del autor -> ambos llevan a Inicio (/) */}
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className={`flex items-center gap-3 sm:gap-3.5 shrink-0 pr-4 sm:pr-7 border-r border-white/10 group transition-all ${
              isHomeActive ? 'drop-shadow-[0_0_12px_rgba(212,175,55,0.45)]' : ''
            }`}
            title="Inicio · Uriel Montero Seijas"
          >
            <img
              src="/images/logo-boke-noir-small.webp"
              alt="Logo Boke Noir"
              className="h-9 w-9 sm:h-10 sm:w-10 object-contain rounded-full drop-shadow-[0_0_10px_rgba(0,229,255,0.35)] transition-[filter] duration-300 group-hover:drop-shadow-[0_0_16px_rgba(0,229,255,0.75)]"
            />
            <span className={overScene ? 'sr-only' : 'flex items-center gap-1 sm:gap-1.5'}>
              <span className="font-display text-sm sm:text-lg xl:text-xl text-gold tracking-widest group-hover:brightness-110 transition-all">
                URIEL
              </span>
              <span
                className={`font-display text-sm sm:text-lg xl:text-xl tracking-widest transition-colors ${
                  isHomeActive ? 'text-white' : 'text-[#e6edf3]'
                }`}
              >
                MONTERO
              </span>
              <span className="font-display text-sm sm:text-lg xl:text-xl text-gold tracking-widest group-hover:brightness-110 transition-all">
                SEIJAS
              </span>
            </span>
          </Link>

          {/* Centro: 4 secciones limpias orientadas al lector con miniatura al pasar el ratón */}
          <div className="hidden lg:flex items-center gap-1 xl:gap-3 mr-auto pl-2 xl:pl-4">
            {links.map((item) => {
              const active = isLinkActive(item.match);
              return (
                <div key={item.to} className="relative group/nav">
                  <Link
                    to={item.to}
                    className={`link-nav flex h-8 px-3 items-center justify-center text-center whitespace-nowrap text-xs xl:text-sm font-medium transition-all ${
                      active
                        ? 'active text-cyan'
                        : overScene
                          ? 'text-white hover:text-white'
                          : 'text-[#9aa4b0] hover:text-[#e6edf3]'
                    }`}
                  >
                    {item.label}
                  </Link>

                  <div
                    aria-hidden="true"
                    className="pointer-events-none opacity-0 translate-y-1.5 group-hover/nav:opacity-100 group-hover/nav:translate-y-0 transition-all duration-200 absolute left-1/2 -translate-x-1/2 top-full pt-4 z-50 w-64"
                  >
                    <div className="preview-bubble-top p-2.5">
                      <div className="flex items-center justify-between mb-1.5 px-0.5">
                        <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-gold font-bold">
                          {item.badge}
                        </span>
                        <span className="h-1.5 w-1.5 rounded-full bg-cyan shadow-[0_0_6px_#00e5ff]" />
                      </div>
                      <div className="relative h-24 w-full overflow-hidden rounded-lg border border-white/10 bg-black">
                        <img
                          src={item.thumb}
                          alt=""
                          className={`h-full w-full ${item.thumbClass}`}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0c]/85 via-transparent to-transparent" />
                      </div>
                      <p className="mt-2 font-heading text-xs uppercase tracking-wide text-white font-bold">
                        {item.subtitle}
                      </p>
                      <p className="mt-1 text-[11px] text-[#9aa4b0] leading-snug line-clamp-2">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Extremo derecho: Contacto directo funcional */}
          <div className="hidden sm:flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setContactOpen(true)}
              className="px-3.5 py-1.5 rounded border border-gold/45 text-gold text-xs uppercase tracking-wider font-heading hover:border-gold hover:bg-gold/10 hover:shadow-[0_0_12px_rgba(212,175,55,0.3)] transition-all flex items-center gap-1.5"
            >
              <Mail size={13} className="text-gold" />
              <span>CONTACTO</span>
            </button>
          </div>

          {/* Botón hamburguesa móvil */}
          <button
            type="button"
            className="lg:hidden text-[#e6edf3] hover:text-cyan transition-colors p-1.5"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menú principal"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Menú móvil */}
        {mobileOpen && (
          <div className="lg:hidden absolute top-full left-0 right-0 glass border-t border-white/10 bg-[#0a0a0c]/95 shadow-2xl">
            <div className="px-5 py-4 flex flex-col gap-3">
              <Link
                to="/"
                className={`link-nav py-2 text-left text-sm ${
                  isHomeActive ? 'active text-cyan' : 'text-[#9aa4b0]'
                }`}
                onClick={() => setMobileOpen(false)}
              >
                INICIO
              </Link>
              {links.map((item) => {
                const active = isLinkActive(item.match);
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={`link-nav py-2 text-left text-sm ${
                      active ? 'active text-cyan' : 'text-[#9aa4b0]'
                    }`}
                    onClick={() => setMobileOpen(false)}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <Link
                to="/enlaces"
                className="inline-flex items-center gap-2 py-2 text-xs font-mono uppercase tracking-wider text-cyan"
                onClick={() => setMobileOpen(false)}
              >
                <Link2 size={14} />
                <span>Enlaces rápidos (/enlaces)</span>
              </Link>
              <div className="pt-3 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    setContactOpen(true);
                  }}
                  className="w-full py-2.5 px-3 text-center rounded border border-gold/45 text-gold text-xs uppercase tracking-wider font-heading flex items-center justify-center gap-2"
                >
                  <Mail size={14} />
                  <span>CONTACTO</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </nav>

      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </>
  );
}
