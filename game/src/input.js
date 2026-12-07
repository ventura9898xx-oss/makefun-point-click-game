function contains(rect, x, y) {
  return x >= rect.x && x <= rect.x + rect.w && y >= rect.y && y <= rect.y + rect.h;
}

function bindInput(canvas, getWorld, restart, pointer) {
  let keyboardTarget = false;
  function locate(event) {
    const rect = canvas.getBoundingClientRect();
    pointer.x = (event.clientX - rect.left) * WIDTH / rect.width;
    pointer.y = (event.clientY - rect.top) * HEIGHT / rect.height;
    const world = getWorld();
    pointer.hotspot = world.phase === 'play'
      ? HOTSPOTS.findIndex(area => contains(area, pointer.x, pointer.y))
      : -1;
    pointer.slot = SLOTS.findIndex(area => contains(area, pointer.x, pointer.y));
    pointer.dialogue = contains(DIALOGUE, pointer.x, pointer.y);
    pointer.restart = contains(RESTART, pointer.x, pointer.y);
    canvas.style.cursor = (world.phase === 'end' ? pointer.restart :
      pointer.hotspot >= 0 || (world.phase === 'play' && world.inventory[pointer.slot]) ||
      (pointer.dialogue && world.line)) ? 'pointer' : 'default';
  }

  canvas.addEventListener('pointermove', locate);
  canvas.addEventListener('pointerleave', () => {
    pointer.hotspot = -1;
    pointer.restart = false;
    canvas.style.cursor = 'default';
  });

  canvas.addEventListener('click', event => {
    locate(event);
    const world = getWorld();
    keyboardTarget = false;
    canvas.focus({ preventScroll: true });
    if (world.phase === 'end') {
      if (pointer.restart) restart();
      return;
    }
    if (pointer.hotspot >= 0) useHotspot(world, pointer.hotspot, performance.now());
    else if (pointer.slot >= 0) selectItem(world, pointer.slot);
    else if (pointer.dialogue && world.line) advanceDialogue(world);
    locate(event);
  });

  window.addEventListener('keydown', event => {
    const world = getWorld();
    const { key } = event;
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (key === 'Escape') {
      say(world, '');
      return;
    }
    if (key === 'Enter' || key === ' ') {
      event.preventDefault();
      if (event.repeat) return;
      if (world.phase === 'end') {
        keyboardTarget = false;
        restart();
      } else if (key === 'Enter' && world.line && !keyboardTarget) {
        advanceDialogue(world);
      } else if (world.focus >= 0) {
        keyboardTarget = false;
        useHotspot(world, world.focus, performance.now());
      }
      return;
    }
    if (!['Tab', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(key)) return;
    event.preventDefault();
    if (world.phase !== 'play') return;
    const backward = event.shiftKey && key === 'Tab' || key === 'ArrowLeft' || key === 'ArrowUp';
    const count = HOTSPOTS.length;
    const from = world.focus < 0 && backward ? 0 : world.focus;
    world.focus = (from + (backward ? -1 : 1) + count) % count;
    keyboardTarget = true;
    pointer.hotspot = -1;
  });
}
