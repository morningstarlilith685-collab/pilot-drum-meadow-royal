const NOTES = [293.66, 349.23, 392, 440, 523.25];

export function startScore(): () => void {
  const ctx = new AudioContext();
  void ctx.resume();

  const master = ctx.createGain();
  master.gain.value = 0;
  master.connect(ctx.destination);
  master.gain.linearRampToValueAtTime(0.16, ctx.currentTime + 1.6);

  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 480;
  filter.Q.value = 0.4;
  filter.connect(master);

  const make = (freq: number, type: OscillatorType, gain: number, detune = 0) => {
    const osc = ctx.createOscillator();
    osc.type = type;
    osc.frequency.value = freq;
    osc.detune.value = detune;
    const amp = ctx.createGain();
    amp.gain.value = gain;
    osc.connect(amp);
    amp.connect(filter);
    osc.start();
    return osc;
  };

  const voices = [
    make(73.42, "sine", 0.45),
    make(73.42, "sine", 0.22, 8),
    make(110, "sine", 0.14, -5),
    make(146.83, "triangle", 0.04, 4),
  ];

  const lfo = ctx.createOscillator();
  lfo.frequency.value = 0.045;
  const lfoGain = ctx.createGain();
  lfoGain.gain.value = 160;
  lfo.connect(lfoGain);
  lfoGain.connect(filter.frequency);
  lfo.start();

  let timer = 0;
  const chime = () => {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    osc.type = "triangle";
    osc.frequency.value = NOTES[Math.floor(Math.random() * NOTES.length)];
    const amp = ctx.createGain();
    amp.gain.setValueAtTime(0.0001, now);
    amp.gain.exponentialRampToValueAtTime(0.045, now + 0.35);
    amp.gain.exponentialRampToValueAtTime(0.0001, now + 5);
    osc.connect(amp);
    amp.connect(filter);
    osc.start(now);
    osc.stop(now + 5.1);
    timer = window.setTimeout(chime, 2600 + Math.random() * 3400);
  };
  timer = window.setTimeout(chime, 700);

  return () => {
    window.clearTimeout(timer);
    const now = ctx.currentTime;
    master.gain.cancelScheduledValues(now);
    master.gain.linearRampToValueAtTime(0.0001, now + 0.35);
    window.setTimeout(() => {
      for (const voice of voices) voice.stop();
      lfo.stop();
      void ctx.close();
    }, 400);
  };
}
