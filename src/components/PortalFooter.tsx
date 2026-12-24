import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Link2, Mail } from 'lucide-react';
import ManifestoModal from './ManifestoModal';
import ContactModal from './ContactModal';
import { ACTIVE_SOCIAL_PROFILES, CONTACT_EMAIL, SITE_NAME } from '../data/siteConfig';

export default function PortalFooter() {
  const [manifestoOpen, setManifestoOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <>
      <footer className="relative z-10 border-t border-gold/20 bg-[#07090d] text-zinc-300">
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
          <div className="grid gap-10 md:grid-cols-[1.3fr_1fr_1fr]">
            <div>
              <Link to="/" className="inline-flex items-center gap-3 group">
                <img
                  src="/images/logo-boke-noir-small.webp"
                  alt="Sello Boke Noir"
                  loading="lazy"
                  className="h-10 w-10 rounded-full object-contain border border-cyan/30"
                />
                <span className="font-display text-lg tracking-widest text-gold group-hover:brightness-110">
                  {SITE_NAME.toUpperCase()}
                </span>
              </Link>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-zinc-400">
                Novela negra mediterránea en la Costa del Sol, ficción criminal y cuaderno abierto de desarrollo literario y técnico.
              </p>
              <button
                type="button"
                onClick={() => setManifestoOpen(true)}
                className="mt-4 inline-flex items-center gap-2 rounded-lg border border-gold/30 bg-gold/5 px-3.5 py-2 text-xs font-mono uppercase tracking-wider text-gold hover:bg-gold/15 transition-colors"
              >
                <BookOpen size={14} />
                Leer Manifiesto Imprudente
              </button>
            </div>

            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-cyan">
                Explorar el portal
              </p>
              <ul className="mt-3 space-y-2 text-sm">
                <li>
                  <Link to="/novelas" className="text-zinc-300 hover:text-gold transition-colors">
                    Novelas y extractos gratuitos
                  </Link>
                </li>
                <li>
                  <Link to="/universo" className="text-zinc-300 hover:text-gold transition-colors">
                    Universo Boke Noir e Inéditos
                  </Link>
                </li>
                <li>
                  <Link to="/delirios" className="text-zinc-300 hover:text-gold transition-colors">
                    Delirios, ensayos y Mil Vueltas
                  </Link>
                </li>
                <li>
                  <Link to="/autor" className="text-zinc-300 hover:text-gold transition-colors">
                    El Autor y su Biografía Apócrifa
                  </Link>
                </li>
                <li>
                  <Link
                    to="/enlaces"
                    className="inline-flex items-center gap-1.5 text-cyan hover:underline underline-offset-4"
                  >
                    <Link2 size={13} />
                    Hub de enlaces (/enlaces)
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-cyan">
                Contacto y canales
              </p>
              <p className="mt-3 text-sm text-zinc-400 leading-relaxed">
                Consultas de lectores, prensa o derechos editoriales.
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setContactOpen(true)}
                  className="inline-flex items-center gap-2 rounded-lg border border-cyan/40 bg-cyan/10 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-cyan hover:bg-cyan/20 transition-colors"
                >
                  <Mail size={14} />
                  Abrir contacto
                </button>
              </div>
              <p className="mt-2.5 font-mono text-xs text-zinc-500 break-all">{CONTACT_EMAIL}</p>

              {ACTIVE_SOCIAL_PROFILES.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {ACTIVE_SOCIAL_PROFILES.map((profile) => (
                    <a
                      key={profile.id}
                      href={profile.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded border border-gold/30 px-2.5 py-1 font-mono text-[11px] text-gold hover:border-cyan hover:text-cyan transition-colors"
                    >
                      {profile.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-zinc-500">
            <p>© {new Date().getFullYear()} {SITE_NAME}. Todos los derechos reservados.</p>
            <p>
              Privacidad: el progreso de lectura se guarda solo en tu navegador. Las visitas se cuentan de forma anónima, sin cookies ni identificadores.
            </p>
          </div>
        </div>
      </footer>

      <ManifestoModal open={manifestoOpen} onClose={() => setManifestoOpen(false)} />
      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </>
  );
}
