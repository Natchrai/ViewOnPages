(function () {
  const world = document.getElementById('scene-world');
  const viewport = document.querySelector('.scene-perspective');
  const toggle = document.getElementById('motion-toggle');
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  let paused = preference.matches;
  let targetX = 0, targetY = 0, x = 0, y = 0, last = 0, frame = 0;
  function updateLabel() {
    toggle.textContent = paused ? '움직임 켜기' : '움직임 끄기';
    toggle.setAttribute('aria-pressed', String(paused));
  }
  function point(event) {
    if (paused || preference.matches || document.querySelector('dialog[open]')) return;
    const rect = viewport.getBoundingClientRect();
    targetX = Math.max(-1, Math.min(1, (event.clientX - rect.left) / rect.width * 2 - 1));
    targetY = Math.max(-1, Math.min(1, (event.clientY - rect.top) / rect.height * 2 - 1));
    wake();
  }
  function render(now) {
    frame = 0;
    const delta = Math.min((now - last) / 1000, .05); last = now;
    const blend = 1 - Math.exp(-7 * delta);
    const resting = paused || preference.matches;
    x += ((resting ? 0 : targetX) - x) * blend;
    y += ((resting ? 0 : targetY) - y) * blend;
    const travel = Math.min(innerWidth * .035, 44);
    // Integer CSS pixels and no perspective scaling keep the text and icons sharp.
    world.style.setProperty('--copy-x', Math.round(-x * travel * .38) + 'px');
    world.style.setProperty('--copy-y', Math.round(-y * 6) + 'px');
    world.style.setProperty('--orbs-x', Math.round(-x * travel * .65) + 'px');
    world.style.setProperty('--orbs-y', Math.round(-y * 9) + 'px');
    world.style.setProperty('--look-x', (-x * travel).toFixed(3) + 'px');
    world.style.setProperty('--look-y', (-y * Math.min(innerHeight * .025, 20)).toFixed(3) + 'px');
    viewport.style.setProperty('--view-x', (50 + x * 18).toFixed(3) + '%');
    viewport.style.setProperty('--view-y', (48 + y * 8).toFixed(3) + '%');
    if (!document.hidden && (Math.abs((resting ? 0 : targetX) - x) > .0001 || Math.abs((resting ? 0 : targetY) - y) > .0001)) frame = requestAnimationFrame(render);
  }
  function wake() { if (!frame && !document.hidden) { last = performance.now(); frame = requestAnimationFrame(render); } }
  document.querySelector('.hero').addEventListener('pointermove', point, {passive:true});
  document.querySelector('.hero').addEventListener('pointerleave', () => { targetX = targetY = 0; wake(); });
  toggle.addEventListener('click', () => { paused = !paused; targetX = targetY = 0; updateLabel(); wake(); });
  preference.addEventListener('change', () => { paused = preference.matches; targetX = targetY = 0; updateLabel(); wake(); });
  document.addEventListener('visibilitychange', () => { if (!document.hidden) wake(); });
  // Keep the logo local; file:// and static preview roots may list directories.
  document.querySelector('.brand').addEventListener('click', event => {
    event.preventDefault(); targetX = targetY = 0; wake();
    document.querySelectorAll('dialog[open]').forEach(dialog => dialog.close());
  });
  updateLabel(); wake();
})();
