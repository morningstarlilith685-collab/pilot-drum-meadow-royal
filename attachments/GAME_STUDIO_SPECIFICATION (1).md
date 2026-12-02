# UNWRITTEN: THE PAINTING TRAP
## Game Studio Handoff — Chapter One: *One More Page*

**Version:** 1.0 private prototype handoff  
**Format:** Hybrid cinematic mystery + point-and-click exploration  
**Audience:** Adult horror/mystery audience; the opening depicts a child in peril without sexualization or graphic harm  
**Deployment:** **NOT AUTHORIZED**. Local/offline development and private review only  
**Included:** Five playable scenes, three major branching decisions, an environmental puzzle, evidence journal, memory flags, three chapter-end variations, all ten supplied images, and an offline browser prototype  
**Excluded:** Full 18-scene game, production voice/audio, final character portraits, finished garden art, public hosting, analytics, accounts, and monetization

### Source hierarchy and canon policy

Primary reference: `UNWRITTEN_Painting_Trap_Interactive_Game_Outline.md`, dated October 31, 2026 (the user's existing 18-scene proposed interactive adaptation). The source explicitly distinguishes storyboard-established characters and objects from **proposed** adaptation material. The supplied ten images are the visual source of truth for what is actually depicted. This prototype implements scenes **01–05** from the source. All spoken dialogue in this handoff is **new proposed scene dialogue**, not a claim of preexisting manuscript dialogue. Obtain creator approval before treating it as final canon.

The source's fixed story spine: **Reading → Feeding the Chickens → Growing → Disappearing**. The girl is the principal player, the father has distinct interludes, the witch offers apparently tender captivity, and the boy has his own independent fate. Do not make the girl responsible for her abduction. Do not equate a happy garden moment with consent or a moral failure. Do not replace the seven eventual game endings with the three Chapter One outcome variants.

---

## 1. Player promise

The player discovers that an unfinished portrait can act as a doorway. The girl's life inside the painting is real to her even when its surroundings repeat. Her father must investigate without mistaking an ideal likeness for his daughter. A beautiful rose may be a gift, a listening device, or an unaccepted promise. **Every major decision must alter a later state, a character's knowledge, or the journal.**

**Opening chapter dramatic question:** *Can the girl preserve a piece of herself before the painted world begins deciding who she is?*

**Target duration:** The current prototype is a compact vertical slice, approximately 5–15 minutes depending on exploration. A fully illustrated production Chapter One with longer investigations and animation can target 20–35 minutes after testing; that duration is not yet achieved.

## 2. Scene graph

```mermaid
flowchart TD
 A[01 One More Page] -->|D01 Trust / Look Closer / Run| T1[Echo transition]
 T1 --> B[02 The Page That Breathes]
 B --> C[03 The Empty Room — Father]
 C -->|Inspect portrait twice + book| P{Unfinished edge puzzle}
 P -->|Incorrect| C
 P -->|Unfinished margin| D[04 The Hour of Feeding]
 D -->|D02 Stay / Look Closer / Question| T2[Echo transition]
 T2 --> E[05 A Rose for Staying]
 E -->|D03 Trust| F[Chapter outcome: Witch's Favorite]
 E -->|D03 Hide| G[Chapter outcome: Hidden Thorn]
 E -->|D03 Question| H[Chapter outcome: First Witness]
```

Every outcome leads toward source scene 06, **The Road Home**, in the future full game. No branch seals the girl or boy in Chapter One.

## 3. Scene-by-scene production script

### Scene 01 — One More Page

**Perspective:** The girl. **Image:** `Burning candles in a gilded frame.png`. **Mood:** Domestic warmth, small impossible detail. **Narrative goal:** Establish the girl, book, father, and first anomaly.

**Cinematic:** Slow push on the two candle flames; paper-turn sound is a proposed future audio layer. The girl reads beside the unfinished portrait. A painted flame moves before the real one. The prototype uses the candle art as a visual plate because the girl's reading illustration is not among the ten supplied images.

**Proposed dialogue:**

- GIRL: “Papa? Did you paint this page?”
- FATHER (offscreen): “Which page, darling?”
- GIRL: “The one with the light.”
- FATHER: “There isn’t a light in that picture.”

**Inspectable objects:** Open book (altered dedication), candle flame (mismatched movement), unfinished portrait (unpainted background). **D01:**

| Choice | Immediate reaction | Persistent state |
|---|---|---|
| TRUST — Follow the woman's invitation | Arrival feels gentle | `witchHold += 1`; later claim of obligation can be challenged |
| LOOK CLOSER — Read original dedication | Original words appear beneath new ink | `book = true` |
| RUN — Call Papa and reach for the door | Paint catches her at threshold; father hears | `fatherWitness = true`; BOOK recoverable in scene 03 |

**Non-negotiable:** Abduction happens regardless of D01; the choice changes evidence and trust, not whether she is taken.

### Scene 02 — The Page That Breathes

**Perspective:** Girl. **Images:** `Gold-framed detail beside father.png`, `Candlelight beside an Antique Gold Frame.png` (transition). **Mood:** Sound collapses; invitation remains gentle.

**Proposed dialogue:**

- WITCH: “You needn’t be frightened.”
- GIRL: “Where is my father?”
- WITCH: “Close enough to remember you. For now.”
- GIRL: “I want to go home.”
- WITCH: “Then you must learn which side of the picture you’re standing on.”

**Exploration:** Inspect frame, moving ink, silence. Frame is confirmed to be an activated linked door, not evidence that every painting is a portal. **Exit:** Proceed into the painted world. The current prototype does not render a witch portrait because none was included in this ten-image set. A dedicated witch portrait from the larger source asset library is required for the production version.

### Scene 03 — The Empty Room

**Perspective:** Father. **Images:** `Worried Father in a Candlelit Studio(1).png`, `Paintbrushes Across a Dark Palette.png` (object reference), `Gold-framed detail beside father.png` (frame close-up). **Mood:** Search, disbelief, and grief.

**Proposed dialogue:**

- FATHER: “Come out now. This isn’t funny.”
- FATHER: “Please.”
- VOICE IN CANVAS: “Papa…?”

**Branch acknowledgement:** If `fatherWitness` is true, he recalls hearing the cry and seeing ink reach the doorway. Otherwise, the book is his first evidence.

**Investigations:**

1. **Changing portrait:** First inspection — eye faces doorway. Second inspection — eye looks toward the father, despite no brushstroke being added. This is a real state change, not just a static description.
2. **Open book:** The original dedication is visible; this can recover BOOK if missed in scene 01.
3. **Worktable:** A color matching the changed portrait is absent from ordinary pigments.
4. **Doorway:** A dried mark suggests ink reached the threshold.

**Required puzzle — The Unfinished Edge:** Unlock the comparison after two portrait inspections and one book inspection. Offer three answers: painted face, unfinished margin, painted furniture. Correct: **unfinished margin**. Wrong answers supply interpretive feedback; no time penalty. The father learns a possible passage, not a guaranteed rescue. **Exit:** Move to the girl's garden.

### Scene 04 — The Hour of Feeding

**Perspective:** Girl. **Image:** `Artist's palette and crimson petals.png` used as an explicitly labeled **atmospheric placeholder**, with a small symbolic hen line drawing. **Production art gap:** Actual `girl_feeding_chickens` garden image is not among the ten supplied images. **Mood:** A sincerely pleasant day that slowly reveals repetition.

**Proposed dialogue:**

- WITCH: “They’ve been waiting for you to feed them.”
- GIRL: “How long have I been here?”
- WITCH: “Long enough to feel at home.”
- GIRL: “That wasn’t my question.”

**Inspectable objects:** Friendly hen, repeating shadow, warm meal, still sky. **D02:**

| Choice | Immediate reaction | Persistent state |
|---|---|---|
| STAY — Feed chickens, join meal | Genuine enjoyment; she names a hen | `joy = true`, no Hold increase |
| LOOK CLOSER — Follow repeated shadow | Unfinished garden border appears | `loop = true` |
| QUESTION — Ask why food never cools | Witch fails to reproduce a home detail | `home = true` |

**Non-negotiable:** Staying happily is not consent to imprisonment and must not automatically increase Witch's Hold.

### Scene 05 — A Rose for Staying

**Perspective:** Girl. **Images:** `Red rose in an ornate frame.png` and single-candle transition. **Mood:** Affection conceals surveillance.

**Proposed dialogue:**

- WITCH: “Some people spend their entire lives wishing someone would remember them.”
- GIRL: “Will my father remember me?”
- WITCH: “He will remember the face he loved.”
- GIRL: “That isn’t what I asked.”
- WITCH: “No. It isn’t.”

**Inspectable objects:** Offered rose, thorn, garden wall/road. **D03:**

| Choice | Immediate reaction | Persistent state / chapter variant |
|---|---|---|
| TRUST — Wear rose and accept escort | Access to guarded spaces; witch hears nearby speech | `roseState = accepted`, `witchHold += 1` → **The Witch's Favorite** |
| HIDE — Conceal unaccepted rose | Witch mistakes attention for agreement; listening mark not accepted | `roseState = hidden`, `thorn = true` → **The Hidden Thorn** |
| QUESTION — Ask who wore rose before | Witch hesitates; boy's voice heard before meeting | `roseState = questioned`, `boyHeard = true` → **The First Witness** |

**Closing cliffhanger:** A boy warns from a road beyond the garden wall: “Don’t follow the house. It moves when you aren’t looking!” A candle extinguishes. The boy's actual condition remains unresolved.

---

## 4. Investigative interaction contract

**Controls:** Mouse click, touchscreen tap, keyboard focus/Enter. Hotspots appear on visually supported objects; objects not depicted in the source image are offered as text investigation targets. Every target has a label, descriptive feedback, and an evidence record. Hotspot discovery must not be dependent on pixel-perfect clicking.

**Loop:** (1) inspect object → (2) record observation → (3) compare with other evidence → (4) choose or solve puzzle → (5) see consequence → (6) carry Echo forward.

**Object response schema:**

```json
{
  "id": "portrait2",
  "scene": "three",
  "interaction": "inspect",
  "requires": [],
  "firstVisit": "The painted eye faces the doorway.",
  "secondVisit": "The eye looks toward the father without new paint.",
  "evidenceId": "portrait2",
  "storyClockAdvances": false
}
```

**Feedback design:** Do not make a player guess whether a choice is moral. Use specific labels such as “Wear her rose and accept her escort,” not only “Trust.” Wrong puzzle responses provide a clue, not a punishment. The journal separates observed facts from claims and unknowns.

## 5. Narrative state and save schema

```ts
type ChapterOneState = {
  version: 1;
  scene: 'menu' | 'one' | 'two' | 'three' | 'four' | 'five' | 'ending';
  book: boolean;
  home: boolean;
  fatherWitness: boolean;
  witchHold: number; // 0–3 in the full game
  loop: boolean;
  joy: boolean;
  portraitVisits: number;
  marginSolved: boolean;
  roseState: 'unoffered' | 'accepted' | 'hidden' | 'questioned';
  thorn: boolean;
  boyHeard: boolean;
  decisions: { D01?: string; D02?: string; D03?: string };
  evidence: Array<{ id: string; title: string; body: string }>;
  echoes: Array<{ title: string; body: string }>;
  seen: string[];
  pending: null | { next: string; title: string; body: string };
  finished: boolean;
  reducedMotion: boolean;
};
```

**Full-game compatibility:** Later scenes must add NAME and TRUTH anchors; separate Open/Touched/Sealed states for girl and boy; the locket's actual meaning; boy trust; journal rule knowledge; brush possession; father respecting the girl's wishes; and the final claimed/unclaimed frame state. Never infer a sealed boy from a picture of a threatened fate. Do not invent additional anchors by replaying scenes.

**Save behavior:** The prototype stores versioned data in browser localStorage where available. It saves on inspection, choices, puzzle resolution, and scene transitions. If the browser blocks localStorage (some private/file contexts), progress lasts only while the page remains open. Production Game Studio should implement a visible save-failure warning, schema validation, backup/export, and explicit restore tests.

## 6. Chapter outcomes vs. full-story endings

The three Chapter One outcomes are **variations on one shared cliffhanger**. They do not claim the girl has been freed or sealed.

- **The Witch's Favorite:** Access gained, surveillance accepted, Witch's Hold increased.
- **The Hidden Thorn:** The unaccepted rose preserves a potential thread-interruption tool.
- **The First Witness:** A question reveals another captive; the boy's voice becomes recognizable.

The full outline has **seven** final routes: The Open Frame, The Empty Chair, The Golden Room, The Daughter He Painted, The New Hand, Beyond the Unpainted Edge, and Gone. These are future content and are **not implemented** in the Chapter One prototype. They must be resolved by the player's informed final action, not by a hidden virtue score.

## 7. Visual asset inventory

All ten supplied files are preserved unmodified under `originals/` in the Game Studio ZIP. Optimized WebP derivatives are used for the prototype; the single-file HTML embeds those derivatives. No third-party stock art is used.

| Key | Original image | Current role | Production notes |
|---|---|---|---|
| `candles` | Burning candles in a gilded frame.png | Main menu atmosphere, Scene 01 | Candle movement can be composited later |
| `frame` | Gold-framed detail beside father.png | Scene 02, Scene 03 clue | Source crop is narrow; don't invent a full painting subject |
| `father` | Worried Father in a Candlelit Studio(1).png | Scene 03 portrait | Existing visual of distressed father |
| `candle` | Candlelight beside an Antique Gold Frame.png | Echo transition | Keep contrast for text overlay |
| `palette` | Artist's palette and crimson petals.png | Scene 04 atmospheric plate | Replace with canon garden image when supplied |
| `parchment` | Hidden masterpiece on aged parchment.png | Post-chapter visual archive | Warning is spoiler-gated until chapter completion |
| `brushes` | Paintbrushes Across a Dark Palette.png | Worktable clue and archive | Brush is not yet acquired by player |
| `rose` | Red rose in an ornate frame.png | Scene 05 rose choice | Listening mark is a story rule, not visibly proven by still image |
| `title_serif` | Unwritten: The Painting Trap(1).png | Main menu | Original title treatment |
| `title_script` | Unwritten: The Painting Trap.png | Ending screen | Alternative title treatment |

**Missing production images:** Girl reading, witch, painted garden with chickens, boy on false road. These appear in the larger source asset list but were not supplied among these ten. The prototype deliberately does not substitute unrelated images or assert that these are present.

## 8. Game Studio engineering requirements

**Prototype:** Dependency-free HTML/CSS/JavaScript for offline private review. **Production recommendation:** React + TypeScript + Vite with scene data externalized as JSON or TypeScript, a deterministic narrative reducer, a typed inventory/anchor schema, and unit tests. No backend is necessary for Chapter One. A private repository is recommended; do not enable public preview URLs without explicit authorization.

**UI surfaces:** Main menu, cinematic stage, exploration controls, dialogue panel, choice cards, Echo transition, evidence journal, memory/relationship journal, spoiler-gated visual archive, chapter ending, and restart/reduced-motion controls.

**Rendering:** 16:9 and portrait support, safe-area spacing, object-fit crops that preserve focal points, no rasterized UI text, and high contrast over imagery. Optional future parallax and candle flicker must respect reduced-motion settings.

**Accessibility:** Full keyboard navigation; visible focus; large touch targets; text alternatives for art; captions for all future audio; no time-limited investigation; reduced motion; no color-only state; screen-reader status announcements for new clues.

**Privacy:** No external scripts, tracking pixels, analytics, logins, or telemetry in the delivered prototype. Assets and saves remain local. No publish/deploy actions.

**Content controls:** No player identity collection. Preserve character agency and the witch's coercive behavior as wrongdoing. Avoid treating a child's kindness or joy as consent to captivity.

## 9. QA / acceptance matrix

- [x] Five scenes navigable in the prototype.
- [x] Three D01 branches create distinct state/echoes.
- [x] Father portrait changes on repeat inspection.
- [x] Father puzzle locks until required observations and accepts the unfinished margin.
- [x] Wrong puzzle answers give nonfatal feedback.
- [x] Three D02 choices create joy, loop, or HOME state without penalizing joy.
- [x] Three D03 choices produce distinct chapter outcomes.
- [x] Ten supplied images appear in the game or post-completion archive.
- [x] Journal records evidence, Echoes, and available memory anchors.
- [x] Keyboard-accessible native buttons; reduced-motion switch.
- [x] Offline standalone HTML created; no network dependency.
- [ ] Full production art for girl, witch, garden, and boy supplied.
- [ ] Production sound design and caption testing completed.
- [ ] Local-save persistence tested across target browsers and devices.
- [x] Full 27-combination D01 × D02 × D03 branch matrix exercised in browser automation.
- [ ] Game Studio project imported and verified by its own runtime.
- [ ] Full 18-scene narrative and seven ending routes implemented.
- [ ] Creator has approved proposed dialogue as final canon.

**Manual browser checks performed:** One complete desktop route, all 27 D01 × D02 × D03 branch combinations in a mobile viewport, the father's incorrect/correct puzzle path, the ten-image archive, and a mobile-width visual check. Browser localStorage persistence could not be verified in the restricted test origin. These checks do not substitute for full production QA.

## 10. Package handoff and restrictions

**Files:**

- `index.html` — playable local project using `assets/` relative paths.
- `assets/` — ten optimized WebP versions for runtime.
- `originals/` — the ten untouched uploaded PNG files.
- `asset_manifest.json` — key → original → optimized file mapping.
- `GAME_STUDIO_SPECIFICATION.md` — this document.
- `README.md` — instructions and limitations.
- `UNWRITTEN_The_Painting_Trap_Play_Offline.html` — standalone HTML distributed separately; all art embedded.

**Publishing restriction:** This is a **private development handoff**. Do not publish, upload to a public host, create a public preview link, distribute to a marketplace, or send the source images to external services without the creator's separate approval.

**Next milestone:** Creator reviews and approves dialogue; add original witch/girl/garden art; port to Game Studio's supported project format; run the complete branching QA matrix in that runtime. Do not proceed to Chapter Two or change the 18-scene canon without approval.
