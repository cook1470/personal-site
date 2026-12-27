/* 沒有這支程式也看得到全部內容：作品直接連到遊戲，大橫幅停在第一款 */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const save = !!(navigator.connection && navigator.connection.saveData);

/* 問候和年份 */
const h = new Date().getHours();
$('#hi').innerHTML = $('#hi-t').content.children[h >= 5 && h < 11 ? 0 : h >= 11 && h < 18 ? 1 : 2].innerHTML;
$('#year').textContent = new Date().getFullYear();

/* 選過語言就記住，下次直接打網址也是那個語言。中鍵開新分頁也算 */
for (const n of ['click', 'auxclick']) $('.lang').addEventListener(n, e => { const a = e.target.closest('[data-l]'); if (a) try { localStorage.setItem('cook-lang', a.dataset.l); } catch (x) {} });

/* 影片：輪到、而且看得到才下載。放得出來才蓋上去，不然就留著底下那張圖 */
const run = box => {
  if (!box || !box.dataset.h || calm || save) return;
  let v = $('video', box);
  if (!v) {
    v = document.createElement('video'); v.muted = v.loop = v.playsInline = true; v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.setAttribute('aria-hidden', 'true'); v.tabIndex = -1;
    v.addEventListener('playing', () => v.classList.add('ok'), { once: true });
    v.src = box.dataset.v && matchMedia('(max-aspect-ratio:4/5)').matches ? box.dataset.v : box.dataset.h;
    $('picture', box).after(v);
  }
  const p = v.play(); if (p) p.catch(() => {});
};
const rest = box => { const v = box && $('video', box); if (v) v.pause(); };

/* 大橫幅：12 秒換一張，自己點過就停在那一張 */
const top_ = $('#top'), fr = $$('.fr'), bill = $$('.bill'), ord = $$('.ord');
let now = 0, timer = 0, seen = true, auto = !calm;
const next = () => { clearTimeout(timer); if (auto && seen) timer = setTimeout(() => document.hidden ? next() : show(now + 1), 12000); };
const show = i => {
  i = (i + fr.length) % fr.length;
  if (i !== now) {
    rest($('.lay', fr[now])); now = i;
    fr.forEach((f, k) => f.classList.toggle('on', k === i));
    ord.forEach((o, k) => { o.classList.toggle('on', k === i); o.setAttribute('aria-pressed', k === i); });
    bill.forEach((b, k) => { b.hidden = k !== i; b.classList.toggle('in', k === i); });
  }
  if (seen) run($('.lay', fr[now])); next();
};
ord.forEach((o, i) => o.addEventListener('click', () => { auto = false; show(i); }));
/* 鍵盤停在橫幅裡的時候不要自己換掉 */
top_.addEventListener('focusin', e => { if (e.target.matches(':focus-visible')) { auto = false; clearTimeout(timer); } });
if (window.IntersectionObserver) new IntersectionObserver(e => { seen = e[0].isIntersecting; seen ? show(now) : (rest($('.lay', fr[now])), clearTimeout(timer)); }).observe(top_); else show(0);

/* 點作品：拿出那一張單子 */
const rc = $('#rc'), roll = $('#roll'); let from = null;
const rip = (d, done) => {
  if (!d.open || d.classList.contains('bye')) return; d.classList.add('bye');
  setTimeout(() => { d.close(); d.classList.remove('bye'); if (done) done(); }, calm ? 0 : 250);
};
const leave = (d, shut) => { d.addEventListener('cancel', e => { e.preventDefault(); shut(); }); d.addEventListener('click', e => { if (e.target === d) shut(); }); };
const shut = () => rip(rc, () => { if (from) from.classList.remove('gone'); roll.replaceChildren(); });
if (rc.showModal) $$('.card').forEach(c => c.addEventListener('click', e => {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return; e.preventDefault(); from = c;
  roll.replaceChildren($('#w' + c.dataset.w).content.cloneNode(true)); rc.showModal(); c.classList.add('gone'); run($('.ph', roll));
  $('[data-shut]', roll).addEventListener('click', () => setTimeout(shut, calm ? 0 : 130));
}));
leave(rc, shut);

/* 請喝珍奶：打開小單子自己選。沒有這支程式的時候，#pay 靠樣式打開 */
const pay = $('#pay');
if (pay && pay.showModal) {
  const bye = () => rip(pay); leave(pay, bye);
  $$('[href="#pay"]').forEach(a => a.addEventListener('click', e => { if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return; e.preventDefault(); pay.showModal(); }));
  $('[data-shut]', pay).addEventListener('click', e => { e.preventDefault(); setTimeout(bye, calm ? 0 : 130); });
  if (location.hash === '#pay') pay.showModal();
}

/* 按鈕：放開以後撕走一張。鍵盤按的時候也看得到壓下去 */
document.addEventListener('click', e => {
  const b = e.target.closest('.tk'); if (!b || calm) return;
  const f = $('b', b).cloneNode(true); f.className = 'fly'; f.setAttribute('aria-hidden', 'true'); b.append(f); setTimeout(() => f.remove(), 480);
});
document.addEventListener('keydown', e => {
  const b = e.target.closest && e.target.closest('.tk'); if (!b || (e.key !== 'Enter' && e.key !== ' ')) return;
  b.classList.add('dn'); setTimeout(() => b.classList.remove('dn'), 120);
});
