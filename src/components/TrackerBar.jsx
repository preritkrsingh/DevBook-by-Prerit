import { CheckCircle2, Circle } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

export default function TrackerBar({
  guide,
  isCompleted,
  onToggleComplete,
}) {
  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] pb-4">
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
            <CheckCircle2 size={15} strokeWidth={1.5} />
            Completed
          </>
        ) : (
          <>
            <Circle size={15} strokeWidth={1.5} />
            Mark complete
          </>
        )}
      </Button>
    </div>
  );
}
