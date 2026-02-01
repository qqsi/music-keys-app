import { useState } from 'react';
import { Key } from './types/music';
import { createKey, generateScale, getRelatedKeys } from './utils/musicTheory';
import { useAudio } from './hooks/useAudio';
import { KeySelector } from './components/KeySelector';
import { CircleOfFifths } from './components/CircleOfFifths';
import { PianoKeyboard } from './components/PianoKeyboard';
import { ScaleDisplay } from './components/ScaleDisplay';
import { ChordTable } from './components/ChordTable';
import { AudioPlayer } from './components/AudioPlayer';
import './App.css';

function App() {
  const [selectedKey, setSelectedKey] = useState<Key>(createKey('C', 'major'));
  const audio = useAudio();

  const scale = generateScale(
    selectedKey.root,
    selectedKey.mode === 'major' ? 'major' : 'natural-minor'
  );

  const relatedKeys = getRelatedKeys(selectedKey);

  return (
    <div className="app">
      <header className="app-header">
        <h1>🎵 音乐调性展示 Music Keys Explorer</h1>
        <p>探索音乐调性理论 - 五度圈、音阶、和弦</p>
      </header>

      <main className="app-main">
        <section className="section-key-selector">
          <KeySelector selectedKey={selectedKey} onKeyChange={setSelectedKey} />
        </section>

        <section className="section-related-keys">
          <div className="related-keys-panel">
            <h3>关系调 Related Keys</h3>
            <div className="related-keys-grid">
              <div className="related-key-item" onClick={() => setSelectedKey(relatedKeys.relative)}>
                <span className="related-label">关系{selectedKey.mode === 'major' ? '小' : '大'}调</span>
                <span className="related-value">{relatedKeys.relative.displayName}</span>
              </div>
              <div className="related-key-item" onClick={() => setSelectedKey(relatedKeys.dominant)}>
                <span className="related-label">属调 (V)</span>
                <span className="related-value">{relatedKeys.dominant.displayName}</span>
              </div>
              <div className="related-key-item" onClick={() => setSelectedKey(relatedKeys.subdominant)}>
                <span className="related-label">下属调 (IV)</span>
                <span className="related-value">{relatedKeys.subdominant.displayName}</span>
              </div>
              <div className="related-key-item" onClick={() => setSelectedKey(relatedKeys.parallel)}>
                <span className="related-label">同主音{selectedKey.mode === 'major' ? '小' : '大'}调</span>
                <span className="related-value">{relatedKeys.parallel.displayName}</span>
              </div>
            </div>
          </div>
        </section>

        <div className="two-column-layout">
          <section className="section-circle">
            <CircleOfFifths selectedKey={selectedKey} onKeyChange={setSelectedKey} />
          </section>

          <section className="section-scale">
            <ScaleDisplay selectedKey={selectedKey} onPlayScale={audio.playScaleUpDown} />
          </section>
        </div>

        <section className="section-piano">
          <PianoKeyboard
            scale={scale}
            onNotePlay={audio.playNote}
          />
        </section>

        <section className="section-chords">
          <ChordTable
            selectedKey={selectedKey}
            onPlayChord={audio.playChordObject}
            onPlayArpeggio={(chord) => audio.playArpeggio(chord.notes)}
          />
        </section>

        <section className="section-audio">
          <AudioPlayer
            selectedKey={selectedKey}
            isPlaying={audio.isPlaying}
            isReady={audio.isReady}
            onInit={audio.init}
            onPlayScaleUp={audio.playScaleAscending}
            onPlayScaleDown={audio.playScaleDescending}
            onPlayScaleUpDown={audio.playScaleUpDown}
            onPlayChordProgression={audio.playChordProgression}
            onStop={audio.stop}
          />
        </section>
      </main>

      <footer className="app-footer">
        <p>Music Keys Explorer - 音乐调性学习工具</p>
      </footer>
    </div>
  );
}

export default App;
