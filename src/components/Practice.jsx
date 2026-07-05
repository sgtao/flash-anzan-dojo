import { useState } from 'react';
import FlashRound from './FlashRound.jsx';
import { LEVELS, describeLevel } from '../lib/levels.js';

/**
 * 練習モード: 解放済みの級から自由に選んで反復練習。
 * 1問ごとに記録（mode: 'practice'）を残す。
 */
export default function Practice({ unlockedIndex, sound, onRecord, onExit }) {
  const [levelIndex, setLevelIndex] = useState(null);
  const [roundKey, setRoundKey] = useState(0);
  const [done, setDone] = useState(false);
  const [session, setSession] = useState({ correct: 0, total: 0 });

  const level = levelIndex != null ? LEVELS[levelIndex] : null;

  function handleDone(res) {
    setDone(true);
    setSession((s) => ({ correct: s.correct + (res.correct ? 1 : 0), total: s.total + 1 }));
    onRecord({
      t: Date.now(),
      mode: 'practice',
      level: level.id,
      label: level.label,
      correct: res.correct ? 1 : 0,
      total: 1,
    });
  }

  if (!level) {
    return (
      <section className="panel">
        <header className="panel-head">
          <h2>練習モード</h2>
          <p className="muted">解放済みの級から選んで練習できます。合格済みの級で腕を磨き、挑戦中の級に備えましょう。</p>
        </header>
        <div className="level-grid">
          {LEVELS.map((l, i) => {
            const locked = i > unlockedIndex;
            const current = i === unlockedIndex;
            return (
              <button
                key={l.id}
                className={`level-chip${locked ? ' locked' : ''}${current ? ' current' : ''}`}
                disabled={locked}
                onClick={() => { setLevelIndex(i); setDone(false); setSession({ correct: 0, total: 0 }); setRoundKey((k) => k + 1); }}
              >
                <span className="chip-label">{l.label}</span>
                <span className="chip-desc">{locked ? '未解放' : describeLevel(l)}</span>
              </button>
            );
          })}
        </div>
        <div className="panel-actions">
          <button className="btn ghost" onClick={onExit}>ホームに戻る</button>
        </div>
      </section>
    );
  }

  return (
    <section className="panel">
      <header className="panel-head row">
        <div>
          <h2>練習モード <span className="tag">{level.label}</span></h2>
          <p className="muted">{describeLevel(level)}</p>
        </div>
        {session.total > 0 && (
          <div className="session-score">
            このセッション <strong>{session.correct}</strong> / {session.total} 問正解
          </div>
        )}
      </header>

      <FlashRound
        key={roundKey}
        digits={level.digits}
        count={level.count}
        seconds={level.seconds}
        sound={sound}
        autoStart
        onDone={handleDone}
      />

      {done && (
        <div className="panel-actions">
          <button className="btn primary" onClick={() => { setDone(false); setRoundKey((k) => k + 1); }}>
            もう一問
          </button>
          <button className="btn ghost" onClick={() => setLevelIndex(null)}>級を変える</button>
          <button className="btn ghost" onClick={onExit}>ホームに戻る</button>
        </div>
      )}
    </section>
  );
}
