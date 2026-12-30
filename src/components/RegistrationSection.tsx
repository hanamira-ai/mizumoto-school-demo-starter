import { REGISTRATION_CONTENT } from '../data/content';

export function RegistrationSection() {
  return (
    <section
      id="pendaftaran"
      className="scroll-mt-[72px] bg-background py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
        <div className="max-w-2xl space-y-3">
          <h2 className="text-2xl font-bold tracking-tight text-primary sm:text-3xl">
            {REGISTRATION_CONTENT.heading}
          </h2>
          <p className="text-base leading-relaxed text-text-muted">
            {REGISTRATION_CONTENT.intro}
          </p>
        </div>

        <ol className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-4 md:gap-5">
          {REGISTRATION_CONTENT.steps.map((step, index) => {
            const isLast = index === REGISTRATION_CONTENT.steps.length - 1;
            return (
              <li
                key={step.number}
                className="relative flex flex-row items-start gap-4 md:flex-col md:gap-0"
              >
                {/* Connecting line on mobile (vertical) */}
                {!isLast && (
                  <span
                    aria-hidden="true"
                    className="absolute left-5 top-12 -bottom-6 w-px bg-primary/20 md:hidden"
                  />
                )}

                {/* Connecting line on desktop (horizontal) */}
                {!isLast && (
                  <span
                    aria-hidden="true"
                    className="hidden md:absolute md:left-12 md:right-[-1.25rem] md:top-5 md:block md:h-px md:bg-primary/20"
                  />
                )}

                <span
                  className="relative z-10 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-extrabold text-on-primary shadow-soft"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {step.number}
                </span>

                <div className="min-w-0 flex-1 pb-2 md:mt-5 md:pb-0">
                  <h3 className="text-base font-bold text-primary sm:text-lg">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-text-muted">
                    {step.description}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
