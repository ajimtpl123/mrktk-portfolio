/* About me: tiap kalimat memenuhi satu layar. Kata menyala saat di-scroll, objek jatuh, lalu ganti kalimat */
(function () {
  var sec = document.querySelector('.ab');
  if (!sec || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  sec.classList.add('live');
  var pin = sec.querySelector('.ab-pin');
  var pages = [].slice.call(sec.querySelectorAll('.ab-text'));
  var busy = false;

  function clamp(v) { return Math.min(1, Math.max(0, v)); }

  /* ukuran sama dengan section "Turning ideas"; dikecilkan hanya kalau kalimat terpanjang tidak muat */
  function fit() {
    sec.style.removeProperty('--ab-size');
    var size = parseFloat(getComputedStyle(pages[0]).fontSize);
    function over() { return pages.some(function (p) { return p.scrollHeight > p.clientHeight + 1; }); }
    while (size > 24 && over()) { size -= 2; sec.style.setProperty('--ab-size', size + 'px'); }
    draw();
  }

  function draw() {
    busy = false;
    var r = sec.getBoundingClientRect(), vh = window.innerHeight;
    var all = clamp((vh * 0.5 - r.top) / (r.height - vh * 0.5)) * pages.length;
    var now = Math.min(pages.length - 1, Math.floor(all));
    pages.forEach(function (page, n) {
      page.style.visibility = n === now ? 'visible' : 'hidden';
      if (n !== now) return;
      var p = all - n;
      var items = page.querySelectorAll('.ab-w, .ab-o');
      var lit = Math.round(clamp(p / 0.6) * items.length);
      [].forEach.call(items, function (el, i) {
        if (el.classList.contains('ab-w')) el.classList.toggle('on', i < lit);
        else el.style.opacity = i < lit ? 1 : 0.14;
      });
      [].forEach.call(page.querySelectorAll('.ab-o'), function (el, i) {
        var t = clamp((p - 0.76 - (i % 4) * 0.02) / 0.18);
        var drop = pin.clientHeight - el.offsetTop - el.offsetHeight - 12;
        el.style.transform = 'translateY(' + drop * t * t + 'px) rotate(' + (i % 2 ? 1 : -1) * (25 + i * 7) * t + 'deg)';
      });
    });
  }
  function ask() { if (!busy) { busy = true; requestAnimationFrame(draw); } }
  window.addEventListener('scroll', ask, { passive: true });
  window.addEventListener('resize', fit);
  window.addEventListener('load', fit);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
  fit();
})();
