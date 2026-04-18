import type { AboutSection } from '../../lib/content-types';

export function About({ data }: { data: AboutSection }) {
  return (
    <section className="py-20 md:py-28">
      <div className="container-custom">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            {data.eyebrow ? (
              <p className="mb-4 text-sm font-medium uppercase tracking-widest text-[var(--color-accent)]">
                {data.eyebrow}
              </p>
            ) : null}
            <h2 className="text-3xl tracking-tight md:text-4xl">{data.headline}</h2>
          </div>

          <div className="lg:col-span-7">
            <div className="space-y-5 text-[var(--color-muted)]">
              {data.body.map((paragraph, index) => (
                <p key={index} className="text-base leading-relaxed md:text-lg">
                  {paragraph}
                </p>
              ))}
            </div>

            {data.stats && data.stats.length > 0 ? (
              <dl className="mt-12 grid grid-cols-2 gap-8 border-t border-[var(--color-border)] pt-8 md:grid-cols-4">
                {data.stats.map((stat, index) => (
                  <div key={index}>
                    <dt className="text-sm text-[var(--color-muted)]">{stat.label}</dt>
                    <dd className="mt-2 text-3xl tracking-tight text-[var(--color-foreground)]">
                      {stat.value}
                    </dd>
                  </div>
                ))}
              </dl>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
