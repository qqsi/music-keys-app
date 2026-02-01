import { NoteName, CircleOfFifthsPosition } from '../types/music';

// All 12 chromatic notes (using sharps)
export const CHROMATIC_NOTES: NoteName[] = [
  'C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'
];

// Note to semitone mapping
export const NOTE_TO_SEMITONE: Record<NoteName, number> = {
  'C': 0, 'C#': 1, 'Db': 1,
  'D': 2, 'D#': 3, 'Eb': 3,
  'E': 4, 'Cb': 11,
  'F': 5, 'F#': 6, 'Gb': 6,
  'G': 7, 'G#': 8, 'Ab': 8,
  'A': 9, 'A#': 10, 'Bb': 10,
  'B': 11
};

// Semitone to note (prefer sharps)
export const SEMITONE_TO_NOTE_SHARP: NoteName[] = [
  'C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'
];

// Semitone to note (prefer flats)
export const SEMITONE_TO_NOTE_FLAT: NoteName[] = [
  'C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'
];

// Intervals for different scales (in semitones from root)
export const SCALE_INTERVALS = {
  major: [0, 2, 4, 5, 7, 9, 11],           // 全全半全全全半
  'natural-minor': [0, 2, 3, 5, 7, 8, 10], // 全半全全半全全
  'harmonic-minor': [0, 2, 3, 5, 7, 8, 11], // 自然小调 + 升VII
  'melodic-minor': [0, 2, 3, 5, 7, 9, 11],  // 上行旋律小调
};

// Solfege names
export const SOLFEGE = ['do', 're', 'mi', 'fa', 'sol', 'la', 'si'];
export const SOLFEGE_MINOR = ['la', 'si', 'do', 're', 'mi', 'fa', 'sol'];

// Circle of fifths data
export const CIRCLE_OF_FIFTHS: CircleOfFifthsPosition[] = [
  { major: 'C', minor: 'A', angle: -90, sharps: 0, flats: 0 },
  { major: 'G', minor: 'E', angle: -60, sharps: 1, flats: 0 },
  { major: 'D', minor: 'B', angle: -30, sharps: 2, flats: 0 },
  { major: 'A', minor: 'F#', angle: 0, sharps: 3, flats: 0 },
  { major: 'E', minor: 'C#', angle: 30, sharps: 4, flats: 0 },
  { major: 'B', minor: 'G#', angle: 60, sharps: 5, flats: 0 },
  { major: 'F#', minor: 'D#', angle: 90, sharps: 6, flats: 0 },
  { major: 'Db', minor: 'Bb', angle: 120, sharps: 0, flats: 5 },
  { major: 'Ab', minor: 'F', angle: 150, sharps: 0, flats: 4 },
  { major: 'Eb', minor: 'C', angle: 180, sharps: 0, flats: 3 },
  { major: 'Bb', minor: 'G', angle: 210, sharps: 0, flats: 2 },
  { major: 'F', minor: 'D', angle: 240, sharps: 0, flats: 1 },
];

// Enharmonic equivalents
export const ENHARMONIC_EQUIVALENTS: Record<NoteName, NoteName> = {
  'C': 'C', 'C#': 'Db', 'Db': 'C#',
  'D': 'D', 'D#': 'Eb', 'Eb': 'D#',
  'E': 'E', 'Cb': 'B',
  'F': 'F', 'F#': 'Gb', 'Gb': 'F#',
  'G': 'G', 'G#': 'Ab', 'Ab': 'G#',
  'A': 'A', 'A#': 'Bb', 'Bb': 'A#',
  'B': 'B'
};

// Keys that prefer flats
export const FLAT_KEYS: NoteName[] = ['F', 'Bb', 'Eb', 'Ab', 'Db', 'Gb'];

// Major keys in circle of fifths order
export const MAJOR_KEYS: NoteName[] = ['C', 'G', 'D', 'A', 'E', 'B', 'F#', 'Db', 'Ab', 'Eb', 'Bb', 'F'];

// Minor keys in circle of fifths order
export const MINOR_KEYS: NoteName[] = ['A', 'E', 'B', 'F#', 'C#', 'G#', 'D#', 'Bb', 'F', 'C', 'G', 'D'];

// Chord quality intervals (from root)
export const CHORD_INTERVALS = {
  major: [0, 4, 7],
  minor: [0, 3, 7],
  diminished: [0, 3, 6],
  augmented: [0, 4, 8],
  dominant7: [0, 4, 7, 10],
  major7: [0, 4, 7, 11],
  minor7: [0, 3, 7, 10],
};

// Diatonic chord qualities for major scale
export const MAJOR_SCALE_CHORD_QUALITIES = [
  'major',      // I
  'minor',      // ii
  'minor',      // iii
  'major',      // IV
  'major',      // V
  'minor',      // vi
  'diminished', // vii°
] as const;

// Diatonic chord qualities for minor scale (natural)
export const MINOR_SCALE_CHORD_QUALITIES = [
  'minor',      // i
  'diminished', // ii°
  'major',      // III
  'minor',      // iv
  'minor',      // v (or major V in harmonic minor)
  'major',      // VI
  'major',      // VII (or diminished vii° in harmonic minor)
] as const;

// Roman numerals for chord degrees
export const ROMAN_NUMERALS_MAJOR = ['I', 'ii', 'iii', 'IV', 'V', 'vi', 'vii°'];
export const ROMAN_NUMERALS_MINOR = ['i', 'ii°', 'III', 'iv', 'v', 'VI', 'VII'];

// Chord functions
export const CHORD_FUNCTIONS: ('tonic' | 'subdominant' | 'dominant')[] = [
  'tonic',       // I/i
  'subdominant', // ii
  'tonic',       // iii/III
  'subdominant', // IV/iv
  'dominant',    // V
  'tonic',       // vi/VI
  'dominant',    // vii°/VII
];
