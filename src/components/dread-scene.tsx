import { useEffect, useState } from "react";
import { DREAD } from "@/lib/dread";

export function DreadScene({ id, onClose }: { id: string; onClose: () => void }) {
  const scene = DREAD[id];
  const [beatId, setBeatId] = useState(scene.start);
  const [left, setLeft] = useState(30);

  useEffect(() => {
    setBeatId(scene.start);
    setLeft(30);
  }, [scene.start, id]);

  const beat = scene.beats[beatId] ?? scene.beats[scene.sealed];
  const ended = beat.choices.length === 0;

  useEffect(() => {
    if (left <= 0 || ended) return;
    const timer = window.setTimeout(() => setLeft((value) => value - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [left, ended]);

  useEffect(() => {
    if (left !== 0) return;
    setBeatId((current) => {
      const now = scene.beats[current];
      if (now && now.choices.length === 0) return current;
      return scene.sealed;
    });
  }, [left, scene]);

  return (
    <div className="fixed inset-0 z-40 flex items-end justify-center bg-black/80 sm:items-center" role="dialog" aria-modal="true" aria-label={scene.title}>
      <div className="max-h-[92dvh] w-full overflow-y-auto bg-bg sm:max-w-lg sm:rounded-card">
        <div className="relative">
          <img src={beat.art} alt={beat.alt} className="aspect-video w-full object-cover" />
          <div className="absolute inset-x-0 bottom-0 h-1 bg-line">
            <div className="h-full bg-gold" style={{ width: `${(left / 30) * 100}%` }} />
          </div>
        </div>
        <div className="px-5 py-5">
          <div className="flex items-baseline justify-between gap-3">
            <p className="font-display text-xs tracking-widest text-gold uppercase">{scene.title}</p>
            <p className="text-xs tracking-widest text-muted uppercase">{ended ? "Held" : `${left}s`}</p>
          </div>
          <div className="mt-4 space-y-3 text-lg leading-snug">
            {beat.lines.map((line) => (
              <p key={line.text}>
                {line.who && <span className="mr-2 text-xs tracking-widest text-gold uppercase">{line.who}</span>}
                {line.text}
              </p>
            ))}
          </div>
          {beat.reveal && (
            <p className="mt-4 border-l border-gold/60 pl-3 text-sm text-gold">{beat.reveal.text}</p>
          )}
          <div className="mt-5 space-y-2">
            {beat.choices.map((choice) => (
              <button
                key={choice.label}
                type="button"
                onClick={() => setBeatId(choice.to)}
                className="flex w-full items-start gap-3 rounded-card border border-line px-3 py-3 text-left hover:border-gold"
              >
                <span className="text-xs tracking-widest text-gold uppercase">{choice.label}</span>
                <span className="text-sm text-muted">{choice.text}</span>
              </button>
            ))}
            {ended && (
              <button type="button" onClick={onClose} className="h-12 w-full rounded-card bg-gold font-semibold text-bg">
                Return to the chapter
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
