import { useEffect, useRef } from 'react';
import { useAurelleStore } from '../../store/useAurelleStore';

/**
 * Generates subtle, warm acoustic cafe ambience using Web Audio API:
 * - Warm harmonic pad (Dm9 / Fmaj7 acoustic resonance)
 * - Soft pink-noise filtered espresso-bar hush
 * Muted by default and unlocked cleanly on user interaction.
 */
export function AmbientAudioEngine() {
  const audioEnabled = useAurelleStore((s) => s.audioEnabled);
  const ctxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const cleanupRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    if (!audioEnabled) {
      if (masterGainRef.current && ctxRef.current) {
        const now = ctxRef.current.currentTime;
        masterGainRef.current.gain.cancelScheduledValues(now);
        masterGainRef.current.gain.setTargetAtTime(0.0001, now, 0.35);
      }
      return;
    }

    const startAudio = async () => {
      if (!ctxRef.current) {
        const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        const ctx = new AudioCtx();
        ctxRef.current = ctx;

        const masterGain = ctx.createGain();
        masterGain.gain.value = 0.0001;
        masterGain.connect(ctx.destination);
        masterGainRef.current = masterGain;

        // Warm acoustic chord frequencies (F2, C3, E3, A3, G4)
        const freqs = [87.31, 130.81, 164.81, 220.0, 392.0];
        const oscs: OscillatorNode[] = [];

        const chordFilter = ctx.createBiquadFilter();
        chordFilter.type = 'lowpass';
        chordFilter.frequency.value = 520;
        chordFilter.Q.value = 0.7;

        const chordGain = ctx.createGain();
        chordGain.gain.value = 0.045;
        chordFilter.connect(chordGain);
        chordGain.connect(masterGain);

        freqs.forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
          osc.frequency.value = freq;
          osc.detune.value = (idx - 2) * 3.5;

          const individualGain = ctx.createGain();
          individualGain.gain.value = idx === 0 ? 0.35 : 0.16;

          osc.connect(individualGain);
          individualGain.connect(chordFilter);
          osc.start();
          oscs.push(osc);
        });

        // Soft filtered brown/pink ambience noise (distant espresso bar warmth)
        const bufferSize = ctx.sampleRate * 3;
        const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const output = noiseBuffer.getChannelData(0);
        let lastOut = 0.0;
        for (let i = 0; i < bufferSize; i++) {
          const white = Math.random() * 2 - 1;
          output[i] = (lastOut + 0.02 * white) / 1.02;
          lastOut = output[i];
          output[i] *= 1.8;
        }

        const noiseSource = ctx.createBufferSource();
        noiseSource.buffer = noiseBuffer;
        noiseSource.loop = true;

        const noiseFilter = ctx.createBiquadFilter();
        noiseFilter.type = 'bandpass';
        noiseFilter.frequency.value = 340;
        noiseFilter.Q.value = 0.6;

        const noiseGain = ctx.createGain();
        noiseGain.gain.value = 0.04;

        noiseSource.connect(noiseFilter);
        noiseFilter.connect(noiseGain);
        noiseGain.connect(masterGain);
        noiseSource.start();

        cleanupRef.current = () => {
          oscs.forEach((o) => {
            try {
              o.stop();
            } catch {
              // ignore
            }
          });
          try {
            noiseSource.stop();
          } catch {
            // ignore
          }
          ctx.close();
        };
      }

      if (ctxRef.current.state === 'suspended') {
        await ctxRef.current.resume();
      }

      if (masterGainRef.current && ctxRef.current) {
        const now = ctxRef.current.currentTime;
        masterGainRef.current.gain.cancelScheduledValues(now);
        masterGainRef.current.gain.setTargetAtTime(0.65, now, 0.6);
      }
    };

    startAudio();
  }, [audioEnabled]);

  useEffect(() => {
    return () => {
      cleanupRef.current?.();
    };
  }, []);

  return null;
}

export function AudioEqualizerToggle() {
  const audioEnabled = useAurelleStore((s) => s.audioEnabled);
  const toggleAudio = useAurelleStore((s) => s.toggleAudio);

  return (
    <button
      onClick={toggleAudio}
      type="button"
      aria-label={audioEnabled ? 'Mute ambient soundscape' : 'Enable ambient soundscape'}
      data-cursor="LISTEN"
      className="group flex items-center gap-2.5 rounded-full border border-[#C6A46C]/30 bg-[#1E1714]/70 px-3.5 py-2 backdrop-blur-md transition-all duration-300 hover:border-[#C6A46C]/70"
    >
      <span className="flex h-3.5 items-end gap-[2.5px]">
        {[0, 1, 2, 3].map((bar) => (
          <span
            key={bar}
            className={`w-[2px] rounded-full bg-[#C6A46C] transition-all duration-300 ${
              audioEnabled ? 'animate-pulse' : 'opacity-50'
            }`}
            style={{
              height: audioEnabled
                ? ['100%', '55%', '85%', '40%'][bar]
                : ['40%', '70%', '45%', '30%'][bar],
              animationDelay: `${bar * 150}ms`,
              animationDuration: `${700 + bar * 130}ms`,
            }}
          />
        ))}
      </span>
      <span className="micro-label hidden text-[10px] text-[#E7DEC8]/90 sm:inline">
        {audioEnabled ? 'Ambience On' : 'Sound'}
      </span>
    </button>
  );
}
