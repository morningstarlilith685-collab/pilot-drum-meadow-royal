import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  classifyWarning,
  emptySave,
  type Episode,
  type WorldSave,
} from "@/lib/episodes";

export function EpisodeRun({
  episodes,
  storageKey,
}: {
  episodes: Episode[];
  storageKey: string;
}) {
  const [save, setSave] = useState<WorldSave>(emptySave());
  const [ready, setReady] = useState(false);
  const [draft, setDraft] = useState("");
  const [mode, setMode] = useState<"private" | "public" | "anonymous">("private");

  useEffect(() => {
    const raw = localStorage.getItem(storageKey);
    if (raw) {
      try {
        const parsed = JSON.parse(raw) as WorldSave;
        if (parsed && typeof parsed.index === "number") setSave({ ...emptySave(), ...parsed });
      } catch {
        /* a fresh story */
      }
    }
    setReady(true);
  }, [storageKey]);

  useEffect(() => {
    if (ready) localStorage.setItem(storageKey, JSON.stringify(save));
  }, [ready, save, storageKey]);

  if (!ready) return <main className="min-h-dvh bg-bg" />;

  const shell = "min-h-dvh bg-bg text-fg";
  const gold = "text-gold";
  const line = "border-line";
  const button = "rounded-card border border-line px-4 py-3 text-left";
  const primary = "inline-flex h-12 w-full items-center justify-center rounded-card bg-gold font-semibold text-bg";

  if (save.phase === "done") {
    return (
      <main className={`mx-auto max-w-2xl px-5 py-10 ${shell}`}>
        <p className={`text-xs tracking-widest uppercase ${gold}`}>The girl in the painting</p>
        <h1 className="font-display mt-3 text-5xl leading-tight">Which face did we answer?</h1>
        <p className="mt-6 text-lg leading-relaxed">
          A childhood likeness said Papa first. The daughter she became has not finished her sentence. No ending has
          been chosen. The boy is not a key. The garden’s joy was not consent.
        </p>
        <button type="button" onClick={() => setSave(emptySave())} className={`mt-8 ${primary}`}>
          Play the five again
        </button>
        <Link to="/" className={`mt-4 block text-sm ${gold}`}>
          Back to the book
        </Link>
      </main>
    );
  }

  const episode = episodes[save.index];
  const chosen = episode.choices.find((choice) => choice.id === save.history[episode.id]);

  function inspect(index: number) {
    const spot = episode.spots[index];
    setSave((current) => {
      const flags = new Set(current.flags);
      flags.add(`seen:${spot.name}`);
      if (spot.flag) flags.add(spot.flag);
      return { ...current, flags: [...flags] };
    });
  }

  function deliver() {
    const text = draft.trim();
    if (!text) return;
    const result = classifyWarning(text, mode, save.flags.includes("riddle"));
    setSave((current) => ({
      ...current,
      phase: "end",
      warning: text,
      warnMode: mode,
      history: { ...current.history, [episode.id]: mode },
      custom: result,
    }));
  }

  const endCliff = save.custom?.cliff ?? chosen?.cliff ?? "";

  return (
    <main className={`mx-auto max-w-2xl px-5 py-6 pb-16 ${shell}`}>
      <div className="flex items-center justify-between gap-3">
        <Link to="/" className="text-xs tracking-widest text-[#9c907c] uppercase">
          Cover
        </Link>
        <p className={`text-xs tracking-widest uppercase ${gold}`}>
          {episode.title} · {save.index + 1}/5
        </p>
      </div>
      <div className="mt-4 flex gap-1">
        {episodes.map((item, index) => (
          <div key={item.id} className={`h-1 flex-1 ${index <= save.index ? "bg-gold" : "bg-[#2a261f]"}`} />
        ))}
      </div>

      {episode.art && (
        <img src={episode.art} alt="" className={`mt-6 aspect-video w-full border object-cover ${line}`} />
      )}

      <p className={`font-display mt-6 text-3xl leading-tight sm:text-4xl ${gold}`}>{episode.hook}</p>

      {save.phase === "hook" && (
        <>
          <p className="mt-4 text-sm text-[#b7aa96]">{episode.reason}</p>
          <button type="button" onClick={() => setSave((current) => ({ ...current, phase: "look" }))} className={`mt-8 ${primary}`}>
            The three seconds are over
          </button>
        </>
      )}

      {save.phase === "look" && (
        <>
          <p className="mt-5 text-lg leading-relaxed">{episode.setup}</p>
          <h2 className={`mt-8 text-xs tracking-widest uppercase ${gold}`}>Look</h2>
          <div className="mt-3 space-y-2">
            {episode.spots.map((spot, index) => (
              <button key={spot.name} type="button" onClick={() => inspect(index)} className={`w-full ${button}`}>
                <span className="block text-sm">{spot.name}</span>
                <SpotDetail spot={spot} flags={save.flags} />
              </button>
            ))}
          </div>
          <button type="button" onClick={() => setSave((current) => ({ ...current, phase: "choice", custom: null }))} className={`mt-6 ${primary}`}>
            {episode.warn ? "Write the warning" : "Choose"}
          </button>
        </>
      )}

      {save.phase === "choice" && episode.warn && (
        <>
          <p className="mt-5 text-lg leading-relaxed">{episode.setup}</p>
          <label className="mt-6 block text-xs tracking-widest text-[#d6b25e] uppercase" htmlFor="warning">
            Your words, not a menu
          </label>
          <textarea
            id="warning"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder="I don’t know who invited us. I know this much…"
            className="mt-3 min-h-32 w-full border border-[#8a7040] bg-black p-3 text-base leading-relaxed"
          />
          <div className="mt-3 grid gap-2">
            {(
              [
                ["private", "Give it to her alone"],
                ["public", "Read it at the table"],
                ["anonymous", "Leave it unsigned"],
              ] as const
            ).map(([id, label]) => (
              <button key={id} type="button" onClick={() => setMode(id)} className={`w-full ${button} ${mode === id ? "border-[#d6b25e]" : ""}`}>
                {label}
              </button>
            ))}
          </div>
          <button type="button" onClick={deliver} className={`mt-4 ${primary}`}>
            Deliver it
          </button>
        </>
      )}

      {save.phase === "choice" && !episode.warn && (
        <>
          <p className="mt-5 leading-relaxed text-[#cfc3b0]">{episode.reason}</p>
          <div className="mt-4 space-y-2">
            {episode.choices.map((choice) => (
              <button
                key={choice.id}
                type="button"
                onClick={() =>
                  setSave((current) => ({
                    ...current,
                    phase: "end",
                    custom: null,
                    history: { ...current.history, [episode.id]: choice.id },
                  }))
                }
                className={`w-full ${button}`}
              >
                <span className={`text-xs tracking-widest uppercase ${gold}`}>{choice.letter}</span>
                <span className="mt-1 block">{choice.title}</span>
              </button>
            ))}
          </div>
        </>
      )}

      {save.phase === "end" && (
        <>
          <h2 className={`mt-8 text-xs tracking-widest uppercase ${gold}`}>What it cost</h2>
          <p className="mt-3 text-lg leading-relaxed">{save.custom?.response ?? chosen?.response}</p>
          <p className="mt-3 text-sm text-[#b7aa96]">{save.custom?.echo ?? chosen?.echo}</p>
          <p className={`mt-6 border-t pt-4 text-lg leading-relaxed ${line}`}>{endCliff}</p>
          <button
            type="button"
            onClick={() =>
              setSave((current) =>
                current.index >= episodes.length - 1
                  ? { ...current, phase: "done" }
                  : { ...current, index: current.index + 1, phase: "hook", custom: null },
              )
            }
            className={`mt-6 ${primary}`}
          >
            {save.index === episodes.length - 1 ? "Leave it unfinished" : "Next hook"}
          </button>
        </>
      )}
    </main>
  );
}

function SpotDetail({ spot, flags }: { spot: { name: string; detail: string }; flags: string[] }) {
  if (!flags.includes(`seen:${spot.name}`)) {
    return <span className="mt-1 block text-sm text-[#9c907c]">Closed.</span>;
  }
  return <span className="mt-1 block text-sm leading-relaxed text-[#d9d0c2]">{spot.detail}</span>;
}
