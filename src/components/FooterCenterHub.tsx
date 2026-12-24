import { Link } from 'react-router-dom';
import { ACTIVE_SOCIAL_PROFILES, CONTACT_EMAIL } from '../data/siteConfig';

interface FooterCenterHubProps {
  counter: string;
}

/**
 * Núcleo central compartido por las barras fijas inferiores:
 * contador de escena + correo directo + acceso a /enlaces + redes activas (si las hay).
 */
export default function FooterCenterHub({ counter }: FooterCenterHubProps) {
  return (
    <div className="footer-center-hub hidden sm:flex items-center gap-3 sm:gap-4 px-4 py-1.5 rounded-full border border-white/5 bg-[#0a0a0c]/85 backdrop-blur-md shadow-[0_0_20px_rgba(0,0,0,0.5)]">
      <span className="hub-counter font-mono text-xs text-gold font-bold tracking-widest whitespace-nowrap">
        {counter}
      </span>

      <span className="hub-divider h-4 w-px bg-white/10" aria-hidden="true" />

      <div className="hub-socials flex items-center gap-2">
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="btn-hub-social w-[30px] h-[30px] rounded-full border border-[#D4AF37]/50 bg-[#0a0a0c]/80 text-[#D4AF37] hover:border-cyan hover:text-cyan hover:shadow-[0_0_12px_rgba(0,229,255,0.5)] transition-all flex items-center justify-center text-xs font-mono font-bold leading-none"
          title={`Escribir a ${CONTACT_EMAIL}`}
          aria-label="Contacto por Email"
        >
          ✉
        </a>
        <Link
          to="/enlaces"
          className="px-2.5 h-[30px] rounded-full border border-white/15 bg-white/[0.03] text-[#8b949e] hover:border-cyan hover:text-cyan transition-all inline-flex items-center text-[10px] font-mono uppercase tracking-wider"
          title="Hub de enlaces y redes"
        >
          Enlaces
        </Link>
        {ACTIVE_SOCIAL_PROFILES.map((profile) => (
          <a
            key={profile.id}
            href={profile.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-hub-social w-[30px] h-[30px] rounded-full border border-[#D4AF37]/50 bg-[#0a0a0c]/80 text-[#D4AF37] hover:border-cyan hover:text-cyan hover:shadow-[0_0_12px_rgba(0,229,255,0.5)] transition-all flex items-center justify-center text-[10px] font-mono font-bold leading-none tracking-tighter"
            title={profile.label}
            aria-label={profile.label}
          >
            {profile.shortLabel}
          </a>
        ))}
      </div>
    </div>
  );
}
