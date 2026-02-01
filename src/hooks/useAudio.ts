import { useState, useCallback, useEffect } from 'react';
import {
  initAudio,
  isAudioReady,
  playNote,
  playChord,
  playChordObject,
  playArpeggio,
  playScaleAscending,
  playScaleDescending,
  playScaleUpDown,
  playChordProgression,
  stopAll,
  dispose,
} from '../utils/audioEngine';
import { NoteName, Chord, Scale } from '../types/music';

export function useAudio() {
  const [isReady, setIsReady] = useState(isAudioReady());
  const [isPlaying, setIsPlaying] = useState(false);

  const init = useCallback(async () => {
    await initAudio();
    setIsReady(true);
  }, []);

  const handlePlayNote = useCallback(async (note: NoteName, octave?: number) => {
    if (!isReady) await init();
    setIsPlaying(true);
    await playNote(note, octave);
    setTimeout(() => setIsPlaying(false), 500);
  }, [isReady, init]);

  const handlePlayChord = useCallback(async (notes: NoteName[], octave?: number) => {
    if (!isReady) await init();
    setIsPlaying(true);
    await playChord(notes, octave);
    setTimeout(() => setIsPlaying(false), 1000);
  }, [isReady, init]);

  const handlePlayChordObject = useCallback(async (chord: Chord, octave?: number) => {
    if (!isReady) await init();
    setIsPlaying(true);
    await playChordObject(chord, octave);
    setTimeout(() => setIsPlaying(false), 1000);
  }, [isReady, init]);

  const handlePlayArpeggio = useCallback(async (notes: NoteName[], octave?: number) => {
    if (!isReady) await init();
    setIsPlaying(true);
    await playArpeggio(notes, octave);
    setTimeout(() => setIsPlaying(false), notes.length * 300);
  }, [isReady, init]);

  const handlePlayScaleAscending = useCallback(async (scale: Scale, octave?: number) => {
    if (!isReady) await init();
    setIsPlaying(true);
    await playScaleAscending(scale, octave);
    setTimeout(() => setIsPlaying(false), (scale.notes.length + 1) * 300);
  }, [isReady, init]);

  const handlePlayScaleDescending = useCallback(async (scale: Scale, octave?: number) => {
    if (!isReady) await init();
    setIsPlaying(true);
    await playScaleDescending(scale, octave);
    setTimeout(() => setIsPlaying(false), (scale.notes.length + 1) * 300);
  }, [isReady, init]);

  const handlePlayScaleUpDown = useCallback(async (scale: Scale, octave?: number) => {
    if (!isReady) await init();
    setIsPlaying(true);
    await playScaleUpDown(scale, octave);
    setTimeout(() => setIsPlaying(false), (scale.notes.length * 2 + 1) * 250);
  }, [isReady, init]);

  const handlePlayChordProgression = useCallback(async (chords: Chord[], octave?: number) => {
    if (!isReady) await init();
    setIsPlaying(true);
    await playChordProgression(chords, octave);
    setTimeout(() => setIsPlaying(false), chords.length * 1000);
  }, [isReady, init]);

  const handleStop = useCallback(() => {
    stopAll();
    setIsPlaying(false);
  }, []);

  useEffect(() => {
    return () => {
      dispose();
    };
  }, []);

  return {
    isReady,
    isPlaying,
    init,
    playNote: handlePlayNote,
    playChord: handlePlayChord,
    playChordObject: handlePlayChordObject,
    playArpeggio: handlePlayArpeggio,
    playScaleAscending: handlePlayScaleAscending,
    playScaleDescending: handlePlayScaleDescending,
    playScaleUpDown: handlePlayScaleUpDown,
    playChordProgression: handlePlayChordProgression,
    stop: handleStop,
  };
}
