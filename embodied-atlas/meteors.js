(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const skies = '.projector, .film-section, .dossier-cover, .method-drawing, .masthead:not(.cover-header), .site-footer';
  const between = (min, max) => min + Math.random() * (max - min);
  let timer, meteor;

  function shoot() {
    if (document.documentElement.classList.contains('sky-paused') || document.querySelector('dialog[open]')) return;
    // Choose a single patch of sky that the reader can currently see.
    let host, bounds, height = 0, area = 0;
    for (const sky of document.querySelectorAll(skies)) {
      const box = sky.getBoundingClientRect();
      const visible = Math.min(innerHeight, box.bottom) - Math.max(0, box.top);
      if (visible < 40 || visible * box.width <= area) continue;
      host = sky; bounds = box; height = visible; area = visible * box.width;
    }
    if (!host) return;

    const cover = host.matches('.projector') && bounds.top >= -10;
    const phone = bounds.width <= 740;
    const angle = (cover ? between(9, 14) : between(13, 23)) * Math.PI / 180;
    const travel = Math.min(between(310, 450), bounds.width * .47, height * 1.8);
    const dx = travel * Math.cos(angle), dy = travel * Math.sin(angle);
    const tail = Math.min(between(115, 175), travel * .72);
    meteor = document.createElement('span');
    meteor.className = 'sky-meteor';
    meteor.setAttribute('aria-hidden', 'true');
    const style = meteor.style;
    style.width = tail + 'px';
    // Above the title on a wide cover; above and to its right on a narrow cover.
    const head = bounds.width * (phone ? between(.45, .50) : between(.15, .26));
    style.left = (cover ? head - tail : (bounds.width - dx - tail) * between(.08, .92)) + 'px';
    style.top = (cover ? between(8, Math.max(12, Math.min(48, height * .07))) :
      Math.max(0, -bounds.top) + (height - dy) * between(.14, .55)) + 'px';
    style.setProperty('--angle', angle + 'rad');
    style.setProperty('--dx', dx + 'px');
    style.setProperty('--dy', dy + 'px');
    const streak = meteor;
    const remove = () => streak.remove();
    streak.addEventListener('animationend', remove, {once:true});
    streak.addEventListener('animationcancel', remove, {once:true});
    host.append(streak);
  }

  function schedule(first) {
    if (document.hidden || reduced.matches) return;
    timer = setTimeout(() => { shoot(); schedule(false); }, first ? between(900, 1500) : between(9000, 17000));
  }
  function restart() {
    clearTimeout(timer);
    meteor?.remove();
    schedule(true);
  }
  document.addEventListener('visibilitychange', restart);
  reduced.addEventListener('change', restart);
  schedule(true);
})();
