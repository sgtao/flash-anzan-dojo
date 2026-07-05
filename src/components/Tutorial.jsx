import { useState } from 'react';
import FlashRound from './FlashRound.jsx';

/**
 * チュートリアル: ルール説明 → ゆっくりの体験ラウンド → モードの案内。
 */
export default function Tutorial({ sound, onExit }) {
  const [step, setStep] = useState(0);
  const [roundKey, setRoundKey] = useState(0);
  const [tried, setTried] = useState(false);

  return (
    <section className="panel">
      <header className="panel-head">
        <h2>チュートリアル</h2>
        <div className="steps">
          {['ルール', '体験', '進め方'].map((s, i) => (
            <span key={s} className={`step${i === step ? ' active' : ''}${i < step ? ' done' : ''}`}>{i + 1}. {s}</span>
          ))}
        </div>
      </header>

      {step === 0 && (
        <div className="tutorial-body">
          <h3>フラッシュ暗算とは</h3>
          <p>画面に数字が<strong>一瞬ずつ</strong>表示されます。表示された数字をすべて<strong>たし算</strong>して、最後に合計を答えます。</p>
          <div className="tutorial-example">
            <span className="ex-num">3</span>
            <span className="ex-arrow">→</span>
            <span className="ex-num">7</span>
            <span className="ex-arrow">→</span>
            <span className="ex-num">5</span>
            <span className="ex-arrow">→</span>
            <span className="ex-answer">合計 15 と解答</span>
          </div>
          <ul className="tutorial-list">
            <li>数字はメモできません。頭の中（そろばんのイメージ）で足していきます。</li>
            <li>級が上がると「桁数」「口数（数の個数）」が増え、表示時間が短くなります。</li>
            <li>解答はテンキー・キーボードのどちらでも入力できます。</li>
          </ul>
          <div className="panel-actions">
            <button className="btn primary" onClick={() => setStep(1)}>体験してみる</button>
            <button className="btn ghost" onClick={onExit}>ホームに戻る</button>
          </div>
        </div>
      )}

      {step === 1 && (
        <div className="tutorial-body">
          <h3>体験ラウンド（1桁 3口・ゆっくり）</h3>
          <p className="muted">本番よりかなりゆっくり表示します。数字を足して、合計を入力してみましょう。</p>
          <FlashRound
            key={roundKey}
            digits={1}
            count={3}
            seconds={7.5}
            sound={sound}
            onDone={() => setTried(true)}
          />
          <div className="panel-actions">
            {tried && (
              <button className="btn ghost" onClick={() => { setTried(false); setRoundKey((k) => k + 1); }}>
                もう一度体験する
              </button>
            )}
            <button className="btn primary" disabled={!tried} onClick={() => setStep(2)}>次へ</button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="tutorial-body">
          <h3>上達までの進め方</h3>
          <ul className="tutorial-list">
            <li><strong>練習モード</strong> — 解放済みの級を自由に選んで反復練習。成績はすべて記録されます。</li>
            <li><strong>試験モード</strong> — 挑戦中の級で10問出題。<strong>7問以上正解で合格</strong>し、次の級が解放されます。</li>
            <li><strong>成績</strong> — 正答率の推移グラフと試験の履歴を確認できます（この端末に保存）。</li>
          </ul>
          <p>まずは <strong>20級（1桁 3口 5秒）</strong> の試験から。焦らず一段ずつ、十段を目指しましょう。</p>
          <div className="panel-actions">
            <button className="btn primary" onClick={onExit}>はじめる</button>
          </div>
        </div>
      )}
    </section>
  );
}
