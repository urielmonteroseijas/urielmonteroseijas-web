import type { ReactNode } from 'react';

interface EditorialHeaderProps {
  eyebrow?: ReactNode;
  title: ReactNode;
  align?: 'center' | 'left' | 'right';
  className?: string;
  eyebrowClassName?: string;
  titleClassName?: string;
}

export default function EditorialHeader({
  eyebrow,
  title,
  align = 'center',
  className = '',
  eyebrowClassName = '',
  titleClassName = '',
}: EditorialHeaderProps) {
  const isLeftAligned = align === 'left';
  const isRightAligned = align === 'right';

  const wrapperAlign = isLeftAligned
    ? 'text-center md:text-left'
    : isRightAligned
      ? 'text-center md:text-right'
      : 'text-center';

  const eyebrowJustify = isLeftAligned
    ? 'md:mx-0 md:justify-start'
    : isRightAligned
      ? 'md:mx-0 md:ml-auto md:justify-end'
      : '';

  const ruleJustify = isLeftAligned
    ? 'justify-center md:justify-start'
    : isRightAligned
      ? 'justify-center md:justify-end'
      : 'justify-center';

  return (
    <div className={`${wrapperAlign} ${className}`}>
      {eyebrow && (
        <div
          className={`mx-auto mb-2.5 flex w-full max-w-xl items-center justify-center gap-3 sm:gap-4 ${eyebrowJustify}`}
        >
          <span
            className={`h-px min-w-6 sm:min-w-10 flex-1 bg-gradient-to-l from-gold to-transparent ${
              isLeftAligned ? 'md:hidden' : isRightAligned ? 'md:max-w-28 md:flex-none' : ''
            }`}
          />
          <p
            className={`shrink-0 font-display text-[11px] sm:text-xs uppercase tracking-[0.3em] text-gold font-semibold leading-normal py-0.5 ${eyebrowClassName}`}
          >
            {eyebrow}
          </p>
          <span
            className={`h-px min-w-6 sm:min-w-10 flex-1 bg-gradient-to-r from-gold to-transparent ${
              isLeftAligned ? 'md:max-w-28 md:flex-none' : isRightAligned ? 'md:hidden' : ''
            }`}
          />
        </div>
      )}

      <h1
        className={`font-display text-2xl sm:text-3xl md:text-4xl lg:text-[2.5rem] uppercase tracking-wider font-bold leading-tight drop-shadow-[0_4px_25px_rgba(0,0,0,0.9)] ${titleClassName}`}
      >
        {title}
      </h1>

      <div className={`mt-2.5 sm:mt-3 flex ${ruleJustify}`}>
        <div className="h-[2px] w-48 sm:w-64 max-w-[70vw] bg-gradient-to-r from-transparent via-cyan to-transparent shadow-[0_0_16px_rgba(0,240,255,0.6)]" />
      </div>
    </div>
  );
}
