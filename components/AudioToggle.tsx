"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

// Optional ambient drone generated with WebAudio — no audio files needed.
// Starts only after a user gesture (the toggle click).
export default function AudioToggle() {
  const [on, setOn] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const nodesRef = useRef<{ gain: GainNode; osc: OscillatorNode[] } | null>(null);

  const stop = () => {
    nodesRef.current?.gain.gain.linearRampToValueAtTime(0, (ctxRef.current?.currentTime ?? 0) + 0.8);
    window.setTimeout(() => {
      nodesRef.current?.osc.forEach((o) => {
        try { o.stop(); } catch { /* already stopped */ }
      });
      nodesRef.current = null;
    }, 900);
    ctxRef.current?.suspend();
  };

  const start = () => {
    const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AC) return;
    const ctx = new AC();
    ctxRef.current = ctx;

    const master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);
    master.gain.linearRampToValueAtTime(0.05, ctx.currentTime + 1.2);

    // low drone: root + fifth + octave, slowly beating
    const freqs = [55, 82.4, 110];
    const oscs = freqs.map((f, i) => {
      const o = ctx.createOscillator();
      o.type = i === 0 ? "sine" : "triangle";
      o.frequency.value = f;
      const g = ctx.createGain();
      g.gain.value = i === 0 ? 0.5 : 0.16;
      // slow LFO on each voice for movement
      const lfo = ctx.createOscillator();
      lfo.frequency.value = 0.05 + i * 0.03;
      const lfoGain = ctx.createGain();
      lfoGain.gain.value = f * 0.004;
      lfo.connect(lfoGain).connect(o.frequency);
      o.connect(g).connect(master);
      o.start();
      lfo.start();
      return o;
    });
    nodesRef.current = { gain: master, osc: oscs };
    void ctx.resume();
  };

  const toggle = () => {
    if (on) {
      stop();
      setOn(false);
    } else {
      start();
      setOn(true);
    }
  };

  useEffect(() => () => { stop(); }, []);

  return (
    <button
      onClick={toggle}
      aria-label={on ? "Mute ambient sound" : "Play ambient sound"}
      className="flex h-10 w-10 items-center justify-center rounded-full border app-border app-surface app-text transition-colors hover:border-[var(--accent)]"
    >
      {on ? <Volume2 size={16} /> : <VolumeX size={16} />}
    </button>
  );
}
