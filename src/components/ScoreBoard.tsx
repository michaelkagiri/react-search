interface Props { score: number; best: number }

export function ScoreBoard({ score, best }: Props) {
  return (
    <div className="flex gap-5">
      <div>
        <div className="text-[0.65rem] uppercase tracking-wider text-muted">Score</div>
        <div className="text-xl font-bold leading-tight tabular-nums text-primary">{score}</div>
      </div>
      <div>
        <div className="text-[0.65rem] uppercase tracking-wider text-muted">Best</div>
        <div className="text-xl font-bold leading-tight tabular-nums text-warning">{best}</div>
      </div>
    </div>
  );
}
