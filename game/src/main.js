const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d', { alpha: false });
const params = new URLSearchParams(location.search);
const shot = ['start', 'play', 'end'].includes(params.get('shot')) ? params.get('shot') : null;
const seed = Number(params.get('seed')) >>> 0 || 1;
const pointer = { x: 0, y: 0, hotspot: -1, slot: -1, restart: false };
const painter = createPainter(ctx, seed);
let world = shot ? stageShot(shot) : createWorld();

if (shot) {
  window.__shotReady = false;
  const paintShot = () => painter(world, pointer, 920);
  requestAnimationFrame(() => {
    paintShot();
    requestAnimationFrame(() => {
      paintShot();
      window.__shotReady = true;
    });
  });
} else {
  bindInput(canvas, () => world, () => {
    world = createWorld();
    pointer.hotspot = -1;
    pointer.restart = false;
    canvas.style.cursor = 'default';
  }, pointer);
  function frame(now) {
    updateWorld(world, now);
    painter(world, pointer, now);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
