import { formatDayLabel } from "../lib/date";

function DateSeparator({ date }) {
  return (
    <div className="my-3 flex justify-center">
      <span className="rounded-lg bg-ci-pill px-3 py-1 text-xs font-medium text-ci-pill-text shadow-sm">
        {formatDayLabel(date)}
      </span>
    </div>
  );
}

export default DateSeparator;
