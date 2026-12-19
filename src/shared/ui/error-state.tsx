import WrongIcon from '@/shared/assets/icons/wrong.svg';

type ErrorStateProps = {
  message: string;
  onRetry: () => void;
};

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-6 py-16 text-center">
      <div className="flex flex-col items-center gap-6">
        <div className="flex items-center justify-center rounded-xl bg-error-light px-4.5 py-5">
          <WrongIcon
            className="h-[24.75px] w-[27.5px] text-error"
            aria-hidden
          />
        </div>

        <div className="flex max-w-xs flex-col items-center gap-2">
          <h1 className="text-h3 text-primary-deep">Something went wrong</h1>
          <p className="text-body-lg text-text-secondary" role="alert">
            {message}
          </p>
        </div>

        <button
          type="button"
          onClick={onRetry}
          className="cursor-pointer rounded-xs bg-primary-deep px-6 py-2.5 text-label-lg text-surface hover:bg-primary-deep/90"
        >
          Retry Connection
        </button>
      </div>
    </div>
  );
}
