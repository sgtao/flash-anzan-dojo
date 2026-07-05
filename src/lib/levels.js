// フラッシュ暗算検定に準拠した級位テーブル（20級 → 1級 → 初段 → 十段）
// digits: 桁数 / count: 口数（表示する数の個数） / seconds: 全体の表示時間（秒）
export const LEVELS = [
  { id: 'k20', label: '20級', digits: 1, count: 3,  seconds: 5.0 },
  { id: 'k19', label: '19級', digits: 1, count: 4,  seconds: 5.0 },
  { id: 'k18', label: '18級', digits: 1, count: 5,  seconds: 5.0 },
  { id: 'k17', label: '17級', digits: 1, count: 5,  seconds: 4.0 },
  { id: 'k16', label: '16級', digits: 1, count: 6,  seconds: 4.5 },
  { id: 'k15', label: '15級', digits: 1, count: 7,  seconds: 4.5 },
  { id: 'k14', label: '14級', digits: 1, count: 8,  seconds: 4.5 },
  { id: 'k13', label: '13級', digits: 1, count: 9,  seconds: 4.5 },
  { id: 'k12', label: '12級', digits: 1, count: 10, seconds: 4.5 },
  { id: 'k11', label: '11級', digits: 1, count: 10, seconds: 4.0 },
  { id: 'k10', label: '10級', digits: 1, count: 10, seconds: 3.5 },
  { id: 'k9',  label: '9級',  digits: 1, count: 12, seconds: 4.0 },
  { id: 'k8',  label: '8級',  digits: 1, count: 15, seconds: 4.5 },
  { id: 'k7',  label: '7級',  digits: 2, count: 4,  seconds: 4.0 },
  { id: 'k6',  label: '6級',  digits: 2, count: 5,  seconds: 4.0 },
  { id: 'k5',  label: '5級',  digits: 2, count: 6,  seconds: 4.0 },
  { id: 'k4',  label: '4級',  digits: 2, count: 7,  seconds: 4.5 },
  { id: 'k3',  label: '3級',  digits: 2, count: 8,  seconds: 4.5 },
  { id: 'k2',  label: '2級',  digits: 2, count: 10, seconds: 5.0 },
  { id: 'k1',  label: '1級',  digits: 2, count: 12, seconds: 5.5 },
  { id: 'd1',  label: '初段', digits: 2, count: 15, seconds: 6.0 },
  { id: 'd2',  label: '二段', digits: 3, count: 5,  seconds: 4.5 },
  { id: 'd3',  label: '三段', digits: 3, count: 6,  seconds: 5.0 },
  { id: 'd4',  label: '四段', digits: 3, count: 7,  seconds: 5.0 },
  { id: 'd5',  label: '五段', digits: 3, count: 8,  seconds: 5.5 },
  { id: 'd6',  label: '六段', digits: 3, count: 10, seconds: 6.0 },
  { id: 'd7',  label: '七段', digits: 3, count: 12, seconds: 6.5 },
  { id: 'd8',  label: '八段', digits: 3, count: 15, seconds: 7.0 },
  { id: 'd9',  label: '九段', digits: 3, count: 15, seconds: 6.0 },
  { id: 'd10', label: '十段', digits: 3, count: 15, seconds: 5.0 },
];

// 試験モード: 10問中7問正解で合格（検定と同基準）
export const EXAM_QUESTIONS = 10;
export const PASS_LINE = 7;

export function levelById(id) {
  return LEVELS.find((l) => l.id === id) || null;
}

export function describeLevel(l) {
  return `${l.digits}桁 ${l.count}口 ${l.seconds.toFixed(1)}秒`;
}

// 指定桁数の乱数を count 個生成（1桁は 1〜9、2桁は 10〜99、3桁は 100〜999）
export function genNumbers(digits, count) {
  const min = digits === 1 ? 1 : 10 ** (digits - 1);
  const max = 10 ** digits - 1;
  return Array.from({ length: count }, () => min + Math.floor(Math.random() * (max - min + 1)));
}
