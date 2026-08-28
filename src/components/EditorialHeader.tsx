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
          className={`mx-auto mb-4 flex w-full max-w-xl items-center justify-center gap-5 ${eyebrowJustify}`}
        >
          <span
            className={`h-px min-w-10 flex-1 bg-gradient-to-l from-gold to-transparent ${
              isLeftAligned ? 'md:hidden' : isRightAligned ? 'md:max-w-32 md:flex-none' : ''
            }`}
          />
          <p
            className={`shrink-0 font-display text-sm uppercase tracking-[0.38em] text-gold md:text-base ${eyebrowClassName}`}
          >
            {eyebrow}
          </p>
          <span
            className={`h-px min-w-10 flex-1 bg-gradient-to-r from-gold to-transparent ${
              isLeftAligned ? 'md:max-w-32 md:flex-none' : isRightAligned ? 'md:hidden' : ''
            }`}
          />
        </div>
      )}

      <h1
        className={`font-display text-4xl uppercase tracking-wide md:text-6xl lg:text-7xl ${titleClassName}`}
      >
        {title}
      </h1>

      <div className={`mt-6 flex ${ruleJustify}`}>
        <div className="h-[2px] w-72 max-w-[74vw] bg-gradient-to-r from-transparent via-cyan to-transparent shadow-[0_0_18px_rgba(0,240,255,0.34)] md:w-80" />
      </div>
    </div>
  );
}
