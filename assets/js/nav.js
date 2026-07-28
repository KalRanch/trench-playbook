/* Sticky-nav scroll spy.
   Progressive enhancement only — every link is a plain in-page anchor, so the
   playbook stays fully usable with this file blocked, failed, or JS disabled.

   Deliberately scroll-position math rather than IntersectionObserver: an
   observer band leaves the highlight frozen whenever no section happens to
   sit inside it (notably over the hero), whereas "the last section whose top
   has passed the reading line" is always well defined. */
(function () {
  'use strict';

  /* Pure decision rule, kept free of the DOM so it can be tested directly.
     `tops` are document-space section offsets in document order.
     Returns the index of the active section, or -1 for none (over the hero).

     READING_LINE_GAP sits just below the sticky nav: whatever heading has
     scrolled above that line is what the reader is actually looking at. */
  var READING_LINE_GAP = 24;

  function pickActive(tops, scrollY, navH, atBottom) {
    if (!tops.length) return -1;
    // The final section can be too short to ever reach the line, so once the
    // page bottoms out it always wins.
    if (atBottom) return tops.length - 1;

    var line = scrollY + navH + READING_LINE_GAP;
    var found = -1;
    for (var i = 0; i < tops.length; i++) {
      if (tops[i] <= line) found = i;
      else break;
    }
    return found;
  }

  if (typeof document === 'undefined') return; // loaded for testing, not in a page

  var links = Array.prototype.slice.call(
    document.querySelectorAll('.nav__links a[href^="#"]')
  );
  if (!links.length) return;

  var strip = document.querySelector('.nav__links');
  var nav = document.querySelector('.nav');
  var entries = [];

  links.forEach(function (link) {
    var section = document.getElementById(decodeURIComponent(link.hash.slice(1)));
    if (section) entries.push({ link: link, section: section });
  });
  if (!entries.length) return;

  var currentIndex = null;

  function documentTop(el) {
    var y = 0;
    for (var node = el; node; node = node.offsetParent) y += node.offsetTop;
    return y;
  }

  function centerInStrip(link) {
    if (!strip || strip.scrollWidth <= strip.clientWidth) return;
    var target = link.offsetLeft - (strip.clientWidth - link.offsetWidth) / 2;
    var left = Math.max(0, Math.min(target, strip.scrollWidth - strip.clientWidth));
    if (strip.scrollTo) strip.scrollTo({ left: left, behavior: 'smooth' });
    else strip.scrollLeft = left;
  }

  function update() {
    var scrollY = window.pageYOffset || document.documentElement.scrollTop || 0;
    var docH = document.documentElement.scrollHeight;
    var atBottom = window.innerHeight + scrollY >= docH - 2;

    var tops = entries.map(function (e) { return documentTop(e.section); });
    var index = pickActive(tops, scrollY, nav ? nav.offsetHeight : 0, atBottom);

    if (index === currentIndex) return;
    currentIndex = index;

    links.forEach(function (l) { l.removeAttribute('aria-current'); });
    if (index < 0) return;
    entries[index].link.setAttribute('aria-current', 'true');
    centerInStrip(entries[index].link);
  }

  // rAF-throttled where available, but never dependent on it firing.
  var queued = false;
  function onScroll() {
    if (queued) return;
    queued = true;
    var run = function () { queued = false; update(); };
    if (typeof window.requestAnimationFrame === 'function') window.requestAnimationFrame(run);
    else setTimeout(run, 16);
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  window.addEventListener('hashchange', onScroll);
  update();
}());
