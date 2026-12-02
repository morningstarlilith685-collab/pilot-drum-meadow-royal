import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";

type SceneId = "one" | "two" | "three" | "four" | "five" | "ending";
type Phase = "read" | "look" | "choose" | "echo" | "ending";

type Clue = { id: string; title: string; body: string };

type Save = {
  scene: SceneId;
  phase: Phase;
  book: boolean;
  home: boolean;
  fatherWitness: boolean;
  witchHold: number;
  loop: boolean;
  joy: boolean;
  portraitVisits: number;
  bookSeen: boolean;
  marginSolved: boolean;
  rose: "unoffered" | "accepted" | "hidden" | "questioned";
  thorn: boolean;
  boyHeard: boolean;
  evidence: Clue[];
  echo: string;
  puzzleNote: string;
  ending: "" | "favorite" | "thorn" | "witness";
};

const KEY = "unwritten-chapter-one";

const empty: Save = {
  scene: "one",
  phase: "read",
  book: false,
  home: false,
  fatherWitness: false,
  witchHold: 0,
  loop: false,
  joy: false,
  portraitVisits: 0,
  bookSeen: false,
  marginSolved: false,
  rose: "unoffered",
  thorn: false,
  boyHeard: false,
  evidence: [],
  echo: "",
  puzzleNote: "",
  ending: "",
};

const art: Record<Exclude<SceneId, "ending">, string> = {
  one: "/art/scene-page.jpg",
  two: "/art/scene-hall.jpg",
  three: "/art/father.jpg",
  four: "/art/victims.jpg",
  five: "/art/scene-witch.jpg",
};

function keep(save: Save, clue: Clue): Save {
  if (save.evidence.some((item) => item.id === clue.id)) return save;
  return { ...save, evidence: [...save.evidence, clue] };
}

export function ChapterOne() {
  const [save, setSave] = useState<Save>(empty);
  const [ready, setReady] = useState(false);
  const [journal, setJournal] = useState(false);
  const [seen, setSeen] = useState("");

  useEffect(() => {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      try {
        const parsed = JSON.parse(raw) as Save;
        if (parsed?.scene) setSave({ ...empty, ...parsed });
      } catch {
        /* a fresh chapter */
      }
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) localStorage.setItem(KEY, JSON.stringify(save));
  }, [save, ready]);

  useEffect(() => {
    if (ready) window.scrollTo(0, 0);
  }, [save.scene, save.phase, ready]);

  if (!ready) return <main className="min-h-dvh bg-bg" />;

  function inspect(id: string) {
    setSave((current) => {
      if (current.scene === "one" && id === "book") {
        return keep(
          { ...current, bookSeen: true },
          {
            id: "book",
            title: "The dedication",
            body: "Your father’s uneven writing is still under the new ink.",
          },
        );
      }
      if (current.scene === "one" && id === "flame") {
        return keep(current, {
          id: "flame",
          title: "The painted flame",
          body: "The flame in the picture moves before the candle in the room.",
        });
      }
      if (current.scene === "one" && id === "portrait") {
        return keep(current, {
          id: "portrait",
          title: "Unfinished portrait",
          body: "The background was never painted. The girl in it is still.",
        });
      }
      if (current.scene === "two" && id === "frame") {
        return keep(current, {
          id: "frame",
          title: "The frame",
          body: "This frame is a door. That does not make every painting a door.",
        });
      }
      if (current.scene === "three" && id === "portrait") {
        const visits = current.portraitVisits + 1;
        const body =
          visits < 2
            ? "The painted eye faces the doorway. No new paint has been added."
            : "The eye has turned toward him. Still no new paint.";
        const rest = current.evidence.filter((item) => item.id !== "portrait");
        return {
          ...current,
          portraitVisits: visits,
          evidence: [...rest, { id: "portrait", title: "The painted eye", body }],
        };
      }
      if (current.scene === "three" && id === "book") {
        return keep(
          { ...current, book: true, bookSeen: true },
          {
            id: "book",
            title: "The open book",
            body: "The original dedication is still there. He can read what he wrote.",
          },
        );
      }
      if (current.scene === "three" && id === "table") {
        return keep(current, {
          id: "table",
          title: "The worktable",
          body: "The color in the changed portrait is not among his pigments.",
        });
      }
      if (current.scene === "three" && id === "door") {
        return keep(current, {
          id: "door",
          title: "The doorway",
          body: "A dried mark shows the ink reached the threshold.",
        });
      }
      if (current.scene === "four" && id === "hen") {
        return keep(current, {
          id: "hen",
          title: "The hen",
          body: "She pecks the same stone, then tilts her head the same way.",
        });
      }
      if (current.scene === "four" && id === "shadow") {
        return keep(current, {
          id: "shadow",
          title: "The shadow",
          body: "Your shadow and hers do not agree about where the sun is.",
        });
      }
      if (current.scene === "four" && id === "meal") {
        return keep(current, {
          id: "meal",
          title: "The meal",
          body: "The bread is warm. It does not cool.",
        });
      }
      if (current.scene === "four" && id === "sky") {
        return keep(current, {
          id: "sky",
          title: "The sky",
          body: "The light has not moved since you woke.",
        });
      }
      if (current.scene === "five" && id === "rose") {
        return keep(current, {
          id: "rose",
          title: "The rose",
          body: "If you wear it, she can hear what is said near you. If you only hide it, the thorn stays yours.",
        });
      }
      if (current.scene === "five" && id === "wall") {
        return keep(current, {
          id: "wall",
          title: "The garden wall",
          body: "Past the wall is a road. Someone on it is trying to speak.",
        });
      }
      return current;
    });
    setSeen(id);
  }

  function choose(id: string) {
    setSave((current) => {
      if (current.scene === "one" && id === "trust") {
        return {
          ...current,
          phase: "echo",
          witchHold: current.witchHold + 1,
          echo: "You follow her. The room is kind about it. Kindness is not a promise you made to stay. Later she may say you asked. The book can still prove you did not.",
        };
      }
      if (current.scene === "one" && id === "look") {
        return {
          ...current,
          phase: "echo",
          book: true,
          echo: "You read the dedication in his voice, and miss the word he always misses. The new ink pulls back. She says that line is not part of her book. You say Papa wrote it.",
        };
      }
      if (current.scene === "one" && id === "run") {
        return {
          ...current,
          phase: "echo",
          fatherWitness: true,
          echo: "You call him. Downstairs, a chair scrapes. He hears you. The paint still takes you at the door. The book stays in the studio, where he can find it.",
        };
      }
      if (current.scene === "four" && id === "stay") {
        return {
          ...current,
          phase: "echo",
          joy: true,
          echo: "You feed them and you are glad. The gladness is real. It is not permission to keep you.",
        };
      }
      if (current.scene === "four" && id === "look") {
        return {
          ...current,
          phase: "echo",
          loop: true,
          echo: "You follow the shadow to the edge of the garden. The border was never finished. The day is a loop, and the happiness in it is still yours.",
        };
      }
      if (current.scene === "four" && id === "ask") {
        return {
          ...current,
          phase: "echo",
          home: true,
          echo: "You ask why the food never cools. She cannot name the cold kitchen floor, or the way he knocks before he comes in. A piece of home stays yours.",
        };
      }
      if (current.scene === "five" && id === "wear") {
        return {
          ...current,
          phase: "ending",
          scene: "ending",
          rose: "accepted",
          witchHold: current.witchHold + 1,
          ending: "favorite",
        };
      }
      if (current.scene === "five" && id === "hide") {
        return {
          ...current,
          phase: "ending",
          scene: "ending",
          rose: "hidden",
          thorn: true,
          ending: "thorn",
        };
      }
      if (current.scene === "five" && id === "ask") {
        return {
          ...current,
          phase: "ending",
          scene: "ending",
          rose: "questioned",
          boyHeard: true,
          ending: "witness",
        };
      }
      return current;
    });
  }

  function answerPuzzle(correct: boolean) {
    if (!correct) {
      setSave((current) => ({
        ...current,
        puzzleNote: "That is only the surface. The way through is the part he never finished.",
      }));
      return;
    }
    setSave((current) => ({
      ...current,
      marginSolved: true,
      puzzleNote: "",
      echo: "The unfinished margin might be a passage. It is not a rescue. He still does not know how to bring you through it.",
      phase: "echo",
    }));
  }

  function advance() {
    setSeen("");
    setSave((current) => {
      const order: SceneId[] = ["one", "two", "three", "four", "five"];
      const index = order.indexOf(current.scene as (typeof order)[number]);
      const next = order[index + 1];
      if (!next) return current;
      return { ...current, scene: next, phase: "read", echo: "", puzzleNote: "" };
    });
  }

  if (save.scene === "ending") {
    const title =
      save.ending === "favorite"
        ? "The Witch’s Favorite"
        : save.ending === "thorn"
          ? "The Hidden Thorn"
          : "The First Witness";
    const body =
      save.ending === "favorite"
        ? "You wear the rose. She can take you farther into the house, and she can hear what is said beside you."
        : save.ending === "thorn"
          ? "You hide the rose and do not accept it. She thinks you were only being shy. The thorn is still yours. It may catch a loose stitch later. It will not open a sealed one."
          : "You ask who wore it before. She hesitates. Before you meet him, a boy’s voice comes over the wall.";
    return (
      <main className="mx-auto min-h-dvh max-w-2xl px-5 py-10">
        <p className="text-xs tracking-widest text-gold uppercase">Chapter One</p>
        <h1 className="font-display mt-3 text-5xl text-fg">{title}</h1>
        <p className="mt-6 text-lg leading-relaxed">{body}</p>
        <p className="mt-4 text-lg leading-relaxed">
          From the road beyond the garden, a boy calls, “Don’t follow the house. It moves when you aren’t looking.” A
          candle goes out. You have not met him. He is not sealed. Neither are you.
        </p>
        <p className="mt-4 text-sm text-muted">
          This is the end of the chapter, not one of the seven endings. The road home is still ahead.
        </p>
        <button
          type="button"
          onClick={() => setSave(empty)}
          className="mt-8 inline-flex h-12 items-center rounded-card bg-gold px-5 font-semibold text-bg"
        >
          Play the chapter again
        </button>
        <Link to="/scenes" className="mt-4 block text-sm text-gold">
          The six scenes go further
        </Link>
        <Link to="/" className="mt-2 block text-sm text-muted">
          Cover
        </Link>
      </main>
    );
  }

  const puzzleReady = save.scene === "three" && save.portraitVisits >= 2 && save.bookSeen && !save.marginSolved;

  return (
    <main className="mx-auto min-h-dvh max-w-2xl px-5 py-6 pb-16">
      <div className="flex items-center justify-between">
        <Link to="/" className="text-xs tracking-widest text-muted uppercase">
          Cover
        </Link>
        <button type="button" onClick={() => setJournal(true)} className="text-xs tracking-widest text-gold uppercase">
          Journal · {save.evidence.length}
        </button>
      </div>
      <p className="mt-4 text-xs tracking-widest text-gold uppercase">Chapter One · One More Page</p>
      <img src={art[save.scene]} alt="" className="mt-4 aspect-video w-full rounded-card border border-line object-cover" />

      {save.scene === "one" && save.phase === "read" && (
        <>
          <h1 className="font-display mt-5 text-4xl text-fg">One More Page</h1>
          <div className="mt-4 space-y-4 text-lg leading-relaxed">
            <p>You are reading beside the unfinished portrait. In the gilt frame, a painted flame leans before the real candle does.</p>
            <p>“Papa? Did you paint this page?”</p>
            <p>From downstairs: “Which page, darling?”</p>
            <p>“The one with the light.”</p>
            <p>“There isn’t a light in that picture.”</p>
          </div>
          <button type="button" onClick={() => setSave((s) => ({ ...s, phase: "look" }))} className="mt-6 h-12 w-full rounded-card bg-gold font-semibold text-bg">
            Look around
          </button>
        </>
      )}

      {save.scene === "two" && save.phase === "read" && (
        <>
          <h1 className="font-display mt-5 text-4xl text-fg">The Page That Breathes</h1>
          <div className="mt-4 space-y-4 text-lg leading-relaxed">
            <p>The sound of the room drops out. She is still gentle.</p>
            <p>“You needn’t be frightened.”</p>
            <p>“Where is my father?”</p>
            <p>“Close enough to remember you. For now.”</p>
            <p>“I want to go home.”</p>
            <p>“Then you must learn which side of the picture you’re standing on.”</p>
          </div>
          <button type="button" onClick={() => setSave((s) => ({ ...s, phase: "look" }))} className="mt-6 h-12 w-full rounded-card bg-gold font-semibold text-bg">
            Look at the frame
          </button>
        </>
      )}

      {save.scene === "three" && save.phase === "read" && (
        <>
          <h1 className="font-display mt-5 text-4xl text-fg">The Empty Room</h1>
          <div className="mt-4 space-y-4 text-lg leading-relaxed">
            <p>He is in the studio. The chair is empty. The book is open.</p>
            <p>“Come out now. This isn’t funny.”</p>
            <p>“Please.”</p>
            <p>From inside the canvas, very small: “Papa…?”</p>
            {save.fatherWitness ? (
              <p>He remembers the cry, and the ink that reached the doorway. He did not imagine it.</p>
            ) : (
              <p>He did not hear you go. The open book is the first thing he can trust.</p>
            )}
          </div>
          <button type="button" onClick={() => setSave((s) => ({ ...s, phase: "look" }))} className="mt-6 h-12 w-full rounded-card bg-gold font-semibold text-bg">
            Search the studio
          </button>
        </>
      )}

      {save.scene === "four" && save.phase === "read" && (
        <>
          <h1 className="font-display mt-5 text-4xl text-fg">The Hour of Feeding</h1>
          <div className="mt-4 space-y-4 text-lg leading-relaxed">
            <p>The garden is pleasant. The pleasure is not a trick you are failing.</p>
            <p>“They’ve been waiting for you to feed them.”</p>
            <p>“How long have I been here?”</p>
            <p>“Long enough to feel at home.”</p>
            <p>“That wasn’t my question.”</p>
          </div>
          <button type="button" onClick={() => setSave((s) => ({ ...s, phase: "look" }))} className="mt-6 h-12 w-full rounded-card bg-gold font-semibold text-bg">
            Look at the garden
          </button>
        </>
      )}

      {save.scene === "five" && save.phase === "read" && (
        <>
          <h1 className="font-display mt-5 text-4xl text-fg">A Rose for Staying</h1>
          <div className="mt-4 space-y-4 text-lg leading-relaxed">
            <p>“Some people spend their entire lives wishing someone would remember them.”</p>
            <p>“Will my father remember me?”</p>
            <p>“He will remember the face he loved.”</p>
            <p>“That isn’t what I asked.”</p>
            <p>“No. It isn’t.”</p>
          </div>
          <button type="button" onClick={() => setSave((s) => ({ ...s, phase: "look" }))} className="mt-6 h-12 w-full rounded-card bg-gold font-semibold text-bg">
            Look at what she is offering
          </button>
        </>
      )}

      {save.phase === "look" && (
        <section className="mt-6 space-y-2">
          <h2 className="text-xs tracking-widest text-gold uppercase">Look closer</h2>
          {save.scene === "one" && (
            <>
              <Look label="The open book" onClick={() => inspect("book")} />
              <Look label="The candle flame" onClick={() => inspect("flame")} />
              <Look label="The unfinished portrait" onClick={() => inspect("portrait")} />
            </>
          )}
          {save.scene === "two" && <Look label="The gold frame" onClick={() => inspect("frame")} />}
          {save.scene === "three" && (
            <>
              <Look label="The portrait, again" onClick={() => inspect("portrait")} />
              <Look label="The open book" onClick={() => inspect("book")} />
              <Look label="The worktable" onClick={() => inspect("table")} />
              <Look label="The doorway" onClick={() => inspect("door")} />
            </>
          )}
          {save.scene === "four" && (
            <>
              <Look label="The hen" onClick={() => inspect("hen")} />
              <Look label="The repeated shadow" onClick={() => inspect("shadow")} />
              <Look label="The warm meal" onClick={() => inspect("meal")} />
              <Look label="The still sky" onClick={() => inspect("sky")} />
            </>
          )}
          {save.scene === "five" && (
            <>
              <Look label="The rose and its thorn" onClick={() => inspect("rose")} />
              <Look label="The garden wall" onClick={() => inspect("wall")} />
            </>
          )}
          {seen && (
            <p className="border-l border-gold/60 pt-2 pl-3 text-sm text-gold">
              {save.evidence.find((clue) => clue.id === seen)?.body}
            </p>
          )}

          {puzzleReady && (
            <div className="mt-4 space-y-2">
              <h2 className="text-xs tracking-widest text-gold uppercase">What could let someone through?</h2>
              <Look label="The painted face" onClick={() => answerPuzzle(false)} />
              <Look label="The unfinished margin" onClick={() => answerPuzzle(true)} />
              <Look label="The painted furniture" onClick={() => answerPuzzle(false)} />
              {save.puzzleNote && <p className="text-sm text-muted">{save.puzzleNote}</p>}
            </div>
          )}

          {save.scene !== "three" && (
            <button
              type="button"
              onClick={() => setSave((s) => ({ ...s, phase: s.scene === "two" ? "echo" : "choose", echo: s.scene === "two" ? "The frame is open. You step through. She does not have to chase you." : s.echo }))}
              className="mt-4 h-12 w-full rounded-card bg-gold font-semibold text-bg"
            >
              {save.scene === "two" ? "Step through" : "Choose"}
            </button>
          )}
          {save.scene === "three" && save.marginSolved && (
            <button type="button" onClick={advance} className="mt-4 h-12 w-full rounded-card bg-gold font-semibold text-bg">
              Follow the margin into the garden
            </button>
          )}
        </section>
      )}

      {save.phase === "choose" && save.scene === "one" && (
        <Choices
          items={[
            ["trust", "Follow her invitation into the picture"],
            ["look", "Read the dedication he wrote"],
            ["run", "Call Papa and reach for the door"],
          ]}
          onPick={choose}
        />
      )}
      {save.phase === "choose" && save.scene === "four" && (
        <Choices
          items={[
            ["stay", "Feed the chickens and sit down to eat"],
            ["look", "Follow the shadow that repeats"],
            ["ask", "Ask why the food never cools"],
          ]}
          onPick={choose}
        />
      )}
      {save.phase === "choose" && save.scene === "five" && (
        <Choices
          items={[
            ["wear", "Wear her rose and accept her escort"],
            ["hide", "Hide the rose and do not wear it"],
            ["ask", "Ask who wore the rose before you"],
          ]}
          onPick={choose}
        />
      )}

      {save.phase === "echo" && (
        <section className="mt-6">
          <h2 className="text-xs tracking-widest text-gold uppercase">What it changes</h2>
          <p className="mt-3 text-lg leading-relaxed">{save.echo}</p>
          <button type="button" onClick={advance} className="mt-6 h-12 w-full rounded-card bg-gold font-semibold text-bg">
            Continue
          </button>
        </section>
      )}

      {journal && (
        <div className="fixed inset-0 z-40 overflow-y-auto bg-black/80" role="dialog" aria-label="Journal">
          <div className="mx-auto min-h-full max-w-2xl bg-bg px-5 py-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-3xl">Journal</h2>
              <button type="button" onClick={() => setJournal(false)} className="text-sm text-muted">
                Close
              </button>
            </div>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed">
              <Flag on={save.book} label="The dedication is recognized." />
              <Flag on={save.home} label="A detail of home is still hers." />
              <Flag on={save.fatherWitness} label="He heard her go." />
              <Flag on={save.joy} label="She was glad in the garden. That is not consent." />
              <Flag on={save.loop} label="The day repeats." />
              <Flag on={save.thorn} label="The thorn was not accepted." />
              <Flag on={save.boyHeard} label="A boy spoke before she saw him." />
              <Flag on={save.marginSolved} label="The unfinished margin may be a passage." />
            </ul>
            <div className="mt-6 space-y-3">
              {save.evidence.length === 0 && <p className="text-sm text-muted">Nothing written down yet.</p>}
              {save.evidence.map((clue) => (
                <p key={clue.id}>
                  <span className="text-gold">{clue.title}. </span>
                  {clue.body}
                </p>
              ))}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

function Look({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className="block w-full rounded-card border border-line px-4 py-3 text-left">
      {label}
    </button>
  );
}

function Choices({ items, onPick }: { items: [string, string][]; onPick: (id: string) => void }) {
  return (
    <div className="mt-6 space-y-2">
      <h2 className="text-xs tracking-widest text-gold uppercase">Choose</h2>
      {items.map(([id, label]) => (
        <button key={id} type="button" onClick={() => onPick(id)} className="block w-full rounded-card border border-line px-4 py-3 text-left">
          {label}
        </button>
      ))}
    </div>
  );
}

function Flag({ on, label }: { on: boolean; label: string }) {
  if (!on) return null;
  return <li>{label}</li>;
}
