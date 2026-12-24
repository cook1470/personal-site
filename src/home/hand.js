/* 手寫字：每個字稍微歪一點。同一個字每次都歪一樣，英文整個單字和標點前面不拆行 */
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const LATIN = '\u2000';
export const hand = (t, k = 1) => {
  let h = 7;
  const one = c => {
    h = (h * 31 + c.codePointAt(0) * 17) >>> 0;
    const r = n => ((h >>> n) % 100 / 50 - 1) * k, lat = c < LATIN;
    return `<i style="transform:translateY(${(r(3) * (lat ? .018 : .035)).toFixed(3)}em) rotate(${(r(9) * (lat ? 2 : 3.2)).toFixed(1)}deg) scale(${(1 + r(15) * (lat ? .03 : .05)).toFixed(3)})">${esc(c)}</i>`;
  };
  return String(t).split(/([\u0021-\u024f]+|[^\s][、。，！？：；」』）]+)/)
    .map(p => /^[\u0021-\u024f]|[、。，！？：；」』）]$/.test(p) ? `<u>${[...p].map(one).join('')}</u>` : [...p].map(c => c === ' ' ? ' ' : one(c)).join('')).join('');
};
/* 有多寬：字級照這個算，再長也塞得下；太長就分兩行 */
export const wide = t => { const n = [...t].reduce((a, c) => a + (c < LATIN ? .58 : 1.03), 0); return Math.max(4, n > 11 ? n / 2 + 1 : n).toFixed(2); };
