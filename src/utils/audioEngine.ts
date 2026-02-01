import * as Tone from 'tone';
import { NoteName, Chord, Scale } from '../types/music';
import { noteToToneFormat } from './musicTheory';

let synth: Tone.PolySynth | null = null;
let isInitialized = false;

// Initialize the audio engine
export async function initAudio(): Promise<void> {
  if (isInitialized) return;

  await Tone.start();
  synth = new Tone.PolySynth(Tone.Synth).toDestination();
  synth.set({
    envelope: {
      attack: 0.02,
      decay: 0.1,
      sustain: 0.3,
      release: 0.8,
    },
  });
  isInitialized = true;
}

// Check if audio is initialized
export function isAudioReady(): boolean {
  return isInitialized;
}

// Play a single note
export async function playNote(note: NoteName, octave: number = 4, duration: string = '8n'): Promise<void> {
  if (!synth) await initAudio();
  if (!synth) return;

  const noteString = noteToToneFormat(note, octave);
  synth.triggerAttackRelease(noteString, duration);
}

// Play multiple notes simultaneously (chord)
export async function playChord(notes: NoteName[], octave: number = 4, duration: string = '2n'): Promise<void> {
  if (!synth) await initAudio();
  if (!synth) return;

  const noteStrings = notes.map(note => noteToToneFormat(note, octave));
  synth.triggerAttackRelease(noteStrings, duration);
}

// Play a chord object
export async function playChordObject(chord: Chord, octave: number = 4, duration: string = '2n'): Promise<void> {
  await playChord(chord.notes, octave, duration);
}

// Play an arpeggio (broken chord)
export async function playArpeggio(notes: NoteName[], octave: number = 4, noteLength: string = '8n'): Promise<void> {
  if (!synth) await initAudio();
  if (!synth) return;

  const now = Tone.now();
  const noteDuration = Tone.Time(noteLength).toSeconds();

  notes.forEach((note, index) => {
    const noteString = noteToToneFormat(note, octave);
    synth!.triggerAttackRelease(noteString, noteLength, now + index * noteDuration);
  });
}

// Play a scale ascending
export async function playScaleAscending(scale: Scale, startOctave: number = 4): Promise<void> {
  if (!synth) await initAudio();
  if (!synth) return;

  const now = Tone.now();
  const noteDuration = 0.3;

  scale.notes.forEach((note, index) => {
    const noteString = noteToToneFormat(note, startOctave);
    synth!.triggerAttackRelease(noteString, '8n', now + index * noteDuration);
  });

  // Play the octave note at the end
  const octaveNote = noteToToneFormat(scale.notes[0], startOctave + 1);
  synth.triggerAttackRelease(octaveNote, '4n', now + scale.notes.length * noteDuration);
}

// Play a scale descending
export async function playScaleDescending(scale: Scale, startOctave: number = 5): Promise<void> {
  if (!synth) await initAudio();
  if (!synth) return;

  const now = Tone.now();
  const noteDuration = 0.3;

  // Start from the octave
  const octaveNote = noteToToneFormat(scale.notes[0], startOctave);
  synth.triggerAttackRelease(octaveNote, '8n', now);

  // Play descending
  const reversedNotes = [...scale.notes].reverse();
  reversedNotes.forEach((note, index) => {
    const noteString = noteToToneFormat(note, startOctave - 1);
    synth!.triggerAttackRelease(noteString, '8n', now + (index + 1) * noteDuration);
  });
}

// Play scale up and down
export async function playScaleUpDown(scale: Scale, startOctave: number = 4): Promise<void> {
  if (!synth) await initAudio();
  if (!synth) return;

  const now = Tone.now();
  const noteDuration = 0.25;
  let timeOffset = 0;

  // Ascending
  scale.notes.forEach((note) => {
    const noteString = noteToToneFormat(note, startOctave);
    synth!.triggerAttackRelease(noteString, '8n', now + timeOffset);
    timeOffset += noteDuration;
  });

  // Top note (octave)
  const octaveNote = noteToToneFormat(scale.notes[0], startOctave + 1);
  synth.triggerAttackRelease(octaveNote, '8n', now + timeOffset);
  timeOffset += noteDuration;

  // Descending (skip the top repeated note)
  const descendingNotes = [...scale.notes].reverse().slice(1);
  descendingNotes.forEach((note) => {
    const noteString = noteToToneFormat(note, startOctave);
    synth!.triggerAttackRelease(noteString, '8n', now + timeOffset);
    timeOffset += noteDuration;
  });
}

// Play a chord progression
export async function playChordProgression(chords: Chord[], octave: number = 3): Promise<void> {
  if (!synth) await initAudio();
  if (!synth) return;

  const now = Tone.now();
  const chordDuration = 1;

  chords.forEach((chord, index) => {
    const noteStrings = chord.notes.map(note => noteToToneFormat(note, octave));
    synth!.triggerAttackRelease(noteStrings, '2n', now + index * chordDuration);
  });
}

// Stop all sounds
export function stopAll(): void {
  if (synth) {
    synth.releaseAll();
  }
}

// Dispose of the synth (cleanup)
export function dispose(): void {
  if (synth) {
    synth.dispose();
    synth = null;
    isInitialized = false;
  }
}
