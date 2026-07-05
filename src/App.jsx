import { useEffect, useState } from 'react';
import Home from './components/Home.jsx';
import Tutorial from './components/Tutorial.jsx';
import Practice from './components/Practice.jsx';
import Exam from './components/Exam.jsx';
import Stats from './components/Stats.jsx';
import { LEVELS } from './lib/levels.js';
import { loadState, saveState, clearState } from './lib/storage.js';

const MAX_HISTORY = 1000;

export default function App() {
  const [state, setState] = useState(loadState);
  const [screen, setScreen] = useState('home'); // home | tutorial | practice | exam | stats

  useEffect(() => { saveState(state); }, [state]);
  useEffect(() => { document.documentElement.dataset.theme = state.theme; }, [state.theme]);

  const record = (entry) =>
    setState((s) => ({ ...s, history: [...s.history.slice(-(MAX_HISTORY - 1)), entry] }));

  const pass = () =>
    setState((s) => {
      if (s.unlockedIndex + 1 >= LEVELS.length) return { ...s, cleared: true };
      return { ...s, unlockedIndex: s.unlockedIndex + 1 };
    });

  const reset = () => {
    clearState();
    setState(loadState());
    setScreen('home');
  };

  return (
    <div className="app">
      <header className="app-head">
        <button className="brand" onClick={() => setScreen('home')} aria-label="ホームに戻る">
          <span className="brand-mark">算</span>
          <span className="brand-text">
            <strong>フラッシュ暗算道場</strong>
            <small>FLASH ANZAN DOJO</small>
          </span>
        </button>
        <div className="head-tools">
          <button
            className={`icon-btn${state.sound ? ' on' : ''}`}
            onClick={() => setState((s) => ({ ...s, sound: !s.sound }))}
            title={state.sound ? '効果音: オン' : '効果音: オフ'}
            aria-label="効果音の切り替え"
          >
            {state.sound ? '♪' : '♪̸'}
          </button>
          <button
            className="icon-btn"
            onClick={() => setState((s) => ({ ...s, theme: s.theme === 'dark' ? 'light' : 'dark' }))}
            title={state.theme === 'dark' ? 'ライトテーマに切り替え' : 'ダークテーマに切り替え'}
            aria-label="テーマの切り替え"
          >
            {state.theme === 'dark' ? '☀' : '☾'}
          </button>
        </div>
      </header>

      <main className="app-main">
        {screen === 'home' && (
          <Home
            unlockedIndex={state.unlockedIndex}
            cleared={state.cleared}
            historyCount={state.history.length}
            go={setScreen}
          />
        )}
        {screen === 'tutorial' && <Tutorial sound={state.sound} onExit={() => setScreen('home')} />}
        {screen === 'practice' && (
          <Practice
            unlockedIndex={state.unlockedIndex}
            sound={state.sound}
            onRecord={record}
            onExit={() => setScreen('home')}
          />
        )}
        {screen === 'exam' && (
          <Exam
            unlockedIndex={state.unlockedIndex}
            sound={state.sound}
            onRecord={record}
            onPass={pass}
            onExit={() => setScreen('home')}
          />
        )}
        {screen === 'stats' && <Stats state={state} onReset={reset} onExit={() => setScreen('home')} />}
      </main>

      <footer className="app-foot">
        <small>記録はこの端末のブラウザに保存されます ・ 級の基準はフラッシュ暗算検定に準拠</small>
      </footer>
    </div>
  );
}
