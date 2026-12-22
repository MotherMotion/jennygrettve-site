// Cursor words: the arrow leaves a word of a short text now and then as
// the mouse travels, and one on every click. The reading position is shared
// across pages for the visit, so the text can be read like a book.
(function () {
  var page = document.querySelector('.jg-page');
  if (!page) return;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');
  var words = (window.JG_TEXT || '').split(/\s+/).filter(Boolean);
  if (!words.length) return;
  var SLOTS = 6, slots = [], n = 0, last = null, travel = 0, nextAt = 500;
  for (var i = 0; i < SLOTS; i++) {
    var s = document.createElement('span');
    s.className = 'jg-word';
    s.setAttribute('aria-hidden', 'true');
    s.style.cssText = 'position:absolute;z-index:6;pointer-events:none;font-style:italic;font-size:13px;white-space:nowrap';
    page.appendChild(s);
    slots.push(s);
  }
  function nextWord() {
    var idx = 0;
    try { idx = parseInt(sessionStorage.getItem('jg-word-idx') || '0', 10) || 0; } catch (e) {}
    try { sessionStorage.setItem('jg-word-idx', String(idx + 1)); } catch (e) {}
    return words[idx % words.length];
  }
  function say(e) {
    if (reduce && reduce.matches) return;
    var r = page.getBoundingClientRect();
    var s = slots[n % SLOTS];
    s.textContent = nextWord();
    s.style.left = Math.round(e.clientX - r.left + 16) + 'px';
    s.style.top = Math.round(e.clientY - r.top + 20) + 'px';
    s.style.animationName = 'jgword' + (Math.floor(n / SLOTS) % 2);
    n++;
  }
  page.addEventListener('mousemove', function (e) {
    if (reduce && reduce.matches) return;
    if (last) travel += Math.hypot(e.clientX - last.x, e.clientY - last.y);
    last = { x: e.clientX, y: e.clientY };
    if (travel < nextAt) return;
    travel = 0;
    nextAt = 700 + Math.random() * 900;
    say(e);
  });
  page.addEventListener('click', function (e) {
    if (e.target.closest('a, button, video')) return;
    say(e);
  });
})();

// Sound toggle for film loops: they start silent (browsers only autoplay
// muted video) and the button turns the sound on or off.
document.querySelectorAll('.jg-sound').forEach(function (btn) {
  var v = btn.parentElement.querySelector('video');
  if (!v) return;
  btn.addEventListener('click', function () {
    v.muted = !v.muted;
    if (!v.muted) { v.volume = 1; v.play(); }
    btn.textContent = v.muted ? 'Sound on' : 'Sound off';
    btn.setAttribute('aria-pressed', String(!v.muted));
  });
});
