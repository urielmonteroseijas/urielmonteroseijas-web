import { useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { Check, Copy, Link2, Mail, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ACTIVE_SOCIAL_PROFILES, CONTACT_EMAIL } from '../data/siteConfig';

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
}

const INQUIRY_INTENTS = [
  { id: 'lectores', label: 'Lectores y reseñas', subject: 'Mensaje de lector · Portal UMS' },
  { id: 'prensa', label: 'Prensa / Entrevistas', subject: 'Prensa y entrevista · Uriel Montero Seijas' },
  { id: 'derechos', label: 'Editoriales y derechos', subject: 'Derechos / Edición · Uriel Montero Seijas' },
] as const;

export default function ContactModal({ open, onClose }: ContactModalProps) {
  const [selectedIntent, setSelectedIntent] = useState<(typeof INQUIRY_INTENTS)[number]['id']>('lectores');
  const [copied, setCopied] = useState(false);

  const intent = INQUIRY_INTENTS.find((item) => item.id === selectedIntent) ?? INQUIRY_INTENTS[0];
  const mailtoHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(intent.subject)}`;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <Dialog.Root open={open} onOpenChange={(nextOpen) => { if (!nextOpen) onClose(); }}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[110] bg-black/80 backdrop-blur-sm" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed inset-0 z-[111] m-auto h-fit max-h-[90dvh] w-[calc(100%-2rem)] max-w-lg overflow-y-auto rounded-xl border border-gold/35 bg-[#0b0d11] p-6 sm:p-7 shadow-[0_0_45px_rgba(0,0,0,0.75)] focus:outline-none"
        >
          <Dialog.Close asChild>
            <button
              type="button"
              className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-black/40 text-zinc-400 hover:border-gold/50 hover:text-gold transition-colors"
              aria-label="Cerrar ventana de contacto"
            >
              <X size={18} />
            </button>
          </Dialog.Close>

          <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-cyan">
            Despacho directo
          </span>
          <Dialog.Title className="mt-2 font-heading text-3xl text-gold">
            Contacto
          </Dialog.Title>
          <p className="mt-3 text-sm leading-relaxed text-text-muted">
            Leo todos los correos aunque no siempre conteste al instante. Elige el asunto o copia la dirección directamente.
          </p>

          <div className="mt-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-400 mb-2">
              Motivo del mensaje
            </p>
            <div className="flex flex-wrap gap-2">
              {INQUIRY_INTENTS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedIntent(item.id)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                    selectedIntent === item.id
                      ? 'border-cyan bg-cyan/15 text-cyan'
                      : 'border-white/10 bg-white/[0.02] text-zinc-300 hover:border-white/25 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5 rounded-lg border border-white/10 bg-black/40 p-4">
            <p className="font-mono text-[11px] text-zinc-400 mb-1">Correo oficial</p>
            <p className="font-mono text-sm sm:text-base text-gold break-all select-all">
              {CONTACT_EMAIL}
            </p>
            <div className="mt-4 flex flex-wrap gap-2.5">
              <a
                href={mailtoHref}
                className="inline-flex items-center gap-2 rounded-lg bg-gold px-4 py-2 text-xs font-bold uppercase tracking-wider text-black hover:brightness-110 transition-all"
              >
                <Mail size={14} />
                Abrir correo
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-lg border border-cyan/40 bg-cyan/10 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-cyan hover:bg-cyan/20 transition-colors"
              >
                {copied ? <Check size={14} /> : <Copy size={14} />}
                {copied ? 'Copiado' : 'Copiar email'}
              </button>
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs text-zinc-400">
            <Link
              to="/enlaces"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 text-cyan hover:underline underline-offset-4"
            >
              <Link2 size={14} />
              Ir a /enlaces (redes y accesos)
            </Link>

            {ACTIVE_SOCIAL_PROFILES.length > 0 && (
              <div className="flex items-center gap-2">
                {ACTIVE_SOCIAL_PROFILES.map((profile) => (
                  <a
                    key={profile.id}
                    href={profile.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded border border-gold/30 px-2 py-1 font-mono text-[11px] text-gold hover:border-cyan hover:text-cyan transition-colors"
                  >
                    {profile.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
