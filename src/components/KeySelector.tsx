import React from 'react';
import { Key, KeyMode, NoteName } from '../types/music';
import { MAJOR_KEYS, MINOR_KEYS } from '../utils/constants';
import { createKey, getKeySignature } from '../utils/musicTheory';
import './KeySelector.css';

interface KeySelectorProps {
  selectedKey: Key;
  onKeyChange: (key: Key) => void;
}

export const KeySelector: React.FC<KeySelectorProps> = ({ selectedKey, onKeyChange }) => {
  const handleRootChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const root = e.target.value as NoteName;
    onKeyChange(createKey(root, selectedKey.mode));
  };

  const handleModeChange = (mode: KeyMode) => {
    onKeyChange(createKey(selectedKey.root, mode));
  };

  const keys = selectedKey.mode === 'major' ? MAJOR_KEYS : MINOR_KEYS;
  const signature = getKeySignature(selectedKey);

  return (
    <div className="key-selector">
      <h2>调性选择 Key Selection</h2>
      <div className="selector-controls">
        <div className="mode-toggle">
          <button
            className={`mode-btn ${selectedKey.mode === 'major' ? 'active' : ''}`}
            onClick={() => handleModeChange('major')}
          >
            大调 Major
          </button>
          <button
            className={`mode-btn ${selectedKey.mode === 'minor' ? 'active' : ''}`}
            onClick={() => handleModeChange('minor')}
          >
            小调 Minor
          </button>
        </div>
        <div className="key-dropdown">
          <select value={selectedKey.root} onChange={handleRootChange}>
            {keys.map((key) => (
              <option key={key} value={key}>
                {key} {selectedKey.mode === 'major' ? '大调' : '小调'}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="key-info">
        <span className="current-key">{selectedKey.displayName}</span>
        <span className="key-signature">{signature}</span>
      </div>
    </div>
  );
};
