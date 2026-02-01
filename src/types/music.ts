export type NoteName = 'C' | 'C#' | 'Db' | 'D' | 'D#' | 'Eb' | 'E' | 'F' | 'F#' | 'Gb' | 'G' | 'G#' | 'Ab' | 'A' | 'A#' | 'Bb' | 'B' | 'Cb';

export type KeyMode = 'major' | 'minor';

export interface Key {
  root: NoteName;
  mode: KeyMode;
  displayName: string;
}

export interface Scale {
  notes: NoteName[];
  intervals: number[];
  name: string;
}

export type ChordQuality = 'major' | 'minor' | 'diminished' | 'augmented' | 'dominant7' | 'major7' | 'minor7';

export interface Chord {
  root: NoteName;
  quality: ChordQuality;
  notes: NoteName[];
  romanNumeral: string;
  function: 'tonic' | 'subdominant' | 'dominant';
}

export interface ScaleChords {
  degree: number;
  chord: Chord;
}

export interface RelatedKeys {
  relative: Key;      // 关系大/小调
  dominant: Key;      // 属调 (V级)
  subdominant: Key;   // 下属调 (IV级)
  parallel: Key;      // 同主音大/小调
}

export type ScaleType = 'major' | 'natural-minor' | 'harmonic-minor' | 'melodic-minor';

export interface CircleOfFifthsPosition {
  major: NoteName;
  minor: NoteName;
  angle: number;
  sharps: number;
  flats: number;
}
