export type DreadLine = { who?: string; text: string };

export type DreadChoice = {
  label: string;
  text: string;
  to: string;
};

export type DreadBeat = {
  art: string;
  alt: string;
  lines: DreadLine[];
  choices: DreadChoice[];
  reveal?: { kind: "clue" | "scare" | "mystery"; text: string };
};

export type DreadScene = {
  id: string;
  title: string;
  start: string;
  sealed: string;
  beats: Record<string, DreadBeat>;
};

const page = "/art/scene-page.jpg";
const buried = "/art/poster-buried.jpg";
const father = "/art/road/father.jpg";
const victims = "/art/victims.jpg";
const witch = "/art/scene-witch.jpg";
const trap = "/art/trap.jpg";

export const DREAD: Record<string, DreadScene> = {
  inside: {
    id: "inside",
    title: "Inside the Varnish",
    start: "see",
    sealed: "sealed",
    beats: {
      see: {
        art: page,
        alt: "Lila inside the painting, the page still turning.",
        lines: [
          { text: "You are on the window seat. The book is too large. Papa is on the other side of the paint with a lamp." },
          { text: "He is close enough to touch. The varnish is the only distance." },
        ],
        choices: [
          { label: "Reach", text: "Press your hand through from the inside.", to: "hand" },
          { label: "Call", text: "Say Papa.", to: "call" },
          { label: "Stay still", text: "Do what the painting expects.", to: "still" },
        ],
      },
      hand: {
        art: buried,
        alt: "A hand pressed against the inside of wet paint.",
        lines: [
          { text: "Your fingers bulge the paint. He looks straight at the frame." },
          { who: "YOU", text: "He sees a girl reading. He does not see the hand." },
        ],
        choices: [
          { label: "Hold", text: "Keep your hand there until it hurts.", to: "never" },
          { label: "The yard", text: "Look where his lamp is turning.", to: "wrong" },
        ],
      },
      call: {
        art: father,
        alt: "A father with a lamp who does not turn.",
        lines: [
          { text: "The word hits the varnish and comes back smaller." },
          { text: "He pauses, the way a man pauses for a memory, and then he walks toward the yard." },
        ],
        choices: [
          { label: "Louder", text: "Spend the name again.", to: "never" },
          { label: "Follow the lamp", text: "See what he is about to mistake for you.", to: "wrong" },
        ],
      },
      still: {
        art: page,
        alt: "The reader, obedient, already a little less a child.",
        lines: [
          { text: "You do not move. The painting rewards you by letting a minute become a month." },
          { text: "Your ribbon is retied by hands that are still yours. He will not have been there for it." },
        ],
        choices: [
          { label: "Too late", text: "Reach now.", to: "never" },
        ],
      },
      wrong: {
        art: victims,
        alt: "A girl with grain on her hands, wearing almost Lila's face.",
        lines: [
          { text: "In the next frame a girl smiles at him. Her hands are full of grain. Yours are ink." },
          { who: "YOU", text: "That is not me." },
        ],
        reveal: {
          kind: "mystery",
          text: "He will follow the face that grows. From in here, you can see the mistake. He cannot.",
        },
        choices: [],
      },
      never: {
        art: buried,
        alt: "The girl trapped against the inside of the canvas.",
        lines: [
          { text: "He goes down the stair. The lamp takes your last look at his face with it." },
          { text: "You will keep saying Papa. The frame will keep the word." },
        ],
        reveal: {
          kind: "scare",
          text: "This is the last time you see him looking for you. He does not know it was the last time.",
        },
        choices: [],
      },
      sealed: {
        art: witch,
        alt: "A finger at the lips of the woman who keeps the paintings.",
        lines: [
          { text: "You waited. The varnish decided for you." },
          { who: "THE WOMAN", text: "Hush. He is already learning the wrong girl." },
        ],
        reveal: {
          kind: "scare",
          text: "Thirty seconds. That is how long the paint gives you before it chooses the quiet ending.",
        },
        choices: [],
      },
    },
  },
  wrong: {
    id: "wrong",
    title: "The Wrong Years",
    start: "count",
    sealed: "sealed",
    beats: {
      count: {
        art: victims,
        alt: "Three children painted as if they were one childhood.",
        lines: [
          { text: "Elias counts the days he searched. The girl in the yard has grown more than those days allow." },
          { text: "Her smile is practicing your daughter's mouth." },
        ],
        choices: [
          { label: "The hands", text: "Look at what she is holding.", to: "grain" },
          { label: "The book", text: "Look for the book that should be in her lap.", to: "nobook" },
          { label: "Believe her", text: "Let him call the yard-girl Lila.", to: "believed" },
        ],
      },
      grain: {
        art: victims,
        alt: "Grain in a girl's fists.",
        lines: [
          { text: "Grain under the nails. Not ink. The reader never fed anything in her life." },
          { text: "A hen watches the house. Its eye is a button from a coat." },
        ],
        reveal: {
          kind: "clue",
          text: "Two girls. The method only needs him to see one. The taller one is a witness, painted toward a daughter.",
        },
        choices: [],
      },
      nobook: {
        art: page,
        alt: "An open book that belongs to the reader, not the yard.",
        lines: [
          { text: "There is no book in the yard. The book is still in the first painting, turning a page by itself." },
          { text: "In the margin, a name has been scratched out so the father will not go looking for a son." },
        ],
        reveal: {
          kind: "mystery",
          text: "The missing book is the proof. Whoever is growing in the yard was never the child who was reading.",
        },
        choices: [],
      },
      believed: {
        art: father,
        alt: "The father accepting the wrong painting.",
        lines: [
          { text: "He says Lila to the yard. The paint is grateful. Somewhere in the first frame, the real girl hears her name given away." },
        ],
        reveal: {
          kind: "scare",
          text: "Once he loves the wrong years, he will not come back to the chair. She felt the name leave.",
        },
        choices: [],
      },
      sealed: {
        art: witch,
        alt: "The witch, patient.",
        lines: [
          { who: "THE WOMAN", text: "A father follows the face that grows. You didn't correct him. How kind of you." },
        ],
        reveal: {
          kind: "scare",
          text: "Silence is a choice. The wrong girl just inherited the search.",
        },
        choices: [],
      },
    },
  },
  never: {
    id: "never",
    title: "Don't Look Away",
    start: "hem",
    sealed: "sealed",
    beats: {
      hem: {
        art: trap,
        alt: "A seam of red thread at the hem of a dress.",
        lines: [
          { text: "The Stitch has found her hem. Her fingers are more outline than flesh." },
          { who: "LILA", text: "Papa. Don't look away this time." },
        ],
        choices: [
          { label: "Don't", text: "Keep your eyes on her.", to: "eyes" },
          { label: "A door", text: "Try to paint a way out.", to: "door" },
          { label: "Step in", text: "Go through the frame to her.", to: "in" },
        ],
      },
      eyes: {
        art: buried,
        alt: "Lila reaching from inside the thinning paint.",
        lines: [
          { text: "You do not look away. It is not enough. Looking keeps the page unfinished. It does not open the glass." },
          { who: "LILA", text: "I can see you. You still can't see my hand." },
        ],
        reveal: {
          kind: "mystery",
          text: "Sight is not rescue. She will see him for as long as he looks, and she will never be on his side of it.",
        },
        choices: [],
      },
      door: {
        art: "/art/scene-brush.jpg",
        alt: "A wet brush above a canvas.",
        lines: [
          { text: "The door you paint swings inward. Doors in this house open onto more painting." },
          { text: "She puts her hand on it and the wood is pigment. She understands before you do." },
        ],
        reveal: {
          kind: "clue",
          text: "A painted door is not an exit. It is another room she can be lost in, with his brush as the author.",
        },
        choices: [],
      },
      in: {
        art: father,
        alt: "A man stepping toward a frame that will keep him.",
        lines: [
          { text: "You step through. The lamp goes out because it is inside the paint now." },
          { who: "LILA", text: "No. Not you too. Then nobody is left out there to look." },
        ],
        reveal: {
          kind: "scare",
          text: "If he joins her, she does see him again. She also loses the only person who was still real.",
        },
        choices: [],
      },
      sealed: {
        art: trap,
        alt: "The canvas sewn toward shut.",
        lines: [
          { text: "You looked away. The hem finishes itself. Her voice becomes a mark on the canvas, not a mouth." },
        ],
        reveal: {
          kind: "scare",
          text: "The last thing she asked was the thing he failed the day she was taken. The thirty seconds are gone.",
        },
        choices: [],
      },
    },
  },
};
