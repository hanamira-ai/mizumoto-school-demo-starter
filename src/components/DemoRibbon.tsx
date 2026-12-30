import { ACTIVE_PACKAGE, PACKAGE_INFO, SHOW_DEMO_RIBBON } from '../config/site';

export function DemoRibbon() {
  if (!SHOW_DEMO_RIBBON) {
    return null;
  }

  const info = PACKAGE_INFO[ACTIVE_PACKAGE];

  return (
    <div
      aria-label={info.ribbonLabel}
      className="w-full bg-primary text-on-primary text-xs sm:text-sm"
    >
      <div className="mx-auto flex max-w-[1120px] flex-wrap items-center justify-center gap-x-2.5 gap-y-0.5 px-4 py-2 text-center">
        <span className="font-semibold tracking-wide">{info.ribbonLabel}</span>
        <span aria-hidden="true" className="opacity-60">
          •
        </span>
        <span className="font-medium opacity-95">{info.price}</span>
      </div>
    </div>
  );
}
