import { useState } from 'react';
import FlashRound from './FlashRound.jsx';
import { LEVELS, EXAM_QUESTIONS, PASS_LINE, describeLevel } from '../lib/levels.js';
import { passFanfare, wrongSound } from '../lib/audio.js';

/**
 * 試験モード: 挑戦中の級で10問出題。7問以上正解で合格し、次の級が解放される。
 */
export default function Exam({ unlockedIndex, sound, onRecord, onPass, onExit }) {
  const level = LEVELS[Math.min(unlockedIndex, LEVELS.length - 1)];
  const [started, setStarted] = useState(false);
  const [qIndex, setQIndex] = useState(0);       // 0-based
  const [results, setResults] = useState([]);     // boolean[]
  const [answered, setAnswered] = useState(false);
  const [finished, setFinished] = useState(false);

  const correct = results.filter(Boolean).length;

  function handleDone(res) {
    setResults((r) => [...r, res.correct]);
    setAnswered(true);
  }

  function next() {
    if (qIndex + 1 >= EXAM_QUESTIONS) {
      const total = results.length; // = EXAM_QUESTIONS
      const ok = results.filter(Boolean).length;
      const passed = ok >= PASS_LINE;
      onRecord({
        t: Date.now(),
        mode: 'exam',
        level: level.id,
        label: level.label,
        correct: ok,
        total,
        passed,
      });
      if (passed) {
        if (sound) passFanfare();
        onPass();
      } else if (sound) {
        wrongSound();
      }
      setFinished(true);
    } else {
      setQIndex((i) => i + 1);
      setAnswered(false);
    }
  }

  if (!started) {
    return (
      <section className="panel">
        <header className="panel-head">
          <h2>試験モード <span className="tag">{level.label}</span></h2>
          <p className="muted">{describeLevel(level)} ／ 全{EXAM_QUESTIONS}問中 {PASS_LINE}問以上の正解で合格。合格すると次の級が解放されます。</p>
        </header>
        <div className="exam-rules">
          <div className="rule"><span className="rule-num">{EXAM_QUESTIONS}</span><span>問出題</span></div>
          <div className="rule"><span className="rule-num">{PASS_LINE}</span><span>問で合格</span></div>
          <div className="rule"><span className="rule-num">{level.seconds.toFixed(1)}</span><span>秒 / 問</span></div>
        </div>
        <div className="panel-actions">
          <button className="btn primary big" onClick={() => setStarted(true)}>試験をはじめる</button>
          <button className="btn ghost" onClick={onExit}>ホームに戻る</button>
        </div>
      </section>
    );
  }

  if (finished) {
    const passed = correct >= PASS_LINE;
    return (
      <section className="panel">
        <header className="panel-head">
          <h2>試験結果 <span className="tag">{level.label}</span></h2>
        </header>
        <div className={`exam-result ${passed ? 'ok' : 'ng'}`}>
          <div className="exam-result-title">{passed ? '合格！' : '不合格'}</div>
          <div className="exam-result-score">{correct} / {EXAM_QUESTIONS} 問正解</div>
          <div className="dots">
            {results.map((r, i) => (
              <span key={i} className={`dot ${r ? 'ok' : 'ng'}`}>{r ? '○' : '×'}</span>
            ))}
          </div>
          <p className="muted">
            {passed
              ? unlockedIndex + 1 < LEVELS.length
                ? `おめでとうございます。次は ${LEVELS[unlockedIndex + 1].label} に挑戦できます。`
                : '全級制覇！十段合格、お見事です。'
              : 'あと少し。練習モードで鍛えて再挑戦しましょう。'}
          </p>
        </div>
        <div className="panel-actions">
          <button className="btn primary" onClick={onExit}>ホームに戻る</button>
        </div>
      </section>
    );
  }

  return (
    <section className="panel">
      <header className="panel-head row">
        <div>
          <h2>試験モード <span className="tag">{level.label}</span></h2>
          <p className="muted">{describeLevel(level)}</p>
        </div>
        <div className="exam-progress">
          第 <strong>{qIndex + 1}</strong> 問 / {EXAM_QUESTIONS}　　正解 {correct}
        </div>
      </header>

      <FlashRound
        key={qIndex}
        digits={level.digits}
        count={level.count}
        seconds={level.seconds}
        sound={sound}
        autoStart
        onDone={handleDone}
      />

      {answered && (
        <div className="panel-actions">
          <button className="btn primary" onClick={next}>
            {qIndex + 1 >= EXAM_QUESTIONS ? '結果を見る' : '次の問題へ'}
          </button>
        </div>
      )}
    </section>
  );
}
