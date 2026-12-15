// Level definitions: three hand-built scenes, seven hidden differences each.
// Coordinates are panel-local (576 x 512). The right panel applies every
// difference; the left panel is the original picture.
export const PANEL_W = 576;
export const PANEL_H = 512;
export const PANEL_X = [44, 660];
export const PANEL_Y = 112;

export const LEVELS = [
  {
    id: 'market',
    name: 'Level 1 · Lantern Night Market',
    par: 90,
    diffs: [
      { id: 'moon',    x: 498, y: 70,  r: 36, label: 'the moon changed shape' },
      { id: 'lantern', x: 92,  y: 176, r: 32, label: 'a lantern changed colour' },
      { id: 'sign',    x: 305, y: 266, r: 32, label: 'the stall sign changed' },
      { id: 'window',  x: 168, y: 258, r: 26, label: 'a rooftop window went dark' },
      { id: 'bulb',    x: 410, y: 163, r: 26, label: 'a string bulb vanished' },
      { id: 'cat',     x: 126, y: 448, r: 34, label: 'the cat moved its tail' },
      { id: 'fruit',   x: 456, y: 428, r: 34, label: 'the fruit changed' },
    ],
  },
  {
    id: 'harbor',
    name: 'Level 2 · Harbor at Dawn',
    par: 105,
    diffs: [
      { id: 'lamp',   x: 492, y: 104, r: 32, label: 'the lighthouse lamp went out' },
      { id: 'sail',   x: 176, y: 272, r: 34, label: 'the sail emblem changed' },
      { id: 'gull',   x: 330, y: 92,  r: 28, label: 'a gull flew away' },
      { id: 'flag',   x: 312, y: 295, r: 28, label: 'the boat flag changed colour' },
      { id: 'buoy',   x: 420, y: 372, r: 30, label: 'the buoy changed colour' },
      { id: 'hutwin', x: 78,  y: 330, r: 26, label: 'the hut window changed' },
      { id: 'star',   x: 238, y: 462, r: 28, label: 'a starfish appeared' },
    ],
  },
  {
    id: 'garden',
    name: 'Level 3 · Blossom Tea Garden',
    par: 120,
    diffs: [
      { id: 'blossom', x: 470, y: 118, r: 36, label: 'a blossom cluster fell' },
      { id: 'curtain', x: 128, y: 249, r: 30, label: 'the tea-house curtain changed' },
      { id: 'stone',   x: 330, y: 348, r: 30, label: 'the stone lantern went dark' },
      { id: 'koi',     x: 180, y: 448, r: 32, label: 'a koi changed colour' },
      { id: 'frog',    x: 452, y: 446, r: 28, label: 'the frog hopped away' },
      { id: 'dragon',  x: 300, y: 150, r: 26, label: 'the dragonfly lost a wing' },
      { id: 'ornament',x: 128, y: 150, r: 28, label: 'the roof ornament changed' },
    ],
  },
];
