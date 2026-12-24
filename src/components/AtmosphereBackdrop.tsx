import { AnimatePresence, motion } from 'framer-motion';

interface AtmosphereBackdropProps {
  imageSrc?: string;
  imageKey?: string;
  opacity?: number;
  accent?: 'noir' | 'cyan' | 'gold';
}

export default function AtmosphereBackdrop({
  imageSrc,
  imageKey,
  opacity = 0.22,
  accent = 'noir',
}: AtmosphereBackdropProps) {
  const topGlow =
    accent === 'gold'
      ? 'bg-[radial-gradient(circle_at_22%_20%,_rgba(212,175,55,0.09)_0%,_transparent_55%)]'
      : accent === 'cyan'
        ? 'bg-[radial-gradient(circle_at_22%_20%,_rgba(0,229,255,0.10)_0%,_transparent_55%)]'
        : 'bg-[radial-gradient(circle_at_22%_22%,_rgba(0,229,255,0.07)_0%,_transparent_55%)]';

  const bottomGlow =
    accent === 'cyan'
      ? 'bg-[radial-gradient(circle_at_78%_78%,_rgba(0,229,255,0.06)_0%,_transparent_52%)]'
      : 'bg-[radial-gradient(circle_at_78%_78%,_rgba(212,175,55,0.06)_0%,_transparent_52%)]';

  return (
    <>
      <div className={`fixed inset-0 ${topGlow} z-0 pointer-events-none`} aria-hidden="true" />
      <div className={`fixed inset-0 ${bottomGlow} z-0 pointer-events-none`} aria-hidden="true" />
      <div className="fixed inset-0 film-grain opacity-30 z-0 pointer-events-none" aria-hidden="true" />

      {imageSrc && (
        <AnimatePresence mode="wait">
          <motion.div
            key={imageKey || imageSrc}
            initial={{ opacity: 0, scale: 1.02 }}
            animate={{ opacity, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="fixed inset-0 w-full h-full z-0 pointer-events-none overflow-hidden"
            aria-hidden="true"
          >
            <img
              src={imageSrc}
              alt=""
              className="w-full h-full object-cover object-right md:object-[80%_center]"
              style={{
                maskImage: 'linear-gradient(to left, black 22%, transparent 82%)',
                WebkitMaskImage: 'linear-gradient(to left, black 22%, transparent 82%)',
              }}
            />
          </motion.div>
        </AnimatePresence>
      )}
    </>
  );
}
