export type Inquiry = {
  node: string;
  lila: 0 | 1 | 2;
  cora: 0 | 1 | 2;
  jonah: 0 | 1 | 2;
  lie: boolean;
  pretended: boolean;
  eliasSees: boolean;
  eliasSon: boolean;
  coraTrust: boolean;
  coraBetrayed: boolean;
  jonahTrust: boolean;
  stitchSeen: boolean;
  stitchOpen: boolean;
  lilaLoose: boolean;
  mamaWarning: boolean;
  marisNamed: boolean;
  silenced: boolean;
  unheard: boolean;
  danger: number;
  note: string;
};

export type Line = { who?: string; text: string };

export type Beat = {
  title: string;
  art: string;
  alt: string;
  lines: Line[] | ((s: Inquiry) => Line[]);
  choices: {
    label: string;
    text: string;
    to: string;
    when?: (s: Inquiry) => boolean;
    apply?: (s: Inquiry) => Partial<Inquiry>;
  }[];
};

const hall = "/art/scene-hall.jpg";
const page = "/art/scene-page.jpg";
const witch = "/art/scene-witch.jpg";
const yard = "/art/victims.jpg";
const road = "/art/road/road.jpg";
const father = "/art/road/father.jpg";
const trap = "/art/trap.jpg";
const brush = "/art/scene-brush.jpg";

export const SAVE_KEY = "unwritten.inquiry.v1";

export function freshInquiry(): Inquiry {
  return {
    node: "hearth",
    lila: 0,
    cora: 0,
    jonah: 0,
    lie: false,
    pretended: false,
    eliasSees: false,
    eliasSon: false,
    coraTrust: false,
    coraBetrayed: false,
    jonahTrust: false,
    stitchSeen: false,
    stitchOpen: false,
    lilaLoose: false,
    mamaWarning: false,
    marisNamed: false,
    silenced: false,
    unheard: false,
    danger: 0,
    note: "",
  };
}

function seen(level: 0 | 1 | 2): 1 | 2 {
  return level === 2 ? 2 : 1;
}

export const BEATS: Record<string, Beat> = {
  hearth: {
    title: "The Landing",
    art: hall,
    alt: "A dark gallery of unfinished frames.",
    lines: (s) => [
      { text: "Three paintings are awake. The rest of the house is pretending not to be." },
      { text: "A lamp is coming up the stairs. Between the frames, someone is already holding their breath." },
      ...(s.danger > 0 ? [{ text: "Something under the varnish has started to say a name. It is not sure of the ending yet." }] : []),
    ],
    choices: [
      { label: "The book", text: "Go to the girl who is reading.", to: "lila", apply: (s) => ({ lila: seen(s.lila), note: "Ink on her fingers. No dirt under the nails." }) },
      { label: "The yard", text: "Go to the girl with the chickens.", to: "cora", apply: (s) => ({ cora: seen(s.cora), note: "Her face is trying to become someone else's." }) },
      { label: "The road", text: "Go to the boy who is running.", to: "jonah", apply: (s) => ({ jonah: seen(s.jonah), note: "The house does not get closer. He does the work of arriving." }) },
      { label: "The lamp", text: "Wait for the man on the stairs.", to: "elias" },
      { label: "The dark", text: "Speak to whoever is standing between the frames.", to: "dark" },
      {
        label: "The open edge",
        text: "Go to the place the canvas is not finished.",
        to: "threshold",
        when: (s) => s.stitchSeen || (s.lila > 0 && s.cora > 0 && s.jonah > 0),
      },
    ],
  },
  dark: {
    title: "Between the Frames",
    art: witch,
    alt: "A woman in the dark, one finger near her mouth.",
    lines: [
      { who: "THE WOMAN", text: "One question. After that, the paint answers for them." },
      { text: "She does not step into the lamp. The brush in her hand is wet, and it is not wet with a color you can name." },
    ],
    choices: [
      { label: "Who are they?", text: "Ask who is in the paintings.", to: "witch_who" },
      { label: "What do you want?", text: "Ask what she is keeping them for.", to: "witch_want" },
      { label: "No bargain", text: "Refuse her.", to: "hearth", apply: () => ({ danger: 1, note: "The frames tried your voice on, softly, to see if it fit." }) },
    ],
  },
  witch_who: {
    title: "A Daughter, a Witness, a Boy",
    art: witch,
    alt: "The witch, almost smiling.",
    lines: [
      { who: "THE WOMAN", text: "A daughter who hid a name. A witness I dressed in the daughter's years. A boy who will not come in, because coming in is how you are finished." },
      { text: "She does not give you the names. Names are how a painting lets someone back out." },
    ],
    choices: [
      { label: "The daughter", text: "Go to the girl with the book.", to: "lila", apply: (s) => ({ lila: seen(s.lila) }) },
      { label: "The witness", text: "Go to the yard.", to: "cora", apply: (s) => ({ cora: seen(s.cora), note: "She called the yard-girl a witness. Not a daughter." }) },
      { label: "The boy", text: "Go to the road.", to: "jonah", apply: (s) => ({ jonah: seen(s.jonah) }) },
    ],
  },
  witch_want: {
    title: "Unfinished",
    art: witch,
    alt: "A wet brush held still.",
    lines: [
      { who: "THE WOMAN", text: "Finished is the only death this house believes in. I stopped the last stroke. You wouldn't like the price, and you would pay it anyway." },
      { text: "She looks at your mouth, not your eyes, as if a name might fall out of it." },
    ],
    choices: [
      { label: "Trade", text: "Ask for one truth, and pay what she asks.", to: "trade" },
      {
        label: "Maris",
        text: "Say the name you were told not to say to him.",
        to: "maris",
        when: (s) => s.mamaWarning,
      },
      { label: "Not tonight", text: "Step back into the gallery.", to: "hearth" },
    ],
  },
  trade: {
    title: "The Price",
    art: brush,
    alt: "A brush, a rose, and a journal.",
    lines: [
      { who: "THE WOMAN", text: "The middle painting is not growing. Her name is Cora. I painted her toward my daughter so a father would stop hunting a son." },
      { text: "Then she takes something. A syllable. You feel it leave." },
    ],
    choices: [
      {
        label: "Pay it",
        text: "Keep Cora's name. Lose the one she chose.",
        to: "hearth",
        apply: () => ({ cora: 2, silenced: true, unheard: true, note: "You know the witness. Another name has gone out of your mouth, and the man with the lamp cannot hear you." }),
      },
    ],
  },
  maris: {
    title: "The Name Under the Paint",
    art: witch,
    alt: "The witch, no longer quite a stranger.",
    lines: [
      { who: "MARIS", text: "Don't say that where he can hear it. I took my face out of him so he would search for them and not for me." },
      { text: "For a moment she is only a woman who has been holding a brush too long. Then the dark remembers its job." },
    ],
    choices: [
      { label: "The children", text: "Ask which of them she can bear to lose.", to: "hearth", apply: () => ({ marisNamed: true, note: "She would not answer. That was the answer." }) },
      { label: "Leave her", text: "Do not thank her.", to: "hearth", apply: () => ({ marisNamed: true }) },
    ],
  },
  lila: {
    title: "The Reader",
    art: page,
    alt: "A girl reading in a window seat, the page still moving.",
    lines: (s) => [
      { text: "She turns a page that was already turning. Ink on her fingers. No dirt. She has never fed a chicken in her life." },
      ...(s.pretended
        ? [{ who: "LILA", text: "Papa. The chickens got out of the story again." } as Line]
        : [{ text: "She will not look up until you are foolish enough to sound like him, or honest enough not to." }]),
    ],
    choices: [
      { label: "The page", text: "Read what she is hiding in the margin.", to: "lila_page", apply: (s) => ({ lila: 2 }) },
      { label: "Her name", text: "Ask who she is.", to: "lila_name" },
      {
        label: "Not the yard",
        text: "Tell her the girl with the chickens is not her, grown.",
        to: "lila_cora",
        when: (s) => s.cora > 0 && !s.lie,
      },
      { label: "Back", text: "Return to the landing.", to: "hearth" },
    ],
  },
  lila_name: {
    title: "If You Were Papa",
    art: page,
    alt: "The reading girl, waiting.",
    lines: [{ who: "THE GIRL", text: "Lila. If you were Papa, you wouldn't have to ask." }],
    choices: [
      {
        label: "I'm not him",
        text: "Tell her the truth.",
        to: "hearth",
        apply: () => ({ lila: 2, note: "Lila Vell. She said: don't let him look at the yard first. He will think the other girl grew." }),
      },
      {
        label: "Pretend",
        text: "Let her believe you are her father.",
        to: "hearth",
        apply: () => ({ lila: 2, pretended: true, danger: 1, note: "She smiled the way a trap smiles. She will say the yard-story now, because you wanted a daughter and not a witness." }),
      },
    ],
  },
  lila_cora: {
    title: "Don't Call Her Me",
    art: page,
    alt: "Lila looking up from the book at last.",
    lines: [
      { who: "LILA", text: "Then you saw her. Don't call her me. That's how she gets kept." },
      { who: "LILA", text: "Her mother thinks she ran away. She didn't. She came to tell Papa the coat stood up." },
    ],
    choices: [
      { label: "The coat", text: "Ask whose coat.", to: "jonah", apply: (s) => ({ lila: 2, jonah: seen(s.jonah), note: "Lila will not say the boy's name where the frames can hear. She pointed at the road." }) },
      { label: "The margin", text: "Look in the book anyway.", to: "lila_page" },
    ],
  },
  lila_page: {
    title: "The Crossed-Out Name",
    art: page,
    alt: "A margin where a name has been scratched out.",
    lines: [
      { text: "A name, dug out of the paper. It begins with a J. Under it, in a child's hand: he is still running so I don't have to." },
    ],
    choices: [
      {
        label: "Read it",
        text: "Put the rest of the name together.",
        to: "hearth",
        apply: (s) => ({ lila: 2, jonah: s.silenced ? s.jonah : 2, silenced: false, note: s.silenced ? "The missing syllable comes back on the page, ugly and welcome. Jonah." : "Jonah. She hid her brother in a book because a book is where her father still looks." }),
      },
      {
        label: "Who scratched it?",
        text: "Ask who took the name off the page.",
        to: "hearth",
        apply: () => ({ lila: 2, mamaWarning: true, note: "Mama. Lila let her. If Papa says that name, he stops seeing the children and starts seeing his wife." }),
      },
      {
        label: "Tear it out",
        text: "Rip the page free of the painting.",
        to: "hearth",
        apply: (s) => ({ lila: 2, lilaLoose: true, danger: s.danger + 1, note: "The frame made a sound like a seam. Lila can be pulled. Something else heard you do it." }),
      },
    ],
  },
  cora: {
    title: "The Yard",
    art: yard,
    alt: "A girl among chickens that do not blink.",
    lines: (s) => [
      { text: s.lie ? "She smiles with Lila's mouth. The chickens do not believe it. One of them is facing the house." : "Grain in her fists. Her face wants to be Lila's and has not finished the work. The chickens do not blink." },
    ],
    choices: [
      {
        label: "Lila",
        text: "Call her by the daughter's name.",
        to: "cora_lie",
        when: (s) => !s.lie && s.cora < 2,
      },
      { label: "Before the yard", text: "Ask what she was doing before she was painted here.", to: "cora_true", when: (s) => !s.lie && !s.coraBetrayed },
      { label: "The staring hen", text: "Watch the chicken that looks at the house.", to: "chicken" },
      { label: "Back", text: "Leave the yard.", to: "hearth", when: (s) => s.lie || s.coraBetrayed },
    ],
  },
  cora_lie: {
    title: "Yes. I Grew.",
    art: yard,
    alt: "The yard-girl wearing the wrong smile.",
    lines: [
      { who: "THE GIRL", text: "Yes. That's me. I grew. Papa likes me tall." },
      { text: "The paint settles, pleased. A real girl goes a little further under it." },
    ],
    choices: [
      { label: "Take it back", text: "Tell her that is not her name.", to: "cora_true", apply: () => ({ lie: true, note: "You said the wrong name first. She will talk, but the painting has already practiced being Lila." }) },
      { label: "Believe her", text: "Accept the growing.", to: "hearth", apply: () => ({ lie: true, cora: 1, note: "You agreed there is only one girl. Elias will believe you. Cora will not get her name back from your mouth." }) },
    ],
  },
  cora_true: {
    title: "Cora Hale",
    art: yard,
    alt: "A girl who is not the daughter, holding still.",
    lines: (s) => [
      { who: "CORA", text: s.lie ? "You already called me her. Say the real one louder." : "Cora Hale. I came to tell him the coat stood up by itself. She said if I held still he'd think his girl had grown, and he'd stop looking for the boy." },
      { who: "CORA", text: "My mother thinks I ran away. I didn't. I was being good." },
    ],
    choices: [
      { label: "The boy", text: "Ask the boy's name.", to: "jonah", apply: (s) => ({ cora: 2, jonah: s.silenced ? seen(s.jonah) : 2, note: "Jonah. Cora said it like a fact, not a ghost story." }) },
      { label: "What do you want?", text: "Ask her price.", to: "hearth", apply: () => ({ cora: 2, coraTrust: true, note: "Say Cora Hale where the woman can hear it. That is the whole wish." }) },
      { label: "Keep her secret", text: "Promise the witch will not be told.", to: "hearth", apply: () => ({ cora: 2, coraTrust: true, note: "Cora Hale. Witness. Neighbor. Not a daughter. She believes you will not sell her." }) },
      { label: "Tell the witch", text: "Let the woman know the witness spoke.", to: "betray" },
    ],
  },
  betray: {
    title: "Held Still",
    art: yard,
    alt: "The yard gone quiet.",
    lines: [
      { text: "You don't have to fetch the woman. The paint was listening." },
      { who: "CORA", text: "Oh." },
      { text: "She does not speak again. Grain stays in her fists. Somewhere a needle finds the work easier." },
    ],
    choices: [
      { label: "The seam", text: "Follow the new stitch.", to: "stitch", apply: () => ({ coraBetrayed: true, coraTrust: false, stitchSeen: true, danger: 2, note: "Cora Hale has gone down under the smile. The canvas is sewing faster." }) },
    ],
  },
  chicken: {
    title: "The Button Eye",
    art: yard,
    alt: "A chicken with a button where an eye should be.",
    lines: [
      { text: "One hen faces the house. Its eye is a rose button, sewn on." },
      { text: "When you lean in, the button is warm, the way a pocket is warm." },
    ],
    choices: [
      { label: "Whose coat?", text: "Follow the button back to a boy.", to: "jonah", apply: (s) => ({ cora: seen(s.cora), jonah: seen(s.jonah), note: "The button came off a coat a child refuses to put on." }) },
      { label: "Ask the girl", text: "Ask her, not the hen.", to: "cora_true", when: (s) => !s.lie && !s.coraBetrayed },
      { label: "Leave it", text: "Don't touch the button.", to: "hearth" },
    ],
  },
  jonah: {
    title: "The Boy Who Won't Arrive",
    art: road,
    alt: "A boy running a road that repeats.",
    lines: (s) => [
      { text: "The puddle he passed is the puddle ahead of him. He is not lost. He is refusing." },
      ...(s.silenced ? [{ text: "You know there is a name for him. It will not sit on your tongue." }] : []),
    ],
    choices: [
      { label: "Who are you?", text: "Ask his name.", to: "jonah_name" },
      { label: "Running from what?", text: "Ask what is behind him, not ahead.", to: "jonah_from", when: (s) => s.jonah >= 1 },
      { label: "The heel", text: "Look where the paint is thin.", to: "stitch" },
      { label: "The coat", text: "Ask about the coat in the window.", to: "jonah_coat" },
    ],
  },
  jonah_name: {
    title: "Not a Loud Name",
    art: road,
    alt: "The boy, not looking at the house.",
    lines: [{ who: "THE BOY", text: "Jonah. Don't make it a loud name. Loud names get sewn in." }],
    choices: [
      { label: "Quietly", text: "Keep it.", to: "jonah_from", apply: () => ({ jonah: 2, silenced: false, note: "Jonah Vell. Lila's brother. He asked you not to spend the name." }) },
      { label: "Say it louder", text: "Say Jonah where the frames can hear.", to: "stitch", apply: () => ({ jonah: 2, silenced: false, stitchSeen: true, danger: 1, note: "The thread at his heel twitched when you said it. He looked at you like you had opened a door." }) },
    ],
  },
  jonah_from: {
    title: "Not Toward Home",
    art: road,
    alt: "The road repeating under a running boy.",
    lines: [
      { who: "JONAH", text: "If I stop, the needle finishes me. Then it wants Lila. The other girl doesn't even have a hook. They'll use her to plug the gap." },
      { who: "JONAH", text: "I'm not running home. Home is the picture." },
    ],
    choices: [
      { label: "I believe you", text: "Believe him.", to: "hearth", apply: () => ({ jonah: 2, jonahTrust: true, note: "Jonah is the lock on the door. While he runs, the stitch has somewhere else to be." }) },
      { label: "You're lying", text: "Tell him he just wants to stay a story.", to: "hearth", apply: () => ({ jonahTrust: false, danger: 1, note: "He didn't argue. The road reset. You are a step behind him, which is a kind of falling." }) },
      { label: "Show me", text: "Make him show you the needle.", to: "stitch", apply: () => ({ jonah: 2 }) },
    ],
  },
  jonah_coat: {
    title: "Don't Hang It Up",
    art: father,
    alt: "An empty child's coat where a father is searching.",
    lines: [
      { who: "JONAH", text: "Mama hung it so I'd come back and put it on. I won't. If I put it on I'm finished, and Lila is next." },
      { who: "JONAH", text: "Burn it. If you give it to Papa he'll hang it up for me, because he loves me, and love is how she aims him." },
    ],
    choices: [
      { label: "The coat stays down", text: "Promise you will not give it to Elias.", to: "hearth", apply: () => ({ jonah: 2, jonahTrust: true, note: "Jonah's coat is a door. You promised not to open it." }) },
      { label: "Papa should know", text: "Decide Elias has to see the coat.", to: "elias", apply: () => ({ jonah: 2, note: "You mean to tell the father. Jonah did not forgive that. He kept running." }) },
      { label: "His heel", text: "Look at the stitch instead.", to: "stitch" },
    ],
  },
  stitch: {
    title: "The Open Gap",
    art: trap,
    alt: "A red thread sewing the edge of a canvas.",
    lines: (s) => [
      { text: "Most of the edge is already sewn. A hand's width is still open. The red thread moves when you look at the boy and not at it." },
      ...(s.coraBetrayed ? [{ text: "It is moving faster now. It has less conversation to get through." }] : []),
    ],
    choices: [
      {
        label: "Unpick",
        text: "Pull the last stitches back.",
        to: "hearth",
        when: (s) => s.jonahTrust,
        apply: () => ({ stitchSeen: true, stitchOpen: true, note: "The gap widened. Jonah can be let off the road. He will not walk into the house. That is the condition." }),
      },
      { label: "Leave it", text: "Don't touch the thread.", to: "hearth", apply: () => ({ stitchSeen: true, note: "You saw the way out and did not take it. The thread noticed the courtesy." }) },
      { label: "Call the lamp", text: "Bring the father to the gap.", to: "elias", apply: () => ({ stitchSeen: true }) },
    ],
  },
  elias: {
    title: "The Man with the Lamp",
    art: father,
    alt: "A thin, grieving father stopped in front of a frame.",
    lines: (s) => [
      { text: s.unheard ? "He stops for one breath, the way he always stops. Your voice does not reach him. The lamp does not turn." : "He thinks the girl in the yard is his daughter, only taller. He has walked past a son for a year." },
      ...(s.eliasSees ? [{ text: "He has already seen the ink and the grain. He is afraid to look at the road." }] : []),
    ],
    choices: [
      {
        label: "Ink, not grain",
        text: "Show him the reader and the yard are not the same girl.",
        to: "hearth",
        when: (s) => s.lila > 0 && s.cora > 0 && !s.lie && !s.eliasSees,
        apply: () => ({ eliasSees: true, note: "Elias looked at the hands, not the faces. He said, very small: I have been talking to the wrong years." }),
      },
      {
        label: "You had a son",
        text: "Tell him about the boy on the road.",
        to: "elias_son",
        when: (s) => s.jonah === 2 && !s.silenced,
      },
      {
        label: "Cora Hale",
        text: "Give him the witness's name.",
        to: "hearth",
        when: (s) => s.cora === 2 && s.coraTrust && !s.coraBetrayed && !s.unheard,
        apply: () => ({ note: "The name did not fit anywhere in his grief. He held it anyway. That matters." }),
      },
      { label: "Say nothing", text: "Let him walk past the road.", to: "hearth", apply: () => ({ note: "He passed the boy. The boy let him. It was practiced." }) },
    ],
  },
  elias_son: {
    title: "A Door in the Word",
    art: father,
    alt: "The father, stopped, as if a door had opened in the stair.",
    lines: (s) =>
      s.marisNamed
        ? [
            { who: "ELIAS", text: "Jonah." },
            { text: "And then, because you already know the other name, the stair decides to be a frame." },
          ]
        : [{ who: "ELIAS", text: "Don't. There's a door in that word. If I open it I won't come back to the children. I'll come back to her." }],
    choices: [
      {
        label: "Stop",
        text: "Don't say her name.",
        to: "hearth",
        when: (s) => !s.marisNamed,
        apply: () => ({ eliasSon: true, note: "He knows he had a son. He asked you not to give him his wife." }),
      },
      {
        label: "Maris",
        text: "Say it. He is already falling toward it.",
        to: "end_remembers",
        when: (s) => s.marisNamed || s.mamaWarning,
        apply: () => ({ marisNamed: true }),
      },
      {
        label: "The edge",
        text: "Take what you know to the unsewn canvas.",
        to: "threshold",
        when: (s) => !s.marisNamed,
      },
    ],
  },
  threshold: {
    title: "The Unsewn Edge",
    art: hall,
    alt: "The gallery, waiting for a last decision.",
    lines: [
      { text: "The open gap breathes. Whoever you name here has to live with the sound of it." },
      { text: "The woman is in the doorway. She will not stop you. She is waiting to see which love you can stand." },
    ],
    choices: [
      {
        label: "Lila",
        text: "Pull the reader through.",
        to: "end_lila",
        when: (s) => s.lilaLoose || (s.eliasSees && s.lila === 2 && !s.pretended),
      },
      {
        label: "Cora Hale",
        text: "Say the witness's name into the room.",
        to: "end_cora",
        when: (s) => s.coraTrust && !s.coraBetrayed && !s.lie,
      },
      {
        label: "Cut Jonah loose",
        text: "Open the road and let him stop.",
        to: "end_jonah",
        when: (s) => s.stitchOpen && s.jonahTrust,
      },
      { label: "Leave them unfinished", text: "Trust her to keep the last stroke unpainted.", to: "end_kept" },
      {
        label: "Give them to the needle",
        text: "Let the stitch have the names.",
        to: "end_quiet",
        when: (s) => s.danger >= 1 || s.coraBetrayed,
      },
    ],
  },
  end_lila: {
    title: "She Keeps the Book",
    art: page,
    alt: "Lila on the landing, the book still in her hands.",
    lines: [
      { text: "Lila comes through ink-first. She is smaller than the paintings of growing, and furious about it." },
      { who: "LILA", text: "Don't look at the yard and decide it's me being brave. Ask her name. And don't say Mama's where he can hear." },
      { text: "Behind her, the road is still being run. You got one of them. The house is not grateful." },
    ],
    choices: [],
  },
  end_cora: {
    title: "The Witness Steps Out",
    art: yard,
    alt: "A girl who does not look like Lila anymore.",
    lines: [
      { text: "You say Cora Hale. The borrowed years slide off her face. The chickens stop at last, ashamed of the trick." },
      { who: "CORA", text: "Tell my mother I didn't run. Tell her I was being good, and that being good was the trap." },
      { text: "She does not thank the gallery. She walks toward the stairs with grain still stuck to her wrists. Lila, inside the book, turns a page so she will not have to watch." },
    ],
    choices: [],
  },
  end_jonah: {
    title: "He Stops",
    art: road,
    alt: "A boy standing on a road that has finally ended.",
    lines: [
      { text: "The thread gives. Jonah steps off the painted road onto a floor that does not repeat." },
      { who: "JONAH", text: "Don't bring me the coat. Don't bring me the house. Tell Lila I stopped, so she can." },
      { text: "He will not go in. Behind him the gap tries to close on nothing, and for a little while, fails." },
    ],
    choices: [],
  },
  end_kept: {
    title: "Still Unfinished",
    art: witch,
    alt: "The witch in the doorway, the frames still occupied.",
    lines: [
      { who: "MARIS", text: "Then they go on living. That is all I know how to give them." },
      { text: "You leave the gallery with three names and no one in your hands. On the stairs, Elias is still searching for one girl. The chickens are still pretending to be a childhood." },
      { text: "Somewhere a boy is still running so the needle has somewhere to be that is not his sister." },
    ],
    choices: [],
  },
  end_quiet: {
    title: "The Stitch Complete",
    art: trap,
    alt: "A canvas sewn shut.",
    lines: [
      { text: "The names go into the gap and the gap closes like a mouth that has been waiting to swallow." },
      { text: "Lila's page stops turning. Cora's smile fits at last. Jonah arrives at a house that was never getting closer, and puts the coat on, because there is no one left to refuse for him." },
      { text: "In the quiet, the needle starts looking for a new name. It has heard yours." },
    ],
    choices: [],
  },
  end_remembers: {
    title: "He Remembers Her",
    art: father,
    alt: "A father stepping into a frame.",
    lines: [
      { who: "ELIAS", text: "Maris." },
      { text: "The lamp goes out because it is inside the paint now. He does not reach for Lila. He reaches for the woman in the doorway, and the doorway becomes a canvas around him." },
      { text: "The children are still there. They watch their father forget them in the other direction. Jonah, on the road, misses a step." },
    ],
    choices: [],
  },
};

export function approach(state: Inquiry, index: number): Inquiry {
  const beat = BEATS[state.node];
  const choice = beat.choices.filter((item) => !item.when || item.when(state))[index];
  if (!choice || !BEATS[choice.to]) return state;
  const patch = choice.apply?.(state) ?? {};
  return { ...state, ...patch, node: choice.to, note: patch.note ?? "" };
}

export function linesOf(state: Inquiry): Line[] {
  const beat = BEATS[state.node];
  return typeof beat.lines === "function" ? beat.lines(state) : beat.lines;
}

export function choicesOf(state: Inquiry) {
  return BEATS[state.node].choices.filter((choice) => !choice.when || choice.when(state));
}
