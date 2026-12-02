import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import story from "@/lib/six-scenes.json";
import { children } from "@/lib/children";

type Choice = { letter: string; title: string; response: string; echo: string };
type Hotspot = { name: string; detail: string };
type Scene = {
  id: string;
  title: string;
  art: string;
  narration: string;
  hotspots: Hotspot[];
  choices: Choice[];
  cliff: string;
  fatherText: string;
  fatherChoices: Choice[];
};

const scenes = story.scenes as Scene[];
const KEY = "unwritten-six";

type Phase = "explore" | "choice" | "outcome" | "done";
type Save = {
  chapter: number;
  phase: Phase;
  choice: number | null;
  read: string[];
  notes: string[];
  history: Record<string, number>;
  fatherChoice: number | null;
};

const empty: Save = {
  chapter: 0,
  phase: "explore",
  choice: null,
  read: [],
  notes: [],
  history: {},
  fatherChoice: null,
};

function titleCase(value: string) {
  return value
    .toLowerCase()
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function Inline({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith("**") && part.endsWith("**")) {
          return (
            <strong key={i} className="text-gold">
              {part.slice(2, -2)}
            </strong>
          );
        }
        if (part.startsWith("*") && part.endsWith("*")) {
          return (
            <em key={i} className="text-gold">
              {part.slice(1, -1)}
            </em>
          );
        }
        return <span key={i}>{part}</span>;
      })}
    </>
  );
}

function Prose({ text }: { text: string }) {
  if (!text) return null;
  return (
    <div className="space-y-4 text-lg leading-relaxed">
      {text.split(/\n\n+/).map((block) => (
        <p key={block.slice(0, 40)}>
          <Inline text={block} />
        </p>
      ))}
    </div>
  );
}

export function SixScenes() {
  const [save, setSave] = useState<Save>(empty);
  const [ready, setReady] = useState(false);
  const [openNote, setOpenNote] = useState<string | null>(null);
  const [casebook, setCasebook] = useState(false);

  useEffect(() => {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      try {
        const parsed = JSON.parse(raw) as Save;
        if (parsed && typeof parsed.chapter === "number") setSave({ ...empty, ...parsed });
      } catch {
        /* keep a fresh story */
      }
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) localStorage.setItem(KEY, JSON.stringify(save));
  }, [save, ready]);

  useEffect(() => {
    if (ready) window.scrollTo(0, 0);
  }, [save.chapter, save.phase, ready]);

  if (!ready) return <main className="min-h-dvh bg-bg" />;

  if (save.phase === "done") {
    return (
      <main className="mx-auto min-h-dvh max-w-2xl px-5 py-10">
        <p className="text-xs tracking-widest text-gold uppercase">Six scenes</p>
        <h1 className="font-display mt-3 text-5xl text-fg">The word is still missing.</h1>
        <p className="mt-6 text-lg leading-relaxed">
          The witch asks which version of the girl he means to save. The Bell Child’s last note does not arrive. The
          boy’s footsteps go quiet. The Copy Child says the one word his copy never learned. You do not hear it.
        </p>
        <p className="mt-4 text-muted">
          The Reading Girl and the Road Boy are the children from the paintings. The Bell Child and the Copy Child are
          new. None of the seven endings has been chosen.
        </p>
        <p className="mt-4 text-sm text-muted">{save.notes.length} pieces of evidence kept.</p>
        <button
          type="button"
          onClick={() => setCasebook(true)}
          className="mt-8 inline-flex h-12 items-center rounded-card border border-gold px-5 text-gold"
        >
          Read the four children
        </button>
        <button
          type="button"
          onClick={() => setSave(empty)}
          className="mt-3 inline-flex h-12 items-center rounded-card bg-gold px-5 font-semibold text-bg"
        >
          Play it differently
        </button>
        <Link to="/" className="mt-3 block text-sm text-gold">
          Back to the book
        </Link>
        {casebook && <Casebook chapter={scenes.length} done onClose={() => setCasebook(false)} />}
      </main>
    );
  }

  const scene = scenes[save.chapter];
  const chosen = save.choice === null ? null : scene.choices[save.choice];
  const roseKept = save.history["1"] === 2;
  const father = save.fatherChoice === null ? null : scene.fatherChoices[save.fatherChoice];
  const waitingOnFather = scene.fatherChoices.length > 0 && save.fatherChoice === null;

  function inspect(index: number) {
    const key = `${save.chapter}:${index}`;
    const hotspot = scene.hotspots[index];
    setOpenNote(hotspot.detail);
    setSave((current) => {
      if (current.read.includes(key)) return current;
      return {
        ...current,
        read: [...current.read, key],
        notes: current.notes.includes(hotspot.name) ? current.notes : [...current.notes, hotspot.name],
      };
    });
  }

  return (
    <main className="mx-auto min-h-dvh max-w-2xl px-5 py-6 pb-16">
      <div className="flex items-center justify-between gap-3">
        <Link to="/" className="text-xs tracking-widest text-muted uppercase">
          Cover
        </Link>
        <p className="text-xs tracking-widest text-gold uppercase">Scene {scene.id} / 06</p>
        <button
          type="button"
          onClick={() => setCasebook(true)}
          className="text-xs tracking-widest text-gold uppercase"
        >
          Children
        </button>
      </div>
      <div className="mt-4 flex gap-1">
        {scenes.map((item, index) => (
          <div key={item.id} className={`h-1 flex-1 rounded ${index <= save.chapter ? "bg-gold" : "bg-line"}`} />
        ))}
      </div>

      <figure className="mt-6 overflow-hidden rounded-card border border-line">
        <img src={scene.art} alt="" className="aspect-video w-full object-cover" />
      </figure>
      <h1 className="font-display mt-5 text-4xl leading-tight text-fg">{titleCase(scene.title)}</h1>
      {(scene.id === "04" || scene.id === "05") && (
        <p className="mt-3 text-sm text-muted">
          A proposed child. Not the girl in the book, and not the boy on the road.
        </p>
      )}

      {save.phase === "explore" && (
        <>
          <div className="mt-6">
            <Prose text={scene.narration} />
          </div>
          <h2 className="mt-8 text-xs tracking-widest text-gold uppercase">Look closer</h2>
          <div className="mt-3 space-y-2">
            {scene.hotspots.map((hotspot, index) => {
              const seen = save.read.includes(`${save.chapter}:${index}`);
              return (
                <button
                  key={hotspot.name}
                  type="button"
                  onClick={() => inspect(index)}
                  className={`w-full rounded-card border px-4 py-3 text-left ${seen ? "border-gold/50 bg-raised" : "border-line"}`}
                >
                  <span className="text-sm text-fg">{hotspot.name}</span>
                </button>
              );
            })}
          </div>
          {openNote && <p className="mt-4 border-l border-gold/60 pl-3 text-sm leading-relaxed text-gold">{openNote}</p>}
          <button
            type="button"
            onClick={() => setSave((current) => ({ ...current, phase: "choice" }))}
            className="mt-6 inline-flex h-12 w-full items-center justify-center rounded-card bg-gold font-semibold text-bg"
          >
            Choose what to do
          </button>
        </>
      )}

      {save.phase === "choice" && (
        <>
          <h2 className="mt-8 text-xs tracking-widest text-gold uppercase">Your choice changes the next room</h2>
          <div className="mt-3 space-y-2">
            {scene.choices.map((choice, index) => {
              const locked = save.chapter === 5 && index === 0 && !roseKept;
              return (
                <button
                  key={choice.letter}
                  type="button"
                  disabled={locked}
                  onClick={() =>
                    setSave((current) => ({
                      ...current,
                      choice: index,
                      phase: "outcome",
                      history: { ...current.history, [String(current.chapter)]: index },
                    }))
                  }
                  className="w-full rounded-card border border-line px-4 py-3 text-left disabled:opacity-40"
                >
                  <span className="text-xs tracking-widest text-gold uppercase">{choice.letter}</span>
                  <span className="mt-1 block text-fg">{choice.title}</span>
                  {locked && (
                    <span className="mt-1 block text-sm text-muted">
                      You need the unclaimed rose thorn. Hide the rose in the garden, and do not wear it.
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </>
      )}

      {save.phase === "outcome" && chosen && (
        <>
          <h2 className="mt-8 text-xs tracking-widest text-gold uppercase">Consequence</h2>
          <div className="mt-3">
            <Prose text={chosen.response} />
          </div>
          {chosen.echo && <p className="mt-3 text-sm text-muted">{chosen.echo}</p>}

          {waitingOnFather ? (
            <>
              <div className="mt-8">
                <Prose text={scene.fatherText} />
              </div>
              <h2 className="mt-6 text-xs tracking-widest text-gold uppercase">The father chooses</h2>
              <div className="mt-3 space-y-2">
                {scene.fatherChoices.map((choice, index) => (
                  <button
                    key={choice.letter}
                    type="button"
                    onClick={() => setSave((current) => ({ ...current, fatherChoice: index }))}
                    className="w-full rounded-card border border-line px-4 py-3 text-left"
                  >
                    <span className="text-xs tracking-widest text-gold uppercase">{choice.letter}</span>
                    <span className="mt-1 block text-fg">{choice.title}</span>
                  </button>
                ))}
              </div>
            </>
          ) : (
            <>
              {father && (
                <div className="mt-6">
                  <h2 className="text-xs tracking-widest text-gold uppercase">The father</h2>
                  <div className="mt-3">
                    <Prose text={father.response} />
                  </div>
                  <p className="mt-3 text-sm text-muted">{father.echo}</p>
                </div>
              )}
              <div className="mt-8 border-t border-line pt-5">
                <Prose text={scene.cliff} />
              </div>
              <button
                type="button"
                onClick={() =>
                  setSave((current) =>
                    current.chapter >= scenes.length - 1
                      ? { ...current, phase: "done" }
                      : {
                          ...current,
                          chapter: current.chapter + 1,
                          phase: "explore",
                          choice: null,
                          fatherChoice: null,
                        },
                  )
                }
                className="mt-6 inline-flex h-12 w-full items-center justify-center rounded-card bg-gold font-semibold text-bg"
              >
                {save.chapter === scenes.length - 1 ? "Hear what is withheld" : "Enter the next scene"}
              </button>
            </>
          )}
        </>
      )}

      {save.notes.length > 0 && save.phase !== "outcome" && (
        <section className="mt-10 border-t border-line pt-4">
          <h2 className="text-xs tracking-widest text-gold uppercase">Evidence</h2>
          <ul className="mt-2 space-y-1 text-sm text-muted">
            {save.notes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </section>
      )}

      {casebook && <Casebook chapter={save.chapter} done={false} onClose={() => setCasebook(false)} />}
    </main>
  );
}

function Casebook({ chapter, done, onClose }: { chapter: number; done: boolean; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-40 overflow-y-auto bg-black/80" role="dialog" aria-modal="true" aria-label="The four children">
      <div className="mx-auto min-h-full max-w-2xl bg-bg px-5 py-6">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-3xl text-fg">Four children</h2>
          <button type="button" onClick={onClose} className="text-sm text-muted">
            Close
          </button>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          Two of them are already in the paintings. Two are proposals. None of them chose this, and none of their
          endings is decided.
        </p>
        <div className="mt-6 space-y-4">
          {children.map((child) => {
            const met = done || chapter >= child.meetsAt;
            return (
              <article key={child.id} className="rounded-card border border-line px-4 py-4">
                <p className="text-xs tracking-widest text-gold uppercase">
                  {child.proposed ? "Proposed" : "From the paintings"}
                </p>
                <h3 className="font-display mt-1 text-2xl text-fg">{child.name}</h3>
                {met ? (
                  <>
                    <p className="mt-3 text-sm text-gold">{child.need}</p>
                    {child.paragraphs.map((paragraph) => (
                      <p key={paragraph.slice(0, 24)} className="mt-3 leading-relaxed">
                        {paragraph}
                      </p>
                    ))}
                    <p className="mt-3 text-sm text-muted">Clue. {child.clue}</p>
                    <p className="mt-2 text-sm text-fg">{child.question}</p>
                  </>
                ) : (
                  <p className="mt-3 text-sm text-muted">You have not met this child. The house will not introduce them early.</p>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
