import React from 'react';
import { Key, Chord, ScaleChords } from '../types/music';
import { getScaleChords, getChordQualityName, getChordFunctionName } from '../utils/musicTheory';
import './ChordTable.css';

interface ChordTableProps {
  selectedKey: Key;
  onPlayChord: (chord: Chord) => void;
  onPlayArpeggio: (chord: Chord) => void;
}

export const ChordTable: React.FC<ChordTableProps> = ({ selectedKey, onPlayChord, onPlayArpeggio }) => {
  const scaleChords: ScaleChords[] = getScaleChords(selectedKey);

  const getFunctionClass = (func: 'tonic' | 'subdominant' | 'dominant'): string => {
    return `function-badge ${func}`;
  };

  return (
    <div className="chord-table">
      <h2>调内和弦 Diatonic Chords</h2>

      <div className="chord-legend">
        <span className="legend-item tonic">主功能 Tonic</span>
        <span className="legend-item subdominant">下属功能 Subdominant</span>
        <span className="legend-item dominant">属功能 Dominant</span>
      </div>

      <div className="chords-container">
        {scaleChords.map(({ degree, chord }) => (
          <div key={degree} className={`chord-card ${chord.function}`}>
            <div className="chord-header">
              <span className="roman-numeral">{chord.romanNumeral}</span>
              <span className="chord-name">{chord.root}</span>
            </div>
            <div className="chord-details">
              <div className="chord-notes">
                {chord.notes.map((note, i) => (
                  <span key={i} className="chord-note">{note}</span>
                ))}
              </div>
              <div className="chord-quality">{getChordQualityName(chord.quality)}</div>
              <div className={getFunctionClass(chord.function)}>
                {getChordFunctionName(chord.function)}
              </div>
            </div>
            <div className="chord-actions">
              <button
                className="chord-btn play"
                onClick={() => onPlayChord(chord)}
                title="播放和弦"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M8 5v14l11-7z"/>
                </svg>
                柱式
              </button>
              <button
                className="chord-btn arpeggio"
                onClick={() => onPlayArpeggio(chord)}
                title="播放分解和弦"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-4 0h4"/>
                </svg>
                分解
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="chord-table-grid">
        <table>
          <thead>
            <tr>
              <th>级数</th>
              <th>根音</th>
              <th>和弦音</th>
              <th>类型</th>
              <th>功能</th>
            </tr>
          </thead>
          <tbody>
            {scaleChords.map(({ degree, chord }) => (
              <tr key={degree} className={chord.function}>
                <td className="roman">{chord.romanNumeral}</td>
                <td className="root">{chord.root}</td>
                <td className="notes">{chord.notes.join(' - ')}</td>
                <td className="quality">{getChordQualityName(chord.quality)}</td>
                <td className="function">{getChordFunctionName(chord.function)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
