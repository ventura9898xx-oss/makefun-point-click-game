function stageShot(name) {
  const world = createWorld();
  if (name === 'play' || name === 'end') {
    useHotspot(world, 0, 0);
    useHotspot(world, 1, 0);
    if (name === 'play') world.focus = 2;
  }
  if (name === 'end') {
    useHotspot(world, 2, 0);
    updateWorld(world, BREW_TIME);
  }
  return world;
}
