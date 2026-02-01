import React from 'react';
import { Key, Scale, Chord } from '../types/music';
import { generateScale, getScaleChords } from '../utils/musicTheory';
import './AudioPlayer.css';

interface AudioPlayerProps {
  selectedKey: Key;
  isPlaying: boolean;
  isReady: boolean;
  onInit: () => void;
  onPlayScaleUp: (scale: Scale) => void;
  onPlayScaleDown: (scale: Scale) => void;
  onPlayScaleUpDown: (scale: Scale) => void;
  onPlayChordProgression: (chords: Chord[]) => void;
  onStop: () => void;
}

export const AudioPlayer: React.FC<AudioPlayerProps> = ({
  selectedKey,
  isPlaying,
  isReady,
  onInit,
  onPlayScaleUp,
  onPlayScaleDown,
  onPlayScaleUpDown,
  onPlayChordProgression,
  onStop,
}) => {
  const scale = generateScale(selectedKey.root, selectedKey.mode === 'major' ? 'major' : 'natural-minor');
  const scaleChords = getScaleChords(selectedKey);

  // Common chord progressions
  const progressions = [
    { name: 'I-IV-V-I', degrees: [0, 3, 4, 0], label: '基本终止式' },
    { name: 'I-V-vi-IV', degrees: [0, 4, 5, 3], label: '流行和弦进行' },
    { name: 'ii-V-I', degrees: [1, 4, 0], label: '爵士终止式' },
    { name: 'I-vi-IV-V', degrees: [0, 5, 3, 4], label: '50年代进行' },
  ];

  const handlePlayProgression = (degrees: number[]) => {
    const chords = degrees.map(d => scaleChords[d].chord);
    onPlayChordProgression(chords);
  };

  if (!isReady) {
    return (
      <div className="audio-player">
        <h2>音频播放 Audio Player</h2>
        <div className="audio-init">
          <p>点击下方按钮启用音频功能</p>
          <button className="init-btn" onClick={onInit}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>
            </svg>
            启用音频 Enable Audio
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="audio-player">
      <h2>音频播放 Audio Player</h2>

      <div className="player-section">
        <h3>音阶播放 Scale Playback</h3>
        <div className="player-buttons">
          <button
            className={`player-btn ${isPlaying ? 'disabled' : ''}`}
            onClick={() => onPlayScaleUp(scale)}
            disabled={isPlaying}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M4 12l1.41 1.41L11 7.83V20h2V7.83l5.58 5.59L20 12l-8-8-8 8z"/>
            </svg>
            上行 Ascending
          </button>
          <button
            className={`player-btn ${isPlaying ? 'disabled' : ''}`}
            onClick={() => onPlayScaleDown(scale)}
            disabled={isPlaying}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20 12l-1.41-1.41L13 16.17V4h-2v12.17l-5.58-5.59L4 12l8 8 8-8z"/>
            </svg>
            下行 Descending
          </button>
          <button
            className={`player-btn ${isPlaying ? 'disabled' : ''}`}
            onClick={() => onPlayScaleUpDown(scale)}
            disabled={isPlaying}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 5.83L15.17 9l1.41-1.41L12 3 7.41 7.59 8.83 9 12 5.83zm0 12.34L8.83 15l-1.41 1.41L12 21l4.59-4.59L15.17 15 12 18.17z"/>
            </svg>
            上下行 Up & Down
          </button>
        </div>
      </div>

      <div className="player-section">
        <h3>和弦进行 Chord Progressions</h3>
        <div className="progression-buttons">
          {progressions.map((prog) => (
            <button
              key={prog.name}
              className={`progression-btn ${isPlaying ? 'disabled' : ''}`}
              onClick={() => handlePlayProgression(prog.degrees)}
              disabled={isPlaying}
            >
              <span className="prog-name">{prog.name}</span>
              <span className="prog-label">{prog.label}</span>
            </button>
          ))}
        </div>
      </div>

      {isPlaying && (
        <button className="stop-btn" onClick={onStop}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M6 6h12v12H6z"/>
          </svg>
          停止 Stop
        </button>
      )}
    </div>
  );
};
