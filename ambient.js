// Seeing Through Noise: a soft generative beat, made live with Web Audio (no audio files).
// Each exhibition picks its own key: <script src="../ambient.js" data-root="57"></script> (MIDI note of the pad's root).
// It starts on the visitor's first click or key press (browsers forbid sound before that) unless they turned it off.
// The on/off choice is remembered across all exhibitions.
(() => {
  const ROOT = +(document.currentScript?.dataset.root || 57);
  const KEY = "stn-sound", BPM = 86, STEP = 60 / BPM / 4, VOLUME = 0.5;
  const CHORDS = [[0, 7, 10, 14, 15], [-4, 3, 7, 12], [3, 7, 10, 14], [-2, 5, 10, 14]];   // i9 · VI · III · VII, two bars each
  const BASS = [0, -4, 3, -2];
  const SCALE = [0, 3, 5, 7, 10, 12, 15, 17, 19];   // minor pentatonic for the plucks
  const hz = m => 440 * 2 ** ((m - 69) / 12);

  let ac = null, out, delayIn, verb, padFilter, noise, timer = 0, next = 0, step = 0;
  let on = localStorage.getItem(KEY) !== "off";

  function build() {
    ac = new (window.AudioContext || window.webkitAudioContext)();
    out = ac.createGain(); out.gain.value = 0;
    const comp = ac.createDynamicsCompressor(); comp.threshold.value = -20; comp.ratio.value = 3;
    out.connect(comp).connect(ac.destination);
    // echo for the plucks: dotted eighth, darkening as it repeats
    const delay = ac.createDelay(2), fb = ac.createGain(), dark = ac.createBiquadFilter(), wet = ac.createGain();
    delay.delayTime.value = 3 * STEP; fb.gain.value = 0.38; dark.type = "lowpass"; dark.frequency.value = 2200; wet.gain.value = 0.5;
    delayIn = ac.createGain(); delayIn.connect(delay).connect(dark).connect(fb).connect(delay); dark.connect(wet).connect(out);
    // a soft room: decaying stereo noise as the impulse response
    verb = ac.createConvolver();
    const len = ac.sampleRate * 3, ir = ac.createBuffer(2, len, ac.sampleRate);
    for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len) ** 3; }
    verb.buffer = ir; const vg = ac.createGain(); vg.gain.value = 0.35; verb.connect(vg).connect(out);
    // the pad breathes through a slowly moving filter
    padFilter = ac.createBiquadFilter(); padFilter.type = "lowpass"; padFilter.frequency.value = 1300; padFilter.Q.value = 0.7;
    const lfo = ac.createOscillator(), lfoAmt = ac.createGain(); lfo.frequency.value = 0.05; lfoAmt.gain.value = 350;
    lfo.connect(lfoAmt).connect(padFilter.frequency); lfo.start();
    padFilter.connect(out); padFilter.connect(verb);
    noise = ac.createBuffer(1, ac.sampleRate, ac.sampleRate);
    const nd = noise.getChannelData(0); for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;
  }

  const env = (g, t, peak, attack, release) => {
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + attack); g.gain.exponentialRampToValueAtTime(0.0001, t + attack + release);
  };
  function pad(notes, t, dur) {
    for (const m of notes) for (const [type, cents, lvl] of [["triangle", -7, 0.035], ["sine", 6, 0.045]]) {
      const o = ac.createOscillator(), g = ac.createGain();
      o.type = type; o.frequency.value = hz(m); o.detune.value = cents;
      g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(lvl, t + 1.6);
      g.gain.setValueAtTime(lvl, t + dur - 0.3); g.gain.linearRampToValueAtTime(0.0001, t + dur + 2.2);
      o.connect(g).connect(padFilter); o.start(t); o.stop(t + dur + 2.4);
    }
  }
  function kick(t, v) {
    const o = ac.createOscillator(), g = ac.createGain();
    o.frequency.setValueAtTime(115, t); o.frequency.exponentialRampToValueAtTime(42, t + 0.13);
    env(g, t, 0.42 * v, 0.004, 0.38); o.connect(g).connect(out); o.start(t); o.stop(t + 0.45);
    hiss(t, 0.06 * v, "lowpass", 2500, 0.012);   // a soft click so small speakers hear the beat too
  }
  function hiss(t, v, type, freq, len, q = 0.7) {
    const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
    s.buffer = noise; f.type = type; f.frequency.value = freq; f.Q.value = q;
    env(g, t, v, 0.002, len); s.connect(f).connect(g).connect(out); s.start(t, Math.random() * 0.5); s.stop(t + len + 0.05);
  }
  function bass(m, t, len) {
    const o = ac.createOscillator(), o2 = ac.createOscillator(), f = ac.createBiquadFilter(), g = ac.createGain();
    o.type = "sine"; o2.type = "triangle"; o.frequency.value = o2.frequency.value = hz(m);
    f.type = "lowpass"; f.frequency.value = 600; env(g, t, 0.16, 0.02, len);
    o.connect(f); o2.connect(f); f.connect(g).connect(out);
    for (const x of [o, o2]) { x.start(t); x.stop(t + len + 0.1); }
  }
  function pluck(m, t) {
    const o = ac.createOscillator(), f = ac.createBiquadFilter(), g = ac.createGain();
    o.type = "triangle"; o.frequency.value = hz(m); f.type = "lowpass"; f.frequency.value = 2400;
    env(g, t, 0.06, 0.005, 0.5); o.connect(f).connect(g); g.connect(out); g.connect(delayIn); g.connect(verb);
    o.start(t); o.stop(t + 0.6);
  }

  // one sixteenth note at a time; the beat joins after a few bars, so it starts as a breath and becomes a pulse
  function play(s, t) {
    const bar = Math.floor(s / 16), i = s % 16, chord = Math.floor(s / 32) % CHORDS.length;
    if (s % 32 === 0) pad(CHORDS[chord].map(x => ROOT + x), t, 32 * STEP);
    if (bar >= 2) {
      if (i === 0) bass(ROOT - 12 + BASS[chord], t, 5 * STEP);
      if (i === 10 && Math.random() < 0.7) bass(ROOT - 12 + BASS[chord] + (Math.random() < 0.5 ? 7 : 12), t, 2 * STEP);
      if (i % 2 === 0 && Math.random() < 0.3) pluck(ROOT + 12 + SCALE[Math.floor(Math.random() * SCALE.length)], t);
    }
    if (bar >= 4) {
      if (i === 0 || i === 8) kick(t, 1);
      if (i === 14 && Math.random() < 0.25) kick(t, 0.5);
      if (i % 4 === 2) hiss(t + (i % 8 === 6 ? 0.012 : 0), 0.05, "highpass", 7500, 0.05);   // a touch of swing
      else if (Math.random() < 0.18) hiss(t, 0.02, "highpass", 8000, 0.03);
      if (i === 4 || i === 12) hiss(t, 0.035, "bandpass", 1800, 0.09, 2);
    }
  }
  function tick() {
    while (next < ac.currentTime + 0.15) { play(step++, next); next += STEP; }
  }

  function start() {
    if (!ac) build();
    ac.resume();
    if (!timer) { next = ac.currentTime + 0.1; timer = setInterval(tick, 25); }
    out.gain.cancelScheduledValues(ac.currentTime);
    out.gain.setTargetAtTime(VOLUME, ac.currentTime, 1.2);
  }
  function stop() {
    if (!ac) return;
    out.gain.cancelScheduledValues(ac.currentTime);
    out.gain.setTargetAtTime(0, ac.currentTime, 0.25);
    setTimeout(() => { if (!on) { clearInterval(timer); timer = 0; ac.suspend(); } }, 1200);
  }

  // ---------- the toggle: next to Enter on the intro, and in the room navigation ----------
  const style = document.createElement("style");
  style.textContent = ".sound-toggle[aria-pressed=false] { color: var(--dim, #8a8fa3); }";
  document.head.appendChild(style);
  const buttons = [];
  function makeButton() {
    const b = document.createElement("button");
    b.type = "button"; b.className = "btn sound-toggle";
    b.addEventListener("click", e => { e.stopPropagation(); set(!on); });
    buttons.push(b); return b;
  }
  function render() { for (const b of buttons) { b.textContent = on ? "♪ on" : "♪ off"; b.setAttribute("aria-pressed", String(on)); b.setAttribute("aria-label", "Music"); b.title = on ? "Turn the music off" : "Turn the music on"; } }
  function set(v) {
    on = v; localStorage.setItem(KEY, on ? "on" : "off"); render();
    on ? start() : stop();
  }
  document.querySelector(".intro .btn")?.after(makeButton());
  document.querySelector(".nav .actions")?.prepend(makeButton());
  render();

  // first gesture anywhere starts the music (if it's on)
  const first = () => { removeEventListener("click", first, true); removeEventListener("keydown", first, true); if (on) start(); };
  addEventListener("click", first, true);
  addEventListener("keydown", first, true);
  document.addEventListener("visibilitychange", () => { if (!ac || !on) return; document.hidden ? ac.suspend() : ac.resume(); });
})();
