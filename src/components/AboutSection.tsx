import { ABOUT_CONTENT } from '../data/content';

export function AboutSection() {
  return (
    <section
      id="tentang"
      className="scroll-mt-[72px] bg-surface py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="space-y-4 lg:col-span-7">
            <h2 className="text-2xl font-bold tracking-tight text-primary sm:text-3xl">
              {ABOUT_CONTENT.heading}
            </h2>
            <p className="max-w-2xl text-base leading-relaxed text-text sm:text-lg">
              {ABOUT_CONTENT.text}
            </p>
          </div>

          <div className="rounded-[12px] border border-primary/10 bg-background p-6 shadow-soft lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-text-muted">
              {ABOUT_CONTENT.visionLabel}
            </p>
            <p className="mt-2.5 text-base font-medium leading-relaxed text-primary sm:text-lg">
              {ABOUT_CONTENT.vision}
            </p>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:mt-12 sm:grid-cols-3 sm:gap-6">
          {ABOUT_CONTENT.stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-[12px] border border-primary/10 bg-background px-6 py-6 shadow-soft"
            >
              <p
                className="text-3xl font-extrabold tracking-tight text-primary sm:text-4xl"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                {stat.value}
              </p>
              <p className="mt-2 text-sm font-medium text-text-muted">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
