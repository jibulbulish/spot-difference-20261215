// Six hand-built scenes, 52 hidden differences in all. Difficulty climbs
// scene by scene: 7 gentle finds in the night market, 10 sly ones in the
// bakery. Coordinates are panel-local; the right panel applies every
// difference, the left panel is the original picture. Each difference is a
// different kind of trick — colour, count, text, pattern, vanished, added —
// so the hunt never settles into one habit.
export const PANEL_W = 592;
export const PANEL_H = 540;
export const PANEL_X = [36, 652];
export const PANEL_Y = 100;

export const LEVELS = [
  {
    id: 'market', title: 'Lantern Night Market', tier: 'Warm-up',
    par: 95,
    diffs: [
      { id: 'moon',    x: 512, y: 74,  r: 36, label: 'the moon changed shape' },
      { id: 'lantern', x: 96,  y: 184, r: 32, label: 'a lantern changed colour' },
      { id: 'sign',    x: 314, y: 274, r: 34, label: 'the stall sign changed' },
      { id: 'window',  x: 172, y: 266, r: 27, label: 'a rooftop window went dark' },
      { id: 'bulb',    x: 424, y: 170, r: 27, label: 'a string bulb vanished' },
      { id: 'cat',     x: 132, y: 462, r: 36, label: 'the cat moved its tail' },
      { id: 'fruit',   x: 470, y: 444, r: 34, label: 'the fruit changed' },
    ],
  },
  {
    id: 'harbor', title: 'Harbor at Dawn', tier: 'Easy',
    par: 115,
    diffs: [
      { id: 'lamp',   x: 506, y: 110, r: 32, label: 'the lighthouse lamp went out' },
      { id: 'sail',   x: 184, y: 284, r: 34, label: 'the sail emblem changed' },
      { id: 'gull',   x: 342, y: 96,  r: 28, label: 'a gull flew away' },
      { id: 'flag',   x: 324, y: 304, r: 28, label: 'the boat flag changed colour' },
      { id: 'buoy',   x: 434, y: 390, r: 30, label: 'the buoy changed colour' },
      { id: 'hutwin', x: 82,  y: 344, r: 27, label: 'the hut window changed' },
      { id: 'star',   x: 248, y: 480, r: 28, label: 'a starfish appeared' },
      { id: 'number', x: 308, y: 398, r: 27, label: 'the boat number changed' },
    ],
  },
  {
    id: 'garden', title: 'Blossom Tea Garden', tier: 'Medium',
    par: 125,
    diffs: [
      { id: 'blossom',  x: 488, y: 124, r: 36, label: 'a blossom cluster fell' },
      { id: 'curtain',  x: 132, y: 258, r: 30, label: 'the tea-house curtain changed' },
      { id: 'stone',    x: 344, y: 362, r: 30, label: 'the stone lantern went dark' },
      { id: 'koi',      x: 188, y: 470, r: 32, label: 'a koi changed colour' },
      { id: 'frog',     x: 468, y: 464, r: 29, label: 'the frog hopped away' },
      { id: 'dragon',   x: 312, y: 156, r: 27, label: 'the dragonfly lost a wing' },
      { id: 'ornament', x: 132, y: 156, r: 28, label: 'the roof ornament changed' },
      { id: 'lily',     x: 96,  y: 472, r: 28, label: 'the lotus changed colour' },
    ],
  },
  {
    id: 'reef', title: 'Coral Reef Treasure', tier: 'Tricky',
    par: 145,
    diffs: [
      { id: 'turtle',   x: 148, y: 148, r: 38, label: 'the turtle lost its shell spots' },
      { id: 'jelly',    x: 500, y: 116, r: 32, label: 'a jellyfish changed colour' },
      { id: 'clown',    x: 424, y: 212, r: 30, label: 'the clownfish lost a stripe' },
      { id: 'seahorse', x: 92,  y: 332, r: 29, label: 'the seahorse swam away' },
      { id: 'shell',    x: 532, y: 336, r: 29, label: 'a pearl appeared in the shell' },
      { id: 'octopus',  x: 296, y: 456, r: 36, label: 'the octopus gained a hat' },
      { id: 'chest',    x: 472, y: 460, r: 36, label: 'the treasure chest opened' },
      { id: 'coral',    x: 384, y: 474, r: 30, label: 'a coral branch broke off' },
      { id: 'starfish', x: 150, y: 486, r: 28, label: 'the starfish changed colour' },
    ],
  },
  {
    id: 'snow', title: 'Snowy Village Evening', tier: 'Hard',
    par: 165,
    diffs: [
      { id: 'moon',    x: 86,  y: 78,  r: 32, label: 'the moon gained a crater ring' },
      { id: 'star',    x: 470, y: 128, r: 29, label: 'the tree-top star vanished' },
      { id: 'smoke',   x: 196, y: 150, r: 30, label: 'the chimney smoke changed shape' },
      { id: 'wreath',  x: 150, y: 330, r: 29, label: 'the door wreath changed colour' },
      { id: 'window',  x: 252, y: 318, r: 28, label: 'a cabin window went dark' },
      { id: 'scarf',   x: 386, y: 386, r: 30, label: 'the snowman scarf changed' },
      { id: 'nose',    x: 386, y: 348, r: 26, label: 'the snowman lost its carrot nose' },
      { id: 'sled',    x: 104, y: 462, r: 32, label: 'the sled changed colour' },
      { id: 'rabbit',  x: 516, y: 468, r: 29, label: 'a rabbit appeared in the snow' },
      { id: 'sign',    x: 300, y: 466, r: 29, label: 'the signpost arrow flipped' },
    ],
  },
  {
    id: 'bakery', title: 'The Cozy Bakery', tier: 'Expert',
    par: 185,
    diffs: [
      { id: 'clock',    x: 296, y: 104, r: 32, label: 'the clock tells a different time' },
      { id: 'bunting',  x: 470, y: 128, r: 29, label: 'a bunting flag vanished' },
      { id: 'menu',     x: 108, y: 196, r: 31, label: 'the menu price changed' },
      { id: 'cake',     x: 452, y: 300, r: 36, label: 'the cake lost a cherry' },
      { id: 'cat',      x: 512, y: 402, r: 30, label: 'the window cat opened its eyes' },
      { id: 'jar',      x: 196, y: 300, r: 28, label: 'a jam jar changed flavour' },
      { id: 'croissant',x: 300, y: 398, r: 32, label: 'a croissant was eaten' },
      { id: 'oven',     x: 104, y: 420, r: 34, label: 'the oven fire went out' },
      { id: 'plant',    x: 392, y: 196, r: 28, label: 'the plant grew a flower' },
      { id: 'sign',     x: 392, y: 448, r: 31, label: 'the counter sign changed' },
    ],
  },
];

export const TOTAL_DIFFS = LEVELS.reduce((n, l) => n + l.diffs.length, 0);
