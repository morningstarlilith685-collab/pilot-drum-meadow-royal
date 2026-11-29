import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { approach, BEATS, choicesOf, freshInquiry, linesOf, SAVE_KEY, type Inquiry } from "@/lib/inquiry";

function loadInquiry(): Inquiry | null {
  try {
    const raw = JSON.parse(localStorage.getItem(SAVE_KEY) || "null") as Inquiry | null;
    if (raw?.node && BEATS[raw.node]) return raw;
  } catch {
    /* ignore a broken save */
  }
  return null;
}

function victimLine(state: Inquiry, who: "lila" | "cora" | "jonah"): { name: string; fact: string } {
  if (who === "lila") {
    if (state.pretended) return { name: "Lila Vell", fact: "She thinks you are her father. She has started telling the yard-story to please you." };
    if (state.lila === 2) return { name: "Lila Vell", fact: "The reader. Elias's daughter. She hid her brother in a book so he would not have to stop running." };
    if (state.lila === 1) return { name: "The reader", fact: "Ink on her hands, not grain. She has never been the girl in the yard." };
    return { name: "Unread", fact: "A girl with a book. You have not gone close." };
  }
  if (who === "cora") {
    if (state.coraBetrayed) return { name: "Cora Hale", fact: "She spoke. You let the paint hear. She has gone quiet under a borrowed smile." };
    if (state.lie && state.cora < 2) return { name: "Called Lila", fact: "You agreed the yard was a daughter, grown. A witness went further under." };
    if (state.cora === 2) return { name: "Cora Hale", fact: "A neighbor who came to warn them about a coat. She was painted toward Lila so the search would stop." };
    if (state.cora === 1) return { name: "The yard", fact: "Her face is being aimed at someone else's childhood. The chickens do not blink." };
    return { name: "Unnamed", fact: "Someone among the chickens. You have not asked." };
  }
  if (state.silenced && state.jonah < 2) return { name: "Taken off your tongue", fact: "You knew a boy's name. The trade ate it. The road is still there." };
  if (state.jonah === 2) return { name: "Jonah Vell", fact: "Lila's brother. He runs so the needle stays on him and not on his sister. The coat is a door he will not put on." };
  if (state.jonah === 1) return { name: "The runner", fact: "A boy on a road that repeats. He is refusing to arrive." };
  return { name: "Unseen", fact: "A road in a frame. You have not followed it." };
}

export function PaintingTrap() {
  const [state, setState] = useState<Inquiry>(freshInquiry);
  const [playing, setPlaying] = useState(false);
  const [ledger, setLedger] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const saved = loadInquiry();
    if (saved) setState(saved);
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) localStorage.setItem(SAVE_KEY, JSON.stringify(state));
  }, [state, ready]);

  const beat = BEATS[state.node] ?? BEATS.hearth;
  const lines = linesOf(state);
  const choices = choicesOf(state);
  const ended = state.node.startsWith("end_");

  function restart() {
    const next = freshInquiry();
    setState(next);
    setPlaying(true);
    setLedger(false);
  }

  return (
    <div className="min-h-dvh bg-bg text-fg">
      <header className="flex items-center justify-between gap-3 border-b border-line px-4 py-3 sm:px-6">
        <Link to="/" className="text-xs tracking-widest text-muted uppercase">
          Novel
        </Link>
        <p className="text-xs tracking-widest text-gold uppercase">The Painting Trap</p>
        <button type="button" onClick={() => setLedger(true)} className="text-xs tracking-widest text-muted uppercase">
          Victims
        </button>
      </header>

      {!playing ? (
        <main className="grid min-h-[calc(100dvh-3.25rem)] lg:grid-cols-2">
          <div className="relative min-h-80 bg-cover bg-center" style={{ backgroundImage: "url(/art/victims.jpg)" }} role="img" aria-label="Three painted children who are not the same child.">
            <div className="absolute inset-0 bg-gradient-to-t from-bg via-transparent to-transparent" />
          </div>
          <section className="flex flex-col justify-center px-6 py-10 sm:px-12">
            <p className="text-xs tracking-widest text-gold uppercase">An investigation</p>
            <h1 className="font-display mt-3 text-5xl text-gold sm:text-6xl">The Painting Trap</h1>
            <p className="mt-6 max-w-xl text-xl leading-snug">Three children are in the frames. A father thinks they are one girl, growing. A woman in the dark would like him to keep thinking it.</p>
            <p className="mt-4 max-w-xl text-muted">Nothing plays itself. You walk up to a painting, you ask, you lie, or you don't. The wrong name is a door.</p>
            <button
              type="button"
              onClick={() => setPlaying(true)}
              className="mt-8 inline-flex h-12 items-center rounded-card bg-gold px-6 font-semibold text-bg"
            >
              {state.node !== "hearth" ? "Continue the night" : "Enter the gallery"}
            </button>
          </section>
        </main>
      ) : (
        <main className="grid lg:min-h-[calc(100dvh-3.25rem)] lg:grid-cols-2">
          <section className="relative min-h-72 overflow-hidden bg-black lg:min-h-full">
            <img src={beat.art} alt={beat.alt} className="absolute inset-0 h-full w-full object-cover" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg via-transparent to-transparent" />
            <p className="absolute top-6 left-6 text-xs tracking-widest text-gold uppercase">{ended ? "An ending" : "Scene"}</p>
          </section>
          <section className="px-5 py-8 sm:px-10">
            <h2 className="font-display text-4xl text-gold">{beat.title}</h2>
            {state.note && (
              <p className="mt-4 border-l border-gold/50 pl-4 text-gold italic">{state.note}</p>
            )}
            <div className="mt-6 space-y-4 text-lg leading-relaxed">
              {lines.map((line) => (
                <p key={line.text}>
                  {line.who && <span className="mr-2 text-xs tracking-widest text-gold uppercase">{line.who}</span>}
                  {line.text}
                </p>
              ))}
            </div>
            <div className="mt-8 space-y-3">
              {ended ? (
                <div className="flex flex-col gap-3 border-t border-line pt-6 sm:flex-row">
                  <button type="button" onClick={restart} className="h-12 rounded-card bg-gold px-5 font-semibold text-bg">
                    Begin the night again
                  </button>
                  <button type="button" onClick={() => setPlaying(false)} className="h-12 rounded-card border border-gold px-5 text-gold">
                    Leave the gallery
                  </button>
                </div>
              ) : (
                choices.map((choice, index) => (
                  <button
                    key={choice.label}
                    type="button"
                    onClick={() => setState((current) => approach(current, index))}
                    className="flex w-full items-start gap-4 rounded-card border border-line bg-surface px-4 py-4 text-left hover:border-gold"
                  >
                    <span className="grid size-7 shrink-0 place-items-center rounded-full border border-gold text-sm text-gold">{index + 1}</span>
                    <span>
                      <strong className="block text-xs tracking-widest text-gold uppercase">{choice.label}</strong>
                      <span className="mt-1 block text-muted">{choice.text}</span>
                    </span>
                  </button>
                ))
              )}
            </div>
          </section>
        </main>
      )}

      {ledger && (
        <div className="fixed inset-0 z-20 flex items-end justify-center bg-black/60 sm:items-center" onClick={() => setLedger(false)}>
          <div className="max-h-[80dvh] w-full overflow-y-auto rounded-t-card bg-bg p-6 sm:max-w-md sm:rounded-card" onClick={(event) => event.stopPropagation()}>
            <div className="flex items-center justify-between">
              <h3 className="font-display text-2xl text-gold">The taken</h3>
              <button type="button" onClick={() => setLedger(false)} className="text-sm text-muted">Close</button>
            </div>
            <p className="mt-2 text-sm text-muted">You only know what you walked up and asked. The rest is still paint.</p>
            <ul className="mt-5 space-y-4">
              {(["lila", "cora", "jonah"] as const).map((who) => {
                const item = victimLine(state, who);
                return (
                  <li key={who} className="border border-line px-3 py-3">
                    <p className="text-xs tracking-widest text-gold uppercase">{item.name}</p>
                    <p className="mt-1 text-sm">{item.fact}</p>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
