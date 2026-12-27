/* 手寫字：每個字稍微歪一點。同一個字每次都歪一樣，英文整個單字和標點前面不拆行。
   英文和日文可以用 | 標出能換行的地方：兩個 | 中間的字不會被拆開。太長的標題（br）就直接在 | 換行，底線才會跟字一樣寬 */
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const LATIN = '\u2000';
export const plain = t => String(t).replaceAll('|', '');
export const hand = (t, k = 1, br = false) => {
  let h = 7;
  const one = c => {
    h = (h * 31 + c.codePointAt(0) * 17) >>> 0;
    const r = n => ((h >>> n) % 100 / 50 - 1) * k, lat = c < LATIN;
    return `<i style="transform:translateY(${(r(3) * (lat ? .018 : .035)).toFixed(3)}em) rotate(${(r(9) * (lat ? 2 : 3.2)).toFixed(1)}deg) scale(${(1 + r(15) * (lat ? .03 : .05)).toFixed(3)})">${esc(c)}</i>`;
  };
  t = String(t);
  if (t.includes('|')) return t.split('|').map(p => `<u>${[...p].map(c => c === ' ' ? ' ' : one(c)).join('')}</u>`).join(br ? '<br>' : '<wbr>');
  return t.split(/([\u0021-\u024f]+|[^\s][、。，！？：；」』）]+)/)
    .map(p => /^[\u0021-\u024f]|[、。，！？：；」』）]$/.test(p) ? `<u>${[...p].map(one).join('')}</u>` : [...p].map(c => c === ' ' ? ' ' : one(c)).join('')).join('');
};
/* 沒有歪的字（按鈕、文章標題、自我介紹）也認得 | */
export const soft = t => String(t).includes('|') ? t.split('|').map(p => `<u class="nb">${esc(p)}</u>`).join('<wbr>') : esc(t);
/* 有多寬：字級照這個算，再長也塞得下；太長就分兩行。英文和有 | 的，照真的會斷的地方算比較長的那一行 */
const em = t => [...plain(t)].reduce((a, c) => a + (c < LATIN ? .58 : 1.03), 0);
export const long = t => t.includes('|') && em(t) > 11;
export const wide = t => {
  const n = em(t), cut = t.includes('|') ? t.split('|') : [...t].every(c => c < LATIN) ? t.split(/(?<= )/) : null;
  if (n <= 11 || !cut || cut.length < 2) return Math.max(4, n > 11 ? n / 2 + 1 : n).toFixed(2);
  return Math.max(4, Math.min(...cut.slice(1).map((_, i) => Math.max(em(cut.slice(0, i + 1).join('').trimEnd()), em(cut.slice(i + 1).join('')))) ) + .5).toFixed(2);
};
