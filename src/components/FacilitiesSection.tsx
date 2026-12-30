import { FACILITIES_CONTENT, type FacilityIconKey } from '../data/content';
import {
  BookIcon,
  ClassroomIcon,
  ComputerIcon,
  PrayerRoomIcon,
  ScienceIcon,
  SportsFieldIcon,
} from './Icons';

function FacilityIcon({ icon }: { icon: FacilityIconKey }) {
  switch (icon) {
    case 'scienceLab':
      return <ScienceIcon className="h-5 w-5" />;
    case 'computerLab':
      return <ComputerIcon className="h-5 w-5" />;
    case 'library':
      return <BookIcon className="h-5 w-5" />;
    case 'sportsField':
      return <SportsFieldIcon className="h-5 w-5" />;
    case 'classroom':
      return <ClassroomIcon className="h-5 w-5" />;
    case 'prayerRoom':
      return <PrayerRoomIcon className="h-5 w-5" />;
  }
}

export function FacilitiesSection() {
  return (
    <section
      id="fasilitas"
      className="scroll-mt-[72px] bg-surface py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
        <div className="max-w-2xl space-y-3">
          <h2 className="text-2xl font-bold tracking-tight text-primary sm:text-3xl">
            {FACILITIES_CONTENT.heading}
          </h2>
          <p className="text-base leading-relaxed text-text-muted">
            {FACILITIES_CONTENT.intro}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {FACILITIES_CONTENT.items.map((facility) => (
            <div
              key={facility.id}
              className="flex items-start gap-4 rounded-[12px] border border-primary/10 bg-background p-5 shadow-soft"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-accent text-on-accent">
                <FacilityIcon icon={facility.icon} />
              </div>
              <div className="min-w-0">
                <h3 className="text-base font-bold text-primary">
                  {facility.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-text-muted">
                  {facility.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
