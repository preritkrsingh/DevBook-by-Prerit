import { useState, useEffect } from 'react';
import MarkdownReader from './MarkdownReader';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import {
  RotateCcw,
  Eye,
  CheckCircle2,
  XCircle,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

export default function QuizMode({ guide, savedScore, onSaveScore }) {
  const items = guide.quizItems || [];
  const [mode, setMode] = useState('quiz'); // 'quiz' | 'flashcard'
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [answers, setAnswers] = useState({});

  useEffect(() => {
    setIndex(0);
    setRevealed(false);
    setAnswers({});
  }, [guide.id]);

  if (items.length === 0) {
    return (
      <Card className="p-8 text-center">
        <p className="text-[13px] text-[var(--muted-foreground)]">
          This guide is a full reference without a standalone quiz. Use Read notes to study it.
        </p>
      </Card>
    );
  }

  const current = items[index];
  const answeredCount = Object.keys(answers).length;
  const correctCount = Object.values(answers).filter((v) => v === 'correct').length;
  const isFinished = answeredCount === items.length;

  const markAnswer = (status) => {
    const next = { ...answers, [index]: status };
    setAnswers(next);

    if (Object.keys(next).length === items.length) {
      const totalCorrect = Object.values(next).filter((v) => v === 'correct').length;
      onSaveScore(guide.id, {
        correct: totalCorrect,
        total: items.length,
        lastTaken: new Date().toISOString(),
      });
    }

    if (index < items.length - 1) {
      setIndex(index + 1);
      setRevealed(false);
    }
  };

  const resetAll = () => {
    setIndex(0);
    setRevealed(false);
    setAnswers({});
  };

  return (
    <div className="space-y-4">
      {/* Controls Bar */}
      <Card className="flex flex-wrap items-center justify-between gap-3 p-4">
        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant={mode === 'quiz' ? 'default' : 'secondary'}
            onClick={() => setMode('quiz')}
          >
            Self-test
          </Button>
          <Button
            size="sm"
            variant={mode === 'flashcard' ? 'default' : 'secondary'}
            onClick={() => setMode('flashcard')}
          >
            Flashcards
          </Button>
        </div>

        <div className="flex items-center gap-3">
          {savedScore && (
            <Badge variant="positive">
              Last {savedScore.correct}/{savedScore.total}
            </Badge>
          )}
          <span className="font-mono text-[12px] tabular-nums text-[var(--subtle-foreground)]">
            {answeredCount}/{items.length}
          </span>
          <Button size="sm" variant="outline" onClick={resetAll}>
            <RotateCcw size={14} strokeWidth={1.5} />
            Reset
          </Button>
        </div>
      </Card>

      {/* Question Index Keycaps */}
      <div className="flex flex-wrap gap-1.5">
        {items.map((item, idx) => {
          const st = answers[idx];
          return (
            <button
              key={item.number}
              type="button"
              onClick={() => {
                setIndex(idx);
                setRevealed(false);
              }}
              className={`h-9 w-9 sm:h-8 sm:w-8 rounded-[6px] border font-mono text-[12px] tabular-nums transition-colors duration-150 cursor-pointer ${
                idx === index
                  ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)] font-medium'
                  : st === 'correct'
                    ? 'border-[var(--positive)]/30 bg-[var(--positive-soft)] text-[var(--positive)]'
                    : st === 'review'
                      ? 'border-[var(--negative)]/30 bg-[var(--negative-soft)] text-[var(--negative)]'
                      : 'border-[var(--border)] bg-[var(--card)] text-[var(--subtle-foreground)] hover:text-[var(--foreground)]'
              }`}
            >
              {String(idx + 1).padStart(2, '0')}
            </button>
          );
        })}
      </div>

      {/* Completion Summary */}
      {isFinished && (
        <Card className="flex flex-wrap items-center justify-between gap-4 border-[var(--positive)]/30 bg-[var(--positive-soft)] p-5">
          <div>
            <h3 className="text-[15px] font-medium text-[var(--foreground)]">
              Score: <span className="font-mono tabular-nums">{correctCount}/{items.length}</span> ({Math.round((correctCount / items.length) * 100)}%)
            </h3>
            <p className="mt-0.5 text-[13px] text-[var(--muted-foreground)]">
              {correctCount >= 8
                ? 'Ready for spaced repetition.'
                : 'Review missed items and retry tomorrow.'}
            </p>
          </div>
          <Button size="sm" onClick={resetAll}>
            Retake
          </Button>
        </Card>
      )}

      {/* Active Question Card */}
      <Card className="p-4 sm:p-6">
        <div className="mb-4 flex items-center justify-between">
          <span className="font-mono text-[12px] tabular-nums text-[var(--subtle-foreground)]">
            {mode === 'flashcard' ? 'Flashcard' : 'Question'} {index + 1} of {items.length}
          </span>
          <div className="flex items-center gap-1">
            <Button
              size="icon"
              variant="ghost"
              disabled={index === 0}
              onClick={() => {
                setIndex((i) => Math.max(0, i - 1));
                setRevealed(false);
              }}
            >
              <ChevronLeft size={16} strokeWidth={1.5} />
            </Button>
            <Button
              size="icon"
              variant="ghost"
              disabled={index === items.length - 1}
              onClick={() => {
                setIndex((i) => Math.min(items.length - 1, i + 1));
                setRevealed(false);
              }}
            >
              <ChevronRight size={16} strokeWidth={1.5} />
            </Button>
          </div>
        </div>

        <div className="mb-6">
          <MarkdownReader content={current.question} />
        </div>

        {!revealed ? (
          <Button
            variant="secondary"
            className="w-full justify-center"
            onClick={() => setRevealed(true)}
          >
            <Eye size={16} strokeWidth={1.5} />
            {mode === 'flashcard' ? 'Flip card' : 'Reveal answer'}
          </Button>
        ) : (
          <div className="space-y-4 border-t border-[var(--border)] pt-5">
            <div className="rounded-[8px] border border-[var(--border)] bg-[var(--muted)] p-4">
              <div className="mb-2 font-mono text-[11px] text-[var(--subtle-foreground)]">
                Answer
              </div>
              <MarkdownReader content={current.answer} />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Button
                variant="outline"
                className="justify-center border-[var(--negative)]/30 text-[var(--negative)] hover:bg-[var(--negative-soft)]"
                onClick={() => markAnswer('review')}
              >
                <XCircle size={16} strokeWidth={1.5} />
                Needs review
              </Button>
              <Button
                variant="outline"
                className="justify-center border-[var(--positive)]/30 text-[var(--positive)] hover:bg-[var(--positive-soft)]"
                onClick={() => markAnswer('correct')}
              >
                <CheckCircle2 size={16} strokeWidth={1.5} />
                Got it
              </Button>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
}
