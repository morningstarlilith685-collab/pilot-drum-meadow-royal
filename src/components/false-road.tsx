import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ART,
  boyReply,
  initialSave,
  NODES,
  SAVE_KEY,
  SPOTS,
  type Effect,
  type Save,
} from "@/lib/false-road";

type Drawer = "ledger" | "talk" | null;

function loadSave(): Save | null {
  try {
    const raw = JSON.parse(localStorage.getItem(SAVE_KEY) || "null") as Save | null;
    if (raw?.node && Array.isArray(raw.clues) && NODES[raw.node]) return raw;
  } catch {
    /* ignore a damaged save */
  }
  return null;
}

export function FalseRoad() {
  const [save, setSave] = useState<Save>(initialSave);
  const [playing, setPlaying] = useState(false);
  const [drawer, setDrawer] = useState<Drawer>(null);
  const [toast, setToast] = useState("");
  const [draft, setDraft] = useState("");
  const [soundOn, setSoundOn] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const audio = useRef<AudioContext | null>(null);
  const toastTimer = useRef(0);

  useEffect(() => {
    const stored = loadSave();
    if (stored) setSave(stored);
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(save));
    } catch {
      /* private mode */
    }
  }, [save, hydrated]);

  function ping(message: string) {
    setToast(message);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(""), 2800);
  }

  function tone(kind: "page" | "clue" | "danger" = "page") {
    if (!soundOn) return;
    try {
      const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      audio.current = audio.current ?? new Ctx();
      const ctx = audio.current;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = kind === "danger" ? 83 : kind === "clue" ? 540 : 220;
      gain.gain.setValueAtTime(0.0001, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.05, ctx.currentTime + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.36);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.37);
    } catch {
      /* audio unavailable */
    }
  }

  function applyEffect(current: Save, effect?: Effect): Save {
    if (!effect) return current;
    const next = {
      ...current,
      clues: [...current.clues],
      items: [...current.items],
      echoes: [...current.echoes],
      flags: { ...current.flags },
    };
    if (effect.trust) next.trust += effect.trust;
    if (effect.fray) next.fray += effect.fray;
    if (effect.flag) next.flags[effect.flag] = true;
    if (effect.clue && !next.clues.includes(effect.clue)) {
      next.clues.push(effect.clue);
      ping("Absence Ledger: new observation");
    }
    if (effect.item && !next.items.includes(effect.item)) {
      next.items.push(effect.item);
      ping(`Item discovered: ${effect.item}`);
    }
    if (effect.echo && !next.echoes.includes(effect.echo)) next.echoes.push(effect.echo);
    return next;
  }

  function go(nodeId: string) {
    setSave((current) => {
      const node = NODES[nodeId];
      if (!node) return current;
      const firstVisit = !current.visited.includes(nodeId);
      let next: Save = {
        ...current,
        node: nodeId,
        line: 0,
        moves: current.moves + 1,
        visited: firstVisit ? [...current.visited, nodeId] : current.visited,
        completed: node.type === "end" ? true : current.completed,
      };
      if (firstVisit) next = applyEffect(next, node.effect);
      return next;
    });
    tone(NODES[nodeId]?.type === "end" ? "danger" : "page");
    setDrawer(null);
  }

  function nextLine() {
    const node = NODES[save.node];
    if (!node || node.type === "inspect") return;
    if (save.line < node.lines.length - 1) {
      setSave((current) => ({ ...current, line: current.line + 1 }));
      tone();
    } else if (save.line < node.lines.length) {
      setSave((current) => ({ ...current, line: node.lines.length }));
    }
  }

  function inspect(id: string) {
    if (save.inspected.includes(id) || save.inspected.length >= 2) return;
    const spot = SPOTS.find((item) => item.id === id);
    if (!spot) return;
    setSave((current) => {
      const next = applyEffect(
        { ...current, inspected: [...current.inspected, id], flags: { ...current.flags } },
        { clue: spot.clue, item: spot.item },
      );
      if (next.inspected.length >= 2) next.flags.inspectionDone = true;
      return next;
    });
    tone("clue");
    ping(spot.response);
  }

  function speak() {
    const raw = draft.trim();
    if (!raw || raw.length > 300) return;
    const reply = boyReply(raw, save.trust);
    setSave((current) => {
      const next: Save = {
        ...current,
        messages: [
          ...current.messages,
          { who: "YOU", text: raw },
          { who: "THE BOY", text: reply.text },
        ],
        flags: { ...current.flags },
      };
      if (reply.kind && !next.flags.kindSpeech) {
        next.flags.kindSpeech = true;
        next.trust += 1;
      }
      return next;
    });
    setDraft("");
    tone();
  }

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape" && drawer) {
        setDrawer(null);
        return;
      }
      if (drawer || !playing) return;
      const target = event.target as HTMLElement | null;
      if (target?.closest("textarea, input, button")) return;
      const node = NODES[save.node];
      if (!node) return;
      if ((event.key === " " || event.key === "Enter") && node.type !== "inspect" && node.type !== "end") {
        if (save.line < node.lines.length - 1) {
          event.preventDefault();
          nextLine();
        }
      }
      if (/^[1-9]$/.test(event.key) && save.line >= node.lines.length - 1 && node.choices) {
        const choices = node.choices.filter((choice) => choice.needs !== "button" || save.items.includes("Silver rose button"));
        choices[Number(event.key) - 1] && go(choices[Number(event.key) - 1].next);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const node = NODES[save.node] ?? NODES.entry;
  const art = ART[node.art];
  const ready = save.line >= node.lines.length - 1;
  const end = node.type === "end";
  const inspectMode = node.type === "inspect";
  const visible = node.lines.slice(0, Math.min(save.line + 1, node.lines.length));
  const choices = (node.choices ?? []).filter(
    (choice) => choice.needs !== "button" || save.items.includes("Silver rose button"),
  );
  const status = inspectMode
    ? "Examine two details before the paint dries"
    : end
      ? "An ending is only another beginning"
      : ready
        ? "The world responds to what you choose"
        : "The canvas moves when you look away";
  const lastSpot = SPOTS.find((spot) => spot.id === save.inspected[save.inspected.length - 1]);

  return (
    <div className="min-h-dvh bg-bg text-fg">
      <header className="sticky top-0 z-20 flex items-center justify-between gap-3 border-b border-line bg-bg/95 px-4 py-3 backdrop-blur">
        <div>
          <p className="font-display text-lg tracking-widest text-gold">UNWRITTEN</p>
          <p className="text-xs tracking-widest text-muted uppercase">The Painting Trap · The False Road</p>
        </div>
        <div className="flex flex-wrap justify-end gap-2">
          <Link to="/" className="rounded-card border border-line px-3 py-2 text-xs tracking-widest text-muted uppercase">
            Novel
          </Link>
          <button type="button" onClick={() => setDrawer("ledger")} className="rounded-card border border-line px-3 py-2 text-xs tracking-widest text-gold uppercase">
            Ledger {save.clues.length}
          </button>
          <button type="button" onClick={() => setDrawer("talk")} className="rounded-card border border-line px-3 py-2 text-xs tracking-widest text-gold uppercase">
            Speak
          </button>
          <button
            type="button"
            aria-pressed={soundOn}
            onClick={() => {
              setSoundOn((on) => !on);
              ping(soundOn ? "Sound off" : "Sound on");
            }}
            className="rounded-card border border-line px-3 py-2 text-xs tracking-widest text-muted uppercase"
          >
            {soundOn ? "Sound on" : "Sound off"}
          </button>
        </div>
      </header>

      {!playing ? (
        <main className="grid min-h-[calc(100dvh-4.5rem)] lg:grid-cols-2">
          <div
            className="relative min-h-80 bg-cover bg-top"
            style={{ backgroundImage: "url(/art/road/cover.jpg)" }}
            role="img"
            aria-label="The Unwritten storyboard: a witch, a boy on a road, and a father who has forgotten."
          >
            <div className="absolute inset-4 border border-gold/40" />
            <div className="absolute inset-0 bg-gradient-to-t from-bg via-transparent to-transparent lg:bg-gradient-to-r" />
          </div>
          <section className="flex flex-col justify-center px-6 py-10 sm:px-12">
            <p className="text-xs tracking-widest text-gold uppercase">Chapter I · A playable narrative</p>
            <h1 className="font-display mt-3 text-5xl tracking-widest text-gold sm:text-7xl">Unwritten</h1>
            <p className="font-display text-3xl text-gold italic sm:text-5xl">The False Road</p>
            <p className="mt-6 max-w-xl text-xl leading-snug">
              A boy runs toward a house that never gets closer. His shadow moves without him. The painting remembers what the living cannot.
            </p>
            <p className="mt-4 max-w-xl text-muted">
              Begin at The Coat on the Chair, following the path already walked: Look Closer, then Stay, then Investigate the House, then Question.
            </p>
            <div className="mt-8 flex flex-col items-start gap-3">
              <button
                type="button"
                onClick={() => setPlaying(true)}
                className="inline-flex h-12 items-center rounded-card bg-gold px-6 font-semibold text-bg"
              >
                {save.moves ? "Continue the story" : "Enter the painting"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setPlaying(true);
                  if (!save.node.startsWith("w_")) go("w_meet");
                }}
                className="inline-flex h-12 items-center rounded-card border border-line px-6 text-fg"
              >
                {save.node.startsWith("w_") ? "Continue Scene 3 · The Witch" : "Scene 3 · The Witch"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setPlaying(true);
                  if (!save.node.startsWith("b_")) go("b_meet");
                }}
                className="inline-flex h-12 items-center rounded-card border border-line px-6 text-fg"
              >
                {save.node.startsWith("b_") ? "Continue · Her name" : "Her name · Before the brush"}
              </button>
            </div>
            <Link to="/trap" className="mt-6 inline-block text-sm text-muted underline-offset-4 hover:underline">
              Or be the girl in the painting
            </Link>
            <p className="mt-4 max-w-xl text-sm text-muted">
              Choices change evidence, dialogue, and the chapter’s final moment. Nothing here finishes the story.
            </p>
          </section>
        </main>
      ) : (
        <main className="grid lg:min-h-[calc(100dvh-4.5rem)] lg:grid-cols-2">
          <section className="relative min-h-96 overflow-hidden bg-black lg:min-h-full">
            <img src={art.src} alt={art.alt} className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-bg via-transparent to-bg/20" />
            <div className="pointer-events-none absolute inset-4 border border-gold/35" />
            <p className="absolute top-8 left-8 text-xs tracking-widest text-gold uppercase">{node.loc}</p>
            {inspectMode && (
              <div className="absolute inset-0" aria-label="Painting investigation">
                {SPOTS.map((spot) => {
                  const done = save.inspected.includes(spot.id);
                  const locked = !done && save.inspected.length >= 2;
                  return (
                    <button
                      key={spot.id}
                      type="button"
                      disabled={done || locked}
                      onClick={() => inspect(spot.id)}
                      style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                      className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold bg-bg/80 px-3 py-2 text-xs tracking-widest text-gold uppercase disabled:opacity-50"
                    >
                      {spot.label}
                    </button>
                  );
                })}
                <p className="absolute top-16 left-8 text-sm text-fg">{save.inspected.length}/2 details observed</p>
              </div>
            )}
            {!inspectMode && (
              <blockquote
                className="pointer-events-none absolute right-8 bottom-8 left-8 max-w-xl text-2xl text-fg italic sm:text-4xl"
              >
                “{node.quote}”
                <span className="mt-2 block text-xs tracking-widest text-gold uppercase not-italic">
                  Unwritten · The Painting Trap
                </span>
              </blockquote>
            )}
          </section>

          <section className="flex flex-col px-5 py-6 sm:px-10">
            <div className="flex justify-between gap-3 text-xs tracking-widest text-muted uppercase">
              <span>{node.loc}</span>
              <span>{String(save.moves).padStart(2, "0")} / Witnesses</span>
            </div>
            <div className="my-4 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />
            <h2 className="font-display text-3xl text-gold">{node.title}</h2>
            <div className="mt-5 flex flex-col gap-4 text-lg leading-snug" aria-live="polite">
              {visible.map((entry, index) => (
                <div key={`${node.title}-${index}`}>
                  {entry.who ? (
                    <p className="text-xs tracking-widest text-gold uppercase">{entry.who}</p>
                  ) : null}
                  <p className={entry.kind === "special" ? "text-gold italic" : entry.who ? "" : "text-muted italic"}>
                    {entry.text}
                  </p>
                </div>
              ))}
            </div>

            {inspectMode && (
              <p className="mt-6 border border-line bg-raised p-4 text-muted">
                {lastSpot ? lastSpot.response : "Select two points in the painting to find evidence."}
              </p>
            )}

            <div className="mt-auto pt-8">
              {inspectMode && save.inspected.length >= 2 && (
                <div className="flex items-center justify-between gap-4">
                  <p className="text-sm text-muted">The brush is moving again.</p>
                  <button type="button" onClick={() => go("rupture")} className="h-12 rounded-card bg-gold px-5 font-semibold text-bg">
                    Continue
                  </button>
                </div>
              )}
              {!inspectMode && !ready && (
                <div className="flex items-center justify-between gap-4">
                  <p className="text-sm text-muted">{status}</p>
                  <button type="button" onClick={nextLine} className="h-12 rounded-card bg-gold px-5 font-semibold text-bg">
                    Next
                  </button>
                </div>
              )}
              {!inspectMode && !ready && <p className="mt-3 text-sm text-muted">Tap Next, or press Space.</p>}
              {!inspectMode && ready && !end && (
                <div className="flex flex-col gap-3">
                  {choices.map((choice, index) => (
                    <button
                      key={choice.next}
                      type="button"
                      onClick={() => go(choice.next)}
                      className="flex items-center gap-4 rounded-card border border-line bg-surface px-4 py-4 text-left hover:border-gold"
                    >
                      <span className="grid size-7 shrink-0 place-items-center rounded-full border border-gold text-sm text-gold">
                        {index + 1}
                      </span>
                      <span>
                        <strong className="block text-xs tracking-widest text-gold uppercase">{choice.label}</strong>
                        <span className="text-muted">{choice.text}</span>
                      </span>
                    </button>
                  ))}
                </div>
              )}
              {ready && end && (
                <div className="border-t border-line pt-6 text-center">
                  <p className="text-xs tracking-widest text-gold uppercase">
                    {save.node.startsWith("w_")
                      ? "Scene 3 · The echo settles"
                      : save.node.startsWith("b_")
                        ? "Before the brush · This is what she kept"
                        : "Chapter I · To be continued"}
                  </p>
                  <p className="mx-auto mt-3 max-w-md text-muted">
                    {save.node.startsWith("w_")
                      ? "She does not ask twice. The choice is kept in the ledger, and the gallery is still open."
                      : save.node.startsWith("b_")
                        ? "One answer is not the whole woman. The ledger keeps it. You can ask her something else."
                        : "The figure, the second child, and the boy’s fate stay unresolved. What you noticed is kept."}
                  </p>
                  <div className="mt-5 flex flex-wrap justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        if (save.node.startsWith("b_")) {
                          go("b_meet");
                          return;
                        }
                        if (save.node.startsWith("w_")) {
                          go("w_meet");
                          return;
                        }
                        if (window.confirm("Replay from the opening? This replaces your saved chapter progress.")) {
                          setSave(initialSave());
                          setPlaying(true);
                          go("entry");
                        }
                      }}
                      className="h-12 rounded-card bg-gold px-5 font-semibold text-bg"
                    >
                      {save.node.startsWith("b_")
                        ? "Ask her something else"
                        : save.node.startsWith("w_")
                          ? "Replay the encounter"
                          : "Replay the chapter"}
                    </button>
                    <button
                      type="button"
                      onClick={() => setDrawer("ledger")}
                      className="h-12 rounded-card border border-gold px-5 text-gold"
                    >
                      View your evidence
                    </button>
                  </div>
                </div>
              )}
            </div>
            <p className="mt-6 flex justify-between text-sm text-muted">
              <span>{status}</span>
              <span>
                {save.clues.length} observations · {save.items.length} items
              </span>
            </p>
          </section>
        </main>
      )}

      {drawer && (
        <div className="fixed inset-0 z-30 flex justify-end bg-black/70" onClick={() => setDrawer(null)}>
          <aside
            role="dialog"
            aria-modal="true"
            aria-label={drawer === "ledger" ? "Absence Ledger" : "Speak to the boy"}
            className="h-full w-full overflow-y-auto bg-surface p-6 sm:max-w-md"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <p className="text-xs tracking-widest text-gold uppercase">Unwritten</p>
              <button type="button" onClick={() => setDrawer(null)} className="px-2 text-gold" aria-label="Close">
                Close
              </button>
            </div>
            {drawer === "ledger" && (
              <>
                <h2 className="font-display mt-4 text-4xl">The Absence Ledger</h2>
                <p className="mt-2 text-muted">Observed evidence remains recorded even when the painting changes.</p>
                <h3 className="mt-6 text-xs tracking-widest text-gold uppercase">Observations · {save.clues.length}</h3>
                <ul className="mt-2 flex flex-col gap-2">
                  {save.clues.map((clue) => (
                    <li key={clue} className="border border-line px-3 py-2">
                      {clue}
                    </li>
                  ))}
                </ul>
                <h3 className="mt-6 text-xs tracking-widest text-gold uppercase">Objects</h3>
                <div className="mt-2 flex flex-wrap gap-2">
                  {save.items.length ? (
                    save.items.map((item) => (
                      <span key={item} className="rounded-full border border-gold px-3 py-1 text-sm text-gold">
                        {item}
                      </span>
                    ))
                  ) : (
                    <p className="text-muted">No objects collected.</p>
                  )}
                </div>
                <h3 className="mt-6 text-xs tracking-widest text-gold uppercase">Emotional echoes</h3>
                <ul className="mt-2 flex flex-col gap-2">
                  {save.echoes.map((echo) => (
                    <li key={echo} className="border border-line px-3 py-2">
                      {echo}
                    </li>
                  ))}
                </ul>
                <h3 className="mt-6 text-xs tracking-widest text-gold uppercase">Remaining questions</h3>
                <p className="mt-2 text-muted">
                  Who is inside the upstairs room? Why does the boy remember two children? What is pulling his shadow? What do the witch and the rose mark know?
                </p>
                <p className="mt-3 text-sm text-muted">The ledger keeps observations, not answers.</p>
                <button
                  type="button"
                  className="mt-4 text-sm text-gold underline"
                  onClick={() => {
                    if (window.confirm("Restart your saved playthrough?")) {
                      setSave(initialSave());
                      setPlaying(false);
                      setDrawer(null);
                    }
                  }}
                >
                  Restart saved playthrough
                </button>
              </>
            )}
            {drawer === "talk" && (
              <>
                <h2 className="font-display mt-4 text-4xl">Speak into the Painting</h2>
                <p className="mt-2 text-muted">
                  The boy can hear you. His replies depend on the words you use and what you have discovered. This is authored dialogue, not an open conversation.
                </p>
                <div className="mt-4 flex max-h-80 flex-col gap-3 overflow-y-auto">
                  {save.messages.length ? (
                    save.messages.map((message, index) => (
                      <div key={`${message.who}-${index}`} className={message.who === "YOU" ? "text-right" : ""}>
                        <p className="text-xs tracking-widest text-gold uppercase">{message.who === "YOU" ? "You" : "The boy"}</p>
                        <p>{message.text}</p>
                      </div>
                    ))
                  ) : (
                    <p className="text-sm text-muted">
                      Try asking him about his father, the coat, the shadow, the button, the house, his name, or whether he feels safe.
                    </p>
                  )}
                </div>
                <label htmlFor="talk" className="mt-4 block text-xs tracking-widest text-gold uppercase">
                  Your words
                </label>
                <textarea
                  id="talk"
                  value={draft}
                  maxLength={300}
                  onChange={(event) => setDraft(event.target.value)}
                  placeholder="Speak to the boy..."
                  className="mt-2 min-h-24 w-full border border-line bg-bg p-3 text-fg"
                />
                <button type="button" onClick={speak} className="mt-3 h-12 rounded-card bg-gold px-5 font-semibold text-bg">
                  Speak
                </button>
              </>
            )}
          </aside>
        </div>
      )}

      {toast && (
        <p className="fixed bottom-4 left-1/2 z-40 max-w-sm -translate-x-1/2 border border-gold bg-bg px-4 py-3 text-center text-sm text-fg" role="status">
          {toast}
        </p>
      )}
    </div>
  );
}
