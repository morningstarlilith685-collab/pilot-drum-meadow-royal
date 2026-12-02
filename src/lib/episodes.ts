export type Spot = { name: string; detail: string; flag?: string };

export type EpisodeChoice = {
  id: string;
  letter: string;
  title: string;
  response: string;
  echo: string;
  cliff: string;
};

export type Episode = {
  id: string;
  title: string;
  hook: string;
  art: string;
  setup: string;
  reason: string;
  spots: Spot[];
  choices: EpisodeChoice[];
  warn?: boolean;
};

export type WorldSave = {
  index: number;
  phase: "hook" | "look" | "choice" | "end" | "done";
  history: Record<string, string>;
  flags: string[];
  warning: string;
  warnMode: "" | "private" | "public" | "anonymous";
  custom: { response: string; echo: string; cliff: string } | null;
};

export const emptySave = (): WorldSave => ({
  index: 0,
  phase: "hook",
  history: {},
  flags: [],
  warning: "",
  warnMode: "",
  custom: null,
});

export function classifyWarning(msg: string, mode: "private" | "public" | "anonymous", knew: boolean) {
  const t = msg.toLowerCase();
  const accuse = /killer|murder|guilty|you did|confess|you killed/.test(t);
  const care = /please|safe|don't know|do not know|afraid|warn|help|i fear/.test(t);
  const namesRiddle = /riddle|eleventh|count the living|eleven plates/.test(t);
  const evidence = /plate|bell|boat|manifest|seal|tide|cord/.test(t) || namesRiddle;
  let response: string;
  let echo: string;
  if (accuse) {
    response =
      "She reads it once. Then she thanks the guest across from her, not you. “Someone thinks I need a verdict.” She does not confess. Being accused does not make her the killer.";
    echo = "The warning became a judgment. No crime has been assigned to her. She trusts you less.";
  } else if (namesRiddle && !knew) {
    response =
      "She watches your hands. “Show me where you read that. I will not bet my life on a line you cannot point to.”";
    echo = "You used a riddle you had not actually found. The warning stalls.";
  } else if (evidence) {
    response =
      "She stops on one concrete thing you named. “Then you saw it too.” She does not tell you who she is afraid of. The inviter is still unsigned.";
    echo = "Evidence landed. You still cannot say who invited you, or who is next.";
  } else if (care) {
    response =
      "She reads it twice. “You wrote that you don’t know. Everyone else is certain.” Her voice shakes. She is afraid, and she is not absolved of anything by being afraid.";
    echo = "You treated her as a person in danger. Rescue and accountability stayed separate.";
  } else {
    response =
      "She thanks you warmly. Then she turns, with the same warmth, and thanks someone else, as if the warning had two authors.";
    echo = "Gratitude, performed. You do not know which thank-you was real.";
  }
  const cliff =
    mode === "public"
      ? "The whole table heard it. A later recording will be able to quote your warning without needing a secret."
      : mode === "anonymous"
        ? "She folds the unsigned note and thanks the empty chair. “Who else did you send those words to?”"
        : "She folds your note until it is small enough to hide. “Who else did you send those words to?”";
  return { response, echo, cliff };
}
