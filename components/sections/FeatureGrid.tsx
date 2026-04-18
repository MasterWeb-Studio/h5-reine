import * as Icons from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { FeatureGridSection } from '../../lib/content-types';

function resolveIcon(name: string): LucideIcon {
  const registry = Icons as unknown as Record<string, LucideIcon>;
  return registry[name] ?? Icons.Sparkles;
}

export function FeatureGrid({ data }: { data: FeatureGridSection }) {
  const columns = data.items.length >= 4 ? 'md:grid-cols-2 lg:grid-cols-4' : 'md:grid-cols-3';

  return (
    <section className="py-20 md:py-28">
      <div className="container-custom">
        <div className="mx-auto max-w-2xl text-center">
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

        <div className={`mt-16 grid grid-cols-1 gap-8 ${columns}`}>
          {data.items.map((item, index) => {
            const Icon = resolveIcon(item.icon);
            return (
              <div key={index} className="flex flex-col">
                <div
                  className="mb-5 inline-flex h-12 w-12 items-center justify-center bg-[var(--color-foreground)]/5 text-[var(--color-accent)]"
                  style={{ borderRadius: 'var(--radius)' }}
                >
                  <Icon className="h-6 w-6" strokeWidth={1.5} />
                </div>
                <h3 className="text-lg font-medium">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
