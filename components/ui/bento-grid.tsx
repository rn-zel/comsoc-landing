import { type ComponentPropsWithoutRef, type ReactNode } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

import { cn } from '@/lib/utils';

/**
 * Magic UI–style bento layout, themed to match the landing `glass-card` / `gradient-border` system.
 */

interface BentoGridProps extends ComponentPropsWithoutRef<'div'> {
  children: ReactNode;
  className?: string;
}

interface BentoCardProps extends ComponentPropsWithoutRef<'div'> {
  name: string;
  className: string;
  background: ReactNode;
  Icon: React.ElementType;
  description: string;
  href: string;
  cta: string;
}

const BentoGrid = ({ children, className, ...props }: BentoGridProps) => {
  return (
    <div
      className={cn(
        'grid w-full auto-rows-[min(14.5rem,36vh)] grid-cols-1 gap-4 sm:auto-rows-[15.5rem] sm:gap-5',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};

const ctaClassName = cn(
  'pointer-events-auto inline-flex items-center gap-1.5 rounded-full border border-violet-400/25',
  'bg-gradient-to-r from-violet-500/[0.12] via-white/[0.04] to-violet-500/[0.10]',
  'px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-violet-100',
  'shadow-[0_0_20px_-8px_rgba(139,92,246,0.28)] transition-all duration-300',
  'hover:border-violet-300/40 hover:from-violet-500/20 hover:via-white/[0.07] hover:to-violet-500/18 hover:text-white',
  'dark:border-white/12 dark:from-violet-500/12 dark:via-white/[0.04] dark:to-violet-500/12 dark:text-zinc-100',
  'dark:hover:border-violet-300/30 dark:hover:text-white'
);

const BentoCard = ({
  name,
  className,
  background,
  Icon,
  description,
  href,
  cta,
  ...props
}: BentoCardProps) => (
  <div
    className={cn(
      'group relative col-span-1 flex flex-col justify-between overflow-hidden rounded-3xl',
      'glass-card gradient-border shimmer-hover',
      'shadow-[0_18px_48px_-18px_rgba(0,0,0,0.5)]',
      'transition-[transform,box-shadow,border-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]',
      'hover:shadow-[0_24px_56px_-20px_rgba(0,0,0,0.48),0_0_44px_-12px_rgba(56,189,248,0.14)]',
      className
    )}
    {...props}
  >
    <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]">{background}</div>
    {/* Top gloss — matches highlight cards on About */}
    <div
      className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-80"
      style={{
        background:
          'radial-gradient(ellipse 90% 55% at 15% -10%, rgba(255,255,255,0.09), transparent 52%), radial-gradient(ellipse 70% 45% at 90% 0%, rgba(139,92,246,0.08), transparent 48%)',
      }}
    />
    <div className="relative z-[1] flex min-h-0 flex-1 flex-col p-5 sm:p-6">
      <div
        className={cn(
          'pointer-events-none flex min-h-0 flex-1 flex-col gap-3 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]',
          'lg:group-hover:-translate-y-9'
        )}
      >
        <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.06] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] sm:h-12 sm:w-12">
          <Icon
            className="h-[1.35rem] w-[1.35rem] text-violet-100/95 sm:h-6 sm:w-6"
            strokeWidth={1.65}
            aria-hidden
          />
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="text-base font-semibold tracking-tight text-white sm:text-lg">{name}</h3>
          <p className="mt-2 max-w-lg text-sm leading-relaxed text-zinc-400 sm:text-[0.9375rem]">{description}</p>
        </div>
      </div>

      <div
        className={cn(
          'pointer-events-none relative z-[2] mt-4 flex w-full shrink-0 flex-row items-center lg:hidden'
        )}
      >
        <Link href={href} prefetch className={ctaClassName}>
          {cta}
          <ArrowRight className="size-3.5 shrink-0 opacity-90 rtl:rotate-180" aria-hidden />
        </Link>
      </div>
    </div>

    <div
      className={cn(
        'pointer-events-none absolute bottom-0 left-0 right-0 z-[2] hidden translate-y-12 flex-row items-center justify-start p-5 opacity-0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:p-6 lg:flex',
        'group-hover:translate-y-0 group-hover:opacity-100'
      )}
    >
      <Link href={href} prefetch className={ctaClassName}>
        {cta}
        <ArrowRight className="size-3.5 shrink-0 opacity-90 rtl:rotate-180" aria-hidden />
      </Link>
    </div>

    <div className="pointer-events-none absolute inset-0 rounded-[inherit] bg-gradient-to-t from-[#06060a]/35 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
  </div>
);

export { BentoCard, BentoGrid };
