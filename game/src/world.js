const HOTSPOTS = [
  { name: 'Laci Meja', x: 539, y: 497, w: 210, h: 71, pin: [717, 524] },
  { name: 'Lemari Kopi', x: 949, y: 244, w: 204, h: 227, pin: [1117, 282] },
  { name: 'Teko Tembaga', x: 331, y: 356, w: 166, h: 111, pin: [472, 381] },
];
const ITEMS = [
  { name: 'Kunci Kecil', icon: 'key' },
  { name: 'Biji Kopi Senja', icon: 'beans' },
];

function createWorld() {
  return {
    inventory: [false, false],
    selectedItem: -1,
    focus: -1,
    line: OPENING,
    nextLine: '',
    phase: 'play',
    brewStarted: 0,
  };
}

function say(world, line, nextLine = '') {
  world.line = line;
  world.nextLine = nextLine;
}

function advanceDialogue(world) {
  say(world, world.nextLine);
}

function selectItem(world, index) {
  if (world.phase !== 'play' || !world.inventory[index]) return;
  world.selectedItem = world.selectedItem === index ? -1 : index;
}

function useHotspot(world, index, now) {
  if (world.phase !== 'play') return;
  world.focus = index;
  const item = world.selectedItem;
  world.selectedItem = -1;
  if (item >= 0 && index !== item + 1) {
    say(world, item === 0
      ? 'Kunci kecil itu untuk lemari kopi.'
      : 'Biji kopinya kita seduh di teko tembaga.');
    return;
  }
  switch (index) {
    case 0:
      if (world.inventory[0]) {
        say(world, 'Lacinya sudah kosong. Kunci kecilnya ada padamu.');
      } else {
        world.inventory[0] = true;
        say(world, 'Nah, Kunci Kecil! Coba lemari kanan. Aku selalu lupa menaruhnya.');
      }
      break;
    case 1:
      if (world.inventory[1]) {
        say(world, 'Biji Kopi Senja sudah kita ambil. Teko di atas kompor siap dipakai.');
      } else if (world.inventory[0]) {
        world.inventory[1] = true;
        say(world, 'Bawa bijinya ke teko. Biar aromanya memanggil kapten!',
          'Kalau kapalnya keburu pergi, kapten pasti putar balik demi kopi ini.');
      } else {
        say(world, 'Lemarinya terkunci. Coba cari kuncinya di laci meja.');
      }
      break;
    case 2:
      if (world.inventory[1]) {
        world.phase = 'brewing';
        world.brewStarted = now;
        say(world, 'Ssst, dengar tekonya? Harumnya sudah sampai ke dermaga!');
      } else {
        say(world, 'Tekonya siap. Kita perlu Biji Kopi Senja dari lemari.');
      }
      break;
  }
}

function updateWorld(world, now) {
  if (world.phase === 'brewing' && now - world.brewStarted >= BREW_TIME) {
    world.phase = 'end';
    say(world, 'Kopi siap, Kapten! Awas, ombaknya suka iseng.');
  }
}
