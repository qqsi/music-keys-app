import { NoteName, Scale } from '../types/music';
import { getScaleDegree } from '../utils/musicTheory';
import './PianoKeyboard.css';

interface PianoKeyboardProps {
  scale: Scale;
  onNotePlay: (note: NoteName, octave: number) => void;
}

interface PianoKey {
  note: NoteName;
  octave: number;
  isBlack: boolean;
  position: number;
}

export const PianoKeyboard: React.FC<PianoKeyboardProps> = ({ scale, onNotePlay }) => {
  const startOctave = 4;
  const numOctaves = 2;

  // Generate piano keys for display
  const generateKeys = (): PianoKey[] => {
    const keys: PianoKey[] = [];
    const whiteNotes: NoteName[] = ['C', 'D', 'E', 'F', 'G', 'A', 'B'];
    let position = 0;

    for (let octave = startOctave; octave < startOctave + numOctaves; octave++) {
      for (const note of whiteNotes) {
        keys.push({ note, octave, isBlack: false, position });
        position++;
      }
    }
    // Add final C
    keys.push({ note: 'C', octave: startOctave + numOctaves, isBlack: false, position });

    return keys;
  };

  const generateBlackKeys = (): PianoKey[] => {
    const keys: PianoKey[] = [];
    const blackKeyPattern: { note: NoteName; offset: number }[] = [
      { note: 'C#', offset: 0.65 },
      { note: 'D#', offset: 1.65 },
      { note: 'F#', offset: 3.65 },
      { note: 'G#', offset: 4.65 },
      { note: 'A#', offset: 5.65 },
    ];

    for (let octave = startOctave; octave < startOctave + numOctaves; octave++) {
      const octaveOffset = (octave - startOctave) * 7;
      for (const { note, offset } of blackKeyPattern) {
        keys.push({
          note,
          octave,
          isBlack: true,
          position: octaveOffset + offset,
        });
      }
    }

    return keys;
  };

  const whiteKeys = generateKeys();
  const blackKeys = generateBlackKeys();

  const getKeyClass = (note: NoteName, isBlack: boolean): string => {
    const scaleDegree = getScaleDegree(note, scale);
    const classes = [isBlack ? 'piano-key black' : 'piano-key white'];

    if (scaleDegree > 0) {
      classes.push('in-scale');
      if (scaleDegree === 1) {
        classes.push('root');
      } else if (scaleDegree === 5) {
        classes.push('fifth');
      }
    }

    return classes.join(' ');
  };

  const getNoteName = (note: NoteName): string => {
    const scaleDegree = getScaleDegree(note, scale);
    if (scaleDegree === 1) return `${note} (主)`;
    if (scaleDegree === 5) return `${note} (属)`;
    return note;
  };

  const whiteKeyWidth = 100 / (numOctaves * 7 + 1);
  const blackKeyWidth = whiteKeyWidth * 0.6;

  return (
    <div className="piano-keyboard">
      <h2>钢琴键盘 Piano Keyboard</h2>
      <div className="keyboard-legend">
        <span className="legend-item root">主音 Root</span>
        <span className="legend-item fifth">属音 Fifth</span>
        <span className="legend-item in-scale">音阶内 In Scale</span>
      </div>
      <div className="keyboard-container">
        <div className="keys-wrapper">
          {/* White keys */}
          {whiteKeys.map((key, index) => (
            <div
              key={`white-${index}`}
              className={getKeyClass(key.note, false)}
              style={{ width: `${whiteKeyWidth}%` }}
              onClick={() => onNotePlay(key.note, key.octave)}
            >
              <span className="key-label">{getNoteName(key.note)}</span>
            </div>
          ))}
          {/* Black keys */}
          {blackKeys.map((key, index) => (
            <div
              key={`black-${index}`}
              className={getKeyClass(key.note, true)}
              style={{
                left: `${key.position * whiteKeyWidth + whiteKeyWidth * 0.7}%`,
                width: `${blackKeyWidth}%`,
              }}
              onClick={() => onNotePlay(key.note, key.octave)}
            >
              <span className="key-label">{key.note}</span>
            </div>
          ))}
        </div>
      </div>
      <p className="keyboard-hint">点击琴键播放音符</p>
    </div>
  );
};
