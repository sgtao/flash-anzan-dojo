const KEYS = ['7', '8', '9', '4', '5', '6', '1', '2', '3', 'C', '0', '⌫'];

export default function NumberPad({ onKey, onSubmit, disabled }) {
  return (
    <div className="pad-wrap">
      <div className="pad">
        {KEYS.map((k) => (
          <button
            key={k}
            type="button"
            className={`pad-key${k === 'C' || k === '⌫' ? ' fn' : ''}`}
            onClick={() => onKey(k)}
            aria-label={k === 'C' ? 'クリア' : k === '⌫' ? '1文字削除' : k}
          >
            {k}
          </button>
        ))}
      </div>
      <button type="button" className="btn primary pad-enter" onClick={onSubmit} disabled={disabled}>
        解答する ⏎
      </button>
      <p className="pad-hint">キーボード入力可: 数字 / Enter で解答 / Backspace で削除</p>
    </div>
  );
}
