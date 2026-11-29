import raw from "./painting-trap.json";

export type EchoFlag = {
  name: string;
  type: "int" | "enum";
  min?: number;
  max?: number;
  start: number | string;
  values?: string[];
};

export type Outcome = { if?: string; to: string };

export type Choice = {
  label: string;
  icon?: string;
  t: string;
  sub?: string;
  if?: string;
  effects?: Record<string, number>;
  set?: Record<string, string | number>;
  result?: string[];
  to?: string;
  next?: string;
  outcomes?: Outcome[];
  route?: Outcome[];
};

export type StoryNode = {
  scene?: string;
  title: string;
  kind?: "end";
  ending?: number;
  p: string[];
  stage?: string;
  choices?: Choice[];
  next?: string;
  cont?: string;
  to?: string;
  route?: Outcome[];
  outcomes?: Outcome[];
};

export type Flags = Record<string, string | number>;

export type TrapSave = {
  node: string;
  flags: Flags;
  notes: string[];
};

type StoryFile = {
  shelf: { kicker: string; title: string; teaser: string };
  title: string;
  start: string;
  echoFlags: Record<string, EchoFlag>;
  icons: Record<string, { glyph: string; label: string }>;
  nodes: Record<string, StoryNode>;
};

export const story = raw as unknown as StoryFile;
export const NODES = story.nodes;
export const SAVE_KEY = "unwritten.painting-trap.v1";
export const END_KEY = "unwritten.painting-trap.endings";

export const SHOWN_FLAGS = ["witch", "father", "stage", "brush", "locket", "canvas"] as const;

export const MEDIA: Record<string, { src: string; alt: string; film?: string }> = {
  start: {
    src: "/art/scene-page.jpg",
    alt: "An open book in a window seat, the page still wet with paint.",
    film: "/videos/scene-page.mp4",
  },
  s3: {
    src: "/art/scene-witch.jpg",
    alt: "The witch in candlelight, one finger at her lips.",
    film: "/videos/buried.mp4",
  },
  s4: {
    src: "/art/father.jpg",
    alt: "A father with a lamp among the frames.",
    film: "/videos/search.mp4",
  },
  s5: {
    src: "/art/faces.jpg",
    alt: "A girl's face changing as the painting grows her.",
    film: "/videos/scene3-stay.mp4",
  },
  s6: { src: "/art/items.jpg", alt: "The journal, the locket, the brush, and the rose." },
  s6_journal: {
    src: "/art/scene-page.jpg",
    alt: "A journal left open under the frame.",
    film: "/videos/scene3-look.mp4",
  },
  s6_locket: { src: "/art/papa.jpg", alt: "A small locket and the face it keeps." },
  s6_brush: {
    src: "/art/scene-brush.jpg",
    alt: "A fine brush, a rose, and a cracked journal.",
    film: "/videos/scene3-paint.mp4",
  },
  s6_rose: {
    src: "/art/mood.jpg",
    alt: "A wet red rose in a dark room.",
    film: "/videos/scene3-hide.mp4",
  },
  s6_stitch: { src: "/art/trap.jpg", alt: "The edge of a canvas, still unsewn." },
  s7_gate: {
    src: "/art/scene-witch.jpg",
    alt: "The witch waiting while the paint thins.",
    film: "/videos/scene-witch.mp4",
  },
  s7: {
    src: "/art/poster-buried.jpg",
    alt: "A girl reaching the wet surface of her own painting.",
    film: "/videos/maris-girl.mp4",
  },
  s7_look: { src: "/art/scene-hall.jpg", alt: "The gallery, holding what is left." },
  s7h: { src: "/art/landscape.jpg", alt: "A cold lit frame where the varnish should be." },
  s7h_look: { src: "/art/landscape.jpg", alt: "The count behind the glass." },
  end_forever: {
    src: "/art/scene-witch.jpg",
    alt: "The finished painting, and the woman who signed it.",
    film: "/videos/scene3-stay.mp4",
  },
  end_father: {
    src: "/art/father.jpg",
    alt: "The father, on the wrong side of the frame.",
    film: "/videos/search.mp4",
  },
  end_unwritten: {
    src: "/art/scene-hall.jpg",
    alt: "An empty gallery where a painting used to hang.",
    film: "/videos/scene3-run.mp4",
  },
  end_stitch: {
    src: "/art/scene-brush.jpg",
    alt: "The last red stitch, pulled closed.",
    film: "/videos/scene3-paint.mp4",
  },
  end_shared: {
    src: "/art/road/gallery.jpg",
    alt: "A painted door that finally opens.",
    film: "/videos/maris-girl.mp4",
  },
};

export function freshSave(): TrapSave {
  const flags: Flags = {};
  for (const [key, flag] of Object.entries(story.echoFlags)) flags[key] = flag.start;
  return { node: story.start, flags, notes: [] };
}

export function holds(expr: string | undefined, flags: Flags): boolean {
  if (!expr) return true;
  return expr.split("&").every((part) => {
    const match = part.trim().match(/^(\w+)(==|!=|>=|<=|<|>)(\w*)$/);
    if (!match) return true;
    const value = flags[match[1]];
    const expected = match[3];
    const op = match[2];
    if (op === "==" || op === "!=") return (String(value ?? "") === expected) === (op === "==");
    const left = Number(value);
    const right = Number(expected);
    if (op === ">=") return left >= right;
    if (op === "<=") return left <= right;
    if (op === "<") return left < right;
    return left > right;
  });
}

export function visibleLines(lines: string[], flags: Flags): { text: string; kind: "mind" | "aside" | "prose" }[] {
  const out: { text: string; kind: "mind" | "aside" | "prose" }[] = [];
  for (const raw of lines) {
    const marked = raw.match(/^\[([^\]]+)\]\s*/);
    if (marked && !holds(marked[1], flags)) continue;
    let text = marked ? raw.slice(marked[0].length) : raw;
    let kind: "mind" | "aside" | "prose" = "prose";
    if (text.startsWith("» ")) {
      kind = "mind";
      text = text.slice(2);
    } else if (text.startsWith("~ ")) {
      kind = "aside";
      text = text.slice(2);
    }
    out.push({ text, kind });
  }
  return out;
}

export function applyChoice(flags: Flags, choice: Choice): Flags {
  const next = { ...flags };
  for (const [key, delta] of Object.entries(choice.effects ?? {})) {
    const flag = story.echoFlags[key];
    if (!flag || flag.type !== "int" || flag.min == null || flag.max == null) continue;
    const value = Number(next[key] ?? 0) + delta;
    next[key] = Math.max(flag.min, Math.min(flag.max, value));
  }
  Object.assign(next, choice.set ?? {});
  return next;
}

export function destination(from: { to?: string; next?: string; outcomes?: Outcome[]; route?: Outcome[] }, flags: Flags): string {
  const routes = from.outcomes ?? from.route;
  if (routes) {
    for (const route of routes) {
      if (!route.if || holds(route.if, flags)) return route.to;
    }
  }
  const id = from.to ?? from.next;
  if (!id || !NODES[id]) throw new Error(`Missing destination from ${JSON.stringify(from)}`);
  return id;
}
