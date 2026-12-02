export type ChildRecord = {
  id: string;
  name: string;
  proposed: boolean;
  meetsAt: number;
  need: string;
  clue: string;
  question: string;
  paragraphs: string[];
};

export const children: ChildRecord[] = [
  {
    id: "girl",
    name: "The Reading Girl",
    proposed: false,
    meetsAt: 0,
    need: "To be heard as the person she becomes, not only remembered as the child she was.",
    clue: "A dedication in her father’s uneven hand, still under the new ink.",
    question: "If the painted years were real to her, who has the right to erase them?",
    paragraphs: [
      "Her father painted her because she never sat still long enough for him to remember her face. She argued with authors. She asked why every lost girl in a story needed someone else to tell her where home was. He never finished the portrait. One evening she sat beside it and read one more page.",
      "The sentence under her finger said the garden had room for another daughter. She woke on birthdays nobody outside had celebrated. The same hen pecked the same stone. Her sleeves grew short. A little portrait in the hall never grew, and then she realized the portrait was herself.",
      "The worst of it is not dying. It is reaching her father and hearing him beg for the small child he remembers, while she has become someone he has never met.",
    ],
  },
  {
    id: "boy",
    name: "The Road Boy",
    proposed: false,
    meetsAt: 2,
    need: "To be believed when he says the road is wrong.",
    clue: "Tally marks on a piece of chalk. The number rises. The road does not.",
    question: "When the world stops registering his footsteps, can another child still help him out?",
    paragraphs: [
      "He remembers a small errand and a door closing behind him. The road was familiar. The roof at the end was the right roof. He ran, certain he would be scolded for being late.",
      "The trees never moved. The white stone beside the ditch never moved. He did. Every attempt ended at that stone. A figure in the window waved in the same rhythm, and the next time it waved with the wrong hand. He stopped looking.",
      "The stitch takes one small thing at a time: the weight of a footstep, the end of a sentence, the sense that someone is standing beside him. The road stays. He becomes less able to exist on it.",
    ],
  },
  {
    id: "bell",
    name: "The Bell Child",
    proposed: true,
    meetsAt: 3,
    need: "To own her own voice again.",
    clue: "A missing measure. The silence is a pause only a frightened child would leave.",
    question: "When a voice is recognizable but belongs to the wrong mouth, whom do you believe?",
    paragraphs: [
      "She sang when she was nervous, and when she thought nobody could hear. A woman repairing a painting asked her to sing beside a chapel portrait, so the room could be remembered. The next morning her melody came out of the painting after she had stopped.",
      "On the third day her mother’s voice called from upstairs and never took a breath. She followed it in. Outside, the house still sings pieces of her. Inside, she cannot tell which of the searching voices are her family. She has started leaving silences a copy never makes.",
    ],
  },
  {
    id: "copy",
    name: "The Copy Child",
    proposed: true,
    meetsAt: 4,
    need: "To remain a person who can choose, rather than a perfect copy.",
    clue: "A slate with the first word missing. He remembers why he refused to write it.",
    question: "If someone wearing your face says they are happier than you, will anyone believe you are real?",
    paragraphs: [
      "He made paper boats and tiny doors. At an exhibition a restorer asked if he would help finish a portrait of a boy in a blue coat. He was proud enough to say yes.",
      "The boy in the painting copied his smile half a heartbeat late, then his frown, then began to speak before he did. The copies thank her. They say they are happy. When he resists, she asks why he cannot be more like himself.",
      "He hid an unpainted strip behind the slate and would not give up the first word of a private sentence. A face can be reproduced. The choice inside it cannot.",
    ],
  },
];
