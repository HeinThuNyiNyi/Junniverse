// Generative energetic "space-pop" track made with the Web Audio API.
// No audio files: a driving beat (kick, claps, hi-hats), a bouncing
// bassline, a sparkly arpeggio lead, pumping chords, and a rising
// shooting-star run every 8 bars. Layers build up over the first bars.

const BPM = 120;
const STEP = 60 / BPM / 4; // one 16th note, in seconds
const LOOKAHEAD = 0.25; // schedule this far ahead (seconds)

// Note name -> frequency (A4 = 440 Hz)
const NOTES = { C: -9, D: -7, E: -5, F: -4, G: -2, A: 0, B: 2 };

function freq(note) {
  const name = note[0];
  const sharp = note[1] === "#" ? 1 : 0;
  const octave = Number(note.slice(sharp ? 2 : 1));
  const semitones = NOTES[name] + sharp + (octave - 4) * 12;
  return 440 * Math.pow(2, semitones / 12);
}

// Uplifting I–V–vi–IV progression (C – G – Am – F), one bar each
const PROGRESSION = [
  { bass: ["C2", "C3"], pad: ["C4", "E4", "G4"], arp: ["C5", "E5", "G5", "C6"] },
  { bass: ["G1", "G2"], pad: ["B3", "D4", "G4"], arp: ["B4", "D5", "G5", "B5"] },
  { bass: ["A1", "A2"], pad: ["C4", "E4", "A4"], arp: ["A4", "C5", "E5", "A5"] },
  { bass: ["F1", "F2"], pad: ["C4", "F4", "A4"], arp: ["A4", "C5", "F5", "A5"] },
];

// 16-step patterns (1 = play)
const KICK = [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1];
const CLAP = [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0];
// Bass: 0 = low root, 1 = octave up, null = rest (bouncy offbeat feel)
const BASS = [0, null, 1, 0, null, 0, 1, null, 0, null, 1, 0, null, 0, 1, 1];
// Arpeggio: index into the chord's arp notes
const ARP = [0, 1, 2, 3, 2, 1, 2, 3, 0, 1, 2, 3, 3, 2, 1, 2];

// One second of white noise, shared by all drum hits
function createNoise(ctx) {
  const buffer = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  return buffer;
}

// Short bright reverb tail
function createReverb(ctx) {
  const length = Math.floor(ctx.sampleRate * 1.6);
  const impulse = ctx.createBuffer(2, length, ctx.sampleRate);
  for (let channel = 0; channel < 2; channel++) {
    const data = impulse.getChannelData(channel);
    for (let i = 0; i < length; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, 3);
    }
  }
  const reverb = ctx.createConvolver();
  reverb.buffer = impulse;
  return reverb;
}

// Build the sound graph on any audio context
// (also used with an OfflineAudioContext for testing)
export function buildCosmicMusic(ctx, volume = 0.35) {

  const noise = createNoise(ctx);

  // ---------- Mix ----------

  const master = ctx.createGain();
  master.gain.value = 0;

  const limiter = ctx.createDynamicsCompressor();
  limiter.threshold.value = -8;
  limiter.ratio.value = 8;
  limiter.attack.value = 0.003;
  limiter.release.value = 0.15;

  master.connect(limiter);
  limiter.connect(ctx.destination);

  const reverb = createReverb(ctx);
  const reverbSend = ctx.createGain();
  reverbSend.gain.value = 0.25;
  reverbSend.connect(reverb);
  reverb.connect(master);

  // Echo for the lead (dotted 8th, a classic driving delay)
  const echo = ctx.createDelay(1);
  echo.delayTime.value = STEP * 3;
  const echoFeedback = ctx.createGain();
  echoFeedback.gain.value = 0.32;
  const echoTone = ctx.createBiquadFilter();
  echoTone.type = "lowpass";
  echoTone.frequency.value = 4000;
  echo.connect(echoTone);
  echoTone.connect(echoFeedback);
  echoFeedback.connect(echo);
  echoTone.connect(master);

  // Drums
  const drums = ctx.createGain();
  drums.gain.value = 0.9;
  drums.connect(master);

  // Chords "pump" (duck on every kick) for an energetic feel
  const padPump = ctx.createGain();
  const padTone = ctx.createBiquadFilter();
  padTone.type = "lowpass";
  padTone.frequency.value = 2400;
  padPump.connect(padTone);
  padTone.connect(master);
  padTone.connect(reverbSend);

  // Bass
  const bassTone = ctx.createBiquadFilter();
  bassTone.type = "lowpass";
  bassTone.frequency.value = 700;
  bassTone.Q.value = 6;
  bassTone.connect(master);

  // Lead
  const lead = ctx.createGain();
  lead.gain.value = 0.8;
  lead.connect(master);
  lead.connect(echo);
  lead.connect(reverbSend);

  // ---------- Instruments ----------

  function kick(time) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.frequency.setValueAtTime(150, time);
    osc.frequency.exponentialRampToValueAtTime(45, time + 0.12);
    gain.gain.setValueAtTime(0.9, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.3);
    osc.connect(gain);
    gain.connect(drums);
    osc.start(time);
    osc.stop(time + 0.32);

    // Pump the chords
    padPump.gain.cancelScheduledValues(time);
    padPump.gain.setValueAtTime(0.3, time);
    padPump.gain.linearRampToValueAtTime(1, time + 0.22);
  }

  function noiseHit(time, { filterType, cutoff, length, level }) {
    const source = ctx.createBufferSource();
    source.buffer = noise;
    const filter = ctx.createBiquadFilter();
    filter.type = filterType;
    filter.frequency.value = cutoff;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(level, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + length);
    source.connect(filter);
    filter.connect(gain);
    gain.connect(drums);
    source.start(time, Math.random() * 0.5);
    source.stop(time + length + 0.02);
    return gain;
  }

  function clap(time) {
    const gain = noiseHit(time, { filterType: "bandpass", cutoff: 1500, length: 0.18, level: 0.55 });
    gain.connect(reverbSend);
  }

  function hat(time, accent) {
    noiseHit(time, {
      filterType: "highpass",
      cutoff: 8000,
      length: accent ? 0.07 : 0.035,
      level: accent ? 0.22 : 0.1,
    });
  }

  function bass(note, time) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sawtooth";
    osc.frequency.value = freq(note);
    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.linearRampToValueAtTime(0.32, time + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.001, time + STEP * 1.8);
    osc.connect(gain);
    gain.connect(bassTone);
    osc.start(time);
    osc.stop(time + STEP * 2);
  }

  function pad(notes, time) {
    const length = STEP * 16;
    notes.forEach((note) => {
      [-8, 8].forEach((detune) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sawtooth";
        osc.frequency.value = freq(note);
        osc.detune.value = detune;
        gain.gain.setValueAtTime(0, time);
        gain.gain.linearRampToValueAtTime(0.022, time + 0.05);
        gain.gain.setValueAtTime(0.022, time + length - 0.1);
        gain.gain.linearRampToValueAtTime(0, time + length);
        osc.connect(gain);
        gain.connect(padPump);
        osc.start(time);
        osc.stop(time + length + 0.05);
      });
    });
  }

  function pluck(note, time, level = 0.09) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "square";
    osc.frequency.value = freq(note);
    const tone = ctx.createBiquadFilter();
    tone.type = "lowpass";
    tone.frequency.setValueAtTime(5000, time);
    tone.frequency.exponentialRampToValueAtTime(900, time + 0.15);
    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.linearRampToValueAtTime(level, time + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.2);
    osc.connect(tone);
    tone.connect(gain);
    gain.connect(lead);
    osc.start(time);
    osc.stop(time + 0.22);
  }

  // Shooting star: a fast rising run across two octaves
  function shootingStar(chord, time) {
    const notes = [...chord.arp, ...chord.arp.map((n) => n.replace(/\d/, (d) => String(Number(d) + 1)))];
    notes.forEach((note, i) => {
      pluck(note, time + i * (STEP / 2), 0.06 + i * 0.004);
    });
  }

  // ---------- Scheduler ----------

  let timer = null;
  let nextTime = 0;
  let step = 0;

  function playStep(stepIndex, time) {

    const bar = Math.floor(stepIndex / 16);
    const pos = stepIndex % 16;
    const chord = PROGRESSION[bar % PROGRESSION.length];

    // Layers build up: beat + bass first, then chords, then the lead
    if (KICK[pos]) kick(time);
    hat(time, pos % 4 === 2);

    if (bar >= 1 && CLAP[pos]) clap(time);

    const bassNote = BASS[pos];
    if (bassNote !== null) bass(chord.bass[bassNote], time);

    if (bar >= 1 && pos === 0) pad(chord.pad, time);

    if (bar >= 2) pluck(chord.arp[ARP[pos]], time);

    // Shooting star at the start of every 8th bar
    if (bar > 0 && bar % 8 === 0 && pos === 0) shootingStar(chord, time);
  }

  function schedule(horizon = ctx.currentTime + LOOKAHEAD) {
    while (nextTime < horizon) {
      playStep(step, nextTime);
      step++;
      nextTime += STEP;
    }
  }

  return {

    start() {
      const now = ctx.currentTime;

      nextTime = now + 0.05;
      step = 0;

      // Fade in over 2 seconds
      master.gain.cancelScheduledValues(now);
      master.gain.setValueAtTime(master.gain.value, now);
      master.gain.linearRampToValueAtTime(volume, now + 2);

      schedule();
      if (!timer) {
        timer = window.setInterval(() => schedule(), 50);
      }
    },

    // Schedule everything up to a time in one go
    // (for offline rendering, where there are no timers)
    scheduleUntil(time) {
      schedule(time);
    },

    // Fade out, then stop scheduling
    stop() {
      const now = ctx.currentTime;
      master.gain.cancelScheduledValues(now);
      master.gain.setValueAtTime(master.gain.value, now);
      master.gain.linearRampToValueAtTime(0, now + 1);

      if (timer) {
        window.clearInterval(timer);
        timer = null;
      }
    },
  };
}

// Live player for the site (creates the AudioContext lazily,
// because browsers only allow sound after a click)
export function createCosmicMusic(volume) {

  let ctx = null;
  let music = null;
  let playing = false;

  return {

    play() {
      if (playing) return;

      if (!ctx) {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (!AudioContext) return;
        ctx = new AudioContext();
        music = buildCosmicMusic(ctx, volume);
      }

      ctx.resume().catch(() => {});
      music.start();
      playing = true;
    },

    stop() {
      if (!playing) return;
      music.stop();
      playing = false;
    },

    // Browsers may start the context suspended until a click
    resume() {
      if (ctx && ctx.state === "suspended") {
        ctx.resume().catch(() => {});
      }
    },
  };
}
