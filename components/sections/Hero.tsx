import Link from 'next/link';
import type { HeroSection } from '../../lib/content-types';

export function Hero({ data }: { data: HeroSection }) {
  return (
    <section className="relative py-24 md:py-32 lg:py-40">
      <div className="container-custom">
        <div className="max-w-3xl">
          {data.eyebrow ? (
            <p className="mb-4 text-sm font-medium uppercase tracking-widest text-[var(--color-accent)]">
              {data.eyebrow}
            </p>
          ) : null}

          <h1 className="text-4xl leading-tight tracking-tight md:text-5xl lg:text-6xl">
            {data.headline}
          </h1>

          {data.subheadline ? (
            <p className="mt-6 max-w-2xl text-lg text-[var(--color-muted)] md:text-xl">
              {data.subheadline}
            </p>
          ) : null}

          {data.primaryCta || data.secondaryCta ? (
            <div className="mt-10 flex flex-wrap gap-4">
              {data.primaryCta ? (
                <Link
                  href={data.primaryCta.href}
                  className="inline-flex items-center justify-center bg-[var(--color-primary)] px-6 py-3 text-sm font-medium text-[var(--color-background)] transition-opacity hover:opacity-90"
                  style={{ borderRadius: 'var(--radius)' }}
                >
                  {data.primaryCta.label}
                </Link>
              ) : null}
              {data.secondaryCta ? (
                <Link
                  href={data.secondaryCta.href}
                  className="inline-flex items-center justify-center border border-[var(--color-border)] px-6 py-3 text-sm font-medium text-[var(--color-foreground)] transition-colors hover:bg-[var(--color-foreground)]/5"
                  style={{ borderRadius: 'var(--radius)' }}
                >
                  {data.secondaryCta.label}
                </Link>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
