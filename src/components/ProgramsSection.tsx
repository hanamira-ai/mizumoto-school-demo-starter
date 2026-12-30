import { PROGRAMS_CONTENT, type ProgramIconKey } from '../data/content';
import { EntrepreneurshipIcon, LanguageIcon, ScienceIcon } from './Icons';

function ProgramIcon({ icon }: { icon: ProgramIconKey }) {
  switch (icon) {
    case 'science':
      return <ScienceIcon className="h-6 w-6" />;
    case 'language':
      return <LanguageIcon className="h-6 w-6" />;
    case 'entrepreneurship':
      return <EntrepreneurshipIcon className="h-6 w-6" />;
  }
}

export function ProgramsSection() {
  return (
    <section
      id="program"
      className="scroll-mt-[72px] bg-background py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
        <div className="max-w-2xl space-y-3">
          <h2 className="text-2xl font-bold tracking-tight text-primary sm:text-3xl">
            {PROGRAMS_CONTENT.heading}
          </h2>
          <p className="text-base leading-relaxed text-text-muted">
            {PROGRAMS_CONTENT.intro}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {PROGRAMS_CONTENT.items.map((program) => (
            <article
              key={program.id}
              className="group flex flex-col rounded-[12px] border border-surface bg-surface/50 p-6 shadow-soft transition-transform duration-200 hover:-translate-y-1 sm:p-7"
            >
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-[12px] bg-primary text-on-primary">
                <ProgramIcon icon={program.icon} />
              </div>
              <h3 className="mt-5 text-lg font-bold tracking-tight text-primary sm:text-xl">
                {program.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-text-muted sm:text-base">
                {program.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
