export type ArtId = "road" | "gallery" | "witch" | "father" | "painting" | "hall" | "page" | "brush";

export type Line = { who: string; text: string; kind: "narr" | "special" | "" };

export type Effect = {
  trust?: number;
  fray?: number;
  flag?: string;
  clue?: string;
  item?: string;
  echo?: string;
};

export type Choice = { label: string; text: string; next: string; needs?: "button" };

export type Node = {
  art: ArtId;
  title: string;
  loc: string;
  quote: string;
  lines: Line[];
  choices?: Choice[];
  effect?: Effect;
  type?: "inspect" | "end";
  film?: string;
};

export type Spot = {
  id: string;
  label: string;
  x: number;
  y: number;
  clue: string;
  item?: string;
  response: string;
};

export type Message = { who: "YOU" | "THE BOY"; text: string };

export type Save = {
  node: string;
  line: number;
  trust: number;
  fray: number;
  clues: string[];
  items: string[];
  echoes: string[];
  flags: Record<string, boolean>;
  visited: string[];
  inspected: string[];
  messages: Message[];
  moves: number;
  completed: boolean;
};

const line = (who: string, text: string, kind: Line["kind"] = ""): Line => ({ who, text, kind });
const narr = (text: string, kind: Line["kind"] = "narr"): Line => line("", text, kind);

export const ART: Record<ArtId, { src: string; alt: string }> = {
  road: {
    src: "/art/road/road.jpg",
    alt: "A boy runs a moonlit forest road toward a house that never gets closer.",
  },
  gallery: {
    src: "/art/road/gallery.jpg",
    alt: "A girl in a pale dress stands inside a gilt frame, half turned away.",
  },
  witch: {
    src: "/art/road/witch.jpg",
    alt: "A veiled woman holds a finger to her lips among roses and chains.",
  },
  father: {
    src: "/art/road/father.jpg",
    alt: "A father in a paint-stained shirt leans over a canvas by candlelight.",
  },
  painting: {
    src: "/art/road/painting.jpg",
    alt: "A child seen from behind, standing inside a darkened painting.",
  },
  hall: {
    src: "/art/scene-hall.jpg",
    alt: "A candlelit manor hall, gilt frames turned toward the dark.",
  },
  page: {
    src: "/art/scene-page.jpg",
    alt: "An open book in a window seat, a rose and wet paint at the edge.",
  },
  brush: {
    src: "/art/scene-brush.jpg",
    alt: "A fine brush, a locket, and a red rose beside a cracked journal.",
  },
};

export const SPOTS: Spot[] = [
  {
    id: "stone",
    label: "White stone",
    x: 31,
    y: 80,
    clue: "The stone has a new red fracture beneath the paint.",
    item: "Silver rose button",
    response:
      "The white stone repeats at impossible intervals. In its newest crack sits the silver rose button. It is real enough to touch.",
  },
  {
    id: "window",
    label: "Window",
    x: 80,
    y: 28,
    clue: "Two reflections briefly occupy the upstairs window.",
    response:
      "Two reflections overlap behind the window. One has the height of a man. The other appears to wear a small coat.",
  },
  {
    id: "shadow",
    label: "Shadow",
    x: 49,
    y: 64,
    clue: "The detached shadow flinches when the upper window lights.",
    response:
      "The shadow turns away from the upstairs light. The black thread appears to tighten whenever the house brightens.",
  },
  {
    id: "frame",
    label: "Gilt frame",
    x: 16,
    y: 25,
    clue: "Fresh dark paint seeps outward from the picture frame.",
    response: "The border feels damp. A hair-thin line of wet paint has escaped onto the gallery wall.",
  },
];

const choose = (label: string, text: string, next: string, needs?: "button"): Choice => ({
  label,
  text,
  next,
  needs,
});

export const NODES: Record<string, Node> = {
  entry: {
    art: "road",
    film: "/videos/scene-road.mp4",
    title: "The Coat on the Chair",
    loc: "Chapter I · Scene 05",
    quote: "The road is a lie.",
    lines: [
      narr(
        "The painted road continues to slide beneath the boy’s feet. He has stopped running, but the house remains the same impossible distance away.",
      ),
      line("THE BOY", "There was another boy in that room. He looked just like me."),
      narr("He looks at his brown coat. In the upstairs window, the duplicate coat hangs over an empty chair."),
      line("THE BOY", "No. I was in the chair. Then who was standing beside Papa?"),
      narr("Three knocks. The coat on the chair rises as though someone invisible has put it on.", "special"),
      narr("The repeating white stone splits. A silver button falls from the crack. A tiny rose is engraved on its face."),
      line("THE BOY", "That’s my button. Please... don’t let him put the coat on."),
    ],
    choices: [
      choose("Question", "Ask the boy what he remembers about the second child.", "remember"),
      choose("Look Closer", "Examine the silver button and the cracked white stone.", "button"),
      choose("Investigate", "Watch the moving coat in the upstairs window.", "coat"),
      choose("Confront", "Turn toward the gallery and address the woman’s warning.", "woman"),
      choose("Stay", "Listen to the boy and ask what he wants to do.", "comfort"),
    ],
  },
  remember: {
    art: "road",
    title: "Two Children",
    loc: "The False Road",
    quote: "I remember both places.",
    effect: { trust: 1, flag: "askedDouble", clue: "The boy recalls two simultaneous positions in the room." },
    lines: [
      line("YOU", "Where was the other boy standing?"),
      line("THE BOY", "Beside Papa. But when I look at him in my memory... I am standing there too."),
      narr("He scratches the back of his hand. A faint red mark appears on the painted skin, then vanishes."),
      line("THE BOY", "If we were both there, why did he only call for one of us?"),
    ],
    choices: [choose("Continue", "Something begins to move at the edge of the frame.", "turn")],
  },
  button: {
    art: "road",
    title: "The Rose in the Stone",
    loc: "The False Road",
    quote: "A mark beneath the paint.",
    effect: {
      flag: "touchedButton",
      item: "Silver rose button",
      clue: "A silver rose-engraved button emerged from the repeating white stone.",
    },
    lines: [
      narr("The button rests in a crack no deeper than a fingernail. You press your hand to the painting’s surface."),
      narr("The paint turns cold and thin. The button slides into your palm.", "special"),
      line("THE BOY", "That was sewn into my coat. Mama said I should never lose it."),
      narr("His face changes. He looks toward the house, startled by the word he just used."),
      line("THE BOY", "I don’t remember Mama."),
    ],
    choices: [choose("Continue", "The road shudders behind the boy.", "turn")],
  },
  coat: {
    art: "father",
    title: "The Empty Sleeves",
    loc: "The False Road",
    quote: "Someone is wearing the absence.",
    effect: { flag: "watchedCoat", fray: 1, clue: "The duplicate coat moves with no visible person inside it." },
    lines: [
      narr("The brown coat lifts from the chair. Its sleeves bend, one after the other."),
      narr("It faces the window. Nothing fills its collar.", "special"),
      line("THE BOY", "It’s looking at me."),
      narr("The figure’s silhouette does not return. Only the empty coat remains. The glass clouds over with a single handprint."),
    ],
    choices: [choose("Continue", "The house loses its light.", "turn")],
  },
  woman: {
    art: "witch",
    film: "/videos/scene3-question.mp4",
    title: "A Voice in the Gallery",
    loc: "Beyond the Painting",
    quote: "Not everything that runs is innocent.",
    effect: {
      flag: "challengedVoice",
      clue: "A woman’s warning can be heard outside the painting, but she does not appear.",
    },
    lines: [
      line("YOU", "Who are you? What have you done to him?"),
      line("THE WOMAN", "Careful. A painted child may remember a kindness that was never offered."),
      narr("Your reflection appears in the gallery glass for a moment, but its lips remain closed as you speak."),
      line("THE WOMAN", "Ask about the coat. Not the house."),
      narr("The voice falls silent before you can ask another question."),
    ],
    choices: [choose("Continue", "The boy calls you back to the road.", "turn")],
  },
  comfort: {
    art: "road",
    title: "A Place to Stand",
    loc: "The False Road",
    quote: "He chooses not to run.",
    effect: { trust: 2, flag: "stayedAgain", echo: "You let the boy decide not to approach the house." },
    lines: [
      line("YOU", "What do you want to do?"),
      line("THE BOY", "Not go into that house. Not yet."),
      narr("He steps away from the window on his own. The ground shifts, but he catches himself."),
      line("THE BOY", "I want to know why my coat is already there."),
      narr("For a moment, his detached shadow turns its head away from him."),
    ],
    choices: [choose("Continue", "A new sound comes from the canvas.", "turn")],
  },
  turn: {
    art: "gallery",
    title: "The Frame Begins to Breathe",
    loc: "Chapter I · Scene 06",
    quote: "Nothing stays where it was.",
    lines: [
      narr("A soft tapping travels around the gilt edge of the painting. The road narrows."),
      narr("The black line attached to the shadow draws taut. The house window dims, then brightens."),
      line("THE BOY", "I don’t think it can hold this road much longer."),
      narr(
        "The boy has stopped where he can see both the white stone and the trees. He waits—not for an order, but to see what you will do.",
      ),
    ],
    choices: [
      choose("Investigate the canvas", "Examine the painting before the next brushstroke.", "inspect"),
      choose("Speak gently", "Ask him to describe what he sees, rather than guessing.", "boytalk"),
      choose("Call to the window", "Challenge the unseen figure without sending the boy toward it.", "call"),
      choose("Guard the frame", "Keep the boy in sight as the surroundings change.", "guard"),
    ],
  },
  boytalk: {
    art: "road",
    title: "What He Can See",
    loc: "The False Road",
    quote: "His view is not yours.",
    effect: { trust: 1, clue: "From inside the painting, the trees look closer than the house." },
    lines: [
      line("YOU", "Tell me what you can see. Only what you can see."),
      line("THE BOY", "The trees are closer now. They weren’t before. The house keeps the same distance."),
      narr("He studies the shadow instead of running away from it."),
      line("THE BOY", "I think it knows something. I don’t think it wants to be here either."),
    ],
    choices: [choose("Examine the canvas", "Look for a physical trace before the brush moves again.", "inspect")],
  },
  call: {
    art: "father",
    title: "The Unanswered Window",
    loc: "The False Road",
    quote: "A house that listens.",
    effect: {
      fray: 1,
      flag: "calledAgain",
      clue: "The house reacts to direct questions while the unseen figure stays hidden.",
    },
    lines: [
      line("YOU", "Who put the coat on the chair?"),
      narr("A tap answers from the left window. Then another from the right."),
      line("UNKNOWN VOICE", "You already asked the wrong question."),
      narr("No figure appears. The boy backs farther from the painted threshold."),
    ],
    choices: [choose("Examine the canvas", "Search for evidence in the altered painting.", "inspect")],
  },
  guard: {
    art: "road",
    title: "The Unbroken Gaze",
    loc: "The False Road",
    quote: "Stay where I can see you.",
    effect: { trust: 1, flag: "heldGaze", echo: "You kept the boy in view while the painted road changed." },
    lines: [
      narr("You keep your eyes on the boy. He sees you watching."),
      line("THE BOY", "I’m not going back there. Please remember that."),
      narr("The line trembles. You do not know whether the shadow can hear him."),
      narr("Something flakes away from the frame, exposing a patch of fresh, wet paint."),
    ],
    choices: [choose("Examine the canvas", "Inspect the instability without leaving the boy alone.", "inspect")],
  },
  inspect: {
    type: "inspect",
    art: "road",
    title: "The Evidence Between Brushstrokes",
    loc: "Chapter I · Scene 07",
    quote: "Two details. Then it changes.",
    lines: [
      narr("The unseen brush scrapes the canvas. You have time to study two details before its next stroke. Choose carefully."),
    ],
  },
  rupture: {
    art: "painting",
    title: "The Second Brushstroke",
    loc: "Chapter I · Scene 08",
    quote: "The painting remembers your gaze.",
    lines: [
      narr("A line of gold cracks across the frame. The boy’s shadow steps sideways without moving its feet."),
      line("THE BOY", "Something’s going to happen. I can feel it."),
      narr("The figure in the window does not return. The duplicate coat hangs motionless."),
      narr("The boy takes a breath, then steps clear of the painted road’s center. He made the choice himself."),
      narr("The silver rose at the edge of the frame seems to turn toward you.", "special"),
    ],
    choices: [
      choose("Ask the boy to choose", "Let him decide which part of the road he is willing to leave.", "end_boy"),
      choose("Hold the shadow in view", "Keep the detached shadow visible as the brush moves.", "end_shadow"),
      choose("Call into the empty house", "Ask who is wearing the duplicate coat.", "end_house"),
      choose("Press the rose to the frame", "Use the rose-marked button as an anchor.", "end_rose", "button"),
    ],
  },
  end_boy: {
    type: "end",
    art: "road",
    title: "The First Step",
    loc: "Chapter I · The False Road",
    quote: "He steps where there is no road.",
    effect: { echo: "You allowed the boy to choose his own direction." },
    lines: [
      line("YOU", "You don’t have to go to the house. What do you want?"),
      line("THE BOY", "I want to stand somewhere it can’t move under me."),
      narr("He steps off the road toward a patch of unpainted ground."),
      narr("His shadow stays on the road. It reaches toward him, but the black thread holds it back.", "special"),
      line("THE BOY", "There’s a door here. You can’t see it, can you?"),
      narr("From the gallery side, the painted woods are uninterrupted. Then a wet footprint appears on the gallery floor."),
      line("THE WOMAN", "You were only supposed to watch."),
      narr("A second footprint appears. Smaller than the first.", "special"),
    ],
  },
  end_shadow: {
    type: "end",
    art: "road",
    title: "The Shadow’s Face",
    loc: "Chapter I · The False Road",
    quote: "It turns to look at you.",
    effect: {
      clue: "The detached shadow reacts to direct observation.",
      echo: "You watched the shadow rather than pursuing the house.",
    },
    lines: [
      narr("You refuse to look away from the detached shadow. The brush continues scratching."),
      narr("Its outline begins to flatten. The black thread pulls against the trees."),
      line("THE BOY", "Do you see it? It’s trying to tell you something."),
      narr("Where its face should be, two pale marks appear. Not eyes. Two white buttons.", "special"),
      narr("You blink. The buttons have vanished."),
      narr("A new brushstroke crosses the frame. It leaves the outline of a second child beside the boy.", "special"),
    ],
  },
  end_house: {
    type: "end",
    art: "father",
    title: "The House Answers",
    loc: "Chapter I · The False Road",
    quote: "There are two voices.",
    effect: { fray: 1, echo: "You asked the house about the unseen wearer of the duplicate coat." },
    lines: [
      line("YOU", "Who is wearing the coat?"),
      narr("A light appears in the upstairs window. The coat stands upright again."),
      line("UNKNOWN VOICE", "He is."),
      narr("A second voice answers from beneath the painted floorboards."),
      line("SECOND VOICE", "No. He was."),
      narr("The boy covers his ears, then lowers his hands and stares toward the frame."),
      line("THE BOY", "The second voice... I think I’ve heard it before."),
      narr("On the wall of the gallery, a fifth empty frame slowly becomes visible.", "special"),
    ],
  },
  end_rose: {
    type: "end",
    art: "brush",
    film: "/videos/scene3-paint.mp4",
    title: "The Rose’s Mark",
    loc: "Chapter I · The False Road",
    quote: "A button without a coat.",
    effect: {
      clue: "The silver button reacts to the gilded frame.",
      echo: "You tested the rose-marked button against the frame.",
    },
    lines: [
      narr("You press the rose-marked button against the gilded frame."),
      narr("For one breath, the button does not move. Then its etched petals turn red.", "special"),
      line("THE BOY", "Mama told me never to lose that."),
      narr("Beyond him, the shadow kneels beside the cracked stone. The house goes completely dark."),
      narr("A faint voice speaks from a painting you have not opened."),
      line("UNKNOWN VOICE", "Papa... papa..."),
      narr("The rose leaves a stain in the shape of a keyhole.", "special"),
    ],
  },
  w_meet: {
    art: "witch",
    film: "/videos/buried.mp4",
    title: "The Gallery",
    loc: "Scene 3 · The Witch",
    quote: "Some art should stay buried.",
    lines: [
      narr("A long gallery of unfinished canvases. Candlelight. The air smells of wet oil and old roses."),
      narr("The witch stands in the far doorway, hooded, one pale finger at her lips. A wet brush hangs from her other hand. She does not move until you do."),
      line("THE WITCH", "Some art should stay buried. Some memories should never be seen. Yet here you are… looking."),
      narr("She steps forward once. The canvases lean toward her.", "special"),
    ],
    choices: [
      choose("Trust", "Meet her eyes. Do not step back.", "w_trust"),
      choose("Run", "Turn toward the opposite corridor.", "w_run"),
      choose("Hide", "Slip behind a leaning canvas.", "w_hide"),
      choose("Look Closer", "Go to the painting of the girl, not to her.", "w_look"),
      choose("Question", "Ask what happens when the paint dries.", "w_question"),
      choose("Paint", "Reach for the brush.", "w_paint"),
      choose("Stay", "Remain. Do not reach, run, or speak.", "w_stay"),
      choose("Let Go", "Lower your hands. Let the stroke finish.", "w_letgo"),
    ],
  },
  w_trust: {
    type: "end",
    art: "witch",
    film: "/videos/scene3-trust.mp4",
    title: "A Soft Canvas",
    loc: "Scene 3 · Trust",
    quote: "Then we begin.",
    effect: {
      trust: 1,
      flag: "witchTrust",
      clue: "Trust made the witch offer the girl’s current stage. Later attempts to save her will be harder.",
      echo: "You met the witch’s eyes and did not step back.",
    },
    lines: [
      narr("You meet her eyes and do not step back."),
      line("THE WITCH", "Good. Trust is a kind of canvas. Soft. Easy to paint on."),
      narr("She lifts the brush toward the nearest painting — the girl, mid-page, book open."),
      line("THE WITCH", "Would you like to see what she is reading now? Time moves differently once the paint dries."),
      narr("She offers her free hand, palm up. Then, almost kindly: “Then we begin.”", "special"),
    ],
  },
  w_run: {
    type: "end",
    art: "hall",
    film: "/videos/scene3-run.mp4",
    title: "The Patient Manor",
    loc: "Scene 3 · Run",
    quote: "The paintings are not.",
    effect: {
      flag: "ran",
      fray: 1,
      clue: "You ran. The witch did not chase. The father’s awareness will find you first.",
      echo: "You turned down the opposite corridor.",
    },
    lines: [
      narr("You turn and move quickly toward the opposite corridor. She does not chase."),
      line("THE WITCH", "The manor is patient. The paintings are not."),
      narr("Behind you, several canvases begin to whisper in the girl’s voice.", "special"),
      line("THE WITCH", "The manor will keep you until you are ready to look."),
    ],
  },
  w_hide: {
    type: "end",
    art: "hall",
    film: "/videos/scene3-hide.mp4",
    title: "Where the Paint Looks",
    loc: "Scene 3 · Hide",
    quote: "It already knows your shape.",
    effect: {
      flag: "hid",
      item: "Rose petal",
      clue: "Hiding taught the paint your shape. A wet rose petal marks where she stood.",
      echo: "You hid, and the rose mark arrived early.",
    },
    lines: [
      narr("You slip behind a large leaning canvas and hold your breath. A brush is set down."),
      line("THE WITCH", "Hiding only teaches the paint where to look. It already knows your shape."),
      narr("When you emerge she is gone. A single wet rose petal rests on the floor.", "special"),
      line("THE WITCH", "The manor will keep you until you are ready to look."),
    ],
  },
  w_look: {
    type: "end",
    art: "page",
    film: "/videos/scene3-look.mp4",
    title: "Past the Frame",
    loc: "Scene 3 · Look Closer",
    quote: "The Journal is unfinished. So are you.",
    effect: {
      flag: "readJournal",
      item: "Unfinished journal",
      clue: "The journal’s last line: Once painted, you live. You grow. You feel. Then…",
      echo: "You looked at the girl instead of the witch.",
    },
    lines: [
      narr("You step toward the painting of the girl. Her eyes track you. Her lips move, silent."),
      line("THE WITCH", "Closer. Yes. Most people stop at the frame."),
      narr("On the table the unfinished journal lies open: Once painted, you live. You grow. You feel. Then…", "special"),
      line("THE WITCH", "The Journal is unfinished. So are you."),
    ],
  },
  w_question: {
    type: "end",
    art: "witch",
    film: "/videos/scene3-question.mp4",
    title: "When the Paint Dries",
    loc: "Scene 3 · Question",
    quote: "The road is a lie.",
    effect: {
      trust: 1,
      flag: "askedDrying",
      clue: "She told the order: they live, they learn, they feed, they grow, then the road — and the road is a lie.",
      echo: "You asked what happens when the paint dries.",
    },
    lines: [
      line("YOU", "What happens when the paint dries?"),
      narr("For the first time she smiles — small, private."),
      line("THE WITCH", "They live. They learn the rules of the canvas. They feed the chickens. They grow. Then the road appears… and the road is a lie."),
      line("THE WITCH", "Would you like to hold it? Or would you rather I finish what I started?"),
      narr("She lifts the brush. “The Journal is unfinished. So are you.”", "special"),
    ],
  },
  w_paint: {
    type: "end",
    art: "brush",
    film: "/videos/scene3-paint.mp4",
    title: "The Brush Remembers",
    loc: "Scene 3 · Paint",
    quote: "Now the brush knows your hand.",
    effect: {
      flag: "holdsBrush",
      item: "The witch’s brush",
      fray: 1,
      clue: "The brush is yours. One true stroke may rewrite a stage. A lie will rewrite you.",
      echo: "You took the brush from her hand.",
    },
    lines: [
      narr("You reach for the brush. She lets you take it. The wood is warm."),
      line("THE WITCH", "Careful. The brush remembers every hand that holds it. Paint one true thing and the canvas may let you rewrite a stage. Paint a lie and it rewrites you."),
      narr("The girl inside the painting turns her head fully toward you.", "special"),
      line("THE WITCH", "Now the brush knows your hand."),
    ],
  },
  w_stay: {
    type: "end",
    art: "gallery",
    film: "/videos/scene3-stay.mp4",
    title: "Room Enough",
    loc: "Scene 3 · Stay",
    quote: "Then we begin.",
    effect: {
      trust: 2,
      flag: "stayedWithWitch",
      clue: "An empty canvas was offered. The sequence can be delayed if you remain.",
      echo: "You stayed after you understood there would be a price.",
    },
    lines: [
      narr("You remain where you are. You do not reach, run, or speak. She studies you."),
      line("THE WITCH", "Most leave. A few stay. Fewer still choose to remain after they understand the price."),
      narr("She steps aside. A second, empty canvas leans against the wall.", "special"),
      line("THE WITCH", "There is room, if you wish it. Living. Growing. Never leaving. Then we begin."),
    ],
  },
  w_letgo: {
    type: "end",
    art: "witch",
    film: "/videos/buried.mp4",
    title: "The Kindest Stroke",
    loc: "Scene 3 · Let Go",
    quote: "Some masterpieces are never meant to be seen again.",
    effect: {
      flag: "letGo",
      fray: 1,
      clue: "Letting go hurried the sequence toward disappearing. The locket’s hold is weaker.",
      echo: "You lowered your hands and let her finish the stroke.",
    },
    lines: [
      narr("You lower your hands. Your shoulders drop."),
      line("THE WITCH", "Yes. Sometimes the kindest stroke is the one that finishes the painting."),
      narr("She raises the brush. Somewhere deeper in the manor, very faint: “Papa…”", "special"),
      line("THE WITCH", "Some masterpieces are never meant to be seen again."),
    ],
  },
  b_meet: {
    art: "father",
    film: "/videos/maris.mp4",
    title: "Before the Brush",
    loc: "Her name",
    quote: "I had a name before the veil.",
    lines: [
      narr("Before the doorway, there was a studio. A child’s coat on a chair. Roses, and cold metal, and a woman who had not yet painted her own face away."),
      narr("She sets the brush down. For a moment her hands are only a woman’s hands."),
      line("THE WITCH", "You want the part I buried. Ask. I will not offer it twice."),
      narr("The canvases lean in, the way children lean when a name is about to be said aloud.", "special"),
    ],
    choices: [
      choose("The coat", "Ask who the boy on the road was.", "b_coat"),
      choose("The name", "Ask what she was called.", "b_name"),
      choose("The girl", "Ask why Lila is never finished.", "b_girl"),
      choose("Leave it buried", "Do not ask. Let the paint keep it.", "b_bury"),
    ],
  },
  b_coat: {
    type: "end",
    art: "road",
    film: "/videos/maris-son.mp4",
    title: "Jonah",
    loc: "Before the brush · The coat",
    quote: "A door would mean she had missed him.",
    effect: {
      flag: "marisSon",
      item: "Rose button",
      clue: "The boy is her son, Jonah. She painted the road so he would still be coming home, and would not paint the door.",
      echo: "You asked about the coat on the chair.",
    },
    lines: [
      narr("The coat belonged to her son. His name was Jonah. He did not come home, and the house began to forget the shape of him before the week was out."),
      line("THE WITCH", "I did not steal him. I refused to let the house finish forgetting."),
      narr("She painted him running. The road never ends because she could not bear the door. A door would mean he had arrived, and she had not been there."),
      narr("The rose button was hers. She sewed the mark after. He still says she told him never to lose it.", "special"),
      line("THE WITCH", "The stitch at his heel is the last touch I almost laid down. He runs because I stopped."),
    ],
  },
  b_name: {
    type: "end",
    art: "witch",
    film: "/videos/maris-name.mp4",
    title: "Maris",
    loc: "Before the brush · The name",
    quote: "Names are how a painting lets you back out.",
    effect: {
      flag: "marisName",
      clue: "Her name is Maris. She was Elias’s wife. She painted her face out of his memory so he would search for Lila and not for her.",
      echo: "You asked for the name under the veil.",
    },
    lines: [
      narr("She scrapes the canvas with a knife. Under the veil is an ordinary woman in an ordinary dress. The signature has been scratched out and written again in the wet."),
      line("THE WITCH", "Maris. Don’t say it where the frames can hear."),
      narr("She was Elias’s wife, and Lila’s mother, and Jonah’s. She painted her own face over so the house would take the portrait instead of her."),
      narr("What walked out of that sitting was the part that decides which of the world is worth keeping.", "special"),
      line("THE WITCH", "He does not know me. I took my face out of him. If he looked for Maris, he would try to save the painter, and every child I kept would come undone."),
    ],
  },
  b_girl: {
    type: "end",
    art: "gallery",
    film: "/videos/maris-girl.mp4",
    title: "The Stroke She Will Not Lay",
    loc: "Before the brush · Lila",
    quote: "Only one of them is kind.",
    effect: {
      flag: "marisUnfinished",
      clue: "Lila is unfinished on purpose. Maris will not lay the last touch. The call of “Papa” is how she knows the paint has not won.",
      echo: "You asked why the girl is never finished.",
    },
    lines: [
      narr("Lila came after the road was already a lie. Maris painted her at a moment of attention — a book, a page — so she would stay a daughter and not a memory."),
      line("THE WITCH", "Finished is the only death this house believes in."),
      narr("She holds the brush a finger’s width from the canvas. The girl reaches. The stroke is not laid down."),
      line("THE WITCH", "I am her mother. I am also the reason she cannot leave the page. Both of those are love. Only one of them is kind."),
      narr("Somewhere in the paint, very faint, the girl says the name of the one who can still hear her from outside.", "special"),
    ],
  },
  b_bury: {
    type: "end",
    art: "hall",
    film: "/videos/buried.mp4",
    title: "Left Under the Paint",
    loc: "Before the brush · Buried",
    quote: "Then we still have a little time.",
    effect: {
      flag: "nameLeftBuried",
      clue: "You did not ask. She was a woman in the studio before she was the witch. The coat on the chair was a child’s.",
      echo: "You let the name stay under the paint.",
    },
    lines: [
      narr("You do not ask. She looks almost grateful, which is worse than anger."),
      line("THE WITCH", "Then we still have a little time."),
      narr("She lifts one finger to her lips. The studio is only a gallery again. The coat remains on the chair, and no one says who wore it.", "special"),
      line("THE WITCH", "Some art should stay buried. You understood that faster than he did."),
    ],
  },
};

export const SAVE_KEY = "unwritten.false-road.v1";

export function initialSave(): Save {
  return {
    node: "entry",
    line: 0,
    trust: 2,
    fray: 1,
    clues: [
      "The boy’s shadow moves independently of him.",
      "The white stone repeats along the road.",
      "A black line connects the shadow toward the trees.",
      "A figure in the window claimed to be the boy’s father.",
      "The word MINE appeared on the window.",
      "An identical brown coat was visible inside the house.",
      "The figure made the witch’s silence gesture.",
      "The boy remembers fearing you before meeting you.",
    ],
    items: [],
    echoes: [
      "You stayed with the boy instead of telling him to run.",
      "You questioned the house without ordering the boy toward it.",
    ],
    flags: {},
    visited: [],
    inspected: [],
    messages: [],
    moves: 0,
    completed: false,
  };
}

export function boyReply(raw: string, trust: number): { text: string; kind?: boolean } {
  const q = raw.toLowerCase();
  if (/papa|father|dad/.test(q))
    return { text: "I know his voice. The voice in the house sounds like him, but it doesn’t say my name the way he did." };
  if (/mother|mama|mum/.test(q))
    return { text: "Mama sewed the rose buttons onto my coat. I remember her hands. I don’t remember her face." };
  if (/coat|other boy|second boy|double/.test(q))
    return {
      text: "I remember the little chair and the coat. Sometimes I’m sitting there. Sometimes I’m standing beside Papa. I can’t make those memories agree.",
    };
  if (/shadow|thread|line/.test(q))
    return { text: "It goes where I don’t want to go. But it looked frightened when the man came to the window." };
  if (/name|who are you|what should i call/.test(q))
    return {
      text: "I tried to remember my name. The more I tried, the more I heard someone else saying it. Please don’t guess for me.",
    };
  if (/rose|button|stone/.test(q))
    return { text: "Mama told me not to lose my silver button. I think the stone has had it for a very long time." };
  if (/house|window|home|room/.test(q))
    return { text: "The house looks like home from far away. When I get closer, I remember rooms that weren’t there." };
  if (/witch|woman|paint|brush/.test(q))
    return { text: "I hear scratching, like someone writing behind the trees. I can’t see who is doing it." };
  if (/safe|afraid|scared|stay|promise|help|together/.test(q))
    return {
      kind: true,
      text:
        trust >= 3
          ? "I’m scared. But you’ve listened to me. I want to decide where I go next."
          : "I’m afraid. I don’t know if I can trust this road, but thank you for asking.",
    };
  if (/run|leave|go now/.test(q)) return { text: "I don’t want to run toward that house again. Please let me decide." };
  return { text: "I don’t know. But I heard you. I’m trying to remember." };
}
