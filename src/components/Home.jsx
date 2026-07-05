import { LEVELS, describeLevel } from '../lib/levels.js';

export default function Home({ unlockedIndex, cleared, historyCount, go }) {
  const level = LEVELS[Math.min(unlockedIndex, LEVELS.length - 1)];
  const progressPct = Math.round(((cleared ? LEVELS.length : unlockedIndex) / LEVELS.length) * 100);
  const isNew = historyCount === 0;

  return (
    <section className="home">
      <div className="hero">
        <p className="hero-eyebrow">現在の挑戦</p>
        <h2 className="hero-level">{cleared ? '全級制覇' : level.label}</h2>
        <p className="hero-desc">{cleared ? '十段合格、お見事です。練習モードで記録を伸ばし続けましょう。' : describeLevel(level)}</p>
        <div className="progress-track" role="progressbar" aria-valuenow={progressPct} aria-valuemin="0" aria-valuemax="100">
          <div className="progress-fill" style={{ width: `${progressPct}%` }} />
        </div>
        <p className="progress-label">20級 〜 十段（全{LEVELS.length}段階）のうち {cleared ? LEVELS.length : unlockedIndex} 段階を合格</p>
      </div>

      <div className="mode-grid">
        <button className={`mode-card${isNew ? ' recommended' : ''}`} onClick={() => go('tutorial')}>
          <span className="mode-kanji">導</span>
          <span className="mode-name">チュートリアル</span>
          <span className="mode-desc">ルールを知り、ゆっくり体験する{isNew ? '（はじめての方はこちら）' : ''}</span>
        </button>
        <button className="mode-card" onClick={() => go('practice')}>
          <span className="mode-kanji">練</span>
          <span className="mode-name">練習モード</span>
          <span className="mode-desc">解放済みの級を自由に選んで反復練習</span>
        </button>
        <button className="mode-card" onClick={() => go('exam')}>
          <span className="mode-kanji">試</span>
          <span className="mode-name">試験モード</span>
          <span className="mode-desc">10問中7問正解で合格、次の級が解放</span>
        </button>
        <button className="mode-card" onClick={() => go('stats')}>
          <span className="mode-kanji">記</span>
          <span className="mode-name">成績</span>
          <span className="mode-desc">正答率グラフと試験履歴を確認</span>
        </button>
      </div>
    </section>
  );
}
