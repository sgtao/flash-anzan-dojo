const KEY = 'flash-anzan-dojo-v1';

const defaults = {
  theme: 'dark',       // 'dark' | 'light'
  sound: true,
  unlockedIndex: 0,    // 現在挑戦中の級（LEVELS のインデックス）。合格すると +1
  cleared: false,      // 十段まで合格したか
  history: [],         // { t, mode: 'practice'|'exam', level, label, correct, total, passed? }
};

export function loadState() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { ...defaults };
    return { ...defaults, ...JSON.parse(raw) };
  } catch {
    return { ...defaults };
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* プライベートモード等で保存できない場合は黙って続行 */
  }
}

export function clearState() {
  try {
    localStorage.removeItem(KEY);
  } catch {
    /* noop */
  }
}
