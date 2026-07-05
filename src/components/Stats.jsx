import { useMemo } from 'react';
import { LEVELS } from '../lib/levels.js';

function dayKey(t) {
  const d = new Date(t);
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${m}-${day}`;
}

/** 日別正答率（直近14日ぶんのデータがある日）を集計 */
function dailyAccuracy(history) {
  const map = new Map();
  for (const h of history) {
    const k = dayKey(h.t);
    const cur = map.get(k) || { correct: 0, total: 0 };
    cur.correct += h.correct;
    cur.total += h.total;
    map.set(k, cur);
  }
  return [...map.entries()]
    .sort((a, b) => (a[0] < b[0] ? -1 : 1))
    .slice(-14)
    .map(([k, v]) => ({
      label: `${parseInt(k.slice(5, 7), 10)}/${parseInt(k.slice(8, 10), 10)}`,
      pct: Math.round((v.correct / v.total) * 100),
      total: v.total,
    }));
}

function AccuracyChart({ data }) {
  const W = 640; const H = 220;
  const padL = 44; const padR = 16; const padT = 16; const padB = 34;
  const iw = W - padL - padR; const ih = H - padT - padB;
  const n = data.length;
  const x = (i) => padL + (n === 1 ? iw / 2 : (i / (n - 1)) * iw);
  const y = (pct) => padT + (1 - pct / 100) * ih;
  const points = data.map((d, i) => `${x(i)},${y(d.pct)}`).join(' ');

  return (
    <svg className="chart" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="日別正答率の推移">
      {[0, 25, 50, 75, 100].map((g) => (
        <g key={g}>
          <line x1={padL} y1={y(g)} x2={W - padR} y2={y(g)} className="chart-grid" />
          <text x={padL - 8} y={y(g) + 4} textAnchor="end" className="chart-tick">{g}%</text>
        </g>
      ))}
      {n > 1 && <polyline points={points} className="chart-line" />}
      {data.map((d, i) => (
        <g key={i}>
          <circle cx={x(i)} cy={y(d.pct)} r="4.5" className="chart-dot">
            <title>{d.label}: {d.pct}%（{d.total}問）</title>
          </circle>
          <text x={x(i)} y={H - 12} textAnchor="middle" className="chart-tick">{d.label}</text>
        </g>
      ))}
    </svg>
  );
}

export default function Stats({ state, onReset, onExit }) {
  const { history, unlockedIndex, cleared } = state;
  const daily = useMemo(() => dailyAccuracy(history), [history]);
  const exams = useMemo(
    () => history.filter((h) => h.mode === 'exam').slice(-10).reverse(),
    [history],
  );
  const totals = useMemo(() => {
    const t = { correct: 0, total: 0 };
    for (const h of history) { t.correct += h.correct; t.total += h.total; }
    return t;
  }, [history]);

  const currentLabel = cleared ? '全級制覇' : LEVELS[unlockedIndex].label;

  return (
    <section className="panel">
      <header className="panel-head">
        <h2>成績</h2>
        <p className="muted">記録はこの端末のブラウザ（localStorage）に保存されています。</p>
      </header>

      <div className="stats-summary">
        <div className="stat"><span className="stat-num">{currentLabel}</span><span className="stat-label">{cleared ? '認定' : '挑戦中の級'}</span></div>
        <div className="stat"><span className="stat-num">{unlockedIndex}</span><span className="stat-label">合格した級</span></div>
        <div className="stat"><span className="stat-num">{totals.total}</span><span className="stat-label">解いた問題数</span></div>
        <div className="stat">
          <span className="stat-num">{totals.total ? Math.round((totals.correct / totals.total) * 100) : '–'}<small>%</small></span>
          <span className="stat-label">通算正答率</span>
        </div>
      </div>

      <h3 className="sub-head">正答率の推移（日別）</h3>
      {daily.length === 0
        ? <p className="muted empty">まだ記録がありません。練習モードか試験モードに挑戦すると、ここにグラフが表示されます。</p>
        : <AccuracyChart data={daily} />}

      <h3 className="sub-head">試験の履歴（直近10回）</h3>
      {exams.length === 0
        ? <p className="muted empty">試験の記録はまだありません。</p>
        : (
          <table className="exam-table">
            <thead>
              <tr><th>日時</th><th>級</th><th>成績</th><th>判定</th></tr>
            </thead>
            <tbody>
              {exams.map((e, i) => (
                <tr key={i}>
                  <td>{new Date(e.t).toLocaleString('ja-JP', { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</td>
                  <td>{e.label}</td>
                  <td>{e.correct} / {e.total}</td>
                  <td className={e.passed ? 'ok' : 'ng'}>{e.passed ? '合格' : '不合格'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

      <div className="panel-actions">
        <button className="btn ghost" onClick={onExit}>ホームに戻る</button>
        <button
          className="btn danger"
          onClick={() => {
            if (window.confirm('すべての記録と級の進捗を削除します。よろしいですか？')) onReset();
          }}
        >
          記録をリセット
        </button>
      </div>
    </section>
  );
}
