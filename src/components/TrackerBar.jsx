import { CheckCircle2, Circle } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

const SR_DAYS = [0, 1, 3, 7, 15, 30];

export default function TrackerBar({
  guide,
  isCompleted,
  onToggleComplete,
  srDays = [],
  onToggleSrDay,
}) {
  return (
    <Card className="mb-6 p-4">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Badge>{guide.sectionTitle}</Badge>
          <span className="font-mono text-[12px] tabular-nums text-[var(--subtle-foreground)]">
            {guide.readMinutes} min read
          </span>
        </div>

        <Button
          variant={isCompleted ? 'accent' : 'secondary'}
          size="sm"
          onClick={onToggleComplete}
        >
          {isCompleted ? (
            <>
              <CheckCircle2 size={16} strokeWidth={1.5} />
              Completed
            </>
          ) : (
            <>
              <Circle size={16} strokeWidth={1.5} />
              Mark complete
            </>
          )}
        </Button>
      </div>

      {/* 30-Day Spaced Repetition Keycaps */}
      <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-[var(--border)] pt-3">
        <span className="text-[12px] text-[var(--subtle-foreground)]">
          Spaced repetition
        </span>
        <div className="flex flex-wrap items-center gap-1.5">
          {SR_DAYS.map((day) => {
            const done = srDays.includes(day);
            return (
              <button
                key={day}
                type="button"
                onClick={() => onToggleSrDay(day)}
                className={`h-6 rounded-[4px] border px-2 font-mono text-[11px] tabular-nums transition-colors duration-150 cursor-pointer ${
                  done
                    ? 'border-[var(--accent)]/40 bg-[var(--accent-soft)] text-[var(--accent)]'
                    : 'border-[var(--border)] bg-[var(--muted)] text-[var(--subtle-foreground)] hover:text-[var(--foreground)]'
                }`}
              >
                {day === 0 ? 'D0' : `D${day}`}
              </button>
            );
          })}
        </div>
      </div>
    </Card>
  );
}
