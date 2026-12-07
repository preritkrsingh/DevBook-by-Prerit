import { CheckCircle2, Circle, Bookmark } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

export default function TrackerBar({
  guide,
  isCompleted,
  onToggleComplete,
  isBookmarked,
  onToggleBookmark,
}) {
  return (
    <Card className="mb-6 flex flex-wrap items-center justify-between gap-3 p-3.5 sm:px-4">
      <div className="flex items-center gap-3">
        <Badge>{guide.sectionTitle}</Badge>
        <span className="font-mono text-[12px] tabular-nums text-[var(--subtle-foreground)]">
          {guide.readMinutes} min read
        </span>
      </div>

      <div className="flex items-center gap-2">
        <Button
          variant={isBookmarked ? 'accent' : 'ghost'}
          size="sm"
          onClick={onToggleBookmark}
          title={isBookmarked ? 'Remove bookmark' : 'Bookmark topic'}
        >
          <Bookmark
            size={15}
            strokeWidth={1.5}
            className={isBookmarked ? 'fill-current' : ''}
          />
          <span className="hidden sm:inline">
            {isBookmarked ? 'Saved' : 'Save'}
          </span>
        </Button>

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
    </Card>
  );
}
