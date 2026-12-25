import RocketIcon from '@/shared/assets/icons/no-epics-1.svg';
import CompassIcon from '@/shared/assets/icons/no-epics-2.svg';
import GridIcon from '@/shared/assets/icons/no-epics-3.svg';
import PlusIcon from '@/shared/assets/icons/no-epics-4.svg';

const tileClass = 'flex size-16 items-center justify-center rounded-lg';

export function NoEpicsIllustration() {
  return (
    <div
      className="relative flex size-64 items-center justify-center"
      aria-hidden
    >
      <div className="absolute inset-0 rounded-xl bg-highlight-soft opacity-50 blur-3xl" />
      <div className="relative flex size-56 items-center justify-center rounded-4xl border border-surface/40 bg-background-alt shadow-2xl shadow-brand/10 backdrop-blur-xs">
        <div className="grid grid-cols-2 gap-3">
          <div className={`${tileClass} bg-brand-bright/20`}>
            <RocketIcon className="size-6.5" />
          </div>
          <div className={`${tileClass} bg-input`}>
            <CompassIcon className="h-5.75 w-3.5" />
          </div>
          <div className={`${tileClass} bg-input`}>
            <GridIcon className="size-5.75" />
          </div>
          <div
            className={`${tileClass} border-2 border-dashed border-brand/20 bg-brand/5`}
          >
            <PlusIcon className="size-3.5" />
          </div>
        </div>
      </div>
    </div>
  );
}
