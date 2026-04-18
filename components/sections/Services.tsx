import { Check } from 'lucide-react';
import type { ServicesSection } from '../../lib/content-types';

export function Services({ data }: { data: ServicesSection }) {
  return (
    <section className="py-20 md:py-28">
      <div className="container-custom">
        <div className="max-w-2xl">
          {data.eyebrow ? (
            <p className="mb-4 text-sm font-medium uppercase tracking-widest text-[var(--color-accent)]">
              {data.eyebrow}
            </p>
          ) : null}
          <h2 className="text-3xl tracking-tight md:text-4xl">{data.headline}</h2>
          {data.description ? (
            <p className="mt-4 text-[var(--color-muted)]">{data.description}</p>
          ) : null}
        </div>

        <div className="mt-16 grid grid-cols-1 gap-px overflow-hidden border border-[var(--color-border)] bg-[var(--color-border)] md:grid-cols-2 lg:grid-cols-3"
          style={{ borderRadius: 'var(--radius)' }}
        >
          {data.items.map((item, index) => (
            <div
              key={index}
              className="flex flex-col bg-[var(--color-background)] p-8"
            >
              <h3 className="text-xl font-medium">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted)]">
                {item.description}
              </p>
              {item.bullets && item.bullets.length > 0 ? (
                <ul className="mt-6 space-y-2">
                  {item.bullets.map((bullet, bIndex) => (
                    <li
                      key={bIndex}
                      className="flex items-start gap-2 text-sm text-[var(--color-foreground)]"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent)]"
                        strokeWidth={2}
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
