import Link from 'next/link';
import type { CtaSection } from '../../lib/content-types';

export function Cta({ data }: { data: CtaSection }) {
  return (
    <section className="py-20 md:py-28">
      <div className="container-custom">
        <div
          className="flex flex-col items-center gap-6 bg-[var(--color-foreground)] px-8 py-16 text-center text-[var(--color-background)] md:px-16 md:py-20"
          style={{ borderRadius: 'var(--radius)' }}
        >
          <h2 className="max-w-2xl text-3xl tracking-tight md:text-4xl">{data.headline}</h2>
          {data.subheadline ? (
            <p className="max-w-xl text-base text-[var(--color-background)]/70 md:text-lg">
              {data.subheadline}
            </p>
          ) : null}
          <Link
            href={data.primaryCta.href}
            className="mt-2 inline-flex items-center justify-center bg-[var(--color-background)] px-6 py-3 text-sm font-medium text-[var(--color-foreground)] transition-opacity hover:opacity-90"
            style={{ borderRadius: 'var(--radius)' }}
          >
            {data.primaryCta.label}
          </Link>
        </div>
      </div>
    </section>
  );
}
