import { i as __toESM } from "../_runtime.mjs";
import { q as require_react, x as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/road-stSrreGU.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var line = (who, text, kind = "") => ({
	who,
	text,
	kind
});
var narr = (text, kind = "narr") => line("", text, kind);
var ART = {
	road: {
		src: "/art/road/road.jpg",
		alt: "A boy runs a moonlit forest road toward a house that never gets closer."
	},
	gallery: {
		src: "/art/road/gallery.jpg",
		alt: "A girl in a pale dress stands inside a gilt frame, half turned away."
	},
	witch: {
		src: "/art/road/witch.jpg",
		alt: "A veiled woman holds a finger to her lips among roses and chains."
	},
	father: {
		src: "/art/road/father.jpg",
		alt: "A father in a paint-stained shirt leans over a canvas by candlelight."
	},
	painting: {
		src: "/art/road/painting.jpg",
		alt: "A child seen from behind, standing inside a darkened painting."
	}
};
var SPOTS = [
	{
		id: "stone",
		label: "White stone",
		x: 31,
		y: 80,
		clue: "The stone has a new red fracture beneath the paint.",
		item: "Silver rose button",
		response: "The white stone repeats at impossible intervals. In its newest crack sits the silver rose button. It is real enough to touch."
	},
	{
		id: "window",
		label: "Window",
		x: 80,
		y: 28,
		clue: "Two reflections briefly occupy the upstairs window.",
		response: "Two reflections overlap behind the window. One has the height of a man. The other appears to wear a small coat."
	},
	{
		id: "shadow",
		label: "Shadow",
		x: 49,
		y: 64,
		clue: "The detached shadow flinches when the upper window lights.",
		response: "The shadow turns away from the upstairs light. The black thread appears to tighten whenever the house brightens."
	},
	{
		id: "frame",
		label: "Gilt frame",
		x: 16,
		y: 25,
		clue: "Fresh dark paint seeps outward from the picture frame.",
		response: "The border feels damp. A hair-thin line of wet paint has escaped onto the gallery wall."
	}
];
var choose = (label, text, next, needs) => ({
	label,
	text,
	next,
	needs
});
var NODES = {
	entry: {
		art: "road",
		title: "The Coat on the Chair",
		loc: "Chapter I · Scene 05",
		quote: "The road is a lie.",
		lines: [
			narr("The painted road continues to slide beneath the boy’s feet. He has stopped running, but the house remains the same impossible distance away."),
			line("THE BOY", "There was another boy in that room. He looked just like me."),
			narr("He looks at his brown coat. In the upstairs window, the duplicate coat hangs over an empty chair."),
			line("THE BOY", "No. I was in the chair. Then who was standing beside Papa?"),
			narr("Three knocks. The coat on the chair rises as though someone invisible has put it on.", "special"),
			narr("The repeating white stone splits. A silver button falls from the crack. A tiny rose is engraved on its face."),
			line("THE BOY", "That’s my button. Please... don’t let him put the coat on.")
		],
		choices: [
			choose("Question", "Ask the boy what he remembers about the second child.", "remember"),
			choose("Look Closer", "Examine the silver button and the cracked white stone.", "button"),
			choose("Investigate", "Watch the moving coat in the upstairs window.", "coat"),
			choose("Confront", "Turn toward the gallery and address the woman’s warning.", "woman"),
			choose("Stay", "Listen to the boy and ask what he wants to do.", "comfort")
		]
	},
	remember: {
		art: "road",
		title: "Two Children",
		loc: "The False Road",
		quote: "I remember both places.",
		effect: {
			trust: 1,
			flag: "askedDouble",
			clue: "The boy recalls two simultaneous positions in the room."
		},
		lines: [
			line("YOU", "Where was the other boy standing?"),
			line("THE BOY", "Beside Papa. But when I look at him in my memory... I am standing there too."),
			narr("He scratches the back of his hand. A faint red mark appears on the painted skin, then vanishes."),
			line("THE BOY", "If we were both there, why did he only call for one of us?")
		],
		choices: [choose("Continue", "Something begins to move at the edge of the frame.", "turn")]
	},
	button: {
		art: "road",
		title: "The Rose in the Stone",
		loc: "The False Road",
		quote: "A mark beneath the paint.",
		effect: {
			flag: "touchedButton",
			item: "Silver rose button",
			clue: "A silver rose-engraved button emerged from the repeating white stone."
		},
		lines: [
			narr("The button rests in a crack no deeper than a fingernail. You press your hand to the painting’s surface."),
			narr("The paint turns cold and thin. The button slides into your palm.", "special"),
			line("THE BOY", "That was sewn into my coat. Mama said I should never lose it."),
			narr("His face changes. He looks toward the house, startled by the word he just used."),
			line("THE BOY", "I don’t remember Mama.")
		],
		choices: [choose("Continue", "The road shudders behind the boy.", "turn")]
	},
	coat: {
		art: "father",
		title: "The Empty Sleeves",
		loc: "The False Road",
		quote: "Someone is wearing the absence.",
		effect: {
			flag: "watchedCoat",
			fray: 1,
			clue: "The duplicate coat moves with no visible person inside it."
		},
		lines: [
			narr("The brown coat lifts from the chair. Its sleeves bend, one after the other."),
			narr("It faces the window. Nothing fills its collar.", "special"),
			line("THE BOY", "It’s looking at me."),
			narr("The figure’s silhouette does not return. Only the empty coat remains. The glass clouds over with a single handprint.")
		],
		choices: [choose("Continue", "The house loses its light.", "turn")]
	},
	woman: {
		art: "witch",
		title: "A Voice in the Gallery",
		loc: "Beyond the Painting",
		quote: "Not everything that runs is innocent.",
		effect: {
			flag: "challengedVoice",
			clue: "A woman’s warning can be heard outside the painting, but she does not appear."
		},
		lines: [
			line("YOU", "Who are you? What have you done to him?"),
			line("THE WOMAN", "Careful. A painted child may remember a kindness that was never offered."),
			narr("Your reflection appears in the gallery glass for a moment, but its lips remain closed as you speak."),
			line("THE WOMAN", "Ask about the coat. Not the house."),
			narr("The voice falls silent before you can ask another question.")
		],
		choices: [choose("Continue", "The boy calls you back to the road.", "turn")]
	},
	comfort: {
		art: "road",
		title: "A Place to Stand",
		loc: "The False Road",
		quote: "He chooses not to run.",
		effect: {
			trust: 2,
			flag: "stayedAgain",
			echo: "You let the boy decide not to approach the house."
		},
		lines: [
			line("YOU", "What do you want to do?"),
			line("THE BOY", "Not go into that house. Not yet."),
			narr("He steps away from the window on his own. The ground shifts, but he catches himself."),
			line("THE BOY", "I want to know why my coat is already there."),
			narr("For a moment, his detached shadow turns its head away from him.")
		],
		choices: [choose("Continue", "A new sound comes from the canvas.", "turn")]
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
			narr("The boy has stopped where he can see both the white stone and the trees. He waits—not for an order, but to see what you will do.")
		],
		choices: [
			choose("Investigate the canvas", "Examine the painting before the next brushstroke.", "inspect"),
			choose("Speak gently", "Ask him to describe what he sees, rather than guessing.", "boytalk"),
			choose("Call to the window", "Challenge the unseen figure without sending the boy toward it.", "call"),
			choose("Guard the frame", "Keep the boy in sight as the surroundings change.", "guard")
		]
	},
	boytalk: {
		art: "road",
		title: "What He Can See",
		loc: "The False Road",
		quote: "His view is not yours.",
		effect: {
			trust: 1,
			clue: "From inside the painting, the trees look closer than the house."
		},
		lines: [
			line("YOU", "Tell me what you can see. Only what you can see."),
			line("THE BOY", "The trees are closer now. They weren’t before. The house keeps the same distance."),
			narr("He studies the shadow instead of running away from it."),
			line("THE BOY", "I think it knows something. I don’t think it wants to be here either.")
		],
		choices: [choose("Examine the canvas", "Look for a physical trace before the brush moves again.", "inspect")]
	},
	call: {
		art: "father",
		title: "The Unanswered Window",
		loc: "The False Road",
		quote: "A house that listens.",
		effect: {
			fray: 1,
			flag: "calledAgain",
			clue: "The house reacts to direct questions while the unseen figure stays hidden."
		},
		lines: [
			line("YOU", "Who put the coat on the chair?"),
			narr("A tap answers from the left window. Then another from the right."),
			line("UNKNOWN VOICE", "You already asked the wrong question."),
			narr("No figure appears. The boy backs farther from the painted threshold.")
		],
		choices: [choose("Examine the canvas", "Search for evidence in the altered painting.", "inspect")]
	},
	guard: {
		art: "road",
		title: "The Unbroken Gaze",
		loc: "The False Road",
		quote: "Stay where I can see you.",
		effect: {
			trust: 1,
			flag: "heldGaze",
			echo: "You kept the boy in view while the painted road changed."
		},
		lines: [
			narr("You keep your eyes on the boy. He sees you watching."),
			line("THE BOY", "I’m not going back there. Please remember that."),
			narr("The line trembles. You do not know whether the shadow can hear him."),
			narr("Something flakes away from the frame, exposing a patch of fresh, wet paint.")
		],
		choices: [choose("Examine the canvas", "Inspect the instability without leaving the boy alone.", "inspect")]
	},
	inspect: {
		type: "inspect",
		art: "road",
		title: "The Evidence Between Brushstrokes",
		loc: "Chapter I · Scene 07",
		quote: "Two details. Then it changes.",
		lines: [narr("The unseen brush scrapes the canvas. You have time to study two details before its next stroke. Choose carefully.")]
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
			narr("The silver rose at the edge of the frame seems to turn toward you.", "special")
		],
		choices: [
			choose("Ask the boy to choose", "Let him decide which part of the road he is willing to leave.", "end_boy"),
			choose("Hold the shadow in view", "Keep the detached shadow visible as the brush moves.", "end_shadow"),
			choose("Call into the empty house", "Ask who is wearing the duplicate coat.", "end_house"),
			choose("Press the rose to the frame", "Use the rose-marked button as an anchor.", "end_rose", "button")
		]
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
			narr("A second footprint appears. Smaller than the first.", "special")
		]
	},
	end_shadow: {
		type: "end",
		art: "road",
		title: "The Shadow’s Face",
		loc: "Chapter I · The False Road",
		quote: "It turns to look at you.",
		effect: {
			clue: "The detached shadow reacts to direct observation.",
			echo: "You watched the shadow rather than pursuing the house."
		},
		lines: [
			narr("You refuse to look away from the detached shadow. The brush continues scratching."),
			narr("Its outline begins to flatten. The black thread pulls against the trees."),
			line("THE BOY", "Do you see it? It’s trying to tell you something."),
			narr("Where its face should be, two pale marks appear. Not eyes. Two white buttons.", "special"),
			narr("You blink. The buttons have vanished."),
			narr("A new brushstroke crosses the frame. It leaves the outline of a second child beside the boy.", "special")
		]
	},
	end_house: {
		type: "end",
		art: "father",
		title: "The House Answers",
		loc: "Chapter I · The False Road",
		quote: "There are two voices.",
		effect: {
			fray: 1,
			echo: "You asked the house about the unseen wearer of the duplicate coat."
		},
		lines: [
			line("YOU", "Who is wearing the coat?"),
			narr("A light appears in the upstairs window. The coat stands upright again."),
			line("UNKNOWN VOICE", "He is."),
			narr("A second voice answers from beneath the painted floorboards."),
			line("SECOND VOICE", "No. He was."),
			narr("The boy covers his ears, then lowers his hands and stares toward the frame."),
			line("THE BOY", "The second voice... I think I’ve heard it before."),
			narr("On the wall of the gallery, a fifth empty frame slowly becomes visible.", "special")
		]
	},
	end_rose: {
		type: "end",
		art: "gallery",
		title: "The Rose’s Mark",
		loc: "Chapter I · The False Road",
		quote: "A button without a coat.",
		effect: {
			clue: "The silver button reacts to the gilded frame.",
			echo: "You tested the rose-marked button against the frame."
		},
		lines: [
			narr("You press the rose-marked button against the gilded frame."),
			narr("For one breath, the button does not move. Then its etched petals turn red.", "special"),
			line("THE BOY", "Mama told me never to lose that."),
			narr("Beyond him, the shadow kneels beside the cracked stone. The house goes completely dark."),
			narr("A faint voice speaks from a painting you have not opened."),
			line("UNKNOWN VOICE", "Papa... papa..."),
			narr("The rose leaves a stain in the shape of a keyhole.", "special")
		]
	}
};
var SAVE_KEY = "unwritten.false-road.v1";
function initialSave() {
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
			"The boy remembers fearing you before meeting you."
		],
		items: [],
		echoes: ["You stayed with the boy instead of telling him to run.", "You questioned the house without ordering the boy toward it."],
		flags: {},
		visited: [],
		inspected: [],
		messages: [],
		moves: 0,
		completed: false
	};
}
function boyReply(raw, trust) {
	const q = raw.toLowerCase();
	if (/papa|father|dad/.test(q)) return { text: "I know his voice. The voice in the house sounds like him, but it doesn’t say my name the way he did." };
	if (/mother|mama|mum/.test(q)) return { text: "Mama sewed the rose buttons onto my coat. I remember her hands. I don’t remember her face." };
	if (/coat|other boy|second boy|double/.test(q)) return { text: "I remember the little chair and the coat. Sometimes I’m sitting there. Sometimes I’m standing beside Papa. I can’t make those memories agree." };
	if (/shadow|thread|line/.test(q)) return { text: "It goes where I don’t want to go. But it looked frightened when the man came to the window." };
	if (/name|who are you|what should i call/.test(q)) return { text: "I tried to remember my name. The more I tried, the more I heard someone else saying it. Please don’t guess for me." };
	if (/rose|button|stone/.test(q)) return { text: "Mama told me not to lose my silver button. I think the stone has had it for a very long time." };
	if (/house|window|home|room/.test(q)) return { text: "The house looks like home from far away. When I get closer, I remember rooms that weren’t there." };
	if (/witch|woman|paint|brush/.test(q)) return { text: "I hear scratching, like someone writing behind the trees. I can’t see who is doing it." };
	if (/safe|afraid|scared|stay|promise|help|together/.test(q)) return {
		kind: true,
		text: trust >= 3 ? "I’m scared. But you’ve listened to me. I want to decide where I go next." : "I’m afraid. I don’t know if I can trust this road, but thank you for asking."
	};
	if (/run|leave|go now/.test(q)) return { text: "I don’t want to run toward that house again. Please let me decide." };
	return { text: "I don’t know. But I heard you. I’m trying to remember." };
}
function loadSave() {
	try {
		const raw = JSON.parse(localStorage.getItem("unwritten.false-road.v1") || "null");
		if (raw?.node && Array.isArray(raw.clues) && NODES[raw.node]) return raw;
	} catch {}
	return null;
}
function FalseRoad() {
	const [save, setSave] = (0, import_react.useState)(initialSave);
	const [playing, setPlaying] = (0, import_react.useState)(false);
	const [drawer, setDrawer] = (0, import_react.useState)(null);
	const [toast, setToast] = (0, import_react.useState)("");
	const [draft, setDraft] = (0, import_react.useState)("");
	const [soundOn, setSoundOn] = (0, import_react.useState)(false);
	const [hydrated, setHydrated] = (0, import_react.useState)(false);
	const audio = (0, import_react.useRef)(null);
	const toastTimer = (0, import_react.useRef)(0);
	(0, import_react.useEffect)(() => {
		const stored = loadSave();
		if (stored) setSave(stored);
		setHydrated(true);
	}, []);
	(0, import_react.useEffect)(() => {
		if (!hydrated) return;
		try {
			localStorage.setItem(SAVE_KEY, JSON.stringify(save));
		} catch {}
	}, [save, hydrated]);
	function ping(message) {
		setToast(message);
		window.clearTimeout(toastTimer.current);
		toastTimer.current = window.setTimeout(() => setToast(""), 2800);
	}
	function tone(kind = "page") {
		if (!soundOn) return;
		try {
			const Ctx = window.AudioContext || window.webkitAudioContext;
			audio.current = audio.current ?? new Ctx();
			const ctx = audio.current;
			const osc = ctx.createOscillator();
			const gain = ctx.createGain();
			osc.type = "sine";
			osc.frequency.value = kind === "danger" ? 83 : kind === "clue" ? 540 : 220;
			gain.gain.setValueAtTime(1e-4, ctx.currentTime);
			gain.gain.exponentialRampToValueAtTime(.05, ctx.currentTime + .02);
			gain.gain.exponentialRampToValueAtTime(1e-4, ctx.currentTime + .36);
			osc.connect(gain);
			gain.connect(ctx.destination);
			osc.start();
			osc.stop(ctx.currentTime + .37);
		} catch {}
	}
	function applyEffect(current, effect) {
		if (!effect) return current;
		const next = {
			...current,
			clues: [...current.clues],
			items: [...current.items],
			echoes: [...current.echoes],
			flags: { ...current.flags }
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
	function go(nodeId) {
		setSave((current) => {
			const node = NODES[nodeId];
			if (!node) return current;
			const firstVisit = !current.visited.includes(nodeId);
			let next = {
				...current,
				node: nodeId,
				line: 0,
				moves: current.moves + 1,
				visited: firstVisit ? [...current.visited, nodeId] : current.visited,
				completed: node.type === "end" ? true : current.completed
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
			setSave((current) => ({
				...current,
				line: current.line + 1
			}));
			tone();
		} else if (save.line < node.lines.length) setSave((current) => ({
			...current,
			line: node.lines.length
		}));
	}
	function inspect(id) {
		if (save.inspected.includes(id) || save.inspected.length >= 2) return;
		const spot = SPOTS.find((item) => item.id === id);
		if (!spot) return;
		setSave((current) => {
			const next = applyEffect({
				...current,
				inspected: [...current.inspected, id],
				flags: { ...current.flags }
			}, {
				clue: spot.clue,
				item: spot.item
			});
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
			const next = {
				...current,
				messages: [
					...current.messages,
					{
						who: "YOU",
						text: raw
					},
					{
						who: "THE BOY",
						text: reply.text
					}
				],
				flags: { ...current.flags }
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
	(0, import_react.useEffect)(() => {
		function onKey(event) {
			if (event.key === "Escape" && drawer) {
				setDrawer(null);
				return;
			}
			if (drawer || !playing) return;
			if (event.target?.closest("textarea, input, button")) return;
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
	const choices = (node.choices ?? []).filter((choice) => choice.needs !== "button" || save.items.includes("Silver rose button"));
	const status = inspectMode ? "Examine two details before the paint dries" : end ? "An ending is only another beginning" : ready ? "The world responds to what you choose" : "The canvas moves when you look away";
	const lastSpot = SPOTS.find((spot) => spot.id === save.inspected[save.inspected.length - 1]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-dvh bg-bg text-fg",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "sticky top-0 z-20 flex items-center justify-between gap-3 border-b border-line bg-bg/95 px-4 py-3 backdrop-blur",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-display text-lg tracking-widest text-gold",
					children: "UNWRITTEN"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs tracking-widest text-muted uppercase",
					children: "The Painting Trap · The False Road"
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap justify-end gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/",
							className: "rounded-card border border-line px-3 py-2 text-xs tracking-widest text-muted uppercase",
							children: "Novel"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setDrawer("ledger"),
							className: "rounded-card border border-line px-3 py-2 text-xs tracking-widest text-gold uppercase",
							children: ["Ledger ", save.clues.length]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setDrawer("talk"),
							className: "rounded-card border border-line px-3 py-2 text-xs tracking-widest text-gold uppercase",
							children: "Speak"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-pressed": soundOn,
							onClick: () => {
								setSoundOn((on) => !on);
								ping(soundOn ? "Sound off" : "Sound on");
							},
							className: "rounded-card border border-line px-3 py-2 text-xs tracking-widest text-muted uppercase",
							children: soundOn ? "Sound on" : "Sound off"
						})
					]
				})]
			}),
			!playing ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: "grid min-h-[calc(100dvh-4.5rem)] lg:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative min-h-80 bg-cover bg-top",
					style: { backgroundImage: "url(/art/road/cover.jpg)" },
					role: "img",
					"aria-label": "The Unwritten storyboard: a witch, a boy on a road, and a father who has forgotten.",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-4 border border-gold/40" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-bg via-transparent to-transparent lg:bg-gradient-to-r" })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "flex flex-col justify-center px-6 py-10 sm:px-12",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs tracking-widest text-gold uppercase",
							children: "Chapter I · A playable narrative"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "font-display mt-3 text-5xl tracking-widest text-gold sm:text-7xl",
							children: "Unwritten"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-3xl text-gold italic sm:text-5xl",
							children: "The False Road"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-6 max-w-xl text-xl leading-snug",
							children: "A boy runs toward a house that never gets closer. His shadow moves without him. The painting remembers what the living cannot."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 max-w-xl text-muted",
							children: "Begin at The Coat on the Chair, following the path already walked: Look Closer, then Stay, then Investigate the House, then Question."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-8 flex flex-col items-start gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setPlaying(true),
								className: "inline-flex h-12 items-center rounded-card bg-gold px-6 font-semibold text-bg",
								children: save.moves ? "Continue the story" : "Enter the painting"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setDrawer("video"),
								className: "inline-flex h-12 items-center rounded-card border border-gold px-6 text-gold",
								children: "Watch cinematic intro · 15 sec"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-6 max-w-xl text-sm text-muted",
							children: "Choices change evidence, dialogue, and the chapter’s final moment. Nothing here finishes the story."
						})
					]
				})]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: "grid lg:min-h-[calc(100dvh-4.5rem)] lg:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "relative min-h-96 overflow-hidden bg-black lg:min-h-full",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: art.src,
							alt: art.alt,
							className: "absolute inset-0 h-full w-full object-cover"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-bg via-transparent to-bg/20" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute inset-4 border border-gold/35" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "absolute top-8 left-8 text-xs tracking-widest text-gold uppercase",
							children: node.loc
						}),
						inspectMode && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "absolute inset-0",
							"aria-label": "Painting investigation",
							children: [SPOTS.map((spot) => {
								const done = save.inspected.includes(spot.id);
								const locked = !done && save.inspected.length >= 2;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: done || locked,
									onClick: () => inspect(spot.id),
									style: {
										left: `${spot.x}%`,
										top: `${spot.y}%`
									},
									className: "absolute -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold bg-bg/80 px-3 py-2 text-xs tracking-widest text-gold uppercase disabled:opacity-50",
									children: spot.label
								}, spot.id);
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "absolute top-16 left-8 text-sm text-fg",
								children: [save.inspected.length, "/2 details observed"]
							})]
						}),
						!inspectMode && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("blockquote", {
							className: "absolute right-8 bottom-8 left-8 max-w-xl text-2xl text-fg italic sm:text-4xl",
							children: [
								"“",
								node.quote,
								"”",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mt-2 block text-xs tracking-widest text-gold uppercase not-italic",
									children: "Unwritten · The Painting Trap"
								})
							]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "flex flex-col px-5 py-6 sm:px-10",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex justify-between gap-3 text-xs tracking-widest text-muted uppercase",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: node.loc }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [String(save.moves).padStart(2, "0"), " / Witnesses"] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "my-4 h-px bg-gradient-to-r from-transparent via-gold to-transparent" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-3xl text-gold",
							children: node.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-5 flex flex-col gap-4 text-lg leading-snug",
							"aria-live": "polite",
							children: visible.map((entry, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [entry.who ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs tracking-widest text-gold uppercase",
								children: entry.who
							}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: entry.kind === "special" ? "text-gold italic" : entry.who ? "" : "text-muted italic",
								children: entry.text
							})] }, `${node.title}-${index}`))
						}),
						inspectMode && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-6 border border-line bg-raised p-4 text-muted",
							children: lastSpot ? lastSpot.response : "Select two points in the painting to find evidence."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-auto pt-8",
							children: [
								inspectMode && save.inspected.length >= 2 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-muted",
										children: "The brush is moving again."
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => go("rupture"),
										className: "h-12 rounded-card bg-gold px-5 font-semibold text-bg",
										children: "Continue"
									})]
								}),
								!inspectMode && !ready && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-muted",
										children: status
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: nextLine,
										className: "h-12 rounded-card bg-gold px-5 font-semibold text-bg",
										children: "Next"
									})]
								}),
								!inspectMode && !ready && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-3 text-sm text-muted",
									children: "Tap Next, or press Space."
								}),
								!inspectMode && ready && !end && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex flex-col gap-3",
									children: choices.map((choice, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => go(choice.next),
										className: "flex items-center gap-4 rounded-card border border-line bg-surface px-4 py-4 text-left hover:border-gold",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "grid size-7 shrink-0 place-items-center rounded-full border border-gold text-sm text-gold",
											children: index + 1
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											className: "block text-xs tracking-widest text-gold uppercase",
											children: choice.label
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-muted",
											children: choice.text
										})] })]
									}, choice.next))
								}),
								ready && end && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "border-t border-line pt-6 text-center",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs tracking-widest text-gold uppercase",
											children: "Chapter I · To be continued"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mx-auto mt-3 max-w-md text-muted",
											children: "The figure, the second child, and the boy’s fate stay unresolved. What you noticed is kept."
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mt-5 flex flex-wrap justify-center gap-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => {
													if (window.confirm("Replay from the opening? This replaces your saved chapter progress.")) {
														setSave(initialSave());
														setPlaying(true);
														go("entry");
													}
												},
												className: "h-12 rounded-card bg-gold px-5 font-semibold text-bg",
												children: "Replay the chapter"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => setDrawer("ledger"),
												className: "h-12 rounded-card border border-gold px-5 text-gold",
												children: "View your evidence"
											})]
										})
									]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-6 flex justify-between text-sm text-muted",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: status }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								save.clues.length,
								" observations · ",
								save.items.length,
								" items"
							] })]
						})
					]
				})]
			}),
			drawer && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-30 flex justify-end bg-black/70",
				onClick: () => setDrawer(null),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
					role: "dialog",
					"aria-modal": "true",
					"aria-label": drawer === "ledger" ? "Absence Ledger" : drawer === "talk" ? "Speak to the boy" : "Cinematic intro",
					className: "h-full w-full overflow-y-auto bg-surface p-6 sm:max-w-md",
					onClick: (event) => event.stopPropagation(),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs tracking-widest text-gold uppercase",
								children: drawer === "video" ? "Unwritten · Cinematic intro" : "Unwritten"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setDrawer(null),
								className: "px-2 text-gold",
								"aria-label": "Close",
								children: "Close"
							})]
						}),
						drawer === "video" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display mt-4 text-4xl text-gold",
								children: "The False Road"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
								controls: true,
								playsInline: true,
								autoPlay: true,
								poster: "/art/road/cover.jpg",
								className: "mt-4 max-h-[70dvh] w-full bg-black",
								src: "/videos/false-road.mp4"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-sm text-muted",
								children: "A fifteen-second sequence made from the original poster. Ambient tone. No ending is revealed."
							})
						] }),
						drawer === "ledger" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display mt-4 text-4xl",
								children: "The Absence Ledger"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-muted",
								children: "Observed evidence remains recorded even when the painting changes."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
								className: "mt-6 text-xs tracking-widest text-gold uppercase",
								children: ["Observations · ", save.clues.length]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mt-2 flex flex-col gap-2",
								children: save.clues.map((clue) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
									className: "border border-line px-3 py-2",
									children: clue
								}, clue))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "mt-6 text-xs tracking-widest text-gold uppercase",
								children: "Objects"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-2 flex flex-wrap gap-2",
								children: save.items.length ? save.items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "rounded-full border border-gold px-3 py-1 text-sm text-gold",
									children: item
								}, item)) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-muted",
									children: "No objects collected."
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "mt-6 text-xs tracking-widest text-gold uppercase",
								children: "Emotional echoes"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mt-2 flex flex-col gap-2",
								children: save.echoes.map((echo) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
									className: "border border-line px-3 py-2",
									children: echo
								}, echo))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "mt-6 text-xs tracking-widest text-gold uppercase",
								children: "Remaining questions"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-muted",
								children: "Who is inside the upstairs room? Why does the boy remember two children? What is pulling his shadow? What do the witch and the rose mark know?"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-sm text-muted",
								children: "The ledger keeps observations, not answers."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "mt-4 text-sm text-gold underline",
								onClick: () => {
									if (window.confirm("Restart your saved playthrough?")) {
										setSave(initialSave());
										setPlaying(false);
										setDrawer(null);
									}
								},
								children: "Restart saved playthrough"
							})
						] }),
						drawer === "talk" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display mt-4 text-4xl",
								children: "Speak into the Painting"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-muted",
								children: "The boy can hear you. His replies depend on the words you use and what you have discovered. This is authored dialogue, not an open conversation."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-4 flex max-h-80 flex-col gap-3 overflow-y-auto",
								children: save.messages.length ? save.messages.map((message, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: message.who === "YOU" ? "text-right" : "",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs tracking-widest text-gold uppercase",
										children: message.who === "YOU" ? "You" : "The boy"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: message.text })]
								}, `${message.who}-${index}`)) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-muted",
									children: "Try asking him about his father, the coat, the shadow, the button, the house, his name, or whether he feels safe."
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								htmlFor: "talk",
								className: "mt-4 block text-xs tracking-widest text-gold uppercase",
								children: "Your words"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								id: "talk",
								value: draft,
								maxLength: 300,
								onChange: (event) => setDraft(event.target.value),
								placeholder: "Speak to the boy...",
								className: "mt-2 min-h-24 w-full border border-line bg-bg p-3 text-fg"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: speak,
								className: "mt-3 h-12 rounded-card bg-gold px-5 font-semibold text-bg",
								children: "Speak"
							})
						] })
					]
				})
			}),
			toast && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "fixed bottom-4 left-1/2 z-40 max-w-sm -translate-x-1/2 border border-gold bg-bg px-4 py-3 text-center text-sm text-fg",
				role: "status",
				children: toast
			})
		]
	});
}
var SplitComponent = FalseRoad;
//#endregion
export { SplitComponent as component };
