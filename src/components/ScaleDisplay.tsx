import React, { useState } from 'react';
import { Key, Scale, ScaleType } from '../types/music';
import { generateScale, getSolfege } from '../utils/musicTheory';
import './ScaleDisplay.css';

interface ScaleDisplayProps {
  selectedKey: Key;
  onPlayScale: (scale: Scale) => void;
}

const SCALE_TYPES: { type: ScaleType; label: string }[] = [
  { type: 'major', label: '大调音阶' },
  { type: 'natural-minor', label: '自然小调' },
  { type: 'harmonic-minor', label: '和声小调' },
  { type: 'melodic-minor', label: '旋律小调' },
];

export const ScaleDisplay: React.FC<ScaleDisplayProps> = ({ selectedKey, onPlayScale }) => {
  const [selectedScaleType, setSelectedScaleType] = useState<ScaleType>(
    selectedKey.mode === 'major' ? 'major' : 'natural-minor'
  );

  const scale = generateScale(selectedKey.root, selectedScaleType);

  // Update selected scale type when key mode changes
  React.useEffect(() => {
    if (selectedKey.mode === 'major') {
      setSelectedScaleType('major');
    } else if (selectedScaleType === 'major') {
      setSelectedScaleType('natural-minor');
    }
  }, [selectedKey.mode, selectedScaleType]);

  const availableScales = selectedKey.mode === 'major'
    ? SCALE_TYPES.filter(s => s.type === 'major')
    : SCALE_TYPES.filter(s => s.type !== 'major');

  return (
    <div className="scale-display">
      <h2>音阶 Scales</h2>

      <div className="scale-type-selector">
        {availableScales.map(({ type, label }) => (
          <button
            key={type}
            className={`scale-type-btn ${selectedScaleType === type ? 'active' : ''}`}
            onClick={() => setSelectedScaleType(type)}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="scale-info">
        <h3>{scale.name}</h3>
        <div className="scale-notes">
          {scale.notes.map((note, index) => (
            <div key={index} className={`scale-note ${index === 0 ? 'root' : ''}`}>
              <span className="note-name">{note}</span>
              <span className="solfege">{getSolfege(index, selectedKey.mode)}</span>
              <span className="degree">{index + 1}</span>
            </div>
          ))}
          <div className="scale-note root octave">
            <span className="note-name">{scale.notes[0]}</span>
            <span className="solfege">{getSolfege(0, selectedKey.mode)}</span>
            <span className="degree">8</span>
          </div>
        </div>
      </div>

      <div className="scale-intervals">
        <h4>音程结构 Intervals</h4>
        <div className="interval-display">
          {scale.notes.map((_, index) => {
            if (index === scale.notes.length - 1) return null;
            const interval = scale.intervals[index + 1] - scale.intervals[index];
            const intervalName = interval === 2 ? '全' : interval === 1 ? '半' : interval === 3 ? '增二' : `${interval}`;
            return (
              <span key={index} className={`interval ${interval === 1 ? 'half' : interval === 3 ? 'augmented' : 'whole'}`}>
                {intervalName}
              </span>
            );
          })}
          <span className="interval half">半</span>
        </div>
      </div>

      <button className="play-scale-btn" onClick={() => onPlayScale(scale)}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
          <path d="M8 5v14l11-7z"/>
        </svg>
        播放音阶 Play Scale
      </button>
    </div>
  );
};
