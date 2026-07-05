import { useEffect, useRef, useState } from 'react';
import NumberPad from './NumberPad.jsx';
import { genNumbers } from '../lib/levels.js';
import { flashBeep, countBeep, goBeep, correctSound, wrongSound } from '../lib/audio.js';

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/**
 * 1問ぶんのフラッシュ暗算ラウンド。
 * カウントダウン → 数字のフラッシュ表示 → 解答入力 → 正誤表示。
 * props:
 *   digits, count, seconds : 出題条件
 *   sound   : 効果音 ON/OFF
 *   autoStart : マウント直後に自動でスタートするか
 *   onDone(result) : 解答確定時に { correct, expected, answer, nums } を返す
 */
export default function FlashRound({ digits, count, seconds, sound, autoStart = false, onDone }) {
  const [phase, setPhase] = useState('idle'); // idle | count | flash | input | result
  const [display, setDisplay] = useState('');
  const [input, setInput] = useState('');
  const [result, setResult] = useState(null);
  const alive = useRef(true);
  const numsRef = useRef([]);
  const phaseRef = useRef(phase);
  phaseRef.current = phase;

  useEffect(() => {
    alive.current = true;
    return () => { alive.current = false; };
  }, []);

  async function start() {
    setInput('');
    setResult(null);
    setPhase('count');
    for (let c = 3; c > 0; c--) {
      if (!alive.current) return;
      setDisplay(String(c));
      if (sound) countBeep();
      await sleep(620);
    }
    if (!alive.current) return;
    if (sound) goBeep();

    const nums = genNumbers(digits, count);
    numsRef.current = nums;
    setPhase('flash');

    const slot = (seconds * 1000) / count;
    const show = Math.max(slot * 0.62, 80);
    const blank = Math.max(slot * 0.38, 45);

    for (const n of nums) {
      if (!alive.current) return;
      setDisplay(String(n));
      if (sound) flashBeep();
      await sleep(show);
      if (!alive.current) return;
      setDisplay('');
      await sleep(blank);
    }
    if (!alive.current) return;
    setPhase('input');
  }

  function submit() {
    if (phaseRef.current !== 'input') return;
    setInput((cur) => {
      if (cur === '') return cur;
      const expected = numsRef.current.reduce((a, b) => a + b, 0);
      const answer = parseInt(cur, 10);
      const correct = answer === expected;
      if (sound) (correct ? correctSound() : wrongSound());
      const res = { correct, expected, answer, nums: numsRef.current };
      setResult(res);
      setPhase('result');
      if (onDone) onDone(res);
      return cur;
    });
  }

  function pressKey(k) {
    if (phaseRef.current !== 'input') return;
    if (k === 'C') setInput('');
    else if (k === '⌫') setInput((s) => s.slice(0, -1));
    else if (k === '⏎') submit();
    else setInput((s) => (s.length < 7 ? s + k : s));
  }

  // テンキー / キーボード入力対応
  useEffect(() => {
    function onKey(e) {
      if (phaseRef.current !== 'input') return;
      if (/^[0-9]$/.test(e.key)) pressKey(e.key);
      else if (e.key === 'Backspace') { e.preventDefault(); pressKey('⌫'); }
      else if (e.key === 'Enter') pressKey('⏎');
      else if (e.key === 'Escape') pressKey('C');
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (autoStart) start();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="round">
      <div className={`stage phase-${phase}`}>
        <div className="stage-beads" aria-hidden="true">
          <i /><i /><i /><i /><i />
        </div>

        {phase === 'idle' && (
          <button className="btn primary big" onClick={start}>スタート</button>
        )}

        {phase === 'count' && <span className="stage-count">{display}</span>}

        {phase === 'flash' && (
          <span key={display + Math.random()} className="stage-num">{display}</span>
        )}

        {phase === 'input' && (
          <div className="answer-box">
            <div className="answer-label">合計は？</div>
            <div className="answer-value">{input || '\u00A0'}</div>
          </div>
        )}

        {phase === 'result' && result && (
          <div className={`verdict ${result.correct ? 'ok' : 'ng'}`}>
            <div className="verdict-mark">{result.correct ? '○ 正解' : '× 不正解'}</div>
            <div className="verdict-detail">{result.nums.join(' + ')} = <strong>{result.expected}</strong></div>
            {!result.correct && <div className="verdict-detail">あなたの答え: {result.answer}</div>}
          </div>
        )}
      </div>

      {phase === 'input' && (
        <NumberPad onKey={pressKey} onSubmit={submit} disabled={input === ''} />
      )}
    </div>
  );
}
