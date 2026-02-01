import {
  NoteName,
  Key,
  KeyMode,
  Scale,
  Chord,
  ChordQuality,
  RelatedKeys,
  ScaleType,
  ScaleChords,
} from '../types/music';

import {
  NOTE_TO_SEMITONE,
  SEMITONE_TO_NOTE_SHARP,
  SEMITONE_TO_NOTE_FLAT,
  SCALE_INTERVALS,
  FLAT_KEYS,
  CHORD_INTERVALS,
  MAJOR_SCALE_CHORD_QUALITIES,
  MINOR_SCALE_CHORD_QUALITIES,
  ROMAN_NUMERALS_MAJOR,
  ROMAN_NUMERALS_MINOR,
  CHORD_FUNCTIONS,
  CIRCLE_OF_FIFTHS,
  SOLFEGE,
} from './constants';

// Get semitone value for a note
export function noteToSemitone(note: NoteName): number {
  return NOTE_TO_SEMITONE[note];
}

// Convert semitone to note name, considering key context
export function semitoneToNote(semitone: number, preferFlats: boolean = false): NoteName {
  const normalized = ((semitone % 12) + 12) % 12;
  return preferFlats ? SEMITONE_TO_NOTE_FLAT[normalized] : SEMITONE_TO_NOTE_SHARP[normalized];
}

// Check if a key should use flats
export function keyUsesFlats(root: NoteName): boolean {
  return FLAT_KEYS.includes(root) || root.includes('b');
}

// Create a Key object
export function createKey(root: NoteName, mode: KeyMode): Key {
  const suffix = mode === 'major' ? '' : 'm';
  return {
    root,
    mode,
    displayName: `${root}${suffix}`,
  };
}

// Generate a scale
export function generateScale(root: NoteName, scaleType: ScaleType): Scale {
  const intervals = SCALE_INTERVALS[scaleType];
  const rootSemitone = noteToSemitone(root);
  const preferFlats = keyUsesFlats(root);

  const notes = intervals.map(interval =>
    semitoneToNote(rootSemitone + interval, preferFlats)
  );

  const scaleNames: Record<ScaleType, string> = {
    'major': '大调音阶',
    'natural-minor': '自然小调音阶',
    'harmonic-minor': '和声小调音阶',
    'melodic-minor': '旋律小调音阶',
  };

  return {
    notes,
    intervals,
    name: scaleNames[scaleType],
  };
}

// Get solfege for a scale degree
export function getSolfege(degree: number, mode: KeyMode): string {
  if (mode === 'major') {
    return SOLFEGE[degree % 7];
  }
  // For minor, start from 'la'
  const minorSolfege = ['la', 'si', 'do', 're', 'mi', 'fa', 'sol'];
  return minorSolfege[degree % 7];
}

// Generate a chord
export function generateChord(root: NoteName, quality: ChordQuality, romanNumeral: string, chordFunction: 'tonic' | 'subdominant' | 'dominant'): Chord {
  const intervals = CHORD_INTERVALS[quality];
  const rootSemitone = noteToSemitone(root);
  const preferFlats = keyUsesFlats(root);

  const notes = intervals.map(interval =>
    semitoneToNote(rootSemitone + interval, preferFlats)
  );

  return {
    root,
    quality,
    notes,
    romanNumeral,
    function: chordFunction,
  };
}

// Get all diatonic chords for a key
export function getScaleChords(key: Key): ScaleChords[] {
  const scale = generateScale(key.root, key.mode === 'major' ? 'major' : 'natural-minor');
  const qualities = key.mode === 'major' ? MAJOR_SCALE_CHORD_QUALITIES : MINOR_SCALE_CHORD_QUALITIES;
  const romanNumerals = key.mode === 'major' ? ROMAN_NUMERALS_MAJOR : ROMAN_NUMERALS_MINOR;

  return scale.notes.map((note, index) => ({
    degree: index + 1,
    chord: generateChord(
      note,
      qualities[index] as ChordQuality,
      romanNumerals[index],
      CHORD_FUNCTIONS[index]
    ),
  }));
}

// Get related keys
export function getRelatedKeys(key: Key): RelatedKeys {
  const rootSemitone = noteToSemitone(key.root);
  const preferFlats = keyUsesFlats(key.root);

  if (key.mode === 'major') {
    // Relative minor is 3 semitones down (or 9 up)
    const relativeMinorRoot = semitoneToNote(rootSemitone - 3, preferFlats);
    // Dominant is 7 semitones up (V)
    const dominantRoot = semitoneToNote(rootSemitone + 7, preferFlats);
    // Subdominant is 5 semitones up (IV)
    const subdominantRoot = semitoneToNote(rootSemitone + 5, preferFlats);
    // Parallel minor
    const parallelRoot = key.root;

    return {
      relative: createKey(relativeMinorRoot, 'minor'),
      dominant: createKey(dominantRoot, 'major'),
      subdominant: createKey(subdominantRoot, 'major'),
      parallel: createKey(parallelRoot, 'minor'),
    };
  } else {
    // Relative major is 3 semitones up
    const relativeMajorRoot = semitoneToNote(rootSemitone + 3, preferFlats);
    // Dominant minor is 7 semitones up
    const dominantRoot = semitoneToNote(rootSemitone + 7, preferFlats);
    // Subdominant minor is 5 semitones up
    const subdominantRoot = semitoneToNote(rootSemitone + 5, preferFlats);
    // Parallel major
    const parallelRoot = key.root;

    return {
      relative: createKey(relativeMajorRoot, 'major'),
      dominant: createKey(dominantRoot, 'minor'),
      subdominant: createKey(subdominantRoot, 'minor'),
      parallel: createKey(parallelRoot, 'major'),
    };
  }
}

// Get circle of fifths position for a key
export function getCirclePosition(key: Key): number {
  const positions = CIRCLE_OF_FIFTHS;
  for (let i = 0; i < positions.length; i++) {
    const pos = positions[i];
    if (key.mode === 'major' && (pos.major === key.root || noteToSemitone(pos.major) === noteToSemitone(key.root))) {
      return i;
    }
    if (key.mode === 'minor' && (pos.minor === key.root || noteToSemitone(pos.minor) === noteToSemitone(key.root))) {
      return i;
    }
  }
  return 0;
}

// Check if a note is in a scale
export function isNoteInScale(note: NoteName, scale: Scale): boolean {
  const noteSemitone = noteToSemitone(note);
  return scale.notes.some(scaleNote => noteToSemitone(scaleNote) === noteSemitone);
}

// Get the scale degree of a note (1-7, or 0 if not in scale)
export function getScaleDegree(note: NoteName, scale: Scale): number {
  const noteSemitone = noteToSemitone(note);
  const index = scale.notes.findIndex(scaleNote => noteToSemitone(scaleNote) === noteSemitone);
  return index >= 0 ? index + 1 : 0;
}

// Get chord quality display name
export function getChordQualityName(quality: ChordQuality): string {
  const names: Record<ChordQuality, string> = {
    major: '大三和弦',
    minor: '小三和弦',
    diminished: '减三和弦',
    augmented: '增三和弦',
    dominant7: '属七和弦',
    major7: '大七和弦',
    minor7: '小七和弦',
  };
  return names[quality];
}

// Get chord function display name
export function getChordFunctionName(func: 'tonic' | 'subdominant' | 'dominant'): string {
  const names = {
    tonic: '主功能',
    subdominant: '下属功能',
    dominant: '属功能',
  };
  return names[func];
}

// Convert note to Tone.js format (e.g., "C4", "F#3")
export function noteToToneFormat(note: NoteName, octave: number = 4): string {
  return `${note}${octave}`;
}

// Get all notes for a piano keyboard range
export function getPianoNotes(startOctave: number = 3, numOctaves: number = 2): { note: NoteName; octave: number; isBlack: boolean }[] {
  const notes: { note: NoteName; octave: number; isBlack: boolean }[] = [];
  const whiteNotes: NoteName[] = ['C', 'D', 'E', 'F', 'G', 'A', 'B'];
  const blackNotes: NoteName[] = ['C#', 'D#', 'F#', 'G#', 'A#'];

  for (let octave = startOctave; octave < startOctave + numOctaves; octave++) {
    for (const note of whiteNotes) {
      notes.push({ note, octave, isBlack: false });
    }
    for (const note of blackNotes) {
      notes.push({ note, octave, isBlack: true });
    }
  }
  // Add the final C
  notes.push({ note: 'C', octave: startOctave + numOctaves, isBlack: false });

  return notes;
}

// Get key signature description
export function getKeySignature(key: Key): string {
  const position = CIRCLE_OF_FIFTHS[getCirclePosition(key)];
  if (position.sharps > 0) {
    return `${position.sharps}个升号`;
  } else if (position.flats > 0) {
    return `${position.flats}个降号`;
  }
  return '无升降号';
}
